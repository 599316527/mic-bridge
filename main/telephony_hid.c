#include "telephony_hid.h"

enum { INPUT_HOOK = 1u << 0, INPUT_MUTE = 1u << 1, INPUT_DROP = 1u << 2 };

void telephony_hid_reset(telephony_hid_t *hid)
{
    hid->hook_active = false;
    hid->absolute_mute_value = false;
    hid->input_report = 0;
    hid->leds = 0;
    hid->action_pending = false;
    hid->absolute_mute_release_pending = false;
    hid->call_action_in_flight = STICKS3_HID_NO_ACTION;
}

uint8_t telephony_hid_baseline(const telephony_hid_t *hid)
{
    return (hid->hook_active ? INPUT_HOOK : 0) | (hid->mute_absolute && hid->absolute_mute_value ? INPUT_MUTE : 0);
}

bool telephony_hid_can_control(const telephony_hid_t *hid, uint8_t action)
{
    return action >= STICKS3_HID_TOGGLE_MUTE && action <= STICKS3_HID_REJECT &&
        (action == STICKS3_HID_TOGGLE_MUTE ||
         ((hid->leds & STICKS3_HID_LED_RING) && !(hid->leds & STICKS3_HID_LED_OFF_HOOK)));
}

static bool send_input(telephony_hid_t *hid, uint8_t report)
{
    if (!hid->send(report)) return false;
    hid->input_report = report;
    return true;
}

void telephony_hid_service(telephony_hid_t *hid)
{
    if (!hid->ready()) return;
    const uint8_t baseline = telephony_hid_baseline(hid);
    if (hid->absolute_mute_release_pending) {
        // Repeat the press target even if the host LED changed in between.
        const uint8_t release = (baseline & ~INPUT_MUTE) | (hid->input_report & INPUT_MUTE);
        if (send_input(hid, release)) hid->absolute_mute_release_pending = false;
        return;
    }
    uint8_t changed = hid->input_report ^ baseline;
    // An absolute mute level can follow the host LED without generating an input event.
    if (hid->mute_absolute) changed &= ~INPUT_MUTE;
    if (changed) {
        send_input(hid, baseline);
        return;
    }
    if (!hid->action_pending) return;
    hid->action_pending = false;
    if (hid->pending_action == STICKS3_HID_TOGGLE_MUTE) {
        if (hid->mute_absolute) {
            const bool mute = !(hid->leds & STICKS3_HID_LED_MUTE);
            const uint8_t report = (baseline & ~INPUT_MUTE) | (mute ? INPUT_MUTE : 0);
            if (send_input(hid, report)) {
                hid->absolute_mute_value = mute;
                hid->absolute_mute_release_pending = true;
            }
        } else {
            send_input(hid, baseline | INPUT_MUTE);
        }
        return;
    }
    if (!(hid->leds & STICKS3_HID_LED_RING) || (hid->leds & STICKS3_HID_LED_OFF_HOOK) || hid->hook_active) return;
    const bool answer = hid->pending_action == STICKS3_HID_ANSWER;
    if (send_input(hid, baseline | (answer ? INPUT_HOOK : INPUT_DROP))) {
        hid->hook_active = answer;
        hid->call_action_in_flight = hid->pending_action;
    }
}

void telephony_hid_action(telephony_hid_t *hid, sticks3_hid_action_t action)
{
    hid->pending_action = action;
    hid->action_pending = true;
    telephony_hid_service(hid);
}

void telephony_hid_set_leds(telephony_hid_t *hid, uint8_t leds)
{
    const uint8_t previous = hid->leds;
    hid->leds = leds & (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE);
    if (hid->mute_absolute) hid->absolute_mute_value = hid->leds & STICKS3_HID_LED_MUTE;
    const bool call_ended = (previous & STICKS3_HID_LED_OFF_HOOK) && !(hid->leds & STICKS3_HID_LED_OFF_HOOK);
    const bool new_ring = !(previous & STICKS3_HID_LED_RING) && (hid->leds & STICKS3_HID_LED_RING);
    if (((previous ^ hid->leds) & STICKS3_HID_LED_RING) && hid->pending_action != STICKS3_HID_TOGGLE_MUTE) {
        hid->action_pending = false;
    }
    // Keep Hook Switch asserted throughout the call. A new idle ring also rearms an unconfirmed answer.
    if (call_ended || (new_ring && !(hid->leds & STICKS3_HID_LED_OFF_HOOK))) hid->hook_active = false;
    telephony_hid_service(hid);
}

void telephony_hid_complete(telephony_hid_t *hid)
{
    if (hid->call_action_in_flight != STICKS3_HID_NO_ACTION) {
        hid->sent(hid->call_action_in_flight);
        hid->call_action_in_flight = STICKS3_HID_NO_ACTION;
    }
    telephony_hid_service(hid);
}

void telephony_hid_failed(telephony_hid_t *hid)
{
    hid->call_action_in_flight = STICKS3_HID_NO_ACTION;
    hid->absolute_mute_release_pending = false;
    hid->input_report = UINT8_MAX;
    telephony_hid_service(hid);
}
