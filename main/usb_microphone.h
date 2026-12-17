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
#define USB_SPEAKER_CONTROL_INTERFACE 4
#define USB_SPEAKER_STREAM_INTERFACE 5
#define USB_SPEAKER_STRING 5
#define USB_SPEAKER_OUT 0x03

esp_err_t usb_microphone_init(void);
bool usb_speaker_audio_active(void);
#if CONFIG_IDF_TARGET_ESP32S31
bool usb_microphone_bus_active(void);
#endif
#endif
#endif

#if !CONFIG_IDF_TARGET_ESP32
void usb_microphone_schedule_profile(void);
uint32_t usb_microphone_rate(void);
uint8_t usb_microphone_channels(void);
audio_source_t usb_microphone_source(void);
bool usb_microphone_source_ready(audio_source_t source);

static inline bool audio_stream_source_ready(audio_source_t source)
{
    return usb_microphone_source_ready(source);
}
#endif
