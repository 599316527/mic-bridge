#include "bt_hid.h"

#include <stdatomic.h>
#include <string.h>

#include "device_identity.h"
#include "esp_hidd_api.h"
#include "esp_log.h"
#include "esp_sdp_api.h"
#include "freertos/FreeRTOS.h"
#include "freertos/semphr.h"
#include "telephony_hid.h"

static const char *TAG = "bt_hid";
static uint8_t report_descriptor[] = {TELEPHONY_HID_DESCRIPTOR(true)};
// Bluedroid keeps these pointers until registration runs and copies 50 bytes per string.
static const char service_name[50] = "MicBridge Telephony";
static const char service_description[50] = "Microphone call controls";
static const char service_provider[50] = "MicBridge";
static esp_hidd_app_param_t app = {.name = service_name, .description = service_description,
    .provider = service_provider, .subclass = ESP_HID_CLASS_UNKNOWN,
    .desc_list = report_descriptor, .desc_list_len = sizeof(report_descriptor)};
static esp_hidd_qos_param_t qos;
static esp_bluetooth_sdp_record_t device_id = {.dip = {
    .hdr.type = ESP_SDP_TYPE_DIP_SERVER,
    .vendor = DEVICE_USB_VENDOR_ID,
    .vendor_id_source = ESP_SDP_VENDOR_ID_SRC_USB,
    .product = DEVICE_USB_PRODUCT_ID,
    .version = 0x0100,
    .primary_record = true,
}};
static atomic_bool registered, connected;
static bool hid_registered, identity_registered;
static bool connecting, report_busy, input_in_flight, report_mode = true;
static esp_hidd_report_type_t report_type_in_flight;
static StaticSemaphore_t mutex_storage;
static SemaphoreHandle_t mutex;
#if CONFIG_IDF_TARGET_ESP32S31
static bool led_report_received;
#endif
static void (*on_registered)(void);
static void (*on_connected)(const uint8_t *peer);

static bool input_ready(void) { return atomic_load(&connected) && report_mode && !report_busy; }

static bool send_input(uint8_t report)
{
    const esp_err_t result = esp_bt_hid_device_send_report(ESP_HIDD_REPORT_TYPE_INTRDATA,
        STICKS3_HID_REPORT_ID, sizeof(report), &report);
    if (result != ESP_OK) {
        ESP_LOGW(TAG, "Send input report failed: %s", esp_err_to_name(result));
        return false;
    }
    report_busy = true;
    input_in_flight = true;
    // Bluedroid normalizes interrupt reports to INPUT in SEND_REPORT events.
    report_type_in_flight = ESP_HIDD_REPORT_TYPE_INPUT;
    return true;
}

static void call_action_sent(sticks3_hid_action_t action) { (void)action; }
static telephony_hid_t input = {.ready = input_ready, .send = send_input, .sent = call_action_sent};

#if CONFIG_IDF_TARGET_ESP32S31
bool bt_hid_read_led_report(uint8_t *value)
{
    if (!atomic_load(&connected)) return false;
    xSemaphoreTake(mutex, portMAX_DELAY);
    const bool received = atomic_load(&connected) && report_mode && led_report_received;
    if (received) *value = input.leds;
    xSemaphoreGive(mutex);
    return received;
}
#endif

bool bt_hid_registered(void) { return atomic_load(&registered); }

void bt_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
    memset(value, 0, STICKS3_HID_STATUS_SIZE);
    value[0] = 1;
    value[3] = STICKS3_HID_REPORT_ID;
    value[4] = DEVICE_USB_VENDOR_ID & 0xff;
    value[5] = DEVICE_USB_VENDOR_ID >> 8;
    value[6] = DEVICE_USB_PRODUCT_ID & 0xff;
    value[7] = DEVICE_USB_PRODUCT_ID >> 8;
    if (!atomic_load(&connected)) return;
    xSemaphoreTake(mutex, portMAX_DELAY);
    value[1] = atomic_load(&connected) && report_mode ? 1 : 0;
    value[2] = input.leds;
    xSemaphoreGive(mutex);
}

bool bt_hid_control(uint8_t action)
{
    if (!atomic_load(&connected)) return false;
    xSemaphoreTake(mutex, portMAX_DELAY);
    const bool accepted = atomic_load(&connected) && report_mode && telephony_hid_can_control(&input, action);
    if (accepted) telephony_hid_action(&input, (sticks3_hid_action_t)action);
    xSemaphoreGive(mutex);
    return accepted;
}

void bt_hid_connect(const uint8_t *peer)
{
    if (!bt_hid_registered() || connecting || atomic_load(&connected)) return;
    esp_bd_addr_t address;
    memcpy(address, peer, sizeof(address));
    const esp_err_t result = esp_bt_hid_device_connect(address);
    if (result == ESP_OK) connecting = true;
    else ESP_LOGW(TAG, "Connect request failed: %s", esp_err_to_name(result));
}

static bool set_leds(uint8_t id, const uint8_t *data, uint16_t size)
{
    if (id != STICKS3_HID_REPORT_ID || size != 1) return false;
    telephony_hid_set_leds(&input, data[0]);
#if CONFIG_IDF_TARGET_ESP32S31
    led_report_received = atomic_load(&connected);
#endif
    return true;
}

static void publish_registered(void)
{
    if (!hid_registered || !identity_registered) return;
    atomic_store(&registered, true);
    on_registered();
}

static void sdp_callback(esp_sdp_cb_event_t event, esp_sdp_cb_param_t *param)
{
    if (event == ESP_SDP_INIT_EVT) {
        if (param->init.status != ESP_SDP_SUCCESS) {
            ESP_LOGE(TAG, "SDP initialization failed: %d", param->init.status);
            return;
        }
        ESP_ERROR_CHECK(esp_sdp_create_record(&device_id));
    } else if (event == ESP_SDP_CREATE_RECORD_COMP_EVT) {
        identity_registered = param->create_record.status == ESP_SDP_SUCCESS;
        if (!identity_registered) {
            ESP_LOGE(TAG, "Device ID registration failed: %d", param->create_record.status);
            return;
        }
        ESP_LOGI(TAG, "Bluetooth Device ID: VID=%04X PID=%04X (USB vendor ID source)",
                 DEVICE_USB_VENDOR_ID, DEVICE_USB_PRODUCT_ID);
        publish_registered();
    }
}

static void hid_callback(esp_hidd_cb_event_t event, esp_hidd_cb_param_t *param)
{
    if (event == ESP_HIDD_INIT_EVT) {
        if (param->init.status != ESP_HIDD_SUCCESS) {
            ESP_LOGE(TAG, "Profile initialization failed: %d", param->init.status);
            return;
        }
        ESP_ERROR_CHECK(esp_bt_hid_device_register_app(&app, &qos, &qos));
        return;
    }
    if (event == ESP_HIDD_REGISTER_APP_EVT) {
        hid_registered = param->register_app.status == ESP_HIDD_SUCCESS;
        if (hid_registered) publish_registered();
        else ESP_LOGE(TAG, "Profile registration failed: %d", param->register_app.status);
        return;
    }
    xSemaphoreTake(mutex, portMAX_DELAY);
    switch (event) {
    case ESP_HIDD_OPEN_EVT:
        connecting = param->open.status == ESP_HIDD_SUCCESS && param->open.conn_status == ESP_HIDD_CONN_STATE_CONNECTING;
        if (param->open.status == ESP_HIDD_SUCCESS && param->open.conn_status == ESP_HIDD_CONN_STATE_CONNECTED) {
            telephony_hid_reset(&input);
#if CONFIG_IDF_TARGET_ESP32S31
            led_report_received = false;
#endif
            report_busy = false;
            report_mode = true;
            atomic_store(&connected, true);
            ESP_LOGI(TAG, "Classic Bluetooth HID connected");
        }
        break;
    case ESP_HIDD_CLOSE_EVT:
    case ESP_HIDD_VC_UNPLUG_EVT:
        atomic_store(&connected, false);
        connecting = false;
        report_busy = false;
        telephony_hid_reset(&input);
#if CONFIG_IDF_TARGET_ESP32S31
        led_report_received = false;
#endif
        ESP_LOGI(TAG, "Classic Bluetooth HID disconnected");
        break;
    case ESP_HIDD_SEND_REPORT_EVT:
        if (!report_busy) break;
        if (param->send_report.status == ESP_HIDD_SUCCESS &&
            (param->send_report.report_id != STICKS3_HID_REPORT_ID ||
             param->send_report.report_type != report_type_in_flight)) break;
        report_busy = false;
        if (param->send_report.status != ESP_HIDD_SUCCESS) {
            ESP_LOGW(TAG, "Report failed: %d", param->send_report.status);
        }
        if (input_in_flight) {
            if (param->send_report.status == ESP_HIDD_SUCCESS) telephony_hid_complete(&input);
            else {
                telephony_hid_failed(&input);
            }
        } else telephony_hid_service(&input);
        break;
    case ESP_HIDD_GET_REPORT_EVT: {
        const esp_hidd_report_type_t type = param->get_report.report_type;
        if (param->get_report.report_id != STICKS3_HID_REPORT_ID ||
            (type != ESP_HIDD_REPORT_TYPE_INPUT && type != ESP_HIDD_REPORT_TYPE_OUTPUT)) {
            ESP_ERROR_CHECK(esp_bt_hid_device_report_error(ESP_HID_PAR_HANDSHAKE_RSP_ERR_INVALID_REP_ID));
            break;
        }
        if (report_busy) {
            ESP_ERROR_CHECK(esp_bt_hid_device_report_error(ESP_HID_PAR_HANDSHAKE_RSP_NOT_READY));
            break;
        }
        uint8_t report = type == ESP_HIDD_REPORT_TYPE_INPUT ? telephony_hid_baseline(&input) : input.leds;
        ESP_ERROR_CHECK(esp_bt_hid_device_send_report(type, STICKS3_HID_REPORT_ID, sizeof(report), &report));
        report_busy = true;
        input_in_flight = false;
        report_type_in_flight = type;
        break;
    }
    case ESP_HIDD_SET_REPORT_EVT:
        ESP_ERROR_CHECK(esp_bt_hid_device_report_error(
            param->set_report.report_type == ESP_HIDD_REPORT_TYPE_OUTPUT &&
            set_leds(param->set_report.report_id, param->set_report.data, param->set_report.len)
            ? ESP_HID_PAR_HANDSHAKE_RSP_SUCCESS : ESP_HID_PAR_HANDSHAKE_RSP_ERR_INVALID_PARAM));
        break;
    case ESP_HIDD_INTR_DATA_EVT:
        set_leds(param->intr_data.report_id, param->intr_data.data, param->intr_data.len);
        break;
    case ESP_HIDD_SET_PROTOCOL_EVT:
        // Bluedroid acknowledges SET_PROTOCOL itself; Telephony has no boot reports.
        report_mode = param->set_protocol.protocol_mode == ESP_HIDD_REPORT_MODE;
        if (report_mode) telephony_hid_service(&input);
        else ESP_LOGW(TAG, "Host selected unsupported HID boot protocol");
        break;
    default:
        break;
    }
    xSemaphoreGive(mutex);
    if (event == ESP_HIDD_OPEN_EVT && param->open.status == ESP_HIDD_SUCCESS &&
        param->open.conn_status == ESP_HIDD_CONN_STATE_CONNECTED) on_connected(param->open.bd_addr);
}

esp_err_t bt_hid_init(void (*ready_callback)(void), void (*connected_callback)(const uint8_t *peer))
{
    mutex = xSemaphoreCreateMutexStatic(&mutex_storage);
    on_registered = ready_callback;
    on_connected = connected_callback;
    ESP_ERROR_CHECK(esp_sdp_register_callback(sdp_callback));
    ESP_ERROR_CHECK(esp_sdp_init());
    ESP_ERROR_CHECK(esp_bt_hid_device_register_callback(hid_callback));
    return esp_bt_hid_device_init();
}
