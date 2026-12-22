#include "sticks3_hid.h"
#include "device_identity.h"
#include "device_hid.h"
#include "hid_config.h"
#include "telephony_hid.h"
#ifdef MICBRIDGE_RP2040
#include "name_storage.h"
#else
#include "nvs.h"
#endif
#include "tusb.h"
#include <assert.h>
#include <stdio.h>
#include <string.h>

static bool mounted = true, suspended, ready = true;
static struct { uint8_t id; uint8_t len; uint8_t data[HID_REPORT_MAX_BYTES]; } reports[64];
static unsigned report_count;
static unsigned profile_changes;

#if CONFIG_IDF_TARGET_ESP32S31
static uint8_t mic_mode = DEVICE_MIC_MODE_USB;
uint8_t device_mic_mode_active(void) { return mic_mode; }

static bool bt_ready, bt_report_received, usb_bus_active = true;
bool bt_hid_read_led_report(uint8_t *value)
{
    if (!bt_ready || !bt_report_received) return false;
    *value = STICKS3_HID_LED_MUTE;
    return true;
}
static unsigned bt_reports;
bool usb_microphone_bus_active(void) { return usb_bus_active; }
void bt_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
    const uint8_t status[] = {1, bt_ready, STICKS3_HID_LED_MUTE, 3, DEVICE_USB_VENDOR_ID & 0xff, DEVICE_USB_VENDOR_ID >> 8,
        DEVICE_USB_PRODUCT_ID & 0xff, DEVICE_USB_PRODUCT_ID >> 8};
    memcpy(value, status, sizeof(status));
}
bool bt_hid_control(uint8_t action)
{
    if (!bt_ready || action != STICKS3_HID_TOGGLE_MUTE) return false;
    bt_reports++;
    return true;
}
#endif

static uint8_t saved_cfg[HID_CONFIG_MAX_BYTES];
static size_t saved_cfg_len;

#ifdef MICBRIDGE_RP2040
size_t pico_hid_config_load(uint8_t *out, size_t max_len)
{
    if (saved_cfg_len == 0 || saved_cfg_len > max_len) return 0;
    if (out) memcpy(out, saved_cfg, saved_cfg_len);
    return saved_cfg_len;
}
bool pico_hid_config_store(const uint8_t *data, size_t len)
{
    if (len > sizeof(saved_cfg)) return false;
    saved_cfg_len = len;
    if (len && data) memcpy(saved_cfg, data, len);
    return true;
}
#else
esp_err_t nvs_open(const char *name, int mode, nvs_handle_t *handle)
{ (void)name; (void)mode; *handle = 1; return ESP_OK; }
esp_err_t nvs_get_u8(nvs_handle_t handle, const char *key, uint8_t *value)
{ (void)handle; (void)key; (void)value; return ESP_ERR_NVS_NOT_FOUND; }
esp_err_t nvs_set_u8(nvs_handle_t handle, const char *key, uint8_t value)
{ (void)handle; (void)key; (void)value; return ESP_OK; }
esp_err_t nvs_get_blob(nvs_handle_t handle, const char *key, void *out, size_t *length)
{
    (void)handle; (void)key;
    if (saved_cfg_len == 0) return ESP_ERR_NVS_NOT_FOUND;
    if (out && *length >= saved_cfg_len) memcpy(out, saved_cfg, saved_cfg_len);
    *length = saved_cfg_len;
    return ESP_OK;
}
esp_err_t nvs_set_blob(nvs_handle_t handle, const char *key, const void *value, size_t length)
{
    (void)handle; (void)key;
    if (length > sizeof(saved_cfg)) return 2;
    saved_cfg_len = length;
    memcpy(saved_cfg, value, length);
    return ESP_OK;
}
esp_err_t nvs_erase_key(nvs_handle_t handle, const char *key)
{
    (void)handle; (void)key;
    saved_cfg_len = 0;
    return ESP_OK;
}
esp_err_t nvs_commit(nvs_handle_t handle) { (void)handle; return ESP_OK; }
#endif

void usb_microphone_schedule_profile(void) { profile_changes++; }
bool tud_mounted(void) { return mounted; }
bool tud_suspended(void) { return suspended; }
bool tud_hid_ready(void) { return ready; }
bool tud_hid_report(uint8_t id, const void *value, uint16_t length)
{
    assert(length >= 1 && length <= HID_REPORT_MAX_BYTES && ready && report_count < 64);
    reports[report_count].id = id;
    reports[report_count].len = (uint8_t)length;
    memcpy(reports[report_count].data, value, length);
    report_count++;
    ready = false;
    return true;
}
void usbd_defer_func(void (*callback)(void *), void *arg, bool in_isr)
{ assert(!in_isr); callback(arg); }

static void complete(void)
{
    ready = true;
    tud_hid_report_complete_cb(0, NULL, 0);
}
static void host_leds_id(uint8_t id, uint8_t value)
{
    tud_hid_set_report_cb(0, id, HID_REPORT_TYPE_OUTPUT, &value, 1);
}
static void host_leds(uint8_t value)
{
    host_leds_id(3, value);
}
static void reset(void)
{
    sticks3_hid_reset();
    report_count = 0;
    ready = true;
}

int main(void)
{
    const uint8_t relative_descriptor[] = {TELEPHONY_HID_DESCRIPTOR(true)};
    // Default config must compile to the exact 49-byte standard Telephony descriptor.
    hid_config_t def_cfg;
    hid_config_default(&def_cfg);
    uint8_t built[HID_DESCRIPTOR_MAX_BYTES];
    size_t built_len = hid_config_build_descriptor(&def_cfg, built, sizeof(built));
    assert(built_len == sizeof(relative_descriptor));
    assert(memcmp(built, relative_descriptor, sizeof(relative_descriptor)) == 0);

    hid_config_t abs_cfg = def_cfg;
    abs_cfg.fields[1].flags = 0x02; // Phone Mute Abs -> all 3 input bits share page 0x0b & flags 0x02
    built_len = hid_config_build_descriptor(&abs_cfg, built, sizeof(built));
    const uint8_t expected_abs[] = {
        0x05, 0x0b, 0x09, 0x01, 0xa1, 0x01, 0x85, 0x03,
        0x15, 0x00, 0x25, 0x01, 0x75, 0x01,
        0x09, 0x20, 0x09, 0x2f, 0x09, 0x26, 0x95, 0x03, 0x81, 0x02,
        0x95, 0x05, 0x81, 0x01,
        0x05, 0x08, 0x09, 0x18, 0x09, 0x17, 0x09, 0x09, 0x95, 0x03, 0x91, 0x02,
        0x95, 0x05, 0x91, 0x01, 0xc0,
    };
    assert(built_len == sizeof(expected_abs));
    assert(memcmp(built, expected_abs, sizeof(expected_abs)) == 0);

    sticks3_hid_init();
    assert(!sticks3_hid_is_custom());
    uint16_t desc_len = 0;
    const uint8_t *desc = sticks3_hid_report_descriptor(&desc_len);
    assert(desc_len == sizeof(relative_descriptor) && memcmp(desc, relative_descriptor, desc_len) == 0);
    assert(sticks3_hid_descriptor_bcd_offset() == 2);

    uint8_t status[STICKS3_HID_STATUS_SIZE];
    sticks3_hid_status(status);
    const uint8_t expected[] = {1, 1, 0, 3, DEVICE_USB_VENDOR_ID & 0xff, DEVICE_USB_VENDOR_ID >> 8,
        DEVICE_USB_PRODUCT_ID & 0xff, DEVICE_USB_PRODUCT_ID >> 8};
    assert(memcmp(status, expected, sizeof(expected)) == 0);
    assert(!sticks3_hid_control(0) && !sticks3_hid_control(10));
    assert(!sticks3_hid_control(STICKS3_HID_ANSWER));
    assert(!sticks3_hid_control(STICKS3_HID_HANGUP));
    assert(!sticks3_hid_control(STICKS3_HID_BUTTON1));

    const uint8_t wrong_id[] = {2, 7};
    tud_hid_set_report_cb(0, 0, HID_REPORT_TYPE_OUTPUT, wrong_id, 2);
    assert(sticks3_hid_leds() == 0);
#if CONFIG_IDF_TARGET_ESP32S31
    uint8_t led_report = 0xff;
    assert(!device_hid_read_led_report(&led_report));
    host_leds(0);
    assert(device_hid_read_led_report(&led_report) && led_report == 0);
#endif
    const uint8_t ring[] = {3, STICKS3_HID_LED_RING};
    tud_hid_set_report_cb(0, 0, HID_REPORT_TYPE_OUTPUT, ring, 2);
    assert(sticks3_hid_leds() == STICKS3_HID_LED_RING);
    assert(sticks3_hid_control(STICKS3_HID_ANSWER));
    assert(report_count == 1 && reports[0].id == 3 && reports[0].data[0] == 1);
    complete();
    assert(report_count == 1);
    assert(sticks3_hid_take_sent_call_action() == STICKS3_HID_ANSWER);
    host_leds(STICKS3_HID_LED_OFF_HOOK);
    assert(sticks3_hid_leds() == STICKS3_HID_LED_OFF_HOOK);
    assert(sticks3_hid_control(STICKS3_HID_REJECT));
    assert(reports[1].data[0] == 5); // Drop pulse in call preserves Hook Switch.
    complete();
    assert(reports[2].data[0] == 1);
    complete();
    assert(sticks3_hid_take_sent_call_action() == STICKS3_HID_REJECT);
    assert(sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(reports[3].data[0] == 3); // Mute pulse preserves Hook Switch.
    complete();
    assert(reports[4].data[0] == 1);
    complete();
    host_leds(STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE);
    sticks3_hid_status(status);
    assert(status[2] == 6);
    host_leds(0);
    assert(reports[5].data[0] == 0); // Host ending the call releases Hook Switch.
    complete();
    assert(!sticks3_hid_control(STICKS3_HID_REJECT)); // Drop requires Ring or Off-Hook.

    // Absolute HookSwitch: on-hook always writes 0 directly (never synthesizes a fake 1).
    reset();
    assert(sticks3_hid_control(STICKS3_HID_ON_HOOK));
    assert(report_count == 1 && reports[0].data[0] == 0);
    complete();
    host_leds(STICKS3_HID_LED_RING);
    assert(sticks3_hid_control(STICKS3_HID_ON_HOOK));
    assert(report_count == 2 && reports[1].data[0] == 0);
    complete();
    assert(sticks3_hid_control(STICKS3_HID_ANSWER));
    assert(report_count == 3 && reports[2].data[0] == 1);
    complete();
    host_leds(STICKS3_HID_LED_OFF_HOOK);
    assert(sticks3_hid_control(STICKS3_HID_ON_HOOK));
    assert(report_count == 4 && reports[3].data[0] == 0); // Real 1 -> 0 transition.
    complete();
    assert(report_count == 4); // Already at baseline 0; no extra report.
    // Still Off-Hook with hook_active == false: Abs HookSwitch sends 0, never a fake 1.
    assert(sticks3_hid_control(STICKS3_HID_ON_HOOK));
    assert(report_count == 5 && reports[4].data[0] == 0);
    complete();
    // Also works right after answer even before host asserts Off-Hook LED.
    reset();
    host_leds(STICKS3_HID_LED_RING);
    assert(sticks3_hid_control(STICKS3_HID_ANSWER));
    complete();
    assert(sticks3_hid_control(STICKS3_HID_ON_HOOK));
    assert(report_count == 2 && reports[1].data[0] == 0);
    complete();

    // Relative HookSwitch: on-hook requires hook_active or Off-Hook and emits a 1 -> 0 pulse.
    reset();
    hid_config_t rel_hook_cfg = def_cfg;
    rel_hook_cfg.fields[0].flags = 0x06;
    uint8_t rel_encoded[HID_CONFIG_MAX_BYTES];
    size_t rel_enc_len = hid_config_encode(&rel_hook_cfg, rel_encoded, sizeof(rel_encoded));
    assert(rel_enc_len > 0 && sticks3_hid_write_config(rel_encoded, rel_enc_len));
    sticks3_hid_apply_config();
    assert(!sticks3_hid_control(STICKS3_HID_ON_HOOK));
    host_leds(STICKS3_HID_LED_RING);
    assert(!sticks3_hid_control(STICKS3_HID_ON_HOOK));
    host_leds(STICKS3_HID_LED_OFF_HOOK);
    assert(sticks3_hid_control(STICKS3_HID_ON_HOOK));
    assert(report_count == 1 && reports[0].data[0] == 1);
    complete();
    assert(report_count == 2 && reports[1].data[0] == 0);
    complete();
    assert(sticks3_hid_write_config(NULL, 0));
    sticks3_hid_apply_config();
    profile_changes = 0;

    reset();
    host_leds(STICKS3_HID_LED_RING);
    assert(sticks3_hid_control(STICKS3_HID_REJECT));
    assert(reports[0].data[0] == 4 && sticks3_hid_leds() == STICKS3_HID_LED_RING);
    complete();
    assert(reports[1].data[0] == 0);
    complete();
    assert(sticks3_hid_take_sent_call_action() == STICKS3_HID_REJECT);

    // Apply Phone Mute Abs config via hid_config wire format.
    reset();
    uint8_t encoded[HID_CONFIG_MAX_BYTES];
    size_t enc_len = hid_config_encode(&abs_cfg, encoded, sizeof(encoded));
    assert(enc_len > 0);
    assert(sticks3_hid_write_config(encoded, enc_len) && profile_changes == 1);
    assert(sticks3_hid_config_pending() && sticks3_hid_is_custom());
    sticks3_hid_apply_config();
    assert(!sticks3_hid_config_pending());
    assert(sticks3_hid_descriptor_bcd_offset() >= 3);
    assert(sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(reports[0].data[0] == 2);
    host_leds(0); // An intervening host LED update must not change the release target.
    complete();
    assert(reports[1].data[0] == 2);
    complete();
    host_leds(STICKS3_HID_LED_MUTE);
    assert(sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(reports[2].data[0] == 0);
    complete();
    assert(reports[3].data[0] == 0);
    complete();

    // Custom Vendor 0xFF00 + padding bits + Hangup (Programmable Button) + Button1 + separate Output report ID.
    reset();
    hid_config_t custom = {0};
    custom.collection_count = 1;
    custom.collections[0] = (hid_collection_def_t){.usage_page = 0xff00, .usage = 0x01};
    custom.report_count = 2;
    custom.reports[0] = (hid_report_def_t){.collection_idx = 0, .report_id = 5, .direction = HID_DIR_INPUT, .bit_count = 10};
    custom.reports[1] = (hid_report_def_t){.collection_idx = 0, .report_id = 6, .direction = HID_DIR_OUTPUT, .bit_count = 5};
    custom.field_count = 8;
    custom.fields[0] = (hid_field_def_t){.report_idx = 0, .bit_offset = 0, .semantic = HID_SEM_MUTE, .flags = 0x06, .usage_page = 0xff00, .usage = 0x03};
    custom.fields[1] = (hid_field_def_t){.report_idx = 0, .bit_offset = 2, .semantic = HID_SEM_HOOK, .flags = 0x02, .usage_page = 0xff00, .usage = 0x02};
    custom.fields[2] = (hid_field_def_t){.report_idx = 0, .bit_offset = 3, .semantic = HID_SEM_DROP, .flags = 0x02, .usage_page = 0xff00, .usage = 0x04};
    custom.fields[3] = (hid_field_def_t){.report_idx = 0, .bit_offset = 5, .semantic = HID_SEM_HANGUP, .flags = 0x02, .usage_page = 0x0b, .usage = 0x07};
    custom.fields[4] = (hid_field_def_t){.report_idx = 0, .bit_offset = 9, .semantic = HID_SEM_BUTTON1, .flags = 0x02, .usage_page = 0x09, .usage = 0x01};
    custom.fields[5] = (hid_field_def_t){.report_idx = 1, .bit_offset = 1, .semantic = HID_SEM_LED_RING, .flags = 0x02, .usage_page = 0xff00, .usage = 0x11};
    custom.fields[6] = (hid_field_def_t){.report_idx = 1, .bit_offset = 2, .semantic = HID_SEM_LED_OFF_HOOK, .flags = 0x02, .usage_page = 0xff00, .usage = 0x12};
    custom.fields[7] = (hid_field_def_t){.report_idx = 1, .bit_offset = 4, .semantic = HID_SEM_LED_MUTE, .flags = 0x02, .usage_page = 0xff00, .usage = 0x13};
    enc_len = hid_config_encode(&custom, encoded, sizeof(encoded));
    assert(enc_len > 0);
    assert(sticks3_hid_write_config(encoded, enc_len) && profile_changes == 2);
    sticks3_hid_apply_config();
    uint8_t roundtrip[HID_CONFIG_MAX_BYTES];
    assert(sticks3_hid_read_config(roundtrip, sizeof(roundtrip)) == enc_len);
    assert(memcmp(roundtrip, encoded, enc_len) == 0);
    sticks3_hid_status(status);
    assert(status[3] == 5 && (status[1] & 2) == 0);
    // Output report ID 6: bit 1 = Ring, bit 4 = Mute -> 0b10010 = 0x12
    host_leds_id(6, 0x12);
    assert(sticks3_hid_leds() == (STICKS3_HID_LED_RING | STICKS3_HID_LED_MUTE));
    // Answer sets bit 2 on 2-byte report ID 5
    assert(sticks3_hid_control(STICKS3_HID_ANSWER));
    assert(report_count == 1 && reports[0].id == 5 && reports[0].len == 2 && reports[0].data[0] == 0x04 && reports[0].data[1] == 0x00);
    complete();
    // Hangup pulses bit 5 (0x20) while preserving hook (0x04) -> 0x24 then 0x04
    assert(sticks3_hid_control(STICKS3_HID_HANGUP));
    assert(reports[1].id == 5 && reports[1].len == 2 && reports[1].data[0] == 0x24 && reports[1].data[1] == 0x00);
    complete();
    assert(reports[2].id == 5 && reports[2].len == 2 && reports[2].data[0] == 0x04 && reports[2].data[1] == 0x00);
    complete();
    // Button1 pulses bit 9 (byte 1 bit 1 = 0x02) while preserving hook (0x04)
    assert(sticks3_hid_control(STICKS3_HID_BUTTON1));
    assert(reports[3].id == 5 && reports[3].len == 2 && reports[3].data[0] == 0x04 && reports[3].data[1] == 0x02);
    complete();
    assert(reports[4].id == 5 && reports[4].len == 2 && reports[4].data[0] == 0x04 && reports[4].data[1] == 0x00);
    complete();

    // Split output reports: Ring=ID 4, Off-Hook=ID 5, Mute LED=ID 6 update independently.
    reset();
    hid_config_t split_out = {0};
    split_out.collection_count = 1;
    split_out.collections[0] = (hid_collection_def_t){.usage_page = 0x0b, .usage = 0x01};
    split_out.report_count = 4;
    split_out.reports[0] = (hid_report_def_t){.collection_idx = 0, .report_id = 3, .direction = HID_DIR_INPUT, .bit_count = 3};
    split_out.reports[1] = (hid_report_def_t){.collection_idx = 0, .report_id = 4, .direction = HID_DIR_OUTPUT, .bit_count = 1};
    split_out.reports[2] = (hid_report_def_t){.collection_idx = 0, .report_id = 5, .direction = HID_DIR_OUTPUT, .bit_count = 1};
    split_out.reports[3] = (hid_report_def_t){.collection_idx = 0, .report_id = 6, .direction = HID_DIR_OUTPUT, .bit_count = 1};
    split_out.field_count = 6;
    split_out.fields[0] = (hid_field_def_t){.report_idx = 0, .bit_offset = 0, .semantic = HID_SEM_HOOK, .flags = 0x02, .usage_page = 0x0b, .usage = 0x20};
    split_out.fields[1] = (hid_field_def_t){.report_idx = 0, .bit_offset = 1, .semantic = HID_SEM_MUTE, .flags = 0x06, .usage_page = 0x0b, .usage = 0x2f};
    split_out.fields[2] = (hid_field_def_t){.report_idx = 0, .bit_offset = 2, .semantic = HID_SEM_DROP, .flags = 0x02, .usage_page = 0x0b, .usage = 0x26};
    split_out.fields[3] = (hid_field_def_t){.report_idx = 1, .bit_offset = 0, .semantic = HID_SEM_LED_RING, .flags = 0x02, .usage_page = 0x08, .usage = 0x18};
    split_out.fields[4] = (hid_field_def_t){.report_idx = 2, .bit_offset = 0, .semantic = HID_SEM_LED_OFF_HOOK, .flags = 0x02, .usage_page = 0x08, .usage = 0x17};
    split_out.fields[5] = (hid_field_def_t){.report_idx = 3, .bit_offset = 0, .semantic = HID_SEM_LED_MUTE, .flags = 0x02, .usage_page = 0x08, .usage = 0x09};
    enc_len = hid_config_encode(&split_out, encoded, sizeof(encoded));
    assert(enc_len > 0 && sticks3_hid_write_config(encoded, enc_len));
    sticks3_hid_apply_config();
    host_leds_id(4, 1);
    assert(sticks3_hid_leds() == STICKS3_HID_LED_RING);
    host_leds_id(6, 1);
    assert(sticks3_hid_leds() == (STICKS3_HID_LED_RING | STICKS3_HID_LED_MUTE));
    host_leds_id(5, 1);
    assert(sticks3_hid_leds() == (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE));
    host_leds_id(4, 0);
    assert(sticks3_hid_leds() == (STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE));
    host_leds_id(5, 0);
    assert(sticks3_hid_leds() == STICKS3_HID_LED_MUTE);
    host_leds_id(6, 0);
    assert(sticks3_hid_leds() == 0);

    // Unnumbered report (report_id = 0) works for input and output.
    reset();
    hid_config_t unnumbered = def_cfg;
    unnumbered.reports[0].report_id = 0;
    unnumbered.reports[1].report_id = 0;
    enc_len = hid_config_encode(&unnumbered, encoded, sizeof(encoded));
    assert(enc_len > 0 && sticks3_hid_write_config(encoded, enc_len));
    sticks3_hid_apply_config();
    host_leds_id(0, STICKS3_HID_LED_MUTE);
    assert(sticks3_hid_leds() == STICKS3_HID_LED_MUTE);
    assert(sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(reports[0].id == 0 && reports[0].len == 1 && reports[0].data[0] == 2);
    complete();
    assert(reports[1].id == 0 && reports[1].data[0] == 0);
    complete();

    // Invalid configs are rejected without corrupting state.
    hid_config_t bad = def_cfg;
    bad.reports[0].report_id = 0; // Mixed report_id 0 and 3 is invalid.
    assert(!hid_config_validate(&bad));
    assert(!sticks3_hid_write_config((const uint8_t[]){1, 1, 1, 1}, 4));

    // Reset back to default config.
    assert(sticks3_hid_write_config(NULL, 0));
    assert(!sticks3_hid_is_custom());
    sticks3_hid_apply_config();
    assert(sticks3_hid_descriptor_bcd_offset() == 2);
    reset();

    mounted = false;
    assert(!sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    sticks3_hid_status(status);
    assert(!(status[1] & 1));
    mounted = true; suspended = true;
    assert(!sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    sticks3_hid_status(status);
    assert(!(status[1] & 1));
    reset();
    assert(sticks3_hid_leds() == 0);
    suspended = false;
    host_leds(STICKS3_HID_LED_RING | STICKS3_HID_LED_MUTE);
    sticks3_hid_reset();
    sticks3_hid_status(status);
    assert(status[1] & 1);
    assert(status[2] == 0);
    assert(!sticks3_hid_control(STICKS3_HID_ANSWER));
#if CONFIG_IDF_TARGET_ESP32S31
    mic_mode = DEVICE_MIC_MODE_BT;
    sticks3_hid_status(status);
    assert(!(status[1] & 1));
    assert(!sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(!device_hid_read_led_report(&led_report));
    mic_mode = DEVICE_MIC_MODE_USB | DEVICE_MIC_MODE_BT;
    sticks3_hid_status(status);
    assert(status[1] & 1);

    // With both microphones enabled, disconnected Bluetooth must not mask live USB HID.
    reset();
    host_leds(STICKS3_HID_LED_RING);
    device_hid_status(status);
    assert((status[1] & 1) && status[2] == STICKS3_HID_LED_RING);
    assert(device_hid_control(STICKS3_HID_ANSWER));
    assert(report_count == 1 && reports[0].data[0] == 1);
    complete();

    reset();
    host_leds(STICKS3_HID_LED_RING);
    bt_ready = true;
    assert(!device_hid_read_led_report(&led_report));
    device_hid_status(status);
    // Two connected call hosts require a selection before accepting an action.
    assert(!(status[1] & 1) && status[2] == 0);
    assert(!device_hid_control(STICKS3_HID_ANSWER));
    assert(!device_hid_control(STICKS3_HID_TOGGLE_MUTE));

    uint8_t routes[DEVICE_HID_ROUTES_SIZE];
    const uint8_t usb_answer[] = {DEVICE_HID_USB, STICKS3_HID_ANSWER};
    const uint8_t bt_mute[] = {DEVICE_HID_BLUETOOTH, STICKS3_HID_TOGGLE_MUTE};
    device_hid_read_routes(routes);
    assert(routes[0] == (DEVICE_HID_USB | DEVICE_HID_BLUETOOTH) && routes[1] == DEVICE_HID_NONE);
    assert(device_hid_write_route(usb_answer, 1));
    assert(device_hid_status(status) == DEVICE_HID_USB && status[2] == STICKS3_HID_LED_RING);
    assert(device_hid_read_led_report(&led_report) && led_report == STICKS3_HID_LED_RING);
    assert(!device_hid_write_route(bt_mute, sizeof(bt_mute)));
    assert(device_hid_write_route(usb_answer, sizeof(usb_answer)));
    assert(report_count == 1 && reports[0].data[0] == 1 && bt_reports == 0);
    complete();

    assert(device_hid_write_route(bt_mute, 1));
    assert(device_hid_status(status) == DEVICE_HID_BLUETOOTH && status[2] == STICKS3_HID_LED_MUTE);
    assert(!device_hid_read_led_report(&led_report));
    bt_report_received = true;
    assert(device_hid_read_led_report(&led_report) && led_report == STICKS3_HID_LED_MUTE);
    assert(!device_hid_write_route(usb_answer, sizeof(usb_answer)));
    assert(device_hid_write_route(bt_mute, sizeof(bt_mute)));
    assert(report_count == 1 && bt_reports == 1);

    // Unplugging USB can leave it mounted, but only Bluetooth should remain ready.
    usb_bus_active = false;
    device_hid_read_routes(routes);
    assert(routes[0] == DEVICE_HID_BLUETOOTH && routes[1] == DEVICE_HID_BLUETOOTH);
    assert(!device_hid_write_route(usb_answer, 1));
    usb_bus_active = true;
    bt_ready = false;
    assert(device_hid_status(status) == DEVICE_HID_USB && status[2] == STICKS3_HID_LED_RING);
    assert(!device_hid_write_route(bt_mute, sizeof(bt_mute)));
    assert(report_count == 1 && bt_reports == 1);
    bt_ready = true;
    assert(device_hid_status(status) == DEVICE_HID_BLUETOOTH);

    bt_ready = false;
    usb_bus_active = false;
    assert(device_hid_status(status) == DEVICE_HID_NONE);
    assert(!device_hid_read_led_report(&led_report));
    assert(!(status[1] & 1));
    assert(!device_hid_control(STICKS3_HID_TOGGLE_MUTE));
#endif
    puts("hid: custom configs, multi-byte reports, hangup/button1, host LEDs, and disconnect passed");
}
