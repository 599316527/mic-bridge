#pragma once

#include <stdbool.h>
#include <stdint.h>

enum { STICKS3_HID_REPORT_ID = 3 };
enum {
    STICKS3_HID_LED_RING = 1u << 0,
    STICKS3_HID_LED_OFF_HOOK = 1u << 1,
    STICKS3_HID_LED_MUTE = 1u << 2,
};

typedef enum {
    STICKS3_HID_NO_ACTION,
    STICKS3_HID_TOGGLE_MUTE,
    STICKS3_HID_ANSWER,
    STICKS3_HID_REJECT,
} sticks3_hid_action_t;

void sticks3_hid_init(void);
bool sticks3_hid_requested_mute_absolute(void);
bool sticks3_hid_set_mute_absolute(bool absolute);
bool sticks3_hid_mute_absolute(void);
void sticks3_hid_apply_mute_mode(void);
void sticks3_hid_reset(void);
void sticks3_hid_resume(void);
uint8_t sticks3_hid_leds(void);
bool sticks3_hid_read_led_report(uint8_t *value);
void sticks3_hid_action(sticks3_hid_action_t action);
sticks3_hid_action_t sticks3_hid_take_sent_call_action(void);

// Control transport: version, ready/absolute flags, host LEDs, report ID, VID/PID (LE).
#define STICKS3_HID_STATUS_SIZE 8
void sticks3_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE]);
bool sticks3_hid_control(uint8_t action);
