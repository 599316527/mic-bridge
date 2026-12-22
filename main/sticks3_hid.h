#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#include "hid_config.h"

enum { STICKS3_HID_REPORT_ID = 3 };
enum {
    STICKS3_HID_LED_RING = 1u << 0,
    STICKS3_HID_LED_OFF_HOOK = 1u << 1,
    STICKS3_HID_LED_MUTE = 1u << 2,
};

typedef enum {
    STICKS3_HID_NO_ACTION = 0,
    STICKS3_HID_TOGGLE_MUTE = 1,
    STICKS3_HID_ANSWER = 2,
    STICKS3_HID_REJECT = 3,
    STICKS3_HID_HANGUP = 4,
    STICKS3_HID_BUTTON1 = 5,
    STICKS3_HID_BUTTON2 = 6,
    STICKS3_HID_BUTTON3 = 7,
    STICKS3_HID_BUTTON4 = 8,
    STICKS3_HID_ON_HOOK = 9,
} sticks3_hid_action_t;

void sticks3_hid_init(void);
void sticks3_hid_apply_config(void);
bool sticks3_hid_config_pending(void);
bool sticks3_hid_is_custom(void);
size_t sticks3_hid_read_config(uint8_t *out, size_t max_len);
bool sticks3_hid_write_config(const uint8_t *data, size_t len);
const uint8_t *sticks3_hid_report_descriptor(uint16_t *length);
uint8_t sticks3_hid_descriptor_bcd_offset(void);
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
