#include "sticks3_hid.h"

#include <stdatomic.h>

#include "device/usbd_pvt.h"
#include "nvs.h"
#include "device_identity.h"
#include "tusb.h"
#include "usb_microphone.h"

enum { INPUT_HOOK = 1u << 0, INPUT_MUTE = 1u << 1, INPUT_DROP = 1u << 2 };
static const char *const mute_mode_key = "hid_mute_abs";
static nvs_handle_t settings;
static atomic_bool requested_mute_absolute;
static atomic_uchar leds;
static atomic_uchar sent_call_action;

// The TinyUSB task owns the advertised mode and the input report state.
static bool mute_absolute, hook_active, absolute_mute_value;
static uint8_t input_report;
static bool action_pending, absolute_mute_release_pending;
static sticks3_hid_action_t pending_action, call_action_in_flight;

void sticks3_hid_init(void)
{
    ESP_ERROR_CHECK(nvs_open("micbridge", NVS_READWRITE, &settings));
    uint8_t value = 0;
    const esp_err_t result = nvs_get_u8(settings, mute_mode_key, &value);
    if (result != ESP_ERR_NVS_NOT_FOUND) ESP_ERROR_CHECK_WITHOUT_ABORT(result);
    mute_absolute = result == ESP_OK && value == 1;
    atomic_store(&requested_mute_absolute, mute_absolute);
}

bool sticks3_hid_requested_mute_absolute(void)
{
    return atomic_load(&requested_mute_absolute);
}

bool sticks3_hid_set_mute_absolute(bool absolute)
{
    esp_err_t result = nvs_set_u8(settings, mute_mode_key, absolute);
    if (result == ESP_OK) result = nvs_commit(settings);
    ESP_ERROR_CHECK_WITHOUT_ABORT(result);
    if (result != ESP_OK) return false;
    atomic_store(&requested_mute_absolute, absolute);
    usb_microphone_schedule_profile();
    return true;
}

bool sticks3_hid_mute_absolute(void)
{
    return mute_absolute;
}

void sticks3_hid_apply_mute_mode(void)
{
    mute_absolute = sticks3_hid_requested_mute_absolute();
}

void sticks3_hid_reset(void)
{
    atomic_store(&leds, 0);
    hook_active = false;
    absolute_mute_value = false;
    input_report = 0;
    action_pending = false;
    absolute_mute_release_pending = false;
    call_action_in_flight = STICKS3_HID_NO_ACTION;
    atomic_store(&sent_call_action, STICKS3_HID_NO_ACTION);
}

uint8_t sticks3_hid_leds(void)
{
    return atomic_load(&leds);
}

void sticks3_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
    value[0] = 1;
    value[1] = (tud_mounted() && !tud_suspended() ? 1u : 0u) |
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
        !tud_mounted() || tud_suspended()) return false;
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

static bool send_input(uint8_t report)
{
    if (!tud_hid_report(STICKS3_HID_REPORT_ID, &report, sizeof(report))) return false;
    input_report = report;
    return true;
}

static uint8_t input_baseline(void)
{
    return (hook_active ? INPUT_HOOK : 0) | (mute_absolute && absolute_mute_value ? INPUT_MUTE : 0);
}

static void service_input(void)
{
    if (!tud_hid_ready()) return;
    const uint8_t baseline = input_baseline();
    if (absolute_mute_release_pending) {
        // Repeat the press target even if the host LED changed in between.
        const uint8_t release = (baseline & ~INPUT_MUTE) | (input_report & INPUT_MUTE);
        if (send_input(release)) absolute_mute_release_pending = false;
        return;
    }
    uint8_t changed = input_report ^ baseline;
    // An absolute mute level can follow the host LED without generating an input event.
    if (mute_absolute) changed &= ~INPUT_MUTE;
    if (changed) {
        send_input(baseline);
        return;
    }
    if (!action_pending) return;
    action_pending = false;
    if (pending_action == STICKS3_HID_TOGGLE_MUTE) {
        if (mute_absolute) {
            const bool mute = !(sticks3_hid_leds() & STICKS3_HID_LED_MUTE);
            const uint8_t report = (baseline & ~INPUT_MUTE) | (mute ? INPUT_MUTE : 0);
            if (send_input(report)) {
                absolute_mute_value = mute;
                absolute_mute_release_pending = true;
            }
        } else {
            send_input(baseline | INPUT_MUTE);
        }
        return;
    }
    const uint8_t state = sticks3_hid_leds();
    if (!(state & STICKS3_HID_LED_RING) || (state & STICKS3_HID_LED_OFF_HOOK) || hook_active) return;
    const bool answer = pending_action == STICKS3_HID_ANSWER;
    if (send_input(baseline | (answer ? INPUT_HOOK : INPUT_DROP))) {
        hook_active = answer;
        call_action_in_flight = pending_action;
    }
}

static void queue_action(void *arg)
{
    if (!tud_mounted()) return;
    pending_action = (sticks3_hid_action_t)(uintptr_t)arg;
    action_pending = true;
    service_input();
}

void sticks3_hid_action(sticks3_hid_action_t action)
{
    usbd_defer_func(queue_action, (void *)(uintptr_t)action, false);
}

void tud_mount_cb(void)
{
    sticks3_hid_reset();
}

void tud_resume_cb(void)
{
    service_input();
}

uint16_t tud_hid_get_report_cb(uint8_t instance, uint8_t report_id, hid_report_type_t type,
                               uint8_t *buffer, uint16_t size)
{
    if (instance || report_id != STICKS3_HID_REPORT_ID || size < 1) return 0;
    if (type == HID_REPORT_TYPE_INPUT) buffer[0] = input_baseline();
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
    const uint8_t next = buffer[0] & (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE);
    const uint8_t previous = atomic_exchange(&leds, next);
    if (mute_absolute) absolute_mute_value = next & STICKS3_HID_LED_MUTE;
    const bool call_ended = (previous & STICKS3_HID_LED_OFF_HOOK) && !(next & STICKS3_HID_LED_OFF_HOOK);
    const bool new_ring = !(previous & STICKS3_HID_LED_RING) && (next & STICKS3_HID_LED_RING);
    if (((previous ^ next) & STICKS3_HID_LED_RING) && pending_action != STICKS3_HID_TOGGLE_MUTE) {
        action_pending = false;
    }
    // Keep Hook Switch asserted throughout the call. A new idle ring also rearms an unconfirmed answer.
    if (call_ended || (new_ring && !(next & STICKS3_HID_LED_OFF_HOOK))) hook_active = false;
    service_input();
}

void tud_hid_report_complete_cb(uint8_t instance, const uint8_t *report, uint16_t size)
{
    (void)instance;
    (void)report;
    (void)size;
    if (call_action_in_flight != STICKS3_HID_NO_ACTION) {
        atomic_store(&sent_call_action, call_action_in_flight);
        call_action_in_flight = STICKS3_HID_NO_ACTION;
    }
    service_input();
}

void tud_hid_report_failed_cb(uint8_t instance, hid_report_type_t type, const uint8_t *report, uint16_t size)
{
    (void)instance;
    (void)report;
    (void)size;
    if (type != HID_REPORT_TYPE_INPUT) return;
    call_action_in_flight = STICKS3_HID_NO_ACTION;
    absolute_mute_release_pending = false;
    input_report = UINT8_MAX;
    service_input();
}
