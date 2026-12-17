#pragma once

#include "device_identity.h"
#include "sticks3_hid.h"
#if CONFIG_BT_HID_DEVICE_ENABLED
#include "bt_hid.h"
#endif

// Bluetooth microphone mode selects Bluetooth HID, including when both outputs are enabled.
static inline void device_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
#if CONFIG_BT_HID_DEVICE_ENABLED
    if (device_bt_mic_enabled()) {
        bt_hid_status(value);
        return;
    }
#endif
#if !CONFIG_IDF_TARGET_ESP32
    sticks3_hid_status(value);
#endif
}

static inline bool device_hid_control(uint8_t action)
{
#if CONFIG_BT_HID_DEVICE_ENABLED
    if (device_bt_mic_enabled()) return bt_hid_control(action);
#endif
#if !CONFIG_IDF_TARGET_ESP32
    return sticks3_hid_control(action);
#else
    return false;
#endif
}
