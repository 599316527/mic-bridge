#pragma once

#include "audio_stream.h"

#ifdef ESP_PLATFORM
#include "esp_err.h"
#include "sdkconfig.h"

#if CONFIG_IDF_TARGET_ESP32
static inline uint32_t usb_microphone_rate(void) { return 0; }
static inline void usb_microphone_schedule_profile(void) {}
static inline bool usb_speaker_audio_active(void) { return false; }
bool audio_stream_source_ready(audio_source_t source);
#else

#define USB_MIC_INTERFACE 1
#if CONFIG_IDF_TARGET_ESP32S3 || CONFIG_MICBRIDGE_STICKS3
#define USB_SPEAKER_CONTROL_INTERFACE 4
#define USB_SPEAKER_STREAM_INTERFACE 5
#else
#define USB_SPEAKER_CONTROL_INTERFACE 3
#define USB_SPEAKER_STREAM_INTERFACE 4
#endif
#define USB_SPEAKER_STRING 5
#define USB_SPEAKER_OUT 0x03

esp_err_t usb_microphone_init(void);
void usb_microphone_schedule_profile(void);
bool usb_speaker_audio_active(void);
#endif
#endif

#if !CONFIG_IDF_TARGET_ESP32
uint32_t usb_microphone_rate(void);
uint8_t usb_microphone_channels(void);
audio_source_t usb_microphone_source(void);
bool usb_microphone_source_ready(audio_source_t source);

static inline bool audio_stream_source_ready(audio_source_t source)
{
    return usb_microphone_source_ready(source);
}
#endif
