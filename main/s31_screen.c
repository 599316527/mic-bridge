#include "s31_screen.h"
#include "s31_font.h"

#include <stdio.h>
#include <string.h>

enum {
    FONT_HEIGHT = 16,
    TITLE_HOLD_MS = 2500,
    TITLE_MS_PER_PIXEL = 40,
    TITLE_GAP = 24,
    HEADER_HEIGHT = 20,
    BT_ROW_Y = 23,
    FORMAT_ROW_Y = 42,
    WAVE_DIVIDER_Y = 60,
    WAVE_TOP = 63,
    WAVE_BOTTOM = 125,
};

enum {
    COLOR_BG = 0x0000,
    COLOR_HEADER_BG = 0x0841,
    COLOR_DIVIDER = 0x2104,
    COLOR_BASELINE = 0x18E3,
    COLOR_TEXT = 0xFFFF,
    COLOR_SECONDARY = 0xB5B6,
    COLOR_MUTED = 0x52AA,
    COLOR_BLUE = 0x3DFB,
    COLOR_BLUE_DIM = 0x10A2,
    COLOR_GREEN = 0x47EC,
    COLOR_CYAN = 0x3EF7,
    COLOR_AMBER = 0xFD60,
    COLOR_YELLOW = 0xFEA0,
    COLOR_PURPLE = 0xB3DF,
};

static uint32_t next_codepoint(const char **text)
{
    const uint8_t *bytes = (const uint8_t *)*text;
    const uint8_t first = *bytes++;
    *text = (const char *)bytes;
    if (first < 0x80) return first;
    if (first < 0xc2 || first >= 0xf5) return '?';
    const unsigned count = first < 0xe0 ? 1 : first < 0xf0 ? 2 : 3;
    uint32_t codepoint = first & (0x7f >> (count + 1));
    for (unsigned i = 0; i < count; i++) {
        if ((bytes[i] & 0xc0) != 0x80) return '?';
        codepoint = (codepoint << 6) | (bytes[i] & 0x3f);
    }
    *text += count;
    return codepoint;
}

static const uint8_t *find_cjk_glyph(uint32_t codepoint)
{
    unsigned first = 0;
    unsigned count = (unsigned)(sizeof(s31_font_cjk) / sizeof(s31_font_cjk[0]));
    while (first < count) {
        const unsigned mid = first + (count - first) / 2;
        if (s31_font_cjk[mid].codepoint == codepoint) return s31_font_cjk[mid].rows;
        if (s31_font_cjk[mid].codepoint < codepoint) first = mid + 1;
        else count = mid;
    }
    return NULL;
}

static unsigned draw_text_clipped(uint16_t *pixels, const char *text, int x, int y,
                                  uint16_t color, int left, int right)
{
    const int start = x;
    while (*text) {
        const uint32_t code = next_codepoint(&text);
        const uint8_t *glyph = NULL;
        unsigned width = 8;
        if (code >= 0x20 && code <= 0x7e) {
            glyph = s31_font_ascii[code - 0x20];
        } else {
            glyph = find_cjk_glyph(code);
            if (glyph) width = 16;
            else glyph = s31_font_ascii['?' - 0x20];
        }
        if (pixels && x >= right) break;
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

static void draw_marquee(uint16_t *pixels, const char *text, int y, int left, int right,
                         uint16_t color, uint32_t now_ms)
{
    const unsigned width = draw_text_clipped(NULL, text, 0, 0, 0, 0, S31_SCREEN_WIDTH);
    const unsigned box = (unsigned)(right - left);
    unsigned offset = 0;
    const unsigned loop = width + TITLE_GAP;
    if (width > box) {
        const uint32_t cycle = TITLE_HOLD_MS + (loop - 1u) * TITLE_MS_PER_PIXEL;
        const uint32_t phase = now_ms % cycle;
        if (phase >= TITLE_HOLD_MS) offset = 1u + (phase - TITLE_HOLD_MS) / TITLE_MS_PER_PIXEL;
    }
    draw_text_clipped(pixels, text, left - (int)offset, y, color, left, right);
    if (offset) draw_text_clipped(pixels, text, left + (int)(loop - offset), y, color, left, right);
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

static void draw_bt_icon(uint16_t *pixels, int x0, int y0, uint16_t color)
{
    static const uint16_t rows[] = {
        0x020, 0x030, 0x028, 0x124, 0x0a2, 0x064, 0x028, 0x030,
        0x028, 0x064, 0x0a2, 0x124, 0x028, 0x030, 0x020,
    };
    for (unsigned y = 0; y < sizeof(rows) / sizeof(*rows); y++) {
        const int py = y0 + (int)y;
        if (py < 0 || py >= S31_SCREEN_HEIGHT) continue;
        for (unsigned x = 0; x < 11; x++) {
            if (rows[y] & (1u << (10u - x))) {
                const int px = x0 + (int)x;
                if (px >= 0 && px < S31_SCREEN_WIDTH) pixels[py * S31_SCREEN_WIDTH + px] = color;
            }
        }
    }
}

static void draw_dot(uint16_t *pixels, int cx, int cy, int r, uint16_t color)
{
    for (int dy = -r; dy <= r; dy++) {
        const int py = cy + dy;
        if (py < 0 || py >= S31_SCREEN_HEIGHT) continue;
        for (int dx = -r; dx <= r; dx++) {
            if (dx * dx + dy * dy > r * r) continue;
            const int px = cx + dx;
            if (px >= 0 && px < S31_SCREEN_WIDTH) pixels[py * S31_SCREEN_WIDTH + px] = color;
        }
    }
}

static uint16_t waveform_color(const s31_audio_view_t *view)
{
    if (view->speaker_mode) return COLOR_PURPLE;
    if (view->offline_mode && view->offline_playing) return COLOR_YELLOW;
    if (view->usb_mic_enabled && view->bt_mic_enabled) return COLOR_CYAN;
    if (view->bt_mic_enabled) return COLOR_BLUE;
    return COLOR_GREEN;
}

static void draw_waveform(uint16_t *pixels, const s31_waveform_point_t *waveform, uint16_t color)
{
    const int center = (WAVE_TOP + WAVE_BOTTOM) / 2;
    const int radius = (WAVE_BOTTOM - WAVE_TOP) / 2;
    fill_rect(pixels, 0, center, S31_SCREEN_WIDTH, 1, COLOR_BASELINE);
    for (int x = 0; x < S31_SCREEN_WIDTH; x++) {
        int first = center - ((int)waveform[x].high * radius + 16384) / 32768;
        int last = center + (-(int)waveform[x].low * radius + 16384) / 32768;
        if (first < WAVE_TOP) first = WAVE_TOP;
        if (last > WAVE_BOTTOM) last = WAVE_BOTTOM;
        if (waveform[x].high == 0 && waveform[x].low == 0) continue;
        for (int y = first; y <= last; y++) {
            pixels[y * S31_SCREEN_WIDTH + x] = color;
        }
    }
}

void s31_screen_draw(uint16_t *pixels, const s31_audio_view_t *view, uint32_t now_ms)
{
    memset(pixels, 0, S31_SCREEN_WIDTH * S31_SCREEN_HEIGHT * sizeof(*pixels));

    // Top bar: Bluetooth icon + Bluetooth microphone name
    fill_rect(pixels, 0, 0, S31_SCREEN_WIDTH, HEADER_HEIGHT, COLOR_HEADER_BG);
    const uint16_t icon_color = (view->bt_mic_enabled || view->ble_connected) ? COLOR_BLUE : COLOR_MUTED;
    draw_bt_icon(pixels, 2, 2, icon_color);
    const char *name = view->mic_name[0] ? view->mic_name : "BridgeMic";
    draw_marquee(pixels, name, 2, 16, S31_SCREEN_WIDTH - 2, COLOR_TEXT, now_ms);
    fill_rect(pixels, 0, HEADER_HEIGHT, S31_SCREEN_WIDTH, 1, COLOR_DIVIDER);

    // Row 2: Bluetooth connection status
    uint16_t dot_color = COLOR_MUTED;
    uint16_t state_color = COLOR_SECONDARY;
    const char *bt_label = "蓝牙 ";
    const char *bt_state = "未开启";
    if (view->bt_mic_enabled) {
        if (view->bt_mic_connected) {
            dot_color = COLOR_GREEN;
            state_color = COLOR_GREEN;
            bt_state = "已连接";
        } else {
            dot_color = (now_ms % 500 < 250) ? COLOR_BLUE : COLOR_BLUE_DIM;
            state_color = COLOR_AMBER;
            bt_state = "未连接";
        }
    } else if (view->ble_connected) {
        dot_color = COLOR_BLUE;
        state_color = COLOR_BLUE;
        bt_label = "BLE ";
        bt_state = "已连接";
    }
    draw_dot(pixels, 7, BT_ROW_Y + 8, 3, dot_color);
    const unsigned label_w = draw_text_clipped(pixels, bt_label, 15, BT_ROW_Y, COLOR_SECONDARY, 0, S31_SCREEN_WIDTH);
    draw_text_clipped(pixels, bt_state, 15 + (int)label_w, BT_ROW_Y, state_color, 0, S31_SCREEN_WIDTH);

    // Row 3: Sample rate, channels, encoding
    char format_text[32];
    const uint32_t rate = AUDIO_FORMAT_RATE(view->format);
    const uint32_t channels = AUDIO_FORMAT_CHANNELS(view->format);
    if (rate && channels) {
        snprintf(format_text, sizeof(format_text), "%ukHz %uch %s",
                 (unsigned)(rate / 1000u), (unsigned)channels, view->compressed ? "Opus" : "PCM16");
    } else {
        snprintf(format_text, sizeof(format_text), "--kHz -ch --");
    }
    const unsigned fmt_w = draw_text_clipped(NULL, format_text, 0, 0, 0, 0, S31_SCREEN_WIDTH);
    const int fmt_x = fmt_w < S31_SCREEN_WIDTH ? (int)(S31_SCREEN_WIDTH - fmt_w) / 2 : 0;
    draw_text_clipped(pixels, format_text, fmt_x, FORMAT_ROW_Y, COLOR_TEXT, 0, S31_SCREEN_WIDTH);

    // Divider + real-time audio waveform
    fill_rect(pixels, 0, WAVE_DIVIDER_Y, S31_SCREEN_WIDTH, 1, COLOR_DIVIDER);
    draw_waveform(pixels, view->waveform, waveform_color(view));
}
