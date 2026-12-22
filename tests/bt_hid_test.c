#include "bt_hid.h"
#include "device_identity.h"
#include "esp_hidd_api.h"
#include "esp_sdp_api.h"
#include "freertos/semphr.h"
#include "nvs.h"
#include <assert.h>
#include <stdio.h>
#include <string.h>

static uint8_t saved_nvs_cfg[HID_CONFIG_MAX_BYTES];
static size_t saved_nvs_cfg_len;
esp_err_t nvs_open(const char *name, int mode, nvs_handle_t *handle)
{ (void)name; (void)mode; *handle = 1; return ESP_OK; }
esp_err_t nvs_get_blob(nvs_handle_t handle, const char *key, void *out, size_t *length)
{
    (void)handle; (void)key;
    if (saved_nvs_cfg_len == 0) return ESP_ERR_NVS_NOT_FOUND;
    if (out && *length >= saved_nvs_cfg_len) memcpy(out, saved_nvs_cfg, saved_nvs_cfg_len);
    *length = saved_nvs_cfg_len;
    return ESP_OK;
}
esp_err_t nvs_set_blob(nvs_handle_t handle, const char *key, const void *value, size_t length)
{
    (void)handle; (void)key;
    saved_nvs_cfg_len = length;
    memcpy(saved_nvs_cfg, value, length);
    return ESP_OK;
}
esp_err_t nvs_erase_key(nvs_handle_t handle, const char *key)
{ (void)handle; (void)key; saved_nvs_cfg_len = 0; return ESP_OK; }
esp_err_t nvs_commit(nvs_handle_t handle) { (void)handle; return ESP_OK; }

static esp_hd_cb_t callback;
static esp_sdp_cb_t sdp_callback;
static esp_bluetooth_sdp_record_t identity;
static esp_hidd_app_param_t *queued_app;
static esp_hidd_qos_param_t *queued_qos;
static unsigned registered_count, connected_count, connect_requests, report_count;
static struct { esp_hidd_report_type_t type; uint8_t value; } reports[64];
static esp_hidd_handshake_error_t handshake;
static const uint8_t peer[] = {1, 2, 3, 4, 5, 6};

SemaphoreHandle_t xSemaphoreCreateMutexStatic(StaticSemaphore_t *storage) { storage->taken = false; return storage; }
int xSemaphoreTake(SemaphoreHandle_t mutex, uint32_t timeout)
{ assert(timeout == portMAX_DELAY && !mutex->taken); mutex->taken = true; return 1; }
int xSemaphoreGive(SemaphoreHandle_t mutex) { assert(mutex->taken); mutex->taken = false; return 1; }
esp_err_t esp_bt_hid_device_register_callback(esp_hd_cb_t value) { callback = value; return ESP_OK; }
esp_err_t esp_bt_hid_device_init(void) { return ESP_OK; }
esp_err_t esp_sdp_register_callback(esp_sdp_cb_t value) { sdp_callback = value; return ESP_OK; }
esp_err_t esp_sdp_init(void) { return ESP_OK; }
esp_err_t esp_sdp_create_record(esp_bluetooth_sdp_record_t *record) { identity = *record; return ESP_OK; }
esp_err_t esp_bt_hid_device_register_app(esp_hidd_app_param_t *app, esp_hidd_qos_param_t *in, esp_hidd_qos_param_t *out)
{ assert(in == out); queued_app = app; queued_qos = in; return ESP_OK; }
esp_err_t esp_bt_hid_device_connect(esp_bd_addr_t value)
{ assert(memcmp(value, peer, sizeof(peer)) == 0); connect_requests++; return ESP_OK; }
esp_err_t esp_bt_hid_device_send_report(esp_hidd_report_type_t type, uint8_t id, uint16_t size, uint8_t *value)
{
    assert(id == 3 && size == 1 && report_count < 64);
    reports[report_count].type = type;
    reports[report_count++].value = *value;
    return ESP_OK;
}
esp_err_t esp_bt_hid_device_report_error(esp_hidd_handshake_error_t error) { handshake = error; return ESP_OK; }
static void registered(void) { registered_count++; }
static void connected(const uint8_t *value) { assert(memcmp(value, peer, sizeof(peer)) == 0); connected_count++; }
static void emit(esp_hidd_cb_event_t event, esp_hidd_cb_param_t param) { callback(event, &param); }
static void complete(void)
{
    emit(ESP_HIDD_SEND_REPORT_EVT, (esp_hidd_cb_param_t){.send_report = {
        .status = ESP_HIDD_SUCCESS, .report_type = ESP_HIDD_REPORT_TYPE_INPUT, .report_id = 3}});
}
static void host_leds(uint8_t value)
{
    emit(ESP_HIDD_INTR_DATA_EVT, (esp_hidd_cb_param_t){.intr_data = {.report_id = 3, .len = 1, .data = &value}});
}
static void open_connection(void)
{
    esp_hidd_cb_param_t param = {.open = {.status = ESP_HIDD_SUCCESS, .conn_status = ESP_HIDD_CONN_STATE_CONNECTED}};
    memcpy(param.open.bd_addr, peer, sizeof(peer));
    emit(ESP_HIDD_OPEN_EVT, param);
}

int main(int argc, char **argv)
{
    const bool identity_first = argc == 2 && strcmp(argv[1], "identity-first") == 0;
    const bool identity_failed = argc == 2 && strcmp(argv[1], "identity-failed") == 0;
    assert(bt_hid_init(registered, connected) == ESP_OK);
    uint8_t status[8];
    bt_hid_status(status);
    assert(status[0] == 1 && status[1] == 0 && status[3] == 3);
    assert(!bt_hid_control(1));
    bt_hid_connect(peer);
    assert(connect_requests == 0);
    esp_sdp_cb_param_t sdp_param = {.init.status = ESP_SDP_SUCCESS};
    sdp_callback(ESP_SDP_INIT_EVT, &sdp_param);
    assert(identity.hdr.type == ESP_SDP_TYPE_DIP_SERVER);
    assert(identity.dip.vendor == DEVICE_USB_VENDOR_ID && identity.dip.product == DEVICE_USB_PRODUCT_ID);
    assert(identity.dip.vendor_id_source == ESP_SDP_VENDOR_ID_SRC_USB && identity.dip.primary_record);
    sdp_param = (esp_sdp_cb_param_t){.create_record = {.status = ESP_SDP_SUCCESS, .record_handle = 1}};
    if (identity_first) {
        sdp_callback(ESP_SDP_CREATE_RECORD_COMP_EVT, &sdp_param);
        assert(!bt_hid_registered() && registered_count == 0);
    }
    emit(ESP_HIDD_INIT_EVT, (esp_hidd_cb_param_t){.init.status = ESP_HIDD_SUCCESS});
    // Registration arguments must outlive the callback that queued them.
    assert(strcmp(queued_app->name, "MicBridge Telephony") == 0 && queued_qos->service_type == 0);
    assert(queued_app->desc_list_len == 49 && queued_app->desc_list[1] == 0x0b && queued_app->desc_list[7] == 3);
    assert(memcmp(queued_app->desc_list + 20, (uint8_t[]){0x09, 0x2f, 0x81, 0x06}, 4) == 0);
    emit(ESP_HIDD_REGISTER_APP_EVT, (esp_hidd_cb_param_t){.register_app.status = ESP_HIDD_SUCCESS});
    if (!identity_first) {
        assert(!bt_hid_registered() && registered_count == 0);
        if (identity_failed) sdp_param.create_record.status = ESP_SDP_FAILURE;
        sdp_callback(ESP_SDP_CREATE_RECORD_COMP_EVT, &sdp_param);
        if (identity_failed) {
            assert(!bt_hid_registered() && registered_count == 0);
            bt_hid_connect(peer);
            assert(connect_requests == 0);
            puts("bt_hid: failed Device ID registration does not publish readiness");
            return 0;
        }
    }
    assert(bt_hid_registered() && registered_count == 1);
    bt_hid_connect(peer);
    bt_hid_connect(peer);
    assert(connect_requests == 1);
    emit(ESP_HIDD_OPEN_EVT, (esp_hidd_cb_param_t){.open = {
        .status = ESP_HIDD_ERROR, .conn_status = ESP_HIDD_CONN_STATE_DISCONNECTED}});
    assert(connected_count == 0);
    bt_hid_connect(peer);
    assert(connect_requests == 2);
    open_connection();
    assert(connected_count == 1);
    bt_hid_status(status);
    assert(status[1] == 1 && status[2] == 0);
#if CONFIG_IDF_TARGET_ESP32S31
    uint8_t led_report = 0xff;
    assert(!bt_hid_read_led_report(&led_report));
    emit(ESP_HIDD_SET_REPORT_EVT, (esp_hidd_cb_param_t){.set_report = {
        .report_type = ESP_HIDD_REPORT_TYPE_OUTPUT, .report_id = 2, .len = 1, .data = &led_report}});
    assert(!bt_hid_read_led_report(&led_report));
    host_leds(0);
    assert(bt_hid_read_led_report(&led_report) && led_report == 0);
#endif
    assert(!bt_hid_control(0) && !bt_hid_control(4) && !bt_hid_control(2));

    assert(bt_hid_control(1));
    assert(report_count == 1 && reports[0].type == ESP_HIDD_REPORT_TYPE_INTRDATA && reports[0].value == 2);
    complete();
    assert(report_count == 2 && reports[1].value == 0);
    complete();
    host_leds(1);
    assert(bt_hid_control(9) && reports[2].value == 0); // Abs HookSwitch writes 0 directly.
    complete();
    assert(bt_hid_control(2) && reports[3].value == 1);
    complete();
    assert(report_count == 4); // Hook Switch stays asserted after Answer.
    host_leds(6);
    bt_hid_status(status);
    assert(status[2] == 6);
    assert(bt_hid_control(3) && reports[4].value == 5); // Drop works in call while preserving Hook Switch.
    complete();
    assert(reports[5].value == 1);
    complete();
    assert(bt_hid_control(1) && reports[6].value == 3);
    complete();
    assert(reports[7].value == 1);
    complete();
    assert(bt_hid_control(9) && reports[8].value == 0); // On-hook transitions Hook Switch 1 -> 0.
    complete();
    assert(report_count == 9);
    host_leds(0);
    assert(report_count == 9);
    assert(!bt_hid_control(3));
    host_leds(1);
    assert(bt_hid_control(3) && reports[9].value == 4);
    complete();
    assert(reports[10].value == 0);
    complete();

    const unsigned before = report_count;
    emit(ESP_HIDD_GET_REPORT_EVT, (esp_hidd_cb_param_t){.get_report = {
        .report_type = ESP_HIDD_REPORT_TYPE_INPUT, .report_id = 3}});
    assert(reports[before].type == ESP_HIDD_REPORT_TYPE_INPUT && reports[before].value == 0);
    assert(bt_hid_control(1) && report_count == before + 1);
    emit(ESP_HIDD_GET_REPORT_EVT, (esp_hidd_cb_param_t){.get_report = {
        .report_type = ESP_HIDD_REPORT_TYPE_INPUT, .report_id = 3}});
    assert(handshake == ESP_HID_PAR_HANDSHAKE_RSP_NOT_READY);
    complete();
    assert(report_count == before + 2 && reports[before + 1].value == 2);
    complete();
    assert(reports[before + 2].value == 0);
    complete();
    uint8_t mute = 4;
    emit(ESP_HIDD_SET_REPORT_EVT, (esp_hidd_cb_param_t){.set_report = {
        .report_type = ESP_HIDD_REPORT_TYPE_OUTPUT, .report_id = 3, .len = 1, .data = &mute}});
    assert(handshake == ESP_HID_PAR_HANDSHAKE_RSP_SUCCESS);
    bt_hid_status(status);
    assert(status[2] == 4);
    emit(ESP_HIDD_SET_REPORT_EVT, (esp_hidd_cb_param_t){.set_report = {
        .report_type = ESP_HIDD_REPORT_TYPE_OUTPUT, .report_id = 2, .len = 1, .data = &mute}});
    assert(handshake == ESP_HID_PAR_HANDSHAKE_RSP_ERR_INVALID_PARAM);

    assert(bt_hid_control(1));
    emit(ESP_HIDD_SEND_REPORT_EVT, (esp_hidd_cb_param_t){.send_report.status = ESP_HIDD_NO_CONNECTION});
    assert(reports[report_count - 1].value == 0); // Failed presses resynchronize without another mute pulse.
    complete();
    assert(bt_hid_control(1));
    emit(ESP_HIDD_CLOSE_EVT, (esp_hidd_cb_param_t){0});
    const unsigned disconnected_reports = report_count;
    complete();
    bt_hid_status(status);
    assert(status[1] == 0 && status[2] == 0 && !bt_hid_control(1));
    open_connection();
    bt_hid_status(status);
    assert(status[1] == 1 && status[2] == 0 && report_count == disconnected_reports);
#if CONFIG_IDF_TARGET_ESP32S31
    assert(!bt_hid_read_led_report(&led_report));
#endif
    emit(ESP_HIDD_SET_PROTOCOL_EVT, (esp_hidd_cb_param_t){.set_protocol.protocol_mode = ESP_HIDD_BOOT_MODE});
    bt_hid_status(status);
    assert(status[1] == 0 && !bt_hid_control(1));
    emit(ESP_HIDD_SET_PROTOCOL_EVT, (esp_hidd_cb_param_t){.set_protocol.protocol_mode = ESP_HIDD_REPORT_MODE});
    assert(bt_hid_control(1));
    complete();
    complete();
    emit(ESP_HIDD_VC_UNPLUG_EVT, (esp_hidd_cb_param_t){0});
    bt_hid_status(status);
    assert(status[1] == 0);
    puts("bt_hid: Device ID, registration order/lifetime, normalized callbacks, call controls, host LEDs, failure, and reconnect passed");
}
