#include "sticks3_hid.h"
#include "device_identity.h"
#include "device_hid.h"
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
static uint8_t reports[32], report_count;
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

#ifdef MICBRIDGE_RP2040
static bool saved_mute_absolute;
bool pico_hid_mute_absolute_load(void) { return saved_mute_absolute; }
bool pico_hid_mute_absolute_store(bool absolute) { saved_mute_absolute = absolute; return true; }
#else
esp_err_t nvs_open(const char *name, int mode, nvs_handle_t *handle)
{ (void)name; (void)mode; *handle = 1; return ESP_OK; }
esp_err_t nvs_get_u8(nvs_handle_t handle, const char *key, uint8_t *value)
{ (void)handle; (void)key; (void)value; return ESP_ERR_NVS_NOT_FOUND; }
esp_err_t nvs_set_u8(nvs_handle_t handle, const char *key, uint8_t value)
{ (void)handle; (void)key; (void)value; return ESP_OK; }
esp_err_t nvs_commit(nvs_handle_t handle) { (void)handle; return ESP_OK; }
#endif
void usb_microphone_schedule_profile(void) { profile_changes++; }
bool tud_mounted(void) { return mounted; }
bool tud_suspended(void) { return suspended; }
bool tud_hid_ready(void) { return ready; }
bool tud_hid_report(uint8_t id, const void *value, uint16_t length)
{
    assert(id == 3 && length == 1 && ready);
    reports[report_count++] = *(const uint8_t *)value;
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
static void host_leds(uint8_t value)
{
    tud_hid_set_report_cb(0, 3, HID_REPORT_TYPE_OUTPUT, &value, 1);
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
    const uint8_t absolute_descriptor[] = {TELEPHONY_HID_DESCRIPTOR(false)};
    // Telephony usage 0x2f (Phone Mute), followed by the Input item and its flags.
    assert(memcmp(relative_descriptor + 20, (uint8_t[]){0x09, 0x2f, 0x81, 0x06}, 4) == 0);
    assert(memcmp(absolute_descriptor + 20, (uint8_t[]){0x09, 0x2f, 0x81, 0x02}, 4) == 0);

    sticks3_hid_init();
    uint8_t status[STICKS3_HID_STATUS_SIZE];
    sticks3_hid_status(status);
    const uint8_t expected[] = {1, 1, 0, 3, DEVICE_USB_VENDOR_ID & 0xff, DEVICE_USB_VENDOR_ID >> 8,
        DEVICE_USB_PRODUCT_ID & 0xff, DEVICE_USB_PRODUCT_ID >> 8};
    assert(memcmp(status, expected, sizeof(expected)) == 0);
    assert(!sticks3_hid_control(0) && !sticks3_hid_control(4));
    assert(!sticks3_hid_control(STICKS3_HID_ANSWER));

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
    assert(report_count == 1 && reports[0] == 1);
    complete();
    assert(report_count == 1);
    assert(sticks3_hid_take_sent_call_action() == STICKS3_HID_ANSWER);
    host_leds(STICKS3_HID_LED_OFF_HOOK);
    assert(sticks3_hid_leds() == STICKS3_HID_LED_OFF_HOOK);
    assert(!sticks3_hid_control(STICKS3_HID_REJECT));
    assert(sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(reports[1] == 3); // Mute pulse preserves Hook Switch.
    complete();
    assert(reports[2] == 1);
    complete();
    host_leds(STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE);
    sticks3_hid_status(status);
    assert(status[2] == 6);
    host_leds(0);
    assert(reports[3] == 0); // Host ending the call releases Hook Switch.
    complete();

    reset();
    host_leds(STICKS3_HID_LED_RING);
    assert(sticks3_hid_control(STICKS3_HID_REJECT));
    assert(reports[0] == 4 && sticks3_hid_leds() == STICKS3_HID_LED_RING);
    complete();
    assert(reports[1] == 0);
    complete();
    assert(sticks3_hid_take_sent_call_action() == STICKS3_HID_REJECT);

    reset();
    assert(sticks3_hid_set_mute_absolute(true) && profile_changes == 1);
    sticks3_hid_apply_mute_mode();
    assert(sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(reports[0] == 2);
    host_leds(0); // An intervening host LED update must not change the release target.
    complete();
    assert(reports[1] == 2);
    complete();
    host_leds(STICKS3_HID_LED_MUTE);
    assert(sticks3_hid_control(STICKS3_HID_TOGGLE_MUTE));
    assert(reports[2] == 0);
    complete();
    assert(reports[3] == 0);
    complete();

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
    assert(report_count == 1 && reports[0] == 1);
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
    assert(report_count == 1 && reports[0] == 1 && bt_reports == 0);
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
    puts("hid: host LED reports, call actions, mute modes, and disconnect passed");
}
