#pragma once

#include "device_identity.h"
#include "sticks3_hid.h"
#if CONFIG_BT_HID_DEVICE_ENABLED
#include "bt_hid.h"
#endif

typedef enum { DEVICE_HID_NONE, DEVICE_HID_USB, DEVICE_HID_BLUETOOTH } device_hid_transport_t;

#if CONFIG_IDF_TARGET_ESP32S31
bool device_hid_read_led_report(uint8_t *value);
#endif

#if CONFIG_IDF_TARGET_ESP32S31 && CONFIG_BT_HID_DEVICE_ENABLED
#define DEVICE_HID_ROUTES_SIZE (STICKS3_HID_STATUS_SIZE + 2)
void device_hid_read_routes(uint8_t value[DEVICE_HID_ROUTES_SIZE]);
bool device_hid_write_route(const uint8_t *value, uint16_t len);
device_hid_transport_t device_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE]);
bool device_hid_control(uint8_t action);
#else
static inline device_hid_transport_t device_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
#if CONFIG_BT_HID_DEVICE_ENABLED
    if (device_bt_mic_enabled()) {
        bt_hid_status(value);
        return DEVICE_HID_BLUETOOTH;
    }
#endif
#if !CONFIG_IDF_TARGET_ESP32
    sticks3_hid_status(value);
#endif
    return DEVICE_HID_USB;
}

static inline bool device_hid_control(uint8_t action)
{
#if CONFIG_BT_HID_DEVICE_ENABLED
    uint8_t status[STICKS3_HID_STATUS_SIZE];
    if (device_hid_status(status) == DEVICE_HID_BLUETOOTH) return bt_hid_control(action);
#endif
#if !CONFIG_IDF_TARGET_ESP32
    return sticks3_hid_control(action);
#else
    return false;
#endif
}
#endif

static inline size_t device_hid_read_config(uint8_t *out, size_t max_len)
{
#if !CONFIG_IDF_TARGET_ESP32
    return sticks3_hid_read_config(out, max_len);
#elif CONFIG_BT_HID_DEVICE_ENABLED
    return bt_hid_read_config(out, max_len);
#else
    (void)out;
    (void)max_len;
    return 0;
#endif
}

static inline bool device_hid_write_config(const uint8_t *data, size_t len)
{
#if !CONFIG_IDF_TARGET_ESP32
    return sticks3_hid_write_config(data, len);
#elif CONFIG_BT_HID_DEVICE_ENABLED
    return bt_hid_write_config(data, len);
#else
    (void)data;
    (void)len;
    return false;
#endif
}
