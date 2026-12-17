#pragma once

#include <stdbool.h>
#include <stdint.h>

#include "device_identity.h"
#include "offline_audio.h"

enum { S31_SCREEN_WIDTH = 128, S31_SCREEN_HEIGHT = 128 };

typedef struct {
    int16_t low;
    int16_t high;
} s31_waveform_point_t;

typedef struct {
    uint32_t format;
    uint32_t loaded_seconds;
    bool compressed;
    bool offline_mode;
    offline_playback_status_t offline;
    bool stream_active;
    bool speaker_mode;
    bool usb_mic_enabled;
    bool usb_mic_connected;
    bool bt_mic_enabled;
    bool bt_mic_connected;
    bool usb_connected;
    bool ble_connected;
    bool hid_report_received;
    uint8_t hid_leds;
    char mic_name[sizeof(DEVICE_MIC_NAME_PREFIX) + DEVICE_SUFFIX_MAX];
    s31_waveform_point_t waveform[S31_SCREEN_WIDTH];
} s31_audio_view_t;

typedef struct {
    unsigned mic_name_width;
    uint32_t mic_name_started_at;
    char mic_name[sizeof(DEVICE_MIC_NAME_PREFIX) + DEVICE_SUFFIX_MAX];
} s31_screen_t;

void s31_screen_draw(s31_screen_t *screen, uint16_t *pixels, const uint8_t *font,
                     const s31_audio_view_t *view, uint32_t now_ms);
