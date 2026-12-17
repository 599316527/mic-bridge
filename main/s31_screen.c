#include "s31_screen.h"
#include "bitmap_font.h"
#include "sticks3_hid.h"

#include <inttypes.h>
#include <stdio.h>
#include <string.h>

enum {
    FONT_HEIGHT = 16,
    MIC_NAME_PREFIX_WIDTH = (sizeof(DEVICE_MIC_NAME_PREFIX) - 1) * 8,
    TITLE_HOLD_MS = 2500,
    TITLE_MS_PER_PIXEL = 40,
    TITLE_GAP = 24,
    HEADER_HEIGHT = 20,
    ICON_SIZE = 16,
    ICON_GAP = 2,
    ICON_SPACING = ICON_SIZE + ICON_GAP,
    TEXT_INSET = 2,
    TEXT_ROW_HEIGHT = FONT_HEIGHT + 2,
    PROGRESS_HEIGHT = 1,
    WAVE_PADDING = 2,
    // The last visible row of the duration glyphs is row 13 of the cell.
    DURATION_INK_BOTTOM = 14,
};

enum {
    COLOR_BG = 0x0000,
    COLOR_HEADER_BG = 0x0841,
    COLOR_DIVIDER = 0x2104,
    COLOR_BASELINE = 0x18E3,
    COLOR_TEXT = 0xFFFF,
    COLOR_SECONDARY = 0xB5B6,
    COLOR_GRAY = 0x8410,
    COLOR_BLUE = 0x3DFB,
    COLOR_GREEN = 0x47EC,
    COLOR_CYAN = 0x3EF7,
    COLOR_YELLOW = 0xFEA0,
    COLOR_PROGRESS = 0x563F,
    COLOR_PROGRESS_TRACK = 0x2986,
    COLOR_PURPLE = 0xB3DF,
    COLOR_RED = 0xFA8A,
};

static unsigned draw_text_clipped(uint16_t *pixels, const uint8_t *font, const char *text, int x, int y,
                                  uint16_t color, int left, int right)
{
    const int start = x;
    while (*text) {
        if (pixels && x >= right) break;
        const uint32_t code = bitmap_font_next_codepoint(&text);
        unsigned width;
        const uint8_t *glyph = bitmap_font_glyph(font, code, &width);
        if (pixels && x + (int)width > left) {
            for (int row = 0; row < FONT_HEIGHT; row++) {
                const int py = y + row;
                if (py < 0 || py >= S31_SCREEN_HEIGHT) continue;
                for (unsigned col = 0; col < width; col++) {
                    if (!(glyph[row * (width / 8) + col / 8] & (0x80 >> (col % 8)))) continue;
                    const int px = x + (int)col;
                    if (px >= left && px < right) {
                        pixels[py * S31_SCREEN_WIDTH + px] = color;
                    }
                }
            }
        }
        x += (int)width;
    }
    return (unsigned)(x - start);
}

static void draw_marquee(uint16_t *pixels, const uint8_t *font, const char *text, int y, int left, int right,
                         uint16_t color, uint32_t elapsed_ms, unsigned prefix_width)
{
    const unsigned width = draw_text_clipped(NULL, font, text, 0, 0, 0, 0, S31_SCREEN_WIDTH);
    const unsigned box = (unsigned)(right - left);
    unsigned offset = 0;
    const unsigned loop = width + TITLE_GAP;
    if (width > box) {
        const uint32_t cycle = TITLE_HOLD_MS + (loop - 1u) * TITLE_MS_PER_PIXEL;
        const uint32_t phase = elapsed_ms % cycle;
        const unsigned end_offset = width - box;
        // Hold at the end if the suffix fits, otherwise at the start of the suffix.
        offset = end_offset < prefix_width ? end_offset : prefix_width;
        if (phase >= TITLE_HOLD_MS) {
            offset += 1u + (phase - TITLE_HOLD_MS) / TITLE_MS_PER_PIXEL;
            if (offset >= loop) offset -= loop;
        }
    }
    draw_text_clipped(pixels, font, text, left - (int)offset, y, color, left, right);
    if (offset) draw_text_clipped(pixels, font, text, left + (int)(loop - offset), y, color, left, right);
}

static void fill_rect(uint16_t *pixels, int x0, int y0, int w, int h, uint16_t color)
{
    for (int y = y0; y < y0 + h; y++) {
        if (y < 0 || y >= S31_SCREEN_HEIGHT) continue;
        for (int x = x0; x < x0 + w; x++) {
            if (x < 0 || x >= S31_SCREEN_WIDTH) continue;
            pixels[y * S31_SCREEN_WIDTH + x] = color;
        }
    }
}

static const uint16_t usb_icon[ICON_SIZE] = {
    0x0180, 0x03c0, 0x07e0, 0x0180, 0x0180, 0x19b8, 0x3db8, 0x1998,
    0x1998, 0x1bf8, 0x0f80, 0x0180, 0x0180, 0x03c0, 0x03c0, 0x0000,
};

// Bluetooth symbol with an LE mark on the right.
static const uint16_t ble_control_icon[ICON_SIZE] = {
    0x0000, 0x0000, 0x1000, 0x1800, 0x1400, 0x9200, 0x548e, 0x3888,
    0x388c, 0x5488, 0x92ee, 0x1400, 0x1800, 0x1000, 0x0000, 0x0000,
};

static const uint16_t bt_mic_icon[ICON_SIZE] = {
    0x3c00, 0x7e00, 0x7e10, 0x7e18, 0x7e14, 0x7e52, 0x7e34, 0x3c18,
    0x8134, 0x8152, 0x4214, 0x3c18, 0x1810, 0x1800, 0x3c00, 0x0000,
};

static const uint16_t usb_mic_icon[ICON_SIZE] = {
    0x3c00, 0x7e00, 0x7e10, 0x7e38, 0x7e7c, 0x7e10, 0x7e56, 0x3c52,
    0x8134, 0x8118, 0x4210, 0x3c00, 0x1800, 0x1800, 0x3c00, 0x0000,
};

static const uint16_t phone_icon[ICON_SIZE] = {
    0x0c00, 0x1e00, 0x3f00, 0x3f00, 0x7e00, 0x7c00, 0x7000, 0x3000,
    0x3800, 0x1c00, 0x0e70, 0x07f8, 0x03fc, 0x01fc, 0x0078, 0x0000,
};

static const uint16_t hid_mic_icon[ICON_SIZE] = {
    0x03c0, 0x07e0, 0x07e0, 0x07e0, 0x07e0, 0x07e0, 0x07e0, 0x07e0,
    0x13c8, 0x1008, 0x1818, 0x0ff0, 0x03c0, 0x0180, 0x07e0, 0x0000,
};

static const uint16_t hid_muted_icon[ICON_SIZE] = {
    0x83c0, 0x47e0, 0x27e0, 0x17e0, 0x0be0, 0x05e0, 0x02e0, 0x0560,
    0x1488, 0x1048, 0x1828, 0x0fd0, 0x03c8, 0x0184, 0x07e2, 0x0001,
};

static void draw_icon(uint16_t *pixels, int left, int top, const uint16_t rows[ICON_SIZE], uint16_t color)
{
    for (unsigned y = 0; y < ICON_SIZE; y++) {
        for (unsigned x = 0; x < ICON_SIZE; x++) {
            if (rows[y] & (1u << (ICON_SIZE - 1 - x))) {
                pixels[(top + y) * S31_SCREEN_WIDTH + left + x] = color;
            }
        }
    }
}

static void draw_header(s31_screen_t *screen, uint16_t *pixels, const uint8_t *font,
                        const s31_audio_view_t *view, uint32_t now_ms)
{
    fill_rect(pixels, 0, 0, S31_SCREEN_WIDTH, HEADER_HEIGHT, COLOR_HEADER_BG);
    const int top = (HEADER_HEIGHT - ICON_SIZE) / 2;
    int left = TEXT_INSET;
    if (view->usb_connected) {
        draw_icon(pixels, left, top, usb_icon, COLOR_CYAN);
        left += ICON_SPACING;
    }
    if (view->ble_connected) {
        draw_icon(pixels, left, top, ble_control_icon, COLOR_CYAN);
        left += ICON_SPACING;
    }
    if (view->usb_mic_enabled) {
        draw_icon(pixels, left, top, usb_mic_icon, view->usb_mic_connected ? COLOR_GREEN : COLOR_GRAY);
        left += ICON_SPACING;
    }
    if (view->bt_mic_enabled) {
        draw_icon(pixels, left, top, bt_mic_icon, view->bt_mic_connected ? COLOR_BLUE : COLOR_GRAY);
        left += ICON_SPACING;
    }
    int right = S31_SCREEN_WIDTH - TEXT_INSET;
    if (view->hid_report_received) {
        const bool muted = view->hid_leds & STICKS3_HID_LED_MUTE;
        right -= ICON_SIZE;
        draw_icon(pixels, right, top, muted ? hid_muted_icon : hid_mic_icon, muted ? COLOR_RED : COLOR_GREEN);
        right -= ICON_GAP;
    }
    if (view->hid_report_received && (view->hid_leds & STICKS3_HID_LED_OFF_HOOK)) {
        right -= ICON_SIZE;
        draw_icon(pixels, right, top, phone_icon, COLOR_GREEN);
        right -= ICON_GAP;
    }
    if (view->bt_mic_enabled && !view->bt_mic_connected) {
        const unsigned width = right - left;
        if (screen->mic_name_width != width || strcmp(screen->mic_name, view->mic_name) != 0) {
            screen->mic_name_width = width;
            screen->mic_name_started_at = now_ms;
            strcpy(screen->mic_name, view->mic_name);
        }
        draw_marquee(pixels, font, view->mic_name, top, left, right, COLOR_BLUE,
                     now_ms - screen->mic_name_started_at, MIC_NAME_PREFIX_WIDTH);
    } else {
        screen->mic_name_width = 0;
    }
    fill_rect(pixels, 0, HEADER_HEIGHT, S31_SCREEN_WIDTH, 1, COLOR_DIVIDER);
}

static uint16_t waveform_color(const s31_audio_view_t *view)
{
    if (view->speaker_mode) return COLOR_PURPLE;
    return view->offline_mode ? COLOR_YELLOW : COLOR_CYAN;
}

static void draw_waveform(uint16_t *pixels, const s31_waveform_point_t *waveform, int top, int bottom,
                          uint16_t color)
{
    const int center = (top + bottom) / 2;
    fill_rect(pixels, 0, center, S31_SCREEN_WIDTH, 1, COLOR_BASELINE);
    for (int x = 0; x < S31_SCREEN_WIDTH; x++) {
        int first = center - ((int)waveform[x].high * (center - top) + 16384) / 32768;
        int last = center + (-(int)waveform[x].low * (bottom - center) + 16384) / 32768;
        if (first < top) first = top;
        if (last > bottom) last = bottom;
        if (waveform[x].high == 0 && waveform[x].low == 0) continue;
        for (int y = first; y <= last; y++) {
            pixels[y * S31_SCREEN_WIDTH + x] = color;
        }
    }
}

static void draw_pause(uint16_t *pixels, int center_y)
{
    enum { RADIUS = 14, CENTER_X = S31_SCREEN_WIDTH / 2 };
    for (int y = -RADIUS; y <= RADIUS; y++) {
        for (int x = -RADIUS; x <= RADIUS; x++) {
            const int distance = x * x + y * y;
            if (distance <= RADIUS * RADIUS) {
                pixels[(center_y + y) * S31_SCREEN_WIDTH + CENTER_X + x] =
                    distance >= (RADIUS - 1) * (RADIUS - 1) ? COLOR_SECONDARY : COLOR_HEADER_BG;
            }
        }
    }
    fill_rect(pixels, CENTER_X - 6, center_y - 6, 4, 13, COLOR_TEXT);
    fill_rect(pixels, CENTER_X + 3, center_y - 6, 4, 13, COLOR_TEXT);
}

void s31_screen_draw(s31_screen_t *screen, uint16_t *pixels, const uint8_t *font,
                     const s31_audio_view_t *view, uint32_t now_ms)
{
    memset(pixels, 0, S31_SCREEN_WIDTH * S31_SCREEN_HEIGHT * sizeof(*pixels));
    draw_header(screen, pixels, font, view, now_ms);

    const int right = S31_SCREEN_WIDTH - TEXT_INSET;
    int y = HEADER_HEIGHT + TEXT_INSET;

    char format_text[32];
    const uint32_t rate = AUDIO_FORMAT_RATE(view->format);
    const uint32_t channels = AUDIO_FORMAT_CHANNELS(view->format);
    if (rate && channels) {
        snprintf(format_text, sizeof(format_text), "%ukHz %uch %s",
                 (unsigned)(rate / 1000u), (unsigned)channels, view->compressed ? "Opus" : "PCM16");
    } else {
        snprintf(format_text, sizeof(format_text), "--kHz -ch --");
    }
    draw_text_clipped(pixels, font, format_text, TEXT_INSET, y, COLOR_SECONDARY, TEXT_INSET, right);
    y += TEXT_ROW_HEIGHT;

    const bool offline_track = view->offline_mode && view->offline.total_bytes;
    if (offline_track) {
        char fallback[24];
        const char *title = view->offline.name;
        if (!title[0]) {
            snprintf(fallback, sizeof(fallback), "Track %" PRIu32, view->offline.index + 1);
            title = fallback;
        }
        draw_marquee(pixels, font, title, y, TEXT_INSET, right, COLOR_TEXT, now_ms, 0);
        y += TEXT_ROW_HEIGHT;
    }

    const int bottom = S31_SCREEN_HEIGHT - (offline_track ? PROGRESS_HEIGHT : 0);
    const int wave_top = y + WAVE_PADDING;
    const int wave_bottom = bottom - 1 - WAVE_PADDING;
    draw_waveform(pixels, view->waveform, wave_top, wave_bottom, waveform_color(view));
    if (offline_track && !view->offline.playing) draw_pause(pixels, (wave_top + wave_bottom) / 2);

    if (offline_track) {
        const unsigned progress = (uint64_t)view->offline.played_bytes * S31_SCREEN_WIDTH / view->offline.total_bytes;
        fill_rect(pixels, 0, bottom, S31_SCREEN_WIDTH, PROGRESS_HEIGHT, COLOR_PROGRESS_TRACK);
        fill_rect(pixels, 0, bottom, progress, PROGRESS_HEIGHT, COLOR_PROGRESS);
    }
    if (offline_track || view->stream_active) {
        const uint32_t seconds = offline_track ?
            view->offline.played_bytes / (rate * channels * 2u) : view->loaded_seconds;
        char duration[24];
        snprintf(duration, sizeof(duration), "%02" PRIu32 ":%02" PRIu32 "%s", seconds / 60, seconds % 60,
                 offline_track ? "" : " loaded");
        int x = TEXT_INSET;
        const int text_y = bottom - DURATION_INK_BOTTOM;
        if (!offline_track) {
            const int width = (int)draw_text_clipped(NULL, font, duration, 0, 0, 0, 0, S31_SCREEN_WIDTH);
            x = right - width;
            fill_rect(pixels, x, text_y, width, DURATION_INK_BOTTOM, COLOR_BG);
        }
        draw_text_clipped(pixels, font, duration, x, text_y, COLOR_TEXT, 0, S31_SCREEN_WIDTH);
    }
}
