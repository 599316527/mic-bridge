#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define DEVICE_SERIAL_LENGTH 12
#define DEVICE_SUFFIX_MAX 16
#define DEVICE_MIC_NAME_PREFIX "BridgeMic-"
#define DEVICE_NAME_INFO_MAX (DEVICE_SERIAL_LENGTH + DEVICE_SUFFIX_MAX)
#define DEVICE_MIC_MODE_USB 0x01u
#define DEVICE_MIC_MODE_BT  0x02u
#define DEVICE_MIC_MODE_MASK (DEVICE_MIC_MODE_USB | DEVICE_MIC_MODE_BT)

typedef struct {
    char serial[DEVICE_SERIAL_LENGTH + 1];
    char bluetooth_name[sizeof("MicBridge-") + DEVICE_SUFFIX_MAX];
    char microphone_name[sizeof(DEVICE_MIC_NAME_PREFIX) + DEVICE_SUFFIX_MAX];
#ifdef ESP_PLATFORM
    char speaker_name[sizeof("BridgeIn-") + DEVICE_SUFFIX_MAX];
#endif
} device_identity_t;

#ifdef ESP_PLATFORM
#include "sdkconfig.h"
#include "esp_err.h"
esp_err_t device_identity_init(void);
#endif

#ifdef MICBRIDGE_RP2040
#define DEVICE_USB_VENDOR_ID 0xcafe
#define DEVICE_USB_PRODUCT_ID 0x4030
#else
#define DEVICE_USB_VENDOR_ID 0x303a
#if CONFIG_MICBRIDGE_STICKS3
#define DEVICE_USB_PRODUCT_ID 0x8456 // Espressif PID allocated to MicBridge.
#else
#define DEVICE_USB_PRODUCT_ID 0x4001
#endif
#endif

const device_identity_t *device_identity(void);
void device_identity_format_names(device_identity_t *identity);
bool device_name_valid(const uint8_t *value, size_t length);
bool device_name_available(void);
bool device_name_load(char suffix[DEVICE_SUFFIX_MAX + 1]);
bool device_name_store(const uint8_t *value, size_t length);
size_t device_name_info(uint8_t value[DEVICE_NAME_INFO_MAX]);
#if CONFIG_IDF_TARGET_ESP32S31
uint8_t device_mic_mode_active(void);
uint8_t device_mic_mode_saved(void);
bool device_mic_mode_store(uint8_t mode);
static inline bool device_usb_mic_enabled(void) { return (device_mic_mode_active() & DEVICE_MIC_MODE_USB) != 0; }
static inline bool device_bt_mic_enabled(void) { return (device_mic_mode_active() & DEVICE_MIC_MODE_BT) != 0; }
#elif CONFIG_IDF_TARGET_ESP32
static inline bool device_usb_mic_enabled(void) { return false; }
static inline bool device_bt_mic_enabled(void) { return true; }
#else
static inline bool device_usb_mic_enabled(void) { return true; }
static inline bool device_bt_mic_enabled(void) { return false; }
#endif
