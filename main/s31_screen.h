#pragma once

#include <stdbool.h>
#include <stdint.h>

#include "device_identity.h"
#include "stream_core.h"

enum { S31_SCREEN_WIDTH = 128, S31_SCREEN_HEIGHT = 128 };

typedef struct {
    int16_t low;
    int16_t high;
} s31_waveform_point_t;

typedef struct {
    uint32_t format;
    bool compressed;
    bool offline_mode;
    bool offline_playing;
    bool speaker_mode;
    bool usb_mic_enabled;
    bool bt_mic_enabled;
    bool bt_mic_connected;
    bool ble_connected;
    char mic_name[sizeof("BridgeMic-") + DEVICE_SUFFIX_MAX];
    s31_waveform_point_t waveform[S31_SCREEN_WIDTH];
} s31_audio_view_t;

void s31_screen_draw(uint16_t *pixels, const s31_audio_view_t *view, uint32_t now_ms);
