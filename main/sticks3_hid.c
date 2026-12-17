#include "sticks3_hid.h"

#include <stdatomic.h>

#include "device/usbd_pvt.h"
#ifdef MICBRIDGE_RP2040
#include "name_storage.h"
#else
#include "nvs.h"
#endif
#include "device_identity.h"
#include "tusb.h"
#include "telephony_hid.h"
#include "usb_microphone.h"

#ifndef MICBRIDGE_RP2040
static const char *const mute_mode_key = "hid_mute_abs";
static nvs_handle_t settings;
#endif
static atomic_bool requested_mute_absolute;
static atomic_uchar leds;
static atomic_uchar sent_call_action;
#if CONFIG_IDF_TARGET_ESP32S31
enum { LED_REPORT_RECEIVED = 0x80 };

bool sticks3_hid_read_led_report(uint8_t *value)
{
    const uint8_t snapshot = atomic_load(&leds);
    if (!(snapshot & LED_REPORT_RECEIVED)) return false;
    *value = snapshot & ~LED_REPORT_RECEIVED;
    return true;
}
#endif

static bool input_ready(void) { return tud_hid_ready(); }
static bool send_input(uint8_t report) { return tud_hid_report(STICKS3_HID_REPORT_ID, &report, sizeof(report)); }
static void call_action_sent(sticks3_hid_action_t action) { atomic_store(&sent_call_action, action); }

// The TinyUSB task owns the advertised mode and the input report state.
static telephony_hid_t input = {.ready = input_ready, .send = send_input, .sent = call_action_sent};

void sticks3_hid_init(void)
{
#ifdef MICBRIDGE_RP2040
    input.mute_absolute = pico_hid_mute_absolute_load();
#else
    ESP_ERROR_CHECK(nvs_open("micbridge", NVS_READWRITE, &settings));
    uint8_t value = 0;
    const esp_err_t result = nvs_get_u8(settings, mute_mode_key, &value);
    if (result != ESP_ERR_NVS_NOT_FOUND) ESP_ERROR_CHECK_WITHOUT_ABORT(result);
    input.mute_absolute = result == ESP_OK && value == 1;
#endif
    atomic_store(&requested_mute_absolute, input.mute_absolute);
}

bool sticks3_hid_requested_mute_absolute(void)
{
    return atomic_load(&requested_mute_absolute);
}

bool sticks3_hid_set_mute_absolute(bool absolute)
{
#ifdef MICBRIDGE_RP2040
    if (!pico_hid_mute_absolute_store(absolute)) return false;
#else
    esp_err_t result = nvs_set_u8(settings, mute_mode_key, absolute);
    if (result == ESP_OK) result = nvs_commit(settings);
    ESP_ERROR_CHECK_WITHOUT_ABORT(result);
    if (result != ESP_OK) return false;
#endif
    atomic_store(&requested_mute_absolute, absolute);
    usb_microphone_schedule_profile();
    return true;
}

bool sticks3_hid_mute_absolute(void)
{
    return input.mute_absolute;
}

void sticks3_hid_apply_mute_mode(void)
{
    input.mute_absolute = sticks3_hid_requested_mute_absolute();
}

void sticks3_hid_reset(void)
{
    atomic_store(&leds, 0);
    telephony_hid_reset(&input);
    atomic_store(&sent_call_action, STICKS3_HID_NO_ACTION);
}

uint8_t sticks3_hid_leds(void)
{
#if CONFIG_IDF_TARGET_ESP32S31
    return atomic_load(&leds) & ~LED_REPORT_RECEIVED;
#else
    return atomic_load(&leds);
#endif
}

void sticks3_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
    value[0] = 1;
    value[1] = (device_usb_mic_enabled() && tud_mounted() && !tud_suspended() ? 1u : 0u) |
        (sticks3_hid_requested_mute_absolute() ? 2u : 0u);
    value[2] = sticks3_hid_leds();
    value[3] = STICKS3_HID_REPORT_ID;
    value[4] = (uint8_t)DEVICE_USB_VENDOR_ID;
    value[5] = DEVICE_USB_VENDOR_ID >> 8;
    value[6] = (uint8_t)DEVICE_USB_PRODUCT_ID;
    value[7] = DEVICE_USB_PRODUCT_ID >> 8;
}

bool sticks3_hid_control(uint8_t action)
{
    if (action < STICKS3_HID_TOGGLE_MUTE || action > STICKS3_HID_REJECT ||
        !device_usb_mic_enabled() || !tud_mounted() || tud_suspended()) return false;
    const uint8_t state = sticks3_hid_leds();
    if (action != STICKS3_HID_TOGGLE_MUTE &&
        (!(state & STICKS3_HID_LED_RING) || (state & STICKS3_HID_LED_OFF_HOOK))) return false;
    sticks3_hid_action((sticks3_hid_action_t)action);
    return true;
}

sticks3_hid_action_t sticks3_hid_take_sent_call_action(void)
{
    return atomic_exchange(&sent_call_action, STICKS3_HID_NO_ACTION);
}

static void queue_action(void *arg)
{
    if (!device_usb_mic_enabled() || !tud_mounted()) return;
    telephony_hid_action(&input, (sticks3_hid_action_t)(uintptr_t)arg);
}

void sticks3_hid_action(sticks3_hid_action_t action)
{
    usbd_defer_func(queue_action, (void *)(uintptr_t)action, false);
}

void sticks3_hid_resume(void)
{
    telephony_hid_service(&input);
}

uint16_t tud_hid_get_report_cb(uint8_t instance, uint8_t report_id, hid_report_type_t type,
                               uint8_t *buffer, uint16_t size)
{
    if (instance || report_id != STICKS3_HID_REPORT_ID || size < 1) return 0;
    if (type == HID_REPORT_TYPE_INPUT) buffer[0] = telephony_hid_baseline(&input);
    else if (type == HID_REPORT_TYPE_OUTPUT) buffer[0] = sticks3_hid_leds();
    else return 0;
    return 1;
}

void tud_hid_set_report_cb(uint8_t instance, uint8_t report_id, hid_report_type_t type,
                           const uint8_t *buffer, uint16_t size)
{
    if (instance || type != HID_REPORT_TYPE_OUTPUT) return;
    // TinyUSB passes the ID separately for SET_REPORT and in the buffer for interrupt OUT.
    if (!report_id && size == 2) {
        report_id = *buffer++;
        size--;
    }
    if (report_id != STICKS3_HID_REPORT_ID || size != 1) return;
    telephony_hid_set_leds(&input, buffer[0]);
#if CONFIG_IDF_TARGET_ESP32S31
    atomic_store(&leds, input.leds | LED_REPORT_RECEIVED);
#else
    atomic_store(&leds, input.leds);
#endif
}

void tud_hid_report_complete_cb(uint8_t instance, const uint8_t *report, uint16_t size)
{
    (void)instance;
    (void)report;
    (void)size;
    telephony_hid_complete(&input);
}

void tud_hid_report_failed_cb(uint8_t instance, hid_report_type_t type, const uint8_t *report, uint16_t size)
{
    (void)instance;
    (void)report;
    (void)size;
    if (type != HID_REPORT_TYPE_INPUT) return;
    telephony_hid_failed(&input);
}
