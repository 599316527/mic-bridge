#include "ble_audio.h"

#include <stdatomic.h>
#include <string.h>

#include "audio_protocol.h"
#include "bt_mic_buffer.h"
#include "device_identity.h"
#include "device_pairing.h"
#include "device_hid.h"
#if CONFIG_BT_HID_DEVICE_ENABLED
#include "bt_hid.h"
#endif
#include "esp_app_desc.h"
#include "esp_bt.h"
#include "esp_bt_defs.h"
#include "esp_bt_device.h"
#include "esp_bt_main.h"
#include "esp_gap_ble_api.h"
#include "esp_gap_bt_api.h"
#include "esp_gatt_common_api.h"
#include "esp_gatts_api.h"
#include "esp_hf_client_api.h"
#include "esp_hf_client_legacy_api.h"
#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/portmacro.h"
#include "nvs.h"
#include "usb_microphone.h"

static const char *TAG = "bt_bluedroid";

/* -------------------------------------------------------------------------
 * Classic Bluetooth HFP Hands-Free Unit microphone (mSBC 16 kHz / CVSD 8 kHz)
 * ------------------------------------------------------------------------- */

static bt_mic_buffer_t bt_mic_buf;
static portMUX_TYPE bt_mic_mux = portMUX_INITIALIZER_UNLOCKED;
static atomic_uint bt_mic_rate;
static atomic_bool bt_mic_connected;
static atomic_int bt_acl_count;
static atomic_bool bt_reconnect_suppressed;
static atomic_int bt_reconnect_attempts;
static atomic_int bt_hfp_state = ESP_HF_CLIENT_CONNECTION_STATE_DISCONNECTED;
static esp_bd_addr_t bt_last_peer;
static bool bt_has_peer;
static bool bt_hfp_initialized;
static esp_timer_handle_t bt_reconnect_timer;
static portMUX_TYPE bt_peer_mux = portMUX_INITIALIZER_UNLOCKED;

enum {
    BT_RECONNECT_BOOT_MS = 1500,
    BT_RECONNECT_DROP_MS = 3000,
    BT_RECONNECT_RETRY_MS = 8000,
    BT_RECONNECT_MAX_ATTEMPTS = 3,
};

static void bt_reconnect_schedule(uint32_t delay_ms)
{
    if (!bt_reconnect_timer || atomic_load(&bt_reconnect_suppressed) ||
        atomic_load(&bt_reconnect_attempts) >= BT_RECONNECT_MAX_ATTEMPTS) return;
    portENTER_CRITICAL(&bt_peer_mux);
    const bool has_peer = bt_has_peer;
    portEXIT_CRITICAL(&bt_peer_mux);
    if (!has_peer) return;
    esp_timer_stop(bt_reconnect_timer);
    esp_timer_start_once(bt_reconnect_timer, (uint64_t)delay_ms * 1000ULL);
}

static void bt_reconnect_stop(void)
{
    if (bt_reconnect_timer) esp_timer_stop(bt_reconnect_timer);
}

static void bt_peer_save(const esp_bd_addr_t bda)
{
    bool changed = false;
    portENTER_CRITICAL(&bt_peer_mux);
    if (!bt_has_peer || memcmp(bt_last_peer, bda, sizeof(esp_bd_addr_t)) != 0) {
        memcpy(bt_last_peer, bda, sizeof(esp_bd_addr_t));
        bt_has_peer = true;
        changed = true;
    }
    portEXIT_CRITICAL(&bt_peer_mux);
    if (!changed) return;
    nvs_handle_t nvs;
    if (nvs_open("micbridge", NVS_READWRITE, &nvs) == ESP_OK) {
        if (nvs_set_blob(nvs, "bt_peer", bda, sizeof(esp_bd_addr_t)) == ESP_OK) {
            nvs_commit(nvs);
        }
        nvs_close(nvs);
    }
}

static void bt_peer_load(void)
{
    esp_bd_addr_t bda = {0};
    bool found = false;
    nvs_handle_t nvs;
    if (nvs_open("micbridge", NVS_READONLY, &nvs) == ESP_OK) {
        size_t len = sizeof(bda);
        if (nvs_get_blob(nvs, "bt_peer", bda, &len) == ESP_OK && len == sizeof(bda)) {
            found = true;
        }
        nvs_close(nvs);
    }
    if (!found) {
        int count = esp_bt_gap_get_bond_device_num();
        if (count > 0) {
            if (count > 8) count = 8;
            esp_bd_addr_t list[8];
            if (esp_bt_gap_get_bond_device_list(&count, list) == ESP_OK && count > 0) {
                memcpy(bda, list[0], sizeof(bda));
                found = true;
            }
        }
    }
    if (found) {
        portENTER_CRITICAL(&bt_peer_mux);
        memcpy(bt_last_peer, bda, sizeof(esp_bd_addr_t));
        bt_has_peer = true;
        portEXIT_CRITICAL(&bt_peer_mux);
        ESP_LOGI(TAG, "Saved Classic BT peer: %02x:%02x:%02x:%02x:%02x:%02x",
                 bda[0], bda[1], bda[2], bda[3], bda[4], bda[5]);
    }
}

static void bt_reconnect_cb(void *arg)
{
    (void)arg;
    if (atomic_load(&bt_reconnect_suppressed) || atomic_load(&bt_acl_count) > 0 ||
        atomic_load(&bt_hfp_state) != ESP_HF_CLIENT_CONNECTION_STATE_DISCONNECTED) return;
    const int attempt = atomic_fetch_add(&bt_reconnect_attempts, 1) + 1;
    if (attempt > BT_RECONNECT_MAX_ATTEMPTS) return;
    esp_bd_addr_t bda;
    portENTER_CRITICAL(&bt_peer_mux);
    const bool has_peer = bt_has_peer;
    if (has_peer) memcpy(bda, bt_last_peer, sizeof(esp_bd_addr_t));
    portEXIT_CRITICAL(&bt_peer_mux);
    if (!has_peer) return;
    ESP_LOGI(TAG, "HFP auto-reconnecting (%d/%d) to %02x:%02x:%02x:%02x:%02x:%02x",
             attempt, BT_RECONNECT_MAX_ATTEMPTS,
             bda[0], bda[1], bda[2], bda[3], bda[4], bda[5]);
    const esp_err_t err = esp_hf_client_connect(bda);
    if (err != ESP_OK) {
        ESP_LOGW(TAG, "HFP connect request failed (%s), will retry", esp_err_to_name(err));
    }
    bt_reconnect_schedule(BT_RECONNECT_RETRY_MS);
}

bool bt_mic_is_connected(void)
{
    return atomic_load(&bt_mic_connected);
}

bool bt_mic_audio_active(void)
{
    return atomic_load(&bt_mic_rate) != 0;
}

uint32_t bt_mic_audio_rate(void)
{
    return atomic_load(&bt_mic_rate);
}

void bt_mic_feed(const uint8_t *pcm, size_t size, uint32_t format)
{
    if (atomic_load(&bt_mic_rate) == 0 || size == 0) return;
    const int64_t now_us = esp_timer_get_time();
    portENTER_CRITICAL(&bt_mic_mux);
    const bool need_kick = bt_mic_buffer_feed(&bt_mic_buf, pcm, size, format, now_us);
    portEXIT_CRITICAL(&bt_mic_mux);
    if (need_kick) esp_hf_client_outgoing_data_ready();
}

static void hf_client_incoming_cb(const uint8_t *buf, uint32_t sz)
{
    (void)buf;
    (void)sz;
    if (atomic_load(&bt_mic_rate) == 0) return;
    const int64_t now_us = esp_timer_get_time();
    portENTER_CRITICAL(&bt_mic_mux);
    const bool need_kick = bt_mic_buffer_on_rx(&bt_mic_buf, now_us);
    portEXIT_CRITICAL(&bt_mic_mux);
    if (need_kick) esp_hf_client_outgoing_data_ready();
}

static uint32_t hf_client_outgoing_cb(uint8_t *p_buf, uint32_t sz)
{
    if (atomic_load(&bt_mic_rate) == 0) return 0;
    portENTER_CRITICAL(&bt_mic_mux);
    const uint32_t got = bt_mic_buffer_pop(&bt_mic_buf, p_buf, sz);
    portEXIT_CRITICAL(&bt_mic_mux);
    return got;
}

static void bt_gap_cb(esp_bt_gap_cb_event_t event, esp_bt_gap_cb_param_t *param)
{
    switch (event) {
    case ESP_BT_GAP_AUTH_CMPL_EVT:
        if (param->auth_cmpl.stat == ESP_BT_STATUS_SUCCESS) {
            ESP_LOGI(TAG, "Classic BT paired: %s", param->auth_cmpl.device_name);
            bt_peer_save(param->auth_cmpl.bda);
        } else {
            ESP_LOGW(TAG, "Classic BT auth failed: %d", param->auth_cmpl.stat);
        }
        break;
    case ESP_BT_GAP_CFM_REQ_EVT:
        esp_bt_gap_ssp_confirm_reply(param->cfm_req.bda, true);
        break;
    case ESP_BT_GAP_PIN_REQ_EVT: {
        esp_bt_pin_code_t pin = {'0', '0', '0', '0'};
        esp_bt_gap_pin_reply(param->pin_req.bda, true, 4, pin);
        break;
    }
    case ESP_BT_GAP_ACL_CONN_CMPL_STAT_EVT:
        if (param->acl_conn_cmpl_stat.stat == ESP_BT_STATUS_SUCCESS) {
            atomic_fetch_add(&bt_acl_count, 1);
            bt_reconnect_stop();
            const uint8_t *bda = param->acl_conn_cmpl_stat.bda;
            ESP_LOGI(TAG, "Classic BT ACL connected: %02x:%02x:%02x:%02x:%02x:%02x",
                     bda[0], bda[1], bda[2], bda[3], bda[4], bda[5]);
        }
        break;
    case ESP_BT_GAP_ACL_DISCONN_CMPL_STAT_EVT: {
        int remaining_acl = atomic_fetch_sub(&bt_acl_count, 1) - 1;
        if (remaining_acl < 0) {
            atomic_store(&bt_acl_count, 0);
            remaining_acl = 0;
        }
        const esp_bt_status_t reason = param->acl_disconn_cmpl_stat.reason;
        const bool peer_initiated = reason == ESP_BT_STATUS_HCI_PEER_USER ||
            reason == ESP_BT_STATUS_HCI_PEER_POWER_OFF ||
            reason == ESP_BT_STATUS_HCI_PEER_LOW_RESOURCES ||
            reason == ESP_BT_STATUS_HCI_CONN_CAUSE_LOCAL_HOST;
        bool is_active_peer = false;
        portENTER_CRITICAL(&bt_peer_mux);
        is_active_peer = bt_has_peer &&
            memcmp(bt_last_peer, param->acl_disconn_cmpl_stat.bda, sizeof(esp_bd_addr_t)) == 0;
        portEXIT_CRITICAL(&bt_peer_mux);
        ESP_LOGI(TAG, "Classic BT ACL disconnected: reason=0x%x (%s, acl=%d)",
                 (unsigned)reason, peer_initiated ? "peer initiated" : "link lost", remaining_acl);
        if (peer_initiated && (is_active_peer || remaining_acl == 0)) {
            atomic_store(&bt_reconnect_suppressed, true);
            bt_reconnect_stop();
        } else if (!peer_initiated && remaining_acl == 0 && !atomic_load(&bt_reconnect_suppressed) &&
                   atomic_load(&bt_hfp_state) == ESP_HF_CLIENT_CONNECTION_STATE_DISCONNECTED) {
            atomic_store(&bt_reconnect_attempts, 0);
            bt_reconnect_schedule(BT_RECONNECT_DROP_MS);
        }
        break;
    }
    default:
        break;
    }
}

static void classic_bt_apply_cod(void)
{
    /* Advertise as Headphones (CoD 0x240418) rather than Hands-Free + Telephony.
     * Must be applied after esp_hf_client_init() completes because Bluedroid's
     * bta_hf_client_register() overwrites CoD with BTM_COD_MINOR_CONFM_HANDSFREE,
     * which causes iOS to classify the board as a hands-free/car kit and prompt
     * "Allow Contacts and Favorites Sync?". */
    esp_bt_cod_t cod = {
        .minor = 0x06,
        .major = ESP_BT_COD_MAJOR_DEV_AV,
        .service = ESP_BT_COD_SRVC_AUDIO | ESP_BT_COD_SRVC_RENDERING,
    };
    const esp_err_t err = esp_bt_gap_set_cod(cod, ESP_BT_INIT_COD);
    if (err != ESP_OK) {
        ESP_LOGW(TAG, "Failed to set Classic BT CoD: %s", esp_err_to_name(err));
    }
}

static void classic_bt_profiles_ready(void)
{
    classic_bt_apply_cod();
#if CONFIG_BT_HID_DEVICE_ENABLED
    if (!bt_hid_registered()) return;
    if (atomic_load(&bt_hfp_state) == ESP_HF_CLIENT_CONNECTION_STATE_SLC_CONNECTED) {
        bt_hid_connect(bt_last_peer);
    }
#endif
    if (!bt_hfp_initialized) return;
    if (atomic_load(&bt_mic_connected)) return;
    esp_bt_gap_set_scan_mode(ESP_BT_CONNECTABLE, ESP_BT_GENERAL_DISCOVERABLE);
    bt_reconnect_schedule(BT_RECONNECT_BOOT_MS);
}

#if CONFIG_BT_HID_DEVICE_ENABLED
static void classic_hid_connected(const uint8_t *peer)
{
    if (atomic_load(&bt_hfp_state) != ESP_HF_CLIENT_CONNECTION_STATE_DISCONNECTED) return;
    esp_bd_addr_t address;
    memcpy(address, peer, sizeof(address));
    const esp_err_t result = esp_hf_client_connect(address);
    if (result != ESP_OK) ESP_LOGW(TAG, "HFP connect after HID failed: %s", esp_err_to_name(result));
}
#endif

static void hf_client_cb(esp_hf_client_cb_event_t event, esp_hf_client_cb_param_t *param)
{
    switch (event) {
    case ESP_HF_CLIENT_PROF_STATE_EVT:
        if (param->prof_stat.state == ESP_HF_INIT_SUCCESS) {
            bt_hfp_initialized = true;
            classic_bt_profiles_ready();
        }
        break;
    case ESP_HF_CLIENT_CONNECTION_STATE_EVT:
        ESP_LOGI(TAG, "HFP connection state=%d", param->conn_stat.state);
        atomic_store(&bt_hfp_state, param->conn_stat.state);
        if (param->conn_stat.state == ESP_HF_CLIENT_CONNECTION_STATE_CONNECTING) {
            bt_reconnect_stop();
        } else if (param->conn_stat.state == ESP_HF_CLIENT_CONNECTION_STATE_CONNECTED ||
                   param->conn_stat.state == ESP_HF_CLIENT_CONNECTION_STATE_SLC_CONNECTED) {
            atomic_store(&bt_mic_connected, true);
            atomic_store(&bt_reconnect_suppressed, false);
            atomic_store(&bt_reconnect_attempts, 0);
            bt_reconnect_stop();
            bt_peer_save(param->conn_stat.remote_bda);
            esp_bt_gap_set_scan_mode(ESP_BT_NON_CONNECTABLE, ESP_BT_NON_DISCOVERABLE);
            if (param->conn_stat.state == ESP_HF_CLIENT_CONNECTION_STATE_SLC_CONNECTED) {
#if CONFIG_BT_HID_DEVICE_ENABLED
                bt_hid_connect(param->conn_stat.remote_bda);
#endif
                esp_hf_client_volume_update(ESP_HF_VOLUME_CONTROL_TARGET_MIC, 15);
                esp_hf_client_volume_update(ESP_HF_VOLUME_CONTROL_TARGET_SPK, 15);
            }
        } else if (param->conn_stat.state == ESP_HF_CLIENT_CONNECTION_STATE_DISCONNECTED ||
                   param->conn_stat.state == ESP_HF_CLIENT_CONNECTION_STATE_DISCONNECTING) {
            atomic_store(&bt_mic_connected, false);
            if (param->conn_stat.state == ESP_HF_CLIENT_CONNECTION_STATE_DISCONNECTED) {
                atomic_store(&bt_mic_rate, 0);
                portENTER_CRITICAL(&bt_mic_mux);
                bt_mic_buffer_close(&bt_mic_buf);
                portEXIT_CRITICAL(&bt_mic_mux);
                esp_bt_gap_set_scan_mode(ESP_BT_CONNECTABLE, ESP_BT_GENERAL_DISCOVERABLE);
                if (atomic_load(&bt_acl_count) == 0 && !atomic_load(&bt_reconnect_suppressed)) {
                    bt_reconnect_schedule(BT_RECONNECT_DROP_MS);
                }
            }
        }
        break;
    case ESP_HF_CLIENT_AUDIO_STATE_EVT:
        ESP_LOGI(TAG, "HFP audio state=%d", param->audio_stat.state);
        if (param->audio_stat.state == ESP_HF_CLIENT_AUDIO_STATE_CONNECTED_MSBC ||
            param->audio_stat.state == ESP_HF_CLIENT_AUDIO_STATE_CONNECTED) {
            const uint32_t rate = param->audio_stat.state == ESP_HF_CLIENT_AUDIO_STATE_CONNECTED_MSBC ? 16000u : 8000u;
            portENTER_CRITICAL(&bt_mic_mux);
            bt_mic_buffer_open(&bt_mic_buf, rate);
            portEXIT_CRITICAL(&bt_mic_mux);
            atomic_store(&bt_mic_rate, rate);
            esp_hf_client_outgoing_data_ready();
        } else if (param->audio_stat.state == ESP_HF_CLIENT_AUDIO_STATE_DISCONNECTED) {
            uint32_t rx, tx_ok, tx_uflow, tx_nz, self_kicks;
            atomic_store(&bt_mic_rate, 0);
            portENTER_CRITICAL(&bt_mic_mux);
            rx = bt_mic_buf.rx_pkts;
            tx_ok = bt_mic_buf.tx_ok;
            tx_uflow = bt_mic_buf.tx_underflow;
            tx_nz = bt_mic_buf.tx_nonzero;
            self_kicks = bt_mic_buf.self_kicks;
            bt_mic_buffer_close(&bt_mic_buf);
            portEXIT_CRITICAL(&bt_mic_mux);
            ESP_LOGI(TAG, "SCO closed: rx=%u tx_ok=%u tx_uflow=%u tx_nz=%u self_kicks=%u",
                     rx, tx_ok, tx_uflow, tx_nz, self_kicks);
        }
        break;
    default:
        break;
    }
}

static esp_err_t classic_bt_mic_init(void)
{
    bt_mic_buffer_init(&bt_mic_buf);
    ESP_ERROR_CHECK(esp_bt_gap_register_callback(bt_gap_cb));
    ESP_ERROR_CHECK(esp_bt_gap_set_device_name(device_identity()->microphone_name));
    classic_bt_apply_cod();
    esp_bt_io_cap_t iocap = ESP_BT_IO_CAP_NONE;
    ESP_ERROR_CHECK(esp_bt_gap_set_security_param(ESP_BT_SP_IOCAP_MODE, &iocap, sizeof(iocap)));
    esp_bt_pin_code_t pin = {'0', '0', '0', '0'};
    ESP_ERROR_CHECK(esp_bt_gap_set_pin(ESP_BT_PIN_TYPE_FIXED, 4, pin));
    const esp_timer_create_args_t reconnect_args = {
        .callback = bt_reconnect_cb,
        .name = "bt_reconn",
    };
    ESP_ERROR_CHECK(esp_timer_create(&reconnect_args, &bt_reconnect_timer));
    bt_peer_load();
#if CONFIG_BT_HID_DEVICE_ENABLED
    ESP_ERROR_CHECK(bt_hid_init(classic_bt_profiles_ready, classic_hid_connected));
#endif
    ESP_ERROR_CHECK(esp_hf_client_register_callback(hf_client_cb));
    ESP_ERROR_CHECK(esp_hf_client_init());
    ESP_ERROR_CHECK(esp_hf_client_register_data_callback(hf_client_incoming_cb, hf_client_outgoing_cb));
    ESP_LOGI(TAG, "Classic Bluetooth HFP microphone ready: %s",
             device_identity()->microphone_name);
    return ESP_OK;
}

/* -------------------------------------------------------------------------
 * Bluedroid BLE GATT server (MicBridge protocol v5 + mic_mode 0x0011)
 * ------------------------------------------------------------------------- */

#define AUDIO_UUID_BYTES(id) \
    {0x12, 0xed, 0x2b, 0x61, 0x7b, 0x8a, 0x46, 0xae, 0x33, 0x4b, 0x40, 0x0c, (id), 0x00, 0xb9, 0x83}

enum {
    IDX_SVC,
    IDX_CHAR_PAIRING,        IDX_VAL_PAIRING,
    IDX_CHAR_PAIRING_CFG,    IDX_VAL_PAIRING_CFG,
    IDX_CHAR_CONTROL,        IDX_VAL_CONTROL,
    IDX_CHAR_DATA,           IDX_VAL_DATA,
    IDX_CHAR_STATUS,         IDX_VAL_STATUS,
    IDX_CHAR_VERSION,        IDX_VAL_VERSION,
    IDX_CHAR_NAME,           IDX_VAL_NAME,
    IDX_CHAR_RESTART,        IDX_VAL_RESTART,
    IDX_CHAR_STREAM_REQ,     IDX_VAL_STREAM_REQ,
    IDX_CHAR_PROFILE,        IDX_VAL_PROFILE,
    IDX_CHAR_AUDIO_ACK,      IDX_VAL_AUDIO_ACK,      IDX_CFG_AUDIO_ACK,
    IDX_CHAR_CHANNELS,       IDX_VAL_CHANNELS,
    IDX_CHAR_STORE,          IDX_VAL_STORE,
    IDX_CHAR_STORE_SEGMENTS, IDX_VAL_STORE_SEGMENTS,
#if CONFIG_IDF_TARGET_ESP32S31
    IDX_CHAR_MIC_MODE,       IDX_VAL_MIC_MODE,
#endif
    IDX_CHAR_LIVE_STATUS,    IDX_VAL_LIVE_STATUS,
#if CONFIG_BT_HID_DEVICE_ENABLED
    IDX_CHAR_HID,            IDX_VAL_HID,
#if CONFIG_IDF_TARGET_ESP32S31
    IDX_CHAR_HID_ROUTES,     IDX_VAL_HID_ROUTES,
#endif
    IDX_CHAR_HID_CONFIG,     IDX_VAL_HID_CONFIG,
#endif
    IDX_COUNT,
};

static const uint16_t primary_service_uuid = ESP_GATT_UUID_PRI_SERVICE;
static const uint16_t char_decl_uuid = ESP_GATT_UUID_CHAR_DECLARE;
static const uint16_t cccd_uuid = ESP_GATT_UUID_CHAR_CLIENT_CONFIG;

static const uint8_t prop_read = ESP_GATT_CHAR_PROP_BIT_READ;
static const uint8_t prop_write = ESP_GATT_CHAR_PROP_BIT_WRITE;
static const uint8_t prop_write_nr = ESP_GATT_CHAR_PROP_BIT_WRITE_NR;
static const uint8_t prop_rw = ESP_GATT_CHAR_PROP_BIT_READ | ESP_GATT_CHAR_PROP_BIT_WRITE;
static const uint8_t prop_notify = ESP_GATT_CHAR_PROP_BIT_NOTIFY;

static const uint8_t uuid_service[16]        = AUDIO_UUID_BYTES(0x01);
static const uint8_t uuid_control[16]        = AUDIO_UUID_BYTES(0x02);
static const uint8_t uuid_data[16]           = AUDIO_UUID_BYTES(0x03);
static const uint8_t uuid_status[16]         = AUDIO_UUID_BYTES(0x04);
static const uint8_t uuid_version[16]        = AUDIO_UUID_BYTES(0x05);
static const uint8_t uuid_name[16]           = AUDIO_UUID_BYTES(0x06);
static const uint8_t uuid_restart[16]        = AUDIO_UUID_BYTES(0x07);
static const uint8_t uuid_stream_req[16]     = AUDIO_UUID_BYTES(0x08);
static const uint8_t uuid_profile[16]        = AUDIO_UUID_BYTES(0x09);
static const uint8_t uuid_audio_ack[16]      = AUDIO_UUID_BYTES(0x0a);
static const uint8_t uuid_channels[16]       = AUDIO_UUID_BYTES(0x0b);
static const uint8_t uuid_store[16]          = AUDIO_UUID_BYTES(0x0c);
static const uint8_t uuid_store_segments[16] = AUDIO_UUID_BYTES(0x0d);
static const uint8_t uuid_pairing[16]        = AUDIO_UUID_BYTES(0x0f);
static const uint8_t uuid_pairing_cfg[16]    = AUDIO_UUID_BYTES(0x10);
#if CONFIG_IDF_TARGET_ESP32S31
static const uint8_t uuid_mic_mode[16]       = AUDIO_UUID_BYTES(0x11);
#endif
static const uint8_t uuid_live_status[16]    = AUDIO_UUID_BYTES(0x12);
#if CONFIG_BT_HID_DEVICE_ENABLED
static const uint8_t uuid_hid[16]            = AUDIO_UUID_BYTES(0x13);
#if CONFIG_IDF_TARGET_ESP32S31
static const uint8_t uuid_hid_routes[16]     = AUDIO_UUID_BYTES(0x14);
#endif
static const uint8_t uuid_hid_config[16]     = AUDIO_UUID_BYTES(0x15);
#endif

#define DECL_CHAR(prop_ptr) \
    {{ESP_GATT_AUTO_RSP}, {ESP_UUID_LEN_16, (uint8_t *)&char_decl_uuid, ESP_GATT_PERM_READ, 1, 1, (uint8_t *)(prop_ptr)}}
#define VAL_CHAR(uuid_arr, perm, max_len) \
    {{ESP_GATT_RSP_BY_APP}, {ESP_UUID_LEN_128, (uint8_t *)(uuid_arr), (perm), (max_len), 0, NULL}}

static const esp_gatts_attr_db_t gatt_db[IDX_COUNT] = {
    [IDX_SVC] = {{ESP_GATT_AUTO_RSP}, {ESP_UUID_LEN_16, (uint8_t *)&primary_service_uuid, ESP_GATT_PERM_READ,
                                       sizeof(uuid_service), sizeof(uuid_service), (uint8_t *)uuid_service}},
    [IDX_CHAR_PAIRING]        = DECL_CHAR(&prop_rw),
    [IDX_VAL_PAIRING]         = VAL_CHAR(uuid_pairing, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, DEVICE_PAIRING_REQUEST_SIZE),
    [IDX_CHAR_PAIRING_CFG]    = DECL_CHAR(&prop_rw),
    [IDX_VAL_PAIRING_CFG]     = VAL_CHAR(uuid_pairing_cfg, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, DEVICE_PAIRING_CONFIG_SIZE),
    [IDX_CHAR_CONTROL]        = DECL_CHAR(&prop_write),
    [IDX_VAL_CONTROL]         = VAL_CHAR(uuid_control, ESP_GATT_PERM_WRITE, 5),
    [IDX_CHAR_DATA]           = DECL_CHAR(&prop_write_nr),
    [IDX_VAL_DATA]            = VAL_CHAR(uuid_data, ESP_GATT_PERM_WRITE, 512),
    [IDX_CHAR_STATUS]         = DECL_CHAR(&prop_read),
    [IDX_VAL_STATUS]          = VAL_CHAR(uuid_status, ESP_GATT_PERM_READ, AUDIO_STATUS_SIZE),
    [IDX_CHAR_VERSION]        = DECL_CHAR(&prop_read),
    [IDX_VAL_VERSION]         = VAL_CHAR(uuid_version, ESP_GATT_PERM_READ, 32),
    [IDX_CHAR_NAME]           = DECL_CHAR(&prop_rw),
    [IDX_VAL_NAME]            = VAL_CHAR(uuid_name, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, DEVICE_NAME_INFO_MAX),
    [IDX_CHAR_RESTART]        = DECL_CHAR(&prop_write),
    [IDX_VAL_RESTART]         = VAL_CHAR(uuid_restart, ESP_GATT_PERM_WRITE, 1),
    [IDX_CHAR_STREAM_REQ]     = DECL_CHAR(&prop_read),
    [IDX_VAL_STREAM_REQ]      = VAL_CHAR(uuid_stream_req, ESP_GATT_PERM_READ, 1),
    [IDX_CHAR_PROFILE]        = DECL_CHAR(&prop_read),
    [IDX_VAL_PROFILE]         = VAL_CHAR(uuid_profile, ESP_GATT_PERM_READ, AUDIO_PROFILE_SIZE),
    [IDX_CHAR_AUDIO_ACK]      = DECL_CHAR(&prop_notify),
    [IDX_VAL_AUDIO_ACK]       = VAL_CHAR(uuid_audio_ack, ESP_GATT_PERM_READ, AUDIO_STATUS_SIZE),
    [IDX_CFG_AUDIO_ACK]       = {{ESP_GATT_RSP_BY_APP}, {ESP_UUID_LEN_16, (uint8_t *)&cccd_uuid,
                                                         ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, 2, 0, NULL}},
    [IDX_CHAR_CHANNELS]       = DECL_CHAR(&prop_read),
    [IDX_VAL_CHANNELS]        = VAL_CHAR(uuid_channels, ESP_GATT_PERM_READ, 1),
    [IDX_CHAR_STORE]          = DECL_CHAR(&prop_rw),
    [IDX_VAL_STORE]           = VAL_CHAR(uuid_store, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, 512),
    [IDX_CHAR_STORE_SEGMENTS] = DECL_CHAR(&prop_rw),
    [IDX_VAL_STORE_SEGMENTS]  = VAL_CHAR(uuid_store_segments, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, OFFLINE_SEGMENTS_SIZE),
#if CONFIG_IDF_TARGET_ESP32S31
    [IDX_CHAR_MIC_MODE]       = DECL_CHAR(&prop_rw),
    [IDX_VAL_MIC_MODE]        = VAL_CHAR(uuid_mic_mode, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, 1),
#endif
    [IDX_CHAR_LIVE_STATUS]    = DECL_CHAR(&prop_read),
    [IDX_VAL_LIVE_STATUS]     = VAL_CHAR(uuid_live_status, ESP_GATT_PERM_READ, AUDIO_LIVE_STATUS_SIZE),
#if CONFIG_BT_HID_DEVICE_ENABLED
    [IDX_CHAR_HID]            = DECL_CHAR(&prop_rw),
    [IDX_VAL_HID]             = VAL_CHAR(uuid_hid, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, STICKS3_HID_STATUS_SIZE),
#if CONFIG_IDF_TARGET_ESP32S31
    [IDX_CHAR_HID_ROUTES]     = DECL_CHAR(&prop_rw),
    [IDX_VAL_HID_ROUTES]      = VAL_CHAR(uuid_hid_routes, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, DEVICE_HID_ROUTES_SIZE),
#endif
    [IDX_CHAR_HID_CONFIG]     = DECL_CHAR(&prop_rw),
    [IDX_VAL_HID_CONFIG]      = VAL_CHAR(uuid_hid_config, ESP_GATT_PERM_READ | ESP_GATT_PERM_WRITE, HID_CONFIG_MAX_BYTES),
#endif
};

#define LINK_TUNING_STEP_US (250u * 1000u)
#define AUDIO_ACK_INTERVAL_US (15u * 1000u)

static uint16_t attr_handles[IDX_COUNT];
static esp_gatt_if_t ble_gatts_if = ESP_GATT_IF_NONE;
static atomic_bool link_connected;
static atomic_uint link_conn_id;
static atomic_uint link_mtu = 23;
static atomic_uint link_step;
static atomic_bool audio_ack_subscribed;
static uint8_t audio_ack_cccd[2];
static esp_bd_addr_t peer_bda;
static stream_result_t last_result;
static uint16_t store_sector;
static uint8_t adv_config_done;
static esp_timer_handle_t link_timer;
static esp_timer_handle_t audio_ack_timer;

static esp_ble_adv_params_t adv_params = {
    .adv_int_min = 0x40,
    .adv_int_max = 0x80,
    .adv_type = ADV_TYPE_IND,
    .own_addr_type = BLE_ADDR_TYPE_PUBLIC,
    .channel_map = ADV_CHNL_ALL,
    .adv_filter_policy = ADV_FILTER_ALLOW_SCAN_ANY_CON_ANY,
};

static void encode_status(uint8_t value[AUDIO_STATUS_SIZE])
{
    const uint16_t mtu = (uint16_t)atomic_load(&link_mtu);
    const bool mtu_ready = mtu > 23 || atomic_load(&link_step) >= 3;
    const bool ready = mtu_ready && audio_stream_source_ready(AUDIO_SOURCE_BLE);
    audio_protocol_status(value, last_result, mtu, ready, AUDIO_SOURCE_BLE);
}

static void notify_audio_ack(void *arg)
{
    (void)arg;
    if (!atomic_load(&link_connected) || !atomic_load(&audio_ack_subscribed)) return;
    const uint16_t conn_id = (uint16_t)atomic_load(&link_conn_id);
    if (!device_pairing_authorized(conn_id) || atomic_load(&link_mtu) < AUDIO_STATUS_SIZE + 3) return;
    uint8_t value[AUDIO_STATUS_SIZE];
    encode_status(value);
    esp_ble_gatts_send_indicate(ble_gatts_if, conn_id, attr_handles[IDX_VAL_AUDIO_ACK],
                                sizeof(value), value, false);
}

static void configure_link(void *arg)
{
    (void)arg;
    if (!atomic_load(&link_connected)) return;
    const unsigned step = atomic_fetch_add(&link_step, 1);
    switch (step) {
    case 0:
        ESP_LOGI(TAG, "request data length: %d", esp_ble_gap_set_pkt_data_len(peer_bda, 251));
        break;
    case 1:
#if CONFIG_BT_BLE_50_FEATURES_SUPPORTED
        ESP_LOGI(TAG, "request 2M PHY: %d", esp_ble_gap_set_preferred_phy(peer_bda, 0,
            ESP_BLE_GAP_PHY_2M_PREF_MASK, ESP_BLE_GAP_PHY_2M_PREF_MASK, ESP_BLE_GAP_PHY_OPTIONS_NO_PREF));
#endif
        break;
    case 2: {
        esp_ble_conn_update_params_t params = {
            .min_int = 12,
            .max_int = 12,
            .latency = 0,
            .timeout = 400,
        };
        memcpy(params.bda, peer_bda, sizeof(peer_bda));
        ESP_LOGI(TAG, "request interval: %d", esp_ble_gap_update_conn_params(&params));
        break;
    }
    default:
        return;
    }
    if (step + 1 < 3) esp_timer_start_once(link_timer, LINK_TUNING_STEP_US);
}

static void start_ble_advertising(void)
{
    esp_ble_gap_start_advertising(&adv_params);
}

static void ble_gap_cb(esp_gap_ble_cb_event_t event, esp_ble_gap_cb_param_t *param)
{
    switch (event) {
    case ESP_GAP_BLE_ADV_DATA_RAW_SET_COMPLETE_EVT:
        adv_config_done &= ~0x01u;
        if (adv_config_done == 0) start_ble_advertising();
        break;
    case ESP_GAP_BLE_SCAN_RSP_DATA_RAW_SET_COMPLETE_EVT:
        adv_config_done &= ~0x02u;
        if (adv_config_done == 0) start_ble_advertising();
        break;
    case ESP_GAP_BLE_ADV_START_COMPLETE_EVT:
        if (param->adv_start_cmpl.status != ESP_BT_STATUS_SUCCESS) {
            ESP_LOGE(TAG, "BLE advertising start failed: %d", param->adv_start_cmpl.status);
        }
        break;
    case ESP_GAP_BLE_UPDATE_CONN_PARAMS_EVT:
        ESP_LOGI(TAG, "interval=%u x 1.25 ms status=%d", param->update_conn_params.conn_int,
                 param->update_conn_params.status);
        break;
#if CONFIG_BT_BLE_50_FEATURES_SUPPORTED
    case ESP_GAP_BLE_PHY_UPDATE_COMPLETE_EVT:
        ESP_LOGI(TAG, "PHY tx=%u rx=%u status=%u", param->phy_update.tx_phy,
                 param->phy_update.rx_phy, param->phy_update.status);
        break;
#endif
    case ESP_GAP_BLE_SET_PKT_LENGTH_COMPLETE_EVT:
        ESP_LOGI(TAG, "data length tx=%u rx=%u status=%u", param->pkt_data_length_cmpl.params.tx_len,
                 param->pkt_data_length_cmpl.params.rx_len, param->pkt_data_length_cmpl.status);
        break;
    default:
        break;
    }
}

static int find_attr_index(uint16_t handle)
{
    for (int i = 0; i < IDX_COUNT; i++) {
        if (attr_handles[i] == handle) return i;
    }
    return -1;
}

static void handle_gatts_read(esp_gatt_if_t gatts_if, const esp_ble_gatts_cb_param_t *param)
{
    const int idx = find_attr_index(param->read.handle);
    const uint16_t conn_id = param->read.conn_id;
    esp_gatt_rsp_t rsp = {0};
    rsp.attr_value.handle = param->read.handle;
    esp_gatt_status_t status = ESP_GATT_OK;

    if (idx < 0) {
        status = ESP_GATT_INVALID_HANDLE;
    } else if (idx != IDX_VAL_VERSION && idx != IDX_VAL_PAIRING && idx != IDX_CFG_AUDIO_ACK &&
               !device_pairing_authorized(conn_id)) {
        status = ESP_GATT_INSUF_AUTHENTICATION;
    } else {
        switch (idx) {
        case IDX_VAL_PAIRING:
            rsp.attr_value.value[0] = device_pairing_required();
            rsp.attr_value.len = 1;
            break;
        case IDX_VAL_PAIRING_CFG:
            rsp.attr_value.len = (uint16_t)device_pairing_read(rsp.attr_value.value);
            break;
        case IDX_VAL_STATUS:
            encode_status(rsp.attr_value.value);
            rsp.attr_value.len = AUDIO_STATUS_SIZE;
            break;
        case IDX_VAL_VERSION: {
            const char *version = esp_app_get_description()->version;
            const size_t len = strlen(version);
            memcpy(rsp.attr_value.value, version, len);
            rsp.attr_value.len = (uint16_t)len;
            break;
        }
        case IDX_VAL_NAME:
            rsp.attr_value.len = (uint16_t)device_name_info(rsp.attr_value.value);
            break;
        case IDX_VAL_STREAM_REQ:
            rsp.attr_value.value[0] = audio_protocol_stream_requests(AUDIO_SOURCE_BLE);
            rsp.attr_value.len = 1;
            break;
        case IDX_VAL_PROFILE:
            audio_protocol_profile(rsp.attr_value.value, AUDIO_SOURCE_BLE);
            rsp.attr_value.len = AUDIO_PROFILE_SIZE;
            break;
        case IDX_CFG_AUDIO_ACK:
            rsp.attr_value.value[0] = audio_ack_cccd[0];
            rsp.attr_value.value[1] = audio_ack_cccd[1];
            rsp.attr_value.len = 2;
            break;
        case IDX_VAL_CHANNELS:
            rsp.attr_value.value[0] = AUDIO_FORMAT_CHANNELS(audio_stream_format(AUDIO_SOURCE_BLE));
            rsp.attr_value.len = 1;
            break;
        case IDX_VAL_STORE:
            audio_protocol_store_status(AUDIO_SOURCE_BLE, rsp.attr_value.value);
            rsp.attr_value.len = OFFLINE_STATUS_SIZE;
            break;
        case IDX_VAL_STORE_SEGMENTS:
            rsp.attr_value.len = (uint16_t)audio_protocol_store_segments(store_sector, rsp.attr_value.value);
            break;
#if CONFIG_IDF_TARGET_ESP32S31
        case IDX_VAL_MIC_MODE:
            rsp.attr_value.value[0] = device_mic_mode_saved();
            rsp.attr_value.len = 1;
            break;
#endif
#if CONFIG_BT_HID_DEVICE_ENABLED
        case IDX_VAL_HID:
            device_hid_status(rsp.attr_value.value);
            rsp.attr_value.len = STICKS3_HID_STATUS_SIZE;
            break;
#if CONFIG_IDF_TARGET_ESP32S31
        case IDX_VAL_HID_ROUTES:
            device_hid_read_routes(rsp.attr_value.value);
            rsp.attr_value.len = DEVICE_HID_ROUTES_SIZE;
            break;
#endif
        case IDX_VAL_HID_CONFIG: {
            const size_t cfg_len = device_hid_read_config(rsp.attr_value.value, sizeof(rsp.attr_value.value));
            if (cfg_len == 0) status = ESP_GATT_ERROR;
            else rsp.attr_value.len = (uint16_t)cfg_len;
            break;
        }
#endif
        case IDX_VAL_LIVE_STATUS:
            audio_protocol_live_status(rsp.attr_value.value);
            rsp.attr_value.len = AUDIO_LIVE_STATUS_SIZE;
            break;
        default:
            status = ESP_GATT_READ_NOT_PERMIT;
            break;
        }
    }

    if (status == ESP_GATT_OK && param->read.offset > 0) {
        if (param->read.offset >= rsp.attr_value.len) {
            rsp.attr_value.len = 0;
        } else {
            const uint16_t rem = rsp.attr_value.len - param->read.offset;
            memmove(rsp.attr_value.value, rsp.attr_value.value + param->read.offset, rem);
            rsp.attr_value.len = rem;
            rsp.attr_value.offset = param->read.offset;
        }
    }
    esp_ble_gatts_send_response(gatts_if, conn_id, param->read.trans_id, status, status == ESP_GATT_OK ? &rsp : NULL);
}

static void handle_gatts_write(esp_gatt_if_t gatts_if, const esp_ble_gatts_cb_param_t *param)
{
    const int idx = find_attr_index(param->write.handle);
    const uint16_t conn_id = param->write.conn_id;
    const uint8_t *value = param->write.value;
    const uint16_t len = param->write.len;
    esp_gatt_status_t status = ESP_GATT_OK;

    if (param->write.is_prep) {
        status = ESP_GATT_REQ_NOT_SUPPORTED;
    } else if (idx < 0) {
        status = ESP_GATT_INVALID_HANDLE;
    } else if (idx != IDX_VAL_PAIRING && idx != IDX_CFG_AUDIO_ACK && !device_pairing_authorized(conn_id)) {
        status = ESP_GATT_INSUF_AUTHENTICATION;
    } else {
        switch (idx) {
        case IDX_VAL_PAIRING:
            if (!device_pairing_pair(conn_id, value, len)) {
                status = ESP_GATT_INSUF_AUTHENTICATION;
            } else if (value[0] == DEVICE_PAIRING_AUTHENTICATE) {
                audio_stream_set_connected(AUDIO_SOURCE_BLE, true);
                audio_stream_select_source(AUDIO_SOURCE_BLE);
            }
            break;
        case IDX_VAL_PAIRING_CFG:
            if (!device_pairing_store(conn_id, value, len)) status = ESP_GATT_ERROR;
            break;
        case IDX_VAL_CONTROL: {
            stream_result_t res = STREAM_INVALID;
            if (len == 5) {
                res = audio_stream_command(AUDIO_SOURCE_BLE, value[0], audio_protocol_read32(value + 1));
            }
            last_result = res;
            if (res != STREAM_OK) status = ESP_GATT_ERROR;
            break;
        }
        case IDX_VAL_DATA: {
            stream_result_t res = STREAM_INVALID;
            if (len >= 8) {
                res = audio_stream_append(AUDIO_SOURCE_BLE, audio_protocol_read32(value),
                                          audio_protocol_read32(value + 4), value + 8, len - 8);
            }
            last_result = res;
            if (atomic_load(&audio_ack_subscribed) && !esp_timer_is_active(audio_ack_timer)) {
                esp_timer_start_once(audio_ack_timer, AUDIO_ACK_INTERVAL_US);
            }
            if (res != STREAM_OK) status = ESP_GATT_ERROR;
            break;
        }
        case IDX_VAL_NAME:
            if (len > DEVICE_SUFFIX_MAX) status = ESP_GATT_INVALID_ATTR_LEN;
            else if (!audio_protocol_rename(value, len)) status = ESP_GATT_ERROR;
            break;
        case IDX_VAL_RESTART:
            if (len != 1) status = ESP_GATT_INVALID_ATTR_LEN;
            else if (value[0] != 1) status = ESP_GATT_ERROR;
            else audio_protocol_request_restart();
            break;
        case IDX_CFG_AUDIO_ACK:
            if (len != 2) {
                status = ESP_GATT_INVALID_ATTR_LEN;
            } else {
                audio_ack_cccd[0] = value[0];
                audio_ack_cccd[1] = value[1];
                atomic_store(&audio_ack_subscribed, (value[0] & 0x01u) != 0);
            }
            break;
        case IDX_VAL_STORE:
            if (len == 0) {
                status = ESP_GATT_INVALID_ATTR_LEN;
            } else if (value[0] == OFFLINE_DATA) {
                if (len <= 5) {
                    status = ESP_GATT_INVALID_ATTR_LEN;
                } else if (audio_protocol_store_data(AUDIO_SOURCE_BLE, audio_protocol_read32(value + 1),
                                                     value + 5, len - 5) != STREAM_OK) {
                    status = ESP_GATT_ERROR;
                }
            } else {
                audio_protocol_store_command(AUDIO_SOURCE_BLE, value, len);
            }
            break;
        case IDX_VAL_STORE_SEGMENTS:
            if (len != 2) status = ESP_GATT_INVALID_ATTR_LEN;
            else store_sector = (uint16_t)(value[0] | ((uint16_t)value[1] << 8));
            break;
#if CONFIG_IDF_TARGET_ESP32S31
        case IDX_VAL_MIC_MODE:
            if (len != 1) status = ESP_GATT_INVALID_ATTR_LEN;
            else if (!device_mic_mode_store(value[0])) status = ESP_GATT_ERROR;
            break;
#endif
#if CONFIG_BT_HID_DEVICE_ENABLED
        case IDX_VAL_HID:
            if (len != 1) status = ESP_GATT_INVALID_ATTR_LEN;
            else if (!device_hid_control(value[0])) status = ESP_GATT_ERROR;
            break;
#if CONFIG_IDF_TARGET_ESP32S31
        case IDX_VAL_HID_ROUTES:
            if (len != 1 && len != 2) status = ESP_GATT_INVALID_ATTR_LEN;
            else if (!device_hid_write_route(value, len)) status = ESP_GATT_ERROR;
            break;
#endif
        case IDX_VAL_HID_CONFIG:
            if (len > HID_CONFIG_MAX_BYTES) status = ESP_GATT_INVALID_ATTR_LEN;
            else if (!device_hid_write_config(value, len)) status = ESP_GATT_ERROR;
            break;
#endif
        default:
            status = ESP_GATT_WRITE_NOT_PERMIT;
            break;
        }
    }

    if (param->write.need_rsp) {
        esp_ble_gatts_send_response(gatts_if, conn_id, param->write.trans_id, status, NULL);
    }
}

static void gatts_cb(esp_gatts_cb_event_t event, esp_gatt_if_t gatts_if, esp_ble_gatts_cb_param_t *param)
{
    switch (event) {
    case ESP_GATTS_REG_EVT: {
        ble_gatts_if = gatts_if;
        const char *name = device_identity()->bluetooth_name;
        ESP_ERROR_CHECK(esp_ble_gap_set_device_name(name));
        const uint8_t flags = ESP_BLE_ADV_FLAG_GEN_DISC |
            (device_bt_mic_enabled() ? 0 : ESP_BLE_ADV_FLAG_BREDR_NOT_SPT);
        uint8_t adv_raw[21] = {
            0x02, ESP_BLE_AD_TYPE_FLAG, flags,
            0x11, ESP_BLE_AD_TYPE_128SRV_CMPL,
        };
        memcpy(adv_raw + 5, uuid_service, sizeof(uuid_service));
        uint8_t rsp_raw[31];
        size_t name_len = strlen(name);
        if (name_len > sizeof(rsp_raw) - 2) name_len = sizeof(rsp_raw) - 2;
        rsp_raw[0] = (uint8_t)(name_len + 1);
        rsp_raw[1] = ESP_BLE_AD_TYPE_NAME_CMPL;
        memcpy(rsp_raw + 2, name, name_len);
        adv_config_done = 0x03;
        ESP_ERROR_CHECK(esp_ble_gap_config_adv_data_raw(adv_raw, sizeof(adv_raw)));
        ESP_ERROR_CHECK(esp_ble_gap_config_scan_rsp_data_raw(rsp_raw, (uint32_t)(name_len + 2)));
        ESP_ERROR_CHECK(esp_ble_gatts_create_attr_tab(gatt_db, gatts_if, IDX_COUNT, 0));
        break;
    }
    case ESP_GATTS_CREAT_ATTR_TAB_EVT:
        if (param->add_attr_tab.status == ESP_GATT_OK && param->add_attr_tab.num_handle == IDX_COUNT) {
            memcpy(attr_handles, param->add_attr_tab.handles, sizeof(attr_handles));
            ESP_ERROR_CHECK(esp_ble_gatts_start_service(attr_handles[IDX_SVC]));
        } else {
            ESP_LOGE(TAG, "create attr tab failed status=%d num=%u", param->add_attr_tab.status,
                     param->add_attr_tab.num_handle);
        }
        break;
    case ESP_GATTS_CONNECT_EVT:
        if (atomic_load(&link_connected)) {
            esp_ble_gatts_close(gatts_if, param->connect.conn_id);
            break;
        }
        ESP_LOGI(TAG, "connected conn_id=%u", param->connect.conn_id);
        memcpy(peer_bda, param->connect.remote_bda, sizeof(peer_bda));
        atomic_store(&link_conn_id, param->connect.conn_id);
        atomic_store(&link_mtu, 23);
        atomic_store(&link_step, 0);
        atomic_store(&audio_ack_subscribed, false);
        audio_ack_cccd[0] = 0;
        audio_ack_cccd[1] = 0;
        atomic_store(&link_connected, true);
        device_pairing_connect(param->connect.conn_id);
        if (device_pairing_authorized(param->connect.conn_id)) {
            audio_stream_set_connected(AUDIO_SOURCE_BLE, true);
            audio_stream_select_source(AUDIO_SOURCE_BLE);
        }
        esp_timer_stop(link_timer);
        esp_timer_start_once(link_timer, LINK_TUNING_STEP_US);
        break;
    case ESP_GATTS_DISCONNECT_EVT:
        if (!atomic_load(&link_connected) || param->disconnect.conn_id != atomic_load(&link_conn_id)) break;
        ESP_LOGI(TAG, "disconnected reason=0x%x", param->disconnect.reason);
        atomic_store(&link_connected, false);
        atomic_store(&audio_ack_subscribed, false);
        esp_timer_stop(link_timer);
        esp_timer_stop(audio_ack_timer);
        device_pairing_disconnect();
        audio_stream_set_connected(AUDIO_SOURCE_BLE, false);
        start_ble_advertising();
        break;
    case ESP_GATTS_MTU_EVT:
        if (atomic_load(&link_connected) && param->mtu.conn_id == atomic_load(&link_conn_id)) {
            atomic_store(&link_mtu, param->mtu.mtu);
            ESP_LOGI(TAG, "MTU=%u", param->mtu.mtu);
        }
        break;
    case ESP_GATTS_READ_EVT:
        handle_gatts_read(gatts_if, param);
        break;
    case ESP_GATTS_WRITE_EVT:
        handle_gatts_write(gatts_if, param);
        break;
    default:
        break;
    }
}

static esp_err_t ble_gatt_server_init(void)
{
    const esp_timer_create_args_t link_cfg = { .callback = configure_link, .name = "ble_link" };
    ESP_ERROR_CHECK(esp_timer_create(&link_cfg, &link_timer));
    const esp_timer_create_args_t ack_cfg = { .callback = notify_audio_ack, .name = "ble_ack" };
    ESP_ERROR_CHECK(esp_timer_create(&ack_cfg, &audio_ack_timer));
    if (!device_bt_mic_enabled()) {
        ESP_ERROR_CHECK(esp_bt_gap_set_scan_mode(ESP_BT_NON_CONNECTABLE, ESP_BT_NON_DISCOVERABLE));
    }
    ESP_ERROR_CHECK(esp_ble_gap_register_callback(ble_gap_cb));
    ESP_ERROR_CHECK(esp_ble_gatts_register_callback(gatts_cb));
    ESP_ERROR_CHECK(esp_ble_gatt_set_local_mtu(517));
    ESP_ERROR_CHECK(esp_ble_gatts_app_register(0));
    ESP_LOGI(TAG, "Bluedroid BLE GATT server ready: %s", device_identity()->bluetooth_name);
    return ESP_OK;
}

esp_err_t ble_audio_init(void)
{
    esp_bt_controller_config_t bt_cfg = BT_CONTROLLER_INIT_CONFIG_DEFAULT();
    ESP_ERROR_CHECK(esp_bt_controller_init(&bt_cfg));
    ESP_ERROR_CHECK(esp_bt_controller_enable(ESP_BT_MODE_BTDM));
    esp_bluedroid_config_t bluedroid_cfg = BT_BLUEDROID_INIT_CONFIG_DEFAULT();
    ESP_ERROR_CHECK(esp_bluedroid_init_with_cfg(&bluedroid_cfg));
    ESP_ERROR_CHECK(esp_bluedroid_enable());
    if (device_bt_mic_enabled()) {
        ESP_ERROR_CHECK(classic_bt_mic_init());
    }
    return ble_gatt_server_init();
}
