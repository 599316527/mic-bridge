#include "device_hid.h"

#if CONFIG_IDF_TARGET_ESP32S31
#include "usb_microphone.h"

#if CONFIG_BT_HID_DEVICE_ENABLED

#include <stdatomic.h>
#include <string.h>

static atomic_uchar preferred_route;

void device_hid_read_routes(uint8_t value[DEVICE_HID_ROUTES_SIZE])
{
    uint8_t *status = value + 2;
    uint8_t bt[STICKS3_HID_STATUS_SIZE] = {0};
    sticks3_hid_status(status);
    if (device_bt_mic_enabled()) bt_hid_status(bt);

    const uint8_t ready =
        ((status[1] & 1u) && usb_microphone_bus_active() ? DEVICE_HID_USB : 0) |
        ((bt[1] & 1u) ? DEVICE_HID_BLUETOOTH : 0);
    const uint8_t selected = ready == (DEVICE_HID_USB | DEVICE_HID_BLUETOOTH)
        ? atomic_load(&preferred_route) : ready;
    value[0] = ready;
    value[1] = selected;
    if (selected == DEVICE_HID_BLUETOOTH) memcpy(status, bt, sizeof(bt));
    else if (selected == DEVICE_HID_NONE) status[1] = status[2] = 0;
}

device_hid_transport_t device_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
    uint8_t routes[DEVICE_HID_ROUTES_SIZE];
    device_hid_read_routes(routes);
    memcpy(value, routes + 2, STICKS3_HID_STATUS_SIZE);
    return routes[1];
}

static bool press_route(uint8_t route, uint8_t action)
{
    switch (route) {
    case DEVICE_HID_USB:
        return usb_microphone_bus_active() && sticks3_hid_control(action);
    case DEVICE_HID_BLUETOOTH:
        return device_bt_mic_enabled() && bt_hid_control(action);
    default:
        return false;
    }
}

bool device_hid_control(uint8_t action)
{
    uint8_t status[STICKS3_HID_STATUS_SIZE];
    return press_route(device_hid_status(status), action);
}

bool device_hid_write_route(const uint8_t *value, uint16_t len)
{
    if (len != 1 && len != 2) return false;
    const uint8_t route = value[0];
    if (route != DEVICE_HID_USB && route != DEVICE_HID_BLUETOOTH) return false;
    uint8_t routes[DEVICE_HID_ROUTES_SIZE];
    device_hid_read_routes(routes);
    if (len == 2) return routes[1] == route && press_route(route, value[1]);
    if (!(routes[0] & route)) return false;
    atomic_store(&preferred_route, route);
    return true;
}

#endif

bool device_hid_read_led_report(uint8_t *value)
{
    uint8_t status[STICKS3_HID_STATUS_SIZE];
    const device_hid_transport_t route = device_hid_status(status);
    if (!(status[1] & 1u)) return false;
#if CONFIG_BT_HID_DEVICE_ENABLED
    if (route == DEVICE_HID_BLUETOOTH) return bt_hid_read_led_report(value);
#endif
    return route == DEVICE_HID_USB && usb_microphone_bus_active() && sticks3_hid_read_led_report(value);
}
#endif
