#pragma once

#include <stddef.h>
#include "esp_err.h"
#include "sticks3_hid.h"

esp_err_t bt_hid_init(void (*registered)(void), void (*connected)(const uint8_t *peer));
bool bt_hid_registered(void);
void bt_hid_connect(const uint8_t *peer);
void bt_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE]);
bool bt_hid_read_led_report(uint8_t *value);
bool bt_hid_control(uint8_t action);
size_t bt_hid_read_config(uint8_t *out, size_t max_len);
bool bt_hid_write_config(const uint8_t *data, size_t len);
