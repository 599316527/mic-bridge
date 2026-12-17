#include "sticks3_hid.h"
#include "device_identity.h"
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
    mic_mode = DEVICE_MIC_MODE_USB | DEVICE_MIC_MODE_BT;
    sticks3_hid_status(status);
    assert(status[1] & 1);
#endif
    puts("hid: host LED reports, call actions, mute modes, and disconnect passed");
}
