#include "telephony_hid.h"

#include <string.h>

static void set_bit(uint8_t buf[HID_REPORT_MAX_BYTES], uint8_t bit, bool on)
{
    const uint8_t byte_idx = bit / 8u;
    const uint8_t mask = (uint8_t)(1u << (bit % 8u));
    if (on) buf[byte_idx] |= mask;
    else buf[byte_idx] &= (uint8_t)~mask;
}

static bool get_bit(const uint8_t buf[HID_REPORT_MAX_BYTES], uint8_t bit)
{
    return (buf[bit / 8u] & (1u << (bit % 8u))) != 0;
}

void telephony_hid_set_config(telephony_hid_t *hid, const hid_config_t *config)
{
    if (config && hid_config_validate(config)) hid->config = *config;
    else hid_config_default(&hid->config);
    telephony_hid_reset(hid);
}

void telephony_hid_reset(telephony_hid_t *hid)
{
    if (hid->config.collection_count == 0) hid_config_default(&hid->config);
    hid->hook_active = false;
    hid->absolute_mute_value = false;
    memset(hid->input_reports, 0, sizeof(hid->input_reports));
    memset(hid->report_dirty, 0, sizeof(hid->report_dirty));
    hid->leds = 0;
    hid->action_pending = false;
    hid->absolute_mute_release_pending = false;
    hid->call_action_in_flight = STICKS3_HID_NO_ACTION;
}

uint8_t telephony_hid_baseline_report(const telephony_hid_t *hid, uint8_t report_idx, uint8_t out[HID_REPORT_MAX_BYTES])
{
    memset(out, 0, HID_REPORT_MAX_BYTES);
    if (report_idx >= hid->config.report_count) return 0;
    const hid_report_def_t *rep = &hid->config.reports[report_idx];
    if (rep->direction != HID_DIR_INPUT) return 0;
    const bool mute_abs = hid_config_mute_is_absolute(&hid->config);
    for (uint8_t i = 0; i < hid->config.field_count; i++) {
        const hid_field_def_t *f = &hid->config.fields[i];
        if (f->report_idx != report_idx) continue;
        if (f->semantic == HID_SEM_HOOK && hid->hook_active) set_bit(out, f->bit_offset, true);
        if (f->semantic == HID_SEM_MUTE && mute_abs && hid->absolute_mute_value) set_bit(out, f->bit_offset, true);
    }
    return hid_config_report_byte_len(rep);
}

uint16_t telephony_hid_get_report(const telephony_hid_t *hid, uint8_t report_id, bool is_output,
                                  uint8_t *buffer, uint16_t size)
{
    const int report_idx = hid_config_find_report(&hid->config, is_output ? HID_DIR_OUTPUT : HID_DIR_INPUT, report_id);
    if (report_idx < 0) return 0;
    const uint8_t byte_len = hid_config_report_byte_len(&hid->config.reports[report_idx]);
    if (size < byte_len) return 0;
    if (!is_output) {
        uint8_t baseline[HID_REPORT_MAX_BYTES];
        telephony_hid_baseline_report(hid, (uint8_t)report_idx, baseline);
        memcpy(buffer, baseline, byte_len);
        return byte_len;
    }
    memset(buffer, 0, byte_len);
    for (uint8_t i = 0; i < hid->config.field_count; i++) {
        const hid_field_def_t *f = &hid->config.fields[i];
        if (f->report_idx != (uint8_t)report_idx) continue;
        bool on = false;
        if (f->semantic == HID_SEM_LED_RING) on = (hid->leds & STICKS3_HID_LED_RING) != 0;
        else if (f->semantic == HID_SEM_LED_OFF_HOOK) on = (hid->leds & STICKS3_HID_LED_OFF_HOOK) != 0;
        else if (f->semantic == HID_SEM_LED_MUTE) on = (hid->leds & STICKS3_HID_LED_MUTE) != 0;
        if (on) buffer[f->bit_offset / 8u] |= (uint8_t)(1u << (f->bit_offset % 8u));
    }
    return byte_len;
}

static hid_semantic_t action_semantic(uint8_t action)
{
    switch (action) {
    case STICKS3_HID_TOGGLE_MUTE: return HID_SEM_MUTE;
    case STICKS3_HID_ANSWER: return HID_SEM_HOOK;
    case STICKS3_HID_ON_HOOK: return HID_SEM_HOOK;
    case STICKS3_HID_REJECT: return HID_SEM_DROP;
    case STICKS3_HID_HANGUP: return HID_SEM_HANGUP;
    case STICKS3_HID_BUTTON1: return HID_SEM_BUTTON1;
    case STICKS3_HID_BUTTON2: return HID_SEM_BUTTON2;
    case STICKS3_HID_BUTTON3: return HID_SEM_BUTTON3;
    case STICKS3_HID_BUTTON4: return HID_SEM_BUTTON4;
    default: return HID_SEM_NONE;
    }
}

bool telephony_hid_can_control(const telephony_hid_t *hid, uint8_t action)
{
    const hid_semantic_t sem = action_semantic(action);
    if (sem == HID_SEM_NONE) return false;
    if (hid_config_find_semantic(&hid->config, sem) < 0) return false;
    if (action == STICKS3_HID_ANSWER) {
        return (hid->leds & STICKS3_HID_LED_RING) && !(hid->leds & STICKS3_HID_LED_OFF_HOOK);
    }
    if (action == STICKS3_HID_ON_HOOK) {
        if (hid_config_hook_is_relative(&hid->config)) {
            return hid->hook_active || (hid->leds & STICKS3_HID_LED_OFF_HOOK) != 0;
        }
        return true;
    }
    if (action == STICKS3_HID_REJECT) {
        return (hid->leds & (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK)) != 0;
    }
    return true;
}

static bool send_report(telephony_hid_t *hid, uint8_t report_idx, const uint8_t data[HID_REPORT_MAX_BYTES])
{
    const hid_report_def_t *rep = &hid->config.reports[report_idx];
    const uint8_t len = hid_config_report_byte_len(rep);
    if (!hid->send(rep->report_id, data, len)) return false;
    memcpy(hid->input_reports[report_idx], data, len);
    hid->report_dirty[report_idx] = false;
    return true;
}

void telephony_hid_service(telephony_hid_t *hid)
{
    if (!hid->ready()) return;
    const bool mute_abs = hid_config_mute_is_absolute(&hid->config);
    const int mute_field = hid_config_find_semantic(&hid->config, HID_SEM_MUTE);

    if (hid->absolute_mute_release_pending) {
        if (mute_field >= 0) {
            const hid_field_def_t *f = &hid->config.fields[mute_field];
            uint8_t release[HID_REPORT_MAX_BYTES];
            telephony_hid_baseline_report(hid, f->report_idx, release);
            // Repeat the press target even if the host LED changed in between.
            set_bit(release, f->bit_offset, get_bit(hid->input_reports[f->report_idx], f->bit_offset));
            if (send_report(hid, f->report_idx, release)) hid->absolute_mute_release_pending = false;
            return;
        }
        hid->absolute_mute_release_pending = false;
    }

    for (uint8_t r = 0; r < hid->config.report_count; r++) {
        if (hid->config.reports[r].direction != HID_DIR_INPUT) continue;
        uint8_t baseline[HID_REPORT_MAX_BYTES];
        const uint8_t len = telephony_hid_baseline_report(hid, r, baseline);
        bool changed = hid->report_dirty[r];
        if (!changed) {
            for (uint8_t b = 0; b < len; b++) {
                uint8_t diff = hid->input_reports[r][b] ^ baseline[b];
                // An absolute mute level can follow the host LED without generating an input event.
                if (mute_abs && mute_field >= 0 && hid->config.fields[mute_field].report_idx == r &&
                    hid->config.fields[mute_field].bit_offset / 8u == b) {
                    diff &= (uint8_t)~(1u << (hid->config.fields[mute_field].bit_offset % 8u));
                }
                if (diff) {
                    changed = true;
                    break;
                }
            }
        }
        if (changed) {
            send_report(hid, r, baseline);
            return;
        }
    }

    if (!hid->action_pending) return;
    hid->action_pending = false;
    const sticks3_hid_action_t action = hid->pending_action;
    const hid_semantic_t sem = action_semantic(action);
    const int field_idx = hid_config_find_semantic(&hid->config, sem);
    if (sem == HID_SEM_NONE || field_idx < 0) return;

    const hid_field_def_t *f = &hid->config.fields[field_idx];
    uint8_t report[HID_REPORT_MAX_BYTES];
    telephony_hid_baseline_report(hid, f->report_idx, report);

    if (action == STICKS3_HID_TOGGLE_MUTE) {
        if (mute_abs) {
            const bool mute = !(hid->leds & STICKS3_HID_LED_MUTE);
            set_bit(report, f->bit_offset, mute);
            if (send_report(hid, f->report_idx, report)) {
                hid->absolute_mute_value = mute;
                hid->absolute_mute_release_pending = true;
            }
        } else {
            set_bit(report, f->bit_offset, true);
            send_report(hid, f->report_idx, report);
        }
        return;
    }

    if (action == STICKS3_HID_ANSWER) {
        if (!(hid->leds & STICKS3_HID_LED_RING) || (hid->leds & STICKS3_HID_LED_OFF_HOOK) || hid->hook_active) return;
        set_bit(report, f->bit_offset, true);
        if (send_report(hid, f->report_idx, report)) {
            hid->hook_active = true;
            hid->call_action_in_flight = action;
        }
        return;
    }

    if (action == STICKS3_HID_ON_HOOK) {
        if (hid_config_hook_is_relative(&hid->config)) {
            if (!hid->hook_active && !(hid->leds & STICKS3_HID_LED_OFF_HOOK)) return;
            set_bit(report, f->bit_offset, true);
            if (send_report(hid, f->report_idx, report)) {
                hid->hook_active = false;
            }
            return;
        }
        // Absolute HookSwitch: always write 0 directly (never synthesize a fake 1).
        set_bit(report, f->bit_offset, false);
        if (send_report(hid, f->report_idx, report)) {
            hid->hook_active = false;
        }
        return;
    }

    if (action == STICKS3_HID_REJECT) {
        if (!(hid->leds & (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK))) return;
        set_bit(report, f->bit_offset, true);
        if (send_report(hid, f->report_idx, report)) {
            hid->call_action_in_flight = action;
        }
        return;
    }

    // Momentary pulse for HANGUP and BUTTON1..4 (released back to baseline on completion).
    set_bit(report, f->bit_offset, true);
    send_report(hid, f->report_idx, report);
}

void telephony_hid_action(telephony_hid_t *hid, sticks3_hid_action_t action)
{
    hid->pending_action = action;
    hid->action_pending = true;
    telephony_hid_service(hid);
}

bool telephony_hid_output_report(telephony_hid_t *hid, uint8_t report_id, const uint8_t *data, uint16_t size)
{
    const int report_idx = hid_config_find_report(&hid->config, HID_DIR_OUTPUT, report_id);
    if (report_idx < 0) return false;
    const uint8_t expected = hid_config_report_byte_len(&hid->config.reports[report_idx]);
    if (size != expected) return false;

    uint8_t next_leds = hid->leds;
    for (uint8_t i = 0; i < hid->config.field_count; i++) {
        const hid_field_def_t *f = &hid->config.fields[i];
        if (f->report_idx != (uint8_t)report_idx) continue;
        const bool on = (data[f->bit_offset / 8u] & (1u << (f->bit_offset % 8u))) != 0;
        uint8_t mask = 0;
        if (f->semantic == HID_SEM_LED_RING) mask = STICKS3_HID_LED_RING;
        else if (f->semantic == HID_SEM_LED_OFF_HOOK) mask = STICKS3_HID_LED_OFF_HOOK;
        else if (f->semantic == HID_SEM_LED_MUTE) mask = STICKS3_HID_LED_MUTE;
        if (mask) {
            if (on) next_leds |= mask;
            else next_leds &= (uint8_t)~mask;
        }
    }
    telephony_hid_set_leds(hid, next_leds);
    return true;
}

void telephony_hid_set_leds(telephony_hid_t *hid, uint8_t leds)
{
    const uint8_t previous = hid->leds;
    hid->leds = leds & (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE);
    if (hid_config_mute_is_absolute(&hid->config)) {
        hid->absolute_mute_value = (hid->leds & STICKS3_HID_LED_MUTE) != 0;
    }
    const bool call_ended = (previous & STICKS3_HID_LED_OFF_HOOK) && !(hid->leds & STICKS3_HID_LED_OFF_HOOK);
    const bool new_ring = !(previous & STICKS3_HID_LED_RING) && (hid->leds & STICKS3_HID_LED_RING);
    if (((previous ^ hid->leds) & STICKS3_HID_LED_RING) && hid->pending_action == STICKS3_HID_ANSWER) {
        hid->action_pending = false;
    }
    if (hid->pending_action == STICKS3_HID_REJECT && !(hid->leds & (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK))) {
        hid->action_pending = false;
    }
    if (call_ended && hid->pending_action == STICKS3_HID_ON_HOOK &&
        hid_config_hook_is_relative(&hid->config)) {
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
    for (uint8_t r = 0; r < hid->config.report_count; r++) {
        if (hid->config.reports[r].direction == HID_DIR_INPUT) hid->report_dirty[r] = true;
    }
    telephony_hid_service(hid);
}
