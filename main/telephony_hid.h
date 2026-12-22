#pragma once

#include "hid_config.h"
#include "sticks3_hid.h"

// Default Telephony application: Hook Switch, Phone Mute, Drop; Ring, Off-Hook, Mute LEDs.
#define TELEPHONY_HID_DESCRIPTOR(mute_relative) \
    0x05, 0x0b, 0x09, 0x01, 0xa1, 0x01, 0x85, STICKS3_HID_REPORT_ID, \
    0x15, 0x00, 0x25, 0x01, 0x75, 0x01, 0x95, 0x01, \
    0x09, 0x20, 0x81, 0x02, 0x09, 0x2f, 0x81, (0x02 | ((mute_relative) ? 0x04 : 0)), \
    0x09, 0x26, 0x81, 0x02, 0x95, 0x05, 0x81, 0x01, \
    0x05, 0x08, 0x09, 0x18, 0x09, 0x17, 0x09, 0x09, \
    0x95, 0x03, 0x91, 0x02, 0x95, 0x05, 0x91, 0x01, 0xc0

typedef struct {
    hid_config_t config;
    bool hook_active, absolute_mute_value;
    uint8_t input_reports[HID_CONFIG_MAX_REPORTS][HID_REPORT_MAX_BYTES];
    bool report_dirty[HID_CONFIG_MAX_REPORTS];
    uint8_t leds;
    bool action_pending, absolute_mute_release_pending;
    sticks3_hid_action_t pending_action, call_action_in_flight;
    bool (*ready)(void);
    bool (*send)(uint8_t report_id, const uint8_t *data, uint8_t len);
    void (*sent)(sticks3_hid_action_t action);
} telephony_hid_t;

void telephony_hid_set_config(telephony_hid_t *hid, const hid_config_t *config);
void telephony_hid_reset(telephony_hid_t *hid);
uint8_t telephony_hid_baseline_report(const telephony_hid_t *hid, uint8_t report_idx, uint8_t out[HID_REPORT_MAX_BYTES]);
uint16_t telephony_hid_get_report(const telephony_hid_t *hid, uint8_t report_id, bool is_output, uint8_t *buffer, uint16_t size);
bool telephony_hid_can_control(const telephony_hid_t *hid, uint8_t action);
void telephony_hid_action(telephony_hid_t *hid, sticks3_hid_action_t action);
void telephony_hid_service(telephony_hid_t *hid);
bool telephony_hid_output_report(telephony_hid_t *hid, uint8_t report_id, const uint8_t *data, uint16_t size);
void telephony_hid_set_leds(telephony_hid_t *hid, uint8_t leds);
void telephony_hid_complete(telephony_hid_t *hid);
void telephony_hid_failed(telephony_hid_t *hid);
