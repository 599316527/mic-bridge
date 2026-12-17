#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#include "s31_screen.h"
#include "bitmap_font.h"
#include "sticks3_hid.h"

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

enum {
    HEADER_HEIGHT = 20,
    ICON_SPACING = 18,
    HEADER_BG = 0x0841,
    TEXT = 0xFFFF,
    BLUE = 0x3DFB,
    GREEN = 0x47EC,
    CYAN = 0x3EF7,
    YELLOW = 0xFEA0,
    RED = 0xFA8A,
    GRAY = 0x8410,
    LIGHT_GRAY = 0xB5B6,
    PROGRESS = 0x563F,
    PROGRESS_TRACK = 0x2986,
};

static unsigned icon_pixels(const uint16_t *pixels, unsigned slot, uint16_t color)
{
    const int left = slot * ICON_SPACING + 2;
    return count_pixels(pixels, left, 0, left + 16, HEADER_HEIGHT, color);
}

static bool same_icon_shape(const uint16_t *pixels, unsigned first, unsigned second)
{
    for (int y = 0; y < HEADER_HEIGHT; y++) {
        for (int x = 0; x < 16; x++) {
            const uint16_t *row = pixels + y * S31_SCREEN_WIDTH + x + 2;
            if ((row[first * ICON_SPACING] == HEADER_BG) != (row[second * ICON_SPACING] == HEADER_BG)) return false;
        }
    }
    return true;
}

static void assert_name_glyph(const uint16_t *pixels, const uint8_t *font, unsigned left, char letter)
{
    unsigned width;
    const uint8_t *glyph = bitmap_font_glyph(font, letter, &width);
    assert(width == 8);
    for (unsigned row = 0; row < 16; row++) {
        for (unsigned column = 0; column < width; column++) {
            const uint16_t expected = glyph[row] & (0x80 >> column) ? BLUE : HEADER_BG;
            assert(pixels[(2 + row) * S31_SCREEN_WIDTH + left + column] == expected);
        }
    }
}

int main(void)
{
    FILE *file = fopen("main/fonts/s31-font.bin", "rb");
    assert(file && fseek(file, 0, SEEK_END) == 0);
    const long font_size = ftell(file);
    assert(font_size > 4);
    rewind(file);
    uint8_t *font = malloc(font_size);
    assert(font && fread(font, 1, font_size, file) == (size_t)font_size);
    fclose(file);

    assert(bitmap_font_u16(font) + bitmap_font_u16(font + 2) == 4038);
    unsigned width;
    const uint8_t *fallback = bitmap_font_glyph(font, '?', &width);
    const char *title_glyphs = "上白石萌音广播电台中字（）…";
    while (*title_glyphs) {
        const uint32_t codepoint = bitmap_font_next_codepoint(&title_glyphs);
        const uint8_t *glyph = bitmap_font_glyph(font, codepoint, &width);
        assert(glyph != fallback && codepoint != '?');
    }

    static uint16_t pixels[S31_SCREEN_WIDTH * S31_SCREEN_HEIGHT];
    static uint16_t row_snapshot[S31_SCREEN_WIDTH * 18];
    static uint16_t header_snapshot[S31_SCREEN_WIDTH * HEADER_HEIGHT];
    s31_screen_t screen = {0};
    s31_audio_view_t view = {
        .format = AUDIO_FORMAT(48000, 2),
        .compressed = true,
        .mic_name = "BridgeMic-VeryLongName01",
    };
    for (unsigned x = 0; x < S31_SCREEN_WIDTH; x++) {
        view.waveform[x].low = INT16_MIN;
        view.waveform[x].high = INT16_MAX;
    }
    s31_screen_draw(&screen, pixels, font, &view, 0);
    assert(count_pixels(pixels, 0, 0, 128, HEADER_HEIGHT, HEADER_BG) == 128 * HEADER_HEIGHT);
    assert(count_pixels(pixels, 0, 22, 128, 38, LIGHT_GRAY) > 80);
    assert(count_pixels(pixels, 2, 22, 10, 38, LIGHT_GRAY) > 10);
    assert(count_pixels(pixels, 0, 40, 128, 42, 0) == 256);
    assert(count_pixels(pixels, 0, 42, 128, 43, CYAN) == 128);

    // The name scrolls in the gap even when all six icons are shown.
    view.usb_connected = true;
    view.ble_connected = true;
    view.bt_mic_enabled = true;
    view.usb_mic_enabled = true;
    view.hid_report_received = true;
    view.hid_leds = STICKS3_HID_LED_OFF_HOOK;
    s31_screen_draw(&screen, pixels, font, &view, 100);
    assert(icon_pixels(pixels, 0, CYAN) > 20);
    assert(icon_pixels(pixels, 1, CYAN) > 20);
    // The LE mark sits to the right of the Bluetooth symbol.
    assert(count_pixels(pixels, 28, 8, 35, 13, CYAN) == 17);
    assert(icon_pixels(pixels, 2, GRAY) > 20);
    assert(icon_pixels(pixels, 3, GRAY) > 20);
    for (unsigned a = 0; a < 4; a++) {
        for (unsigned b = a + 1; b < 4; b++) assert(!same_icon_shape(pixels, a, b));
    }
    assert(count_pixels(pixels, 74, 0, 90, HEADER_HEIGHT, BLUE) > 20);
    assert_name_glyph(pixels, font, 74, 'V');
    assert(count_pixels(pixels, 0, 0, 74, HEADER_HEIGHT, BLUE) == 0);
    assert(count_pixels(pixels, 90, 0, 128, HEADER_HEIGHT, BLUE) == 0);
    assert(count_pixels(pixels, 2, 22, 10, 38, LIGHT_GRAY) > 10);
    assert(count_pixels(pixels, 0, 22, 128, 38, BLUE) == 0);
    memcpy(header_snapshot, pixels, sizeof(header_snapshot));
    memcpy(row_snapshot, pixels + 22 * S31_SCREEN_WIDTH, sizeof(row_snapshot));
    s31_screen_draw(&screen, pixels, font, &view, 300);
    assert(memcmp(header_snapshot, pixels, sizeof(header_snapshot)) == 0);
    assert(memcmp(row_snapshot, pixels + 22 * S31_SCREEN_WIDTH, sizeof(row_snapshot)) == 0);
    s31_screen_draw(&screen, pixels, font, &view, 4000);
    assert(memcmp(row_snapshot, pixels + 22 * S31_SCREEN_WIDTH, sizeof(row_snapshot)) == 0);
    assert(memcmp(header_snapshot, pixels, sizeof(header_snapshot)) != 0);
    for (unsigned row = 0; row < HEADER_HEIGHT; row++) {
        const unsigned start = row * S31_SCREEN_WIDTH;
        assert(memcmp(header_snapshot + start, pixels + start, 74 * sizeof(*pixels)) == 0);
        assert(memcmp(header_snapshot + start + 90, pixels + start + 90, 38 * sizeof(*pixels)) == 0);
    }
    const uint32_t name_cycle = 2500 + (strlen(view.mic_name) * 8 + 24 - 1) * 40;
    s31_screen_draw(&screen, pixels, font, &view, 100 + name_cycle);
    assert(memcmp(header_snapshot, pixels, sizeof(header_snapshot)) == 0);

    // A fitting suffix pauses at the right edge on each loop.
    s31_audio_view_t fitting_suffix = view;
    strcpy(fitting_suffix.mic_name, DEVICE_MIC_NAME_PREFIX "X");
    const uint32_t suffix_start = 50000;
    const uint32_t suffix_cycle = 2500 + (strlen(fitting_suffix.mic_name) * 8 + 24 - 1) * 40;
    s31_screen_draw(&screen, pixels, font, &fitting_suffix, suffix_start);
    assert_name_glyph(pixels, font, 74, '-');
    assert_name_glyph(pixels, font, 82, 'X');
    memcpy(header_snapshot, pixels, sizeof(header_snapshot));
    s31_screen_draw(&screen, pixels, font, &fitting_suffix, suffix_start + 2499);
    assert(memcmp(header_snapshot, pixels, sizeof(header_snapshot)) == 0);
    s31_screen_draw(&screen, pixels, font, &fitting_suffix, suffix_start + 4000);
    assert(memcmp(header_snapshot, pixels, sizeof(header_snapshot)) != 0);
    s31_screen_draw(&screen, pixels, font, &fitting_suffix, suffix_start + suffix_cycle);
    assert(memcmp(header_snapshot, pixels, sizeof(header_snapshot)) == 0);
    fitting_suffix.bt_mic_connected = true;
    s31_screen_draw(&screen, pixels, font, &fitting_suffix, 151000);
    fitting_suffix.bt_mic_connected = false;
    s31_screen_draw(&screen, pixels, font, &fitting_suffix, 152000);
    assert(memcmp(header_snapshot, pixels, sizeof(header_snapshot)) == 0);

    const s31_audio_view_t short_name = { .bt_mic_enabled = true, .mic_name = DEVICE_MIC_NAME_PREFIX "X" };
    s31_screen_draw(&screen, pixels, font, &short_name, 4000);
    assert_name_glyph(pixels, font, 20, 'B');

    view.usb_mic_connected = true;
    view.bt_mic_connected = true;
    s31_screen_draw(&screen, pixels, font, &view, 300);
    assert(icon_pixels(pixels, 0, CYAN) > 20 && icon_pixels(pixels, 1, CYAN) > 20);
    assert(icon_pixels(pixels, 2, GREEN) > 20 && icon_pixels(pixels, 3, BLUE) > 20);
    assert(count_pixels(pixels, 74, 0, 90, HEADER_HEIGHT, HEADER_BG) == 16 * HEADER_HEIGHT);

    // The two groups pack toward their respective edges when icons are hidden.
    view.usb_connected = false;
    view.ble_connected = false;
    view.bt_mic_connected = false;
    view.hid_report_received = false;
    view.hid_leds = 0;
    s31_screen_draw(&screen, pixels, font, &view, 300);
    assert(icon_pixels(pixels, 0, GREEN) > 20 && icon_pixels(pixels, 1, GRAY) > 20);
    assert(icon_pixels(pixels, 2, BLUE) > 20);
    view.usb_mic_connected = false;
    view.bt_mic_connected = true;
    view.hid_report_received = true;
    view.hid_leds = STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE;
    s31_screen_draw(&screen, pixels, font, &view, 300);
    assert(icon_pixels(pixels, 0, GRAY) > 20 && icon_pixels(pixels, 1, BLUE) > 20);
    assert(count_pixels(pixels, 92, 0, 108, HEADER_HEIGHT, GREEN) > 20);
    assert(count_pixels(pixels, 110, 0, 126, HEADER_HEIGHT, RED) > 20);
    for (int offset = 0; offset < 16; offset++) {
        assert(pixels[(2 + offset) * S31_SCREEN_WIDTH + 110 + offset] == RED);
    }
    assert(count_pixels(pixels, 0, 22, 128, 38, LIGHT_GRAY) > 80);
    view.hid_leds = 0;
    s31_screen_draw(&screen, pixels, font, &view, 300);
    assert(count_pixels(pixels, 92, 0, 108, HEADER_HEIGHT, HEADER_BG) == 16 * HEADER_HEIGHT);
    assert(count_pixels(pixels, 110, 0, 126, HEADER_HEIGHT, GREEN) > 20);
    view.hid_report_received = false;
    view.hid_leds = STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE;
    s31_screen_draw(&screen, pixels, font, &view, 300);
    assert(count_pixels(pixels, 92, 0, 126, HEADER_HEIGHT, HEADER_BG) == 34 * HEADER_HEIGHT);

    // Stream duration overlays the waveform at the bottom right.
    view.stream_active = true;
    view.loaded_seconds = 92;
    s31_screen_draw(&screen, pixels, font, &view, 0);
    assert(count_pixels(pixels, 30, 127, 70, 128, TEXT) > 5);
    assert(count_pixels(pixels, 78, 114, 126, 128, TEXT) > 35);
    assert(count_pixels(pixels, 0, 125, 30, 126, CYAN) == 30);
    assert(count_pixels(pixels, 0, 126, 30, 128, 0) == 60);
    view.usb_mic_enabled = false;
    s31_screen_draw(&screen, pixels, font, &view, 0);
    assert(count_pixels(pixels, 0, 125, 30, 126, CYAN) == 30);
    view.usb_mic_enabled = true;

    // Offline filename scrolls beneath the format row while the Bluetooth name is visible.
    view.stream_active = false;
    view.offline_mode = true;
    view.bt_mic_connected = false;
    view.offline = (offline_playback_status_t){
        .name = "Meeting recording with a long title.opus",
        .playing = true,
        .played_bytes = 48000 * 4 * 30,
        .total_bytes = 48000 * 4 * 60,
    };
    s31_screen_draw(&screen, pixels, font, &view, 0);
    assert(count_pixels(pixels, 0, 40, 128, 56, TEXT) > 80);
    memcpy(row_snapshot, pixels + 40 * S31_SCREEN_WIDTH, sizeof(row_snapshot));
    s31_screen_draw(&screen, pixels, font, &view, 4000);
    assert(memcmp(row_snapshot, pixels + 40 * S31_SCREEN_WIDTH, sizeof(row_snapshot)) != 0);
    assert(count_pixels(pixels, 2, 126, 42, 127, TEXT) > 5);
    assert(count_pixels(pixels, 2, 113, 42, 114, YELLOW) == 40);
    assert(count_pixels(pixels, 42, 124, 128, 125, YELLOW) == 86);
    assert(count_pixels(pixels, 42, 125, 128, 127, 0) == 172);
    assert(count_pixels(pixels, 0, 127, 64, 128, PROGRESS) == 64);
    assert(count_pixels(pixels, 64, 127, 128, 128, PROGRESS_TRACK) == 64);

    view.offline.playing = false;
    s31_screen_draw(&screen, pixels, font, &view, 0);
    assert(count_pixels(pixels, 42, 124, 128, 125, YELLOW) == 86);
    assert(count_pixels(pixels, 58, 86, 62, 99, TEXT) == 52);
    assert(count_pixels(pixels, 67, 86, 71, 99, TEXT) == 52);

    strcpy(view.offline.name, "上白石萌音 good-night letter");
    s31_screen_draw(&screen, pixels, font, &view, 0);
    const uint8_t *first_glyph = bitmap_font_glyph(font, 0x4e0a, &width);
    assert(width == 16);
    for (unsigned row = 0; row < 16; row++) {
        for (unsigned column = 0; column < width; column++) {
            const bool ink = first_glyph[row * 2 + column / 8] & (0x80 >> (column % 8));
            assert(pixels[(40 + row) * S31_SCREEN_WIDTH + 2 + column] == (ink ? TEXT : 0));
        }
    }
    free(font);

    puts("s31_screen: connection icons, scrolling rows, waveform and playback overlays passed");
    return 0;
}
