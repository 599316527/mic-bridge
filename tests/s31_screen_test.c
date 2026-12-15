#include <assert.h>
#include <stdio.h>
#include <string.h>

#include "s31_screen.h"

static unsigned count_pixels(const uint16_t *pixels, int x0, int y0, int x1, int y1, uint16_t color)
{
    unsigned count = 0;
    for (int y = y0; y < y1; y++) {
        for (int x = x0; x < x1; x++) {
            if (pixels[y * S31_SCREEN_WIDTH + x] == color) count++;
        }
    }
    return count;
}

static unsigned count_nonblack(const uint16_t *pixels, int x0, int y0, int x1, int y1)
{
    unsigned count = 0;
    for (int y = y0; y < y1; y++) {
        for (int x = x0; x < x1; x++) {
            if (pixels[y * S31_SCREEN_WIDTH + x] != 0) count++;
        }
    }
    return count;
}

int main(void)
{
    static uint16_t pixels[S31_SCREEN_WIDTH * S31_SCREEN_HEIGHT];

    // 1. Classic BT enabled & connected + USB enabled + 48kHz 2ch Opus + waveform
    s31_audio_view_t view = {
        .format = AUDIO_FORMAT(48000, 2),
        .compressed = true,
        .usb_mic_enabled = true,
        .bt_mic_enabled = true,
        .bt_mic_connected = true,
        .mic_name = "BridgeMic-S31",
    };
    for (unsigned x = 0; x < S31_SCREEN_WIDTH; x++) {
        view.waveform[x].low = -20000;
        view.waveform[x].high = 20000;
    }
    s31_screen_draw(pixels, &view, 0);
    // Header has white BT mic name and blue BT icon
    assert(count_pixels(pixels, 16, 0, 126, 20, 0xFFFF) > 80);
    assert(count_pixels(pixels, 2, 2, 13, 17, 0x3DFB) > 15);
    // Row 2 has green connected status dot + CJK text
    assert(count_pixels(pixels, 0, 22, 128, 40, 0x47EC) > 40);
    // Row 3 has format text ("48kHz 2ch Opus")
    assert(count_pixels(pixels, 0, 41, 128, 59, 0xFFFF) > 80);
    // Waveform drawn in cyan (USB + BT)
    assert(count_pixels(pixels, 0, 63, 128, 126, 0x3EF7) > 2000);

    // 2. Classic BT enabled & unconnected -> blinking blue dot + amber text + blue waveform
    view.usb_mic_enabled = false;
    view.bt_mic_connected = false;
    view.compressed = false;
    view.format = AUDIO_FORMAT(16000, 1);
    s31_screen_draw(pixels, &view, 100);
    const unsigned blue_on = count_pixels(pixels, 0, 22, 14, 40, 0x3DFB);
    assert(blue_on > 20);
    assert(count_pixels(pixels, 14, 22, 128, 40, 0xFD60) > 40);
    assert(count_pixels(pixels, 0, 63, 128, 126, 0x3DFB) > 2000);

    s31_screen_draw(pixels, &view, 300);
    assert(count_pixels(pixels, 0, 22, 14, 40, 0x3DFB) == 0);
    assert(count_pixels(pixels, 0, 22, 14, 40, 0x10A2) == blue_on);

    // 3. Long mic name scrolls smoothly over time without overflowing header
    strcpy(view.mic_name, "BridgeMic-VeryLongName01");
    s31_screen_draw(pixels, &view, 0);
    uint16_t snapshot[S31_SCREEN_WIDTH * 20];
    memcpy(snapshot, pixels, sizeof(snapshot));
    s31_screen_draw(pixels, &view, 4000);
    assert(memcmp(snapshot, pixels, sizeof(snapshot)) != 0);

    // 4. USB only + offline playing -> yellow waveform
    view.usb_mic_enabled = true;
    view.bt_mic_enabled = false;
    view.ble_connected = false;
    view.offline_mode = true;
    view.offline_playing = true;
    s31_screen_draw(pixels, &view, 0);
    assert(count_pixels(pixels, 0, 63, 128, 126, 0xFEA0) > 2000);
    assert(count_nonblack(pixels, 15, 22, 128, 40) > 40);

    puts("s31_screen: header marquee, Bluetooth state, audio format, and waveform rendering passed");
    return 0;
}
