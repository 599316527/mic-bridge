#include "sticks3_screen.h"
#include "sticks3_hid.h"

#include <inttypes.h>
#include <math.h>
#include <stdio.h>
#include <string.h>

enum { FONT_HEIGHT = 16, SPACE_WIDTH = 8, HEADER_HEIGHT = 18, TITLE_HOLD_MS = 3000,
       TITLE_MS_PER_PIXEL = 40, TITLE_GAP = 4 * SPACE_WIDTH, STREAM_TEXT_X = 14,
       STATUS_ROW_HEIGHT = 28, WAVEFORM_TOP = HEADER_HEIGHT + STATUS_ROW_HEIGHT,
       FOOTER_Y = STICKS3_HEIGHT - HEADER_HEIGHT, FOOTER_GLYPH_BOTTOM_PADDING = 2,
       FOOTER_TEXT_BOTTOM_MARGIN = 1,
       FOOTER_TEXT_Y = STICKS3_HEIGHT - FONT_HEIGHT + FOOTER_GLYPH_BOTTOM_PADDING - FOOTER_TEXT_BOTTOM_MARGIN };
enum { TEXT = 0xffff, SECONDARY = 0xb5b6, WAVE = 0x3ef7, PROGRESS = 0x563f,
       PROGRESS_TRACK = 0x2986, SELECTION = 0xff40, PANEL = 0x0841, MENU_HIGHLIGHT = 0x2124,
       MENU_ON = 0x5eeb, MENU_OFF = 0xf986 };

static uint16_t little16(const uint8_t *bytes)
{
    return bytes[0] | ((uint16_t)bytes[1] << 8);
}

static const uint8_t *find_glyph(const uint8_t *table, unsigned entries, unsigned stride, uint32_t codepoint)
{
    unsigned first = 0;
    while (first < entries) {
        const unsigned middle = first + (entries - first) / 2;
        const uint8_t *entry = table + middle * stride;
        const uint16_t code = little16(entry);
        if (code == codepoint) return entry + 2;
        if (code < codepoint) first = middle + 1;
        else entries = middle;
    }
    return NULL;
}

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

static unsigned clipped_text(uint16_t *pixels, const uint8_t *font, const char *text,
                             int x, int y, unsigned scale, uint16_t color, int left, int right)
{
    const unsigned narrow_count = little16(font);
    const unsigned wide_count = little16(font + 2);
    const uint8_t *narrow = font + 4;
    const uint8_t *wide = narrow + narrow_count * (2 + FONT_HEIGHT);
    const int start = x;
    while (*text) {
        const uint32_t code = next_codepoint(&text);
        const uint8_t *glyph = find_glyph(narrow, narrow_count, 2 + FONT_HEIGHT, code);
        unsigned width = 8;
        if (!glyph) {
            glyph = find_glyph(wide, wide_count, 2 + 2 * FONT_HEIGHT, code);
            if (glyph) width = 16;
            else glyph = find_glyph(narrow, narrow_count, 2 + FONT_HEIGHT, '?');
        }
        if (pixels && x >= right) break;
        if (pixels && x + (int)(width * scale) > left) {
            for (int row = 0; row < FONT_HEIGHT; row++) {
                for (unsigned col = 0; col < width; col++) {
                    if (!(glyph[row * (width / 8) + col / 8] & (0x80 >> (col % 8)))) continue;
                    for (unsigned dy = 0; dy < scale; dy++) {
                        const int py = y + row * (int)scale + (int)dy;
                        if (py >= STICKS3_HEIGHT) break;
                        for (unsigned dx = 0; dx < scale; dx++) {
                            const int px = x + (int)(col * scale + dx);
                            if (px >= left && px < right) {
                                pixels[py * STICKS3_WIDTH + px] = color;
                            }
                        }
                    }
                }
            }
        }
        x += (int)(width * scale);
    }
    return x - start;
}

static unsigned text_width_or_draw(uint16_t *pixels, const uint8_t *font, const char *text,
                                   int x, int y, unsigned scale, uint16_t color)
{
    return clipped_text(pixels, font, text, x, y, scale, color, 0, STICKS3_WIDTH);
}

static void draw_marquee(uint16_t *pixels, const uint8_t *font, const char *title, int y,
                         int left, int right, uint16_t color, uint32_t elapsed_ms)
{
    const unsigned width = text_width_or_draw(NULL, font, title, 0, 0, 1, 0);
    const unsigned loop = width + TITLE_GAP;
    unsigned displacement = 0;
    if (width > (unsigned)(right - left)) {
        const uint32_t cycle_ms = TITLE_HOLD_MS + (loop - 1) * TITLE_MS_PER_PIXEL;
        const uint32_t phase = elapsed_ms % cycle_ms;
        if (phase >= TITLE_HOLD_MS) displacement = 1 + (phase - TITLE_HOLD_MS) / TITLE_MS_PER_PIXEL;
    }
    clipped_text(pixels, font, title, left - (int)displacement, y, 1, color, left, right);
    if (displacement) clipped_text(pixels, font, title, left + (int)(loop - displacement), y, 1, color, left, right);
}

static void draw_title(sticks3_screen_t *screen, uint16_t *pixels, const uint8_t *font,
                       const offline_playback_status_t *track, uint32_t now_ms)
{
    char fallback[24];
    const char *title = track->name;
    if (!title[0]) {
        snprintf(fallback, sizeof(fallback), "Track %" PRIu32, track->index + 1);
        title = fallback;
    }
    if (screen->track_index != track->index || strcmp(screen->title, title)) {
        strcpy(screen->title, title);
        screen->track_index = track->index;
        screen->title_started_ms = now_ms;
    }
    draw_marquee(pixels, font, title, 1, 0, STICKS3_WIDTH, TEXT, now_ms - screen->title_started_ms);
}

static void draw_waveform(uint16_t *pixels, const sticks3_waveform_point_t *waveform, int top, int bottom)
{
    const int center = (top + bottom) / 2;
    const int radius = (bottom - top) / 2;
    for (int x = 0; x < STICKS3_WIDTH; x++) {
        const int first = center - ((int)waveform[x].high * radius + 16384) / 32768;
        const int last = center + (-(int)waveform[x].low * radius + 16384) / 32768;
        for (int y = first; y <= last; y++) pixels[y * STICKS3_WIDTH + x] = WAVE;
    }
}

static void fill_rect(uint16_t *pixels, unsigned x0, unsigned y0, unsigned width, unsigned height, uint16_t color)
{
    for (unsigned y = y0; y < y0 + height; y++) {
        for (unsigned x = x0; x < x0 + width; x++) pixels[y * STICKS3_WIDTH + x] = color;
    }
}

enum { ICON_SIZE = 12, STATUS_ICON_SIZE = 24, HANDSET_SIZE = 48 };
static void draw_icon(uint16_t *pixels, const uint16_t icon[ICON_SIZE],
                      unsigned x, unsigned y, unsigned scale, uint16_t color)
{
    for (unsigned row = 0; row < ICON_SIZE; row++) {
        for (unsigned col = 0; col < ICON_SIZE; col++) {
            if (icon[row] & (1u << (ICON_SIZE - 1 - col))) {
                fill_rect(pixels, x + scale * col, y + scale * row, scale, scale, color);
            }
        }
    }
}

static uint16_t icon_shade(uint16_t color, float coverage)
{
    if (coverage >= 1.0f) return color;
    const unsigned red = (unsigned)((color >> 11) * coverage + 0.5f);
    const unsigned green = (unsigned)(((color >> 5) & 0x3f) * coverage + 0.5f);
    const unsigned blue = (unsigned)((color & 0x1f) * coverage + 0.5f);
    return red << 11 | green << 5 | blue;
}

static float vertical_segment_distance(float x, float y, float half_length)
{
    const float end = fmaxf(fabsf(y) - half_length, 0.0f);
    return sqrtf(x * x + end * end);
}

static void draw_microphone(uint16_t *pixels, unsigned x, unsigned y, bool muted)
{
    const uint16_t color = muted ? MENU_OFF : MENU_ON;
    for (unsigned row = 0; row < STATUS_ICON_SIZE; row++) {
        const float py = (float)row - 11.0f;
        for (unsigned col = 0; col < STATUS_ICON_SIZE; col++) {
            const float px = (float)col - 12.0f;
            const float capsule = vertical_segment_distance(px, py + 3.65f, 1.35f) - 4.15f;
            const float arc_y = py + 3.0f;
            const float cradle = (arc_y >= 0.0f
                ? fabsf(sqrtf(px * px + arc_y * arc_y) - 8.0f)
                : vertical_segment_distance(fabsf(px) - 8.0f, arc_y, 0.0f)) - 0.85f;
            const float stem = vertical_segment_distance(px, py - 6.5f, 1.5f) - 0.9f;
            const float foot = vertical_segment_distance(py - 8.25f, px, 1.9f) - 0.85f;
            float distance = fminf(fminf(capsule, cradle), fminf(stem, foot));
            if (muted) {
                const float across = (px - py) * 0.70710678f;
                const float along = (px + py) * 0.70710678f;
                const float slash = vertical_segment_distance(across, along, 10.6f);
                // A narrow gap keeps the slash legible where it crosses the mic.
                distance = fminf(fmaxf(distance, 2.25f - slash), slash - 1.1f);
            }
            const float coverage = 0.5f - distance;
            if (coverage > 0.0f) pixels[(y + row) * STICKS3_WIDTH + x + col] = icon_shade(color, coverage);
        }
    }
}

static float handset_distance(float x, float y)
{
    // A circular bridge joins two mirrored, rounded earpieces.
    const float arc_y = y - 24.0f;
    const float bridge = fmaxf(fabsf(sqrtf(x * x + arc_y * arc_y) - 31.0f) - 3.5f, x - 16.5f);
    const float dx = x - 15.5f, dy = y - 1.0f;
    const float pad_x = fabsf(0.940f * dx - 0.342f * dy) - 3.5f;
    const float pad_y = fabsf(0.342f * dx + 0.940f * dy) - 4.0f;
    const float outside_x = fmaxf(pad_x, 0.0f), outside_y = fmaxf(pad_y, 0.0f);
    const float pad = sqrtf(outside_x * outside_x + outside_y * outside_y) +
        fminf(fmaxf(pad_x, pad_y), 0.0f) - 2.5f;
    return fminf(bridge, pad);
}

static void draw_handset(uint16_t *pixels, unsigned x, unsigned y, unsigned size, bool reject, uint16_t color)
{
    const float step = (float)HANDSET_SIZE / size;
    const float pixels_per_unit = (float)size / HANDSET_SIZE;
    for (unsigned row = 0; row < size; row++) {
        const float py = (row + 0.5f) * step - HANDSET_SIZE / 2;
        for (unsigned col = 0; col < size; col++) {
            const float px = (col + 0.5f) * step - HANDSET_SIZE / 2;
            // Tip the same handset diagonally for the answer icon.
            const float local_x = fabsf(reject ? px : -(px + py) * 0.70710678f);
            const float local_y = reject ? py : (px - py) * 0.70710678f;
            if (local_x > 24.0f || fabsf(local_y) > 12.0f) continue;
            const float coverage = 0.5f - handset_distance(local_x, local_y) * pixels_per_unit;
            if (coverage > 0.0f) pixels[(y + row) * STICKS3_WIDTH + x + col] = icon_shade(color, coverage);
        }
    }
}

static void draw_call_status(uint16_t *pixels, uint8_t leds)
{
    enum { GAP = 4,
           MIC_X = STICKS3_WIDTH - GAP - STATUS_ICON_SIZE, PHONE_X = MIC_X - GAP - STATUS_ICON_SIZE,
           Y = HEADER_HEIGHT + (STATUS_ROW_HEIGHT - STATUS_ICON_SIZE) / 2 };
    draw_microphone(pixels, MIC_X, Y, leds & STICKS3_HID_LED_MUTE);
    if (leds & STICKS3_HID_LED_OFF_HOOK) {
        draw_handset(pixels, PHONE_X, Y, STATUS_ICON_SIZE, false, MENU_ON);
    }
}

static void draw_paused(uint16_t *pixels, const uint8_t *font, bool primary_left)
{
    enum { RADIUS = 20, CENTER_X = STICKS3_WIDTH / 2,
           CENTER_Y = (WAVEFORM_TOP + FOOTER_Y - 1) / 2, HINT_WIDTH = 28, HINT_LINE_HEIGHT = 14 };
    for (int y = -RADIUS; y <= RADIUS; y++) {
        for (int x = -RADIUS; x <= RADIUS; x++) {
            const int distance = x * x + y * y;
            if (distance <= RADIUS * RADIUS) {
                pixels[(CENTER_Y + y) * STICKS3_WIDTH + CENTER_X + x] =
                    distance >= (RADIUS - 1) * (RADIUS - 1) ? SECONDARY : PANEL;
            }
        }
    }
    fill_rect(pixels, CENTER_X - 8, CENTER_Y - 9, 5, 18, TEXT);
    fill_rect(pixels, CENTER_X + 4, CENTER_Y - 9, 5, 18, TEXT);

    const int hint_left = primary_left ? 0 : STICKS3_WIDTH - HINT_WIDTH;
    const char *const hint[] = {primary_left ? "←" : "→", "按", "键", "播", "放"};
    for (unsigned i = 0; i < sizeof(hint) / sizeof(*hint); i++) {
        const int width = text_width_or_draw(NULL, font, hint[i], 0, 0, 1, 0);
        text_width_or_draw(pixels, font, hint[i], hint_left + (HINT_WIDTH - width) / 2,
                           WAVEFORM_TOP + (int)i * HINT_LINE_HEIGHT, 1, TEXT);
    }
}

static void draw_transport(uint16_t *pixels, bool bluetooth)
{
    static const uint16_t bluetooth_rows[] = {
        0x020, 0x030, 0x028, 0x124, 0x0a2, 0x064, 0x028, 0x030,
        0x028, 0x064, 0x0a2, 0x124, 0x028, 0x030, 0x020,
    };
    static const uint16_t usb_rows[] = {
        0x020, 0x070, 0x0f8, 0x020, 0x027, 0x027, 0x227, 0x721,
        0x222, 0x224, 0x128, 0x0f0, 0x020, 0x070, 0x070,
    };
    const uint16_t *rows = bluetooth ? bluetooth_rows : usb_rows;
    for (unsigned y = 0; y < sizeof(bluetooth_rows) / sizeof(*bluetooth_rows); y++) {
        for (unsigned x = 1; x <= 11; x++) {
            if (rows[y] & (1u << (11 - x))) pixels[(y + 2) * STICKS3_WIDTH + x] = SECONDARY;
        }
    }
}

void sticks3_screen_draw(sticks3_screen_t *screen, uint16_t *pixels, const uint8_t *font,
                       const sticks3_audio_view_t *view, uint32_t now_ms)
{
    memset(pixels, 0, STICKS3_WIDTH * STICKS3_HEIGHT * sizeof(*pixels));
    draw_waveform(pixels, view->waveform, WAVEFORM_TOP, FOOTER_Y - 1);
    draw_call_status(pixels, screen->hid_leds);
    const offline_playback_status_t *track = &view->offline;
    const uint32_t format = view->offline_mode ? track->format & ~OFFLINE_FORMAT_OPUS : view->format;
    const bool compressed = view->offline_mode ? track->format & OFFLINE_FORMAT_OPUS : view->compressed;
    char metadata[48];
    snprintf(metadata, sizeof(metadata), "%ukHz %uch %s", (unsigned)(AUDIO_FORMAT_RATE(format) / 1000),
             (unsigned)AUDIO_FORMAT_CHANNELS(format), compressed ? "Opus" : "PCM16");
    char duration[24];
    if (!view->offline_mode) {
        screen->title[0] = '\0';
        draw_transport(pixels, view->bluetooth);
        text_width_or_draw(pixels, font, metadata, STREAM_TEXT_X, 1, 1, SECONDARY);
        snprintf(duration, sizeof(duration), "%02" PRIu32 ":%02" PRIu32 " loaded",
                 view->loaded_seconds / 60, view->loaded_seconds % 60);
        text_width_or_draw(pixels, font, duration, 0, FOOTER_TEXT_Y, 1, SECONDARY);
        return;
    }

    draw_title(screen, pixels, font, track, now_ms);
    text_width_or_draw(pixels, font, metadata, 0, HEADER_HEIGHT + (STATUS_ROW_HEIGHT - FONT_HEIGHT) / 2, 1, SECONDARY);
    if (!track->playing) draw_paused(pixels, font, screen->primary_left);

    const uint32_t bytes_per_second = AUDIO_FORMAT_RATE(format) * AUDIO_FORMAT_CHANNELS(format) * 2u;
    if (bytes_per_second) {
        const uint32_t elapsed = track->played_bytes / bytes_per_second;
        const uint32_t total = track->total_bytes / bytes_per_second;
        snprintf(duration, sizeof(duration), "%02" PRIu32 ":%02" PRIu32, elapsed / 60, elapsed % 60);
        text_width_or_draw(pixels, font, duration, 0, FOOTER_TEXT_Y, 1, SECONDARY);
        snprintf(duration, sizeof(duration), "%02" PRIu32 ":%02" PRIu32, total / 60, total % 60);
        const int width = text_width_or_draw(NULL, font, duration, 0, 0, 1, 0);
        text_width_or_draw(pixels, font, duration, STICKS3_WIDTH - width, FOOTER_TEXT_Y, 1, SECONDARY);
    }
    const unsigned progress = track->total_bytes ? (uint64_t)track->played_bytes * STICKS3_WIDTH / track->total_bytes : 0;
    for (unsigned x = 0; x < STICKS3_WIDTH; x++) {
        pixels[(STICKS3_HEIGHT - 1) * STICKS3_WIDTH + x] = x < progress ? PROGRESS : PROGRESS_TRACK;
    }
}

static uint16_t menu_value_color(const char *value, uint16_t color)
{
    if (!strcmp(value, "开")) return MENU_ON;
    if (!strcmp(value, "关") || !strcmp(value, "永不")) return MENU_OFF;
    return color;
}

static const uint16_t menu_icons[STICKS3_ROOT_COUNT][ICON_SIZE] = {
    [STICKS3_ROOT_SPEAKER] = {0x030, 0x070, 0x0f4, 0x7f2, 0x7f1, 0x7f1, 0x7f1, 0x7f2, 0x0f4, 0x070, 0x030},
    [STICKS3_ROOT_VOLUME] = {0x110, 0x112, 0x392, 0x397, 0x117, 0x13a, 0x13a, 0x112, 0x112, 0x112},
    [STICKS3_ROOT_MIC_VOLUME] = {0x0f0, 0x0f0, 0x0f0, 0x0f0, 0x2f4, 0x2f4, 0x204, 0x108, 0x0f0, 0x060, 0x060, 0x0f0},
    [STICKS3_ROOT_SHAKE] = {0x000, 0x27a, 0x285, 0x4b5, 0x4a5, 0x8a4, 0x894, 0x485, 0x4b5, 0x285, 0x27a},
    [STICKS3_ROOT_TRACKS] = {0x01e, 0x012, 0x792, 0x012, 0x792, 0x012, 0x7b6, 0x036},
    [STICKS3_ROOT_SCREEN_TIMEOUT] = {0x000, 0x7fe, 0x402, 0x422, 0x442, 0x472, 0x402, 0x7fe, 0x060, 0x0f0},
    [STICKS3_ROOT_SHUTDOWN] = {0x060, 0x060, 0x264, 0x462, 0x462, 0x801, 0x801, 0x801, 0x402, 0x402, 0x30c, 0x0f0},
    [STICKS3_ROOT_BATTERY] = {0x000, 0x000, 0x7fc, 0x404, 0x4e6, 0x4e6, 0x4e6, 0x404, 0x7fc},
    [STICKS3_ROOT_ORIENTATION] = {0x0f0, 0x108, 0x108, 0x108, 0x7fe, 0x402, 0x462, 0x462, 0x422, 0x402, 0x7fe},
    [STICKS3_ROOT_WAVEFORM] = {0x000, 0x040, 0x044, 0x264, 0x264, 0x654, 0xd55, 0x15d, 0x1c8, 0x080},
    [STICKS3_ROOT_STORAGE] = {0x1f8, 0x204, 0x402, 0x402, 0x7fe, 0x402, 0x40a, 0x50a, 0x402, 0x7fe},
    [STICKS3_ROOT_HID] = {0x060, 0x0f0, 0x060, 0x266, 0x266, 0x264, 0x168, 0x0f0, 0x060, 0x060, 0x0f0, 0x0f0},
    [STICKS3_ROOT_HELP] = {0x0f0, 0x30c, 0x462, 0x492, 0x811, 0x821, 0x841, 0x801, 0x442, 0x402, 0x30c, 0x0f0},
    [STICKS3_ROOT_ABOUT] = {0x0f0, 0x30c, 0x462, 0x402, 0x861, 0x821, 0x821, 0x821, 0x472, 0x402, 0x30c, 0x0f0},
};
static const uint16_t save_icon[ICON_SIZE] = {
    0x000, 0x7f8, 0x514, 0x512, 0x5f2, 0x402, 0x5fa, 0x50a, 0x50a, 0x50a, 0x7fe,
};

static void menu_row(uint16_t *pixels, const uint8_t *font, unsigned y, bool selected,
                     const char *label, const char *value, uint32_t elapsed_ms)
{
    const uint16_t color = selected ? TEXT : SECONDARY;
    int right = STICKS3_WIDTH;
    if (value) {
        right -= text_width_or_draw(NULL, font, value, 0, 0, 1, 0);
        text_width_or_draw(pixels, font, value, right, y, 1, menu_value_color(value, color));
        right -= SPACE_WIDTH;
    }
    if (selected) text_width_or_draw(pixels, font, ">", 1, y, 1, SELECTION);
    draw_marquee(pixels, font, label, y, 14, right, color, elapsed_ms);
}

static void draw_storage_pie(uint16_t *pixels, uint32_t used, uint32_t capacity)
{
    enum { CENTER_X = 53, CENTER_Y = 75, RADIUS = 45, DIRECTION_SCALE = 1024 };
    const float angle = (float)used / capacity * 6.2831853f;
    const int end_x = (int)(sinf(angle) * DIRECTION_SCALE);
    const int end_y = (int)(-cosf(angle) * DIRECTION_SCALE);
    const bool over_half = used > capacity / 2;
    for (int y = -RADIUS; y <= RADIUS; y++) {
        for (int x = -RADIUS; x <= RADIUS; x++) {
            if (x * x + y * y > RADIUS * RADIUS) continue;
            const bool before_end = x * end_y - y * end_x >= 0;
            const bool in_slice = over_half ? (x >= 0 || before_end) : (x >= 0 && before_end);
            const bool filled = used == capacity || (used && in_slice);
            pixels[(CENTER_Y + y) * STICKS3_WIDTH + CENTER_X + x] = filled ? PROGRESS : PROGRESS_TRACK;
        }
    }
}

static void draw_storage(uint16_t *pixels, const uint8_t *font, const offline_status_t *storage)
{
    text_width_or_draw(pixels, font, "离线音频存储", 2, 2, 1, TEXT);
    if (!storage->capacity) {
        text_width_or_draw(pixels, font, "存储不可用", 14, 23, 1, SECONDARY);
        return;
    }

    enum { MIB_BYTES = 1024 * 1024, LEGEND_X = 118, VALUE_RIGHT = STICKS3_WIDTH - 3 };
    draw_storage_pie(pixels, storage->used, storage->capacity);
    const uint32_t sizes[] = {storage->capacity, storage->used, storage->capacity - storage->used};
    const char *const labels[] = {"总容量", "已用", "剩余"};
    const uint16_t colors[] = {SECONDARY, PROGRESS, PROGRESS_TRACK};
    char value[24];
    for (unsigned i = 0; i < sizeof(sizes) / sizeof(*sizes); i++) {
        if (sizes[i] < MIB_BYTES) {
            snprintf(value, sizeof(value), "%" PRIu32 " KiB", sizes[i] / 1024);
        } else {
            const uint32_t hundredths = ((uint64_t)sizes[i] * 100 + MIB_BYTES / 2) / MIB_BYTES;
            snprintf(value, sizeof(value), "%" PRIu32 ".%02" PRIu32 " MiB", hundredths / 100, hundredths % 100);
        }
        const int y = 29 + 22 * i;
        if (i) fill_rect(pixels, LEGEND_X - 13, y + 4, 8, 8, colors[i]);
        text_width_or_draw(pixels, font, labels[i], LEGEND_X, y, 1, SECONDARY);
        const int width = text_width_or_draw(NULL, font, value, 0, 0, 1, 0);
        text_width_or_draw(pixels, font, value, VALUE_RIGHT - width, y, 1, TEXT);
    }
    const uint32_t tenths = ((uint64_t)storage->used * 1000 + storage->capacity / 2) / storage->capacity;
    snprintf(value, sizeof(value), "%" PRIu32 ".%" PRIu32 "%%", tenths / 10, tenths % 10);
    text_width_or_draw(pixels, font, "占用率", LEGEND_X, 95, 1, SECONDARY);
    const int width = text_width_or_draw(NULL, font, value, 0, 0, 1, 0);
    text_width_or_draw(pixels, font, value, VALUE_RIGHT - width, 95, 1, TEXT);
}

static void draw_toast(uint16_t *pixels, const uint8_t *font, const char *toast, unsigned bottom)
{
    enum { TOAST_HEIGHT = 24 };
    const unsigned y = bottom - TOAST_HEIGHT;
    const int width = text_width_or_draw(NULL, font, toast, 0, 0, 1, 0);
    const int x = (STICKS3_WIDTH - width) / 2;
    fill_rect(pixels, x - 6, y, width + 12, TOAST_HEIGHT, MENU_HIGHLIGHT);
    text_width_or_draw(pixels, font, toast, x, y + 4, 1, TEXT);
}

static void draw_incoming_call(uint16_t *pixels, bool reject_selected, uint32_t now_ms)
{
    enum { BUTTON = 68, BUTTON_Y = (STICKS3_HEIGHT - BUTTON) / 2,
           ICON_INSET = (BUTTON - HANDSET_SIZE) / 2 };
    memset(pixels, 0, STICKS3_WIDTH * STICKS3_HEIGHT * sizeof(*pixels));
    if ((now_ms / 500) % 2 == 0) fill_rect(pixels, 0, 0, STICKS3_WIDTH, 2, SELECTION);
    for (unsigned i = 0; i < 2; i++) {
        const unsigned x = STICKS3_WIDTH * (2 * i + 1) / 4 - BUTTON / 2;
        const uint16_t color = i ? MENU_OFF : MENU_ON;
        if (i == reject_selected) {
            fill_rect(pixels, x, BUTTON_Y, BUTTON, BUTTON, color);
            fill_rect(pixels, x + 2, BUTTON_Y + 2, BUTTON - 4, BUTTON - 4, 0);
        }
        draw_handset(pixels, x + ICON_INSET, BUTTON_Y + ICON_INSET, HANDSET_SIZE, i == 1, color);
    }
}

void sticks3_screen_overlay(uint16_t *pixels, const uint8_t *font, const sticks3_audio_view_t *audio,
                           const sticks3_menu_t *menu, uint32_t now_ms)
{
    if (menu->hid_leds & STICKS3_HID_LED_RING) {
        draw_incoming_call(pixels, menu->reject_call, now_ms);
        if (menu->toast) draw_toast(pixels, font, menu->toast, STICKS3_HEIGHT - 4);
        return;
    }
    if (menu->page == STICKS3_MENU_CLOSED) {
        if (menu->toast) draw_toast(pixels, font, menu->toast, FOOTER_Y);
        return;
    }
    fill_rect(pixels, 0, 0, STICKS3_WIDTH, STICKS3_HEIGHT - 1, PANEL);
    const char *const on_off[] = {"关", "开"};
    const unsigned top = 23;
    const unsigned line = 20;
    const uint32_t elapsed = now_ms - menu->selected_at;
    switch (menu->page) {
    case STICKS3_MENU_ROOT: {
        enum { ROW_HEIGHT = FONT_HEIGHT + 3, VISIBLE_ROWS = STICKS3_HEIGHT / ROW_HEIGHT, LABEL_X = 22 };
        const unsigned rows = STICKS3_ROOT_COUNT - !audio->offline_mode;
        const unsigned first = menu->selected < VISIBLE_ROWS ? 0 : menu->selected - VISIBLE_ROWS + 1;
        const char *const labels[STICKS3_ROOT_COUNT] = {
            [STICKS3_ROOT_SPEAKER] = "扬声器同步输出", [STICKS3_ROOT_VOLUME] = "扬声器音量",
            [STICKS3_ROOT_MIC_VOLUME] = "麦克风输出音量",
            [STICKS3_ROOT_SHAKE] = "摇一摇开关扬声器",
            [STICKS3_ROOT_TRACKS] = "音频列表",
            [STICKS3_ROOT_SCREEN_TIMEOUT] = "自动熄屏", [STICKS3_ROOT_SHUTDOWN] = "自动关机",
            [STICKS3_ROOT_BATTERY] = "电量",
            [STICKS3_ROOT_ORIENTATION] = "方向锁定", [STICKS3_ROOT_STORAGE] = "存储空间",
            [STICKS3_ROOT_WAVEFORM] = "波形滚动速度",
            [STICKS3_ROOT_HID] = "HID设置",
            [STICKS3_ROOT_HELP] = "帮助", [STICKS3_ROOT_ABOUT] = "关于",
        };
        const char *const volumes[] = {"低", "中", "高"};
        const char *const mic_volumes[STICKS3_MIC_VOLUME_COUNT] = {
            [STICKS3_MIC_VOLUME_100] = "100%", [STICKS3_MIC_VOLUME_25] = "25%",
            [STICKS3_MIC_VOLUME_50] = "50%", [STICKS3_MIC_VOLUME_75] = "75%",
        };
        const char *const speeds[] = {"慢", "中等", "快"};
        const char *const timeouts[STICKS3_SCREEN_TIMEOUT_COUNT] = {
            [STICKS3_SCREEN_1_MINUTE] = "1分钟", [STICKS3_SCREEN_2_MINUTES] = "2分钟",
            [STICKS3_SCREEN_5_MINUTES] = "5分钟", [STICKS3_SCREEN_NEVER] = "永不",
        };
        const char *const shutdown_timeouts[STICKS3_SHUTDOWN_TIMEOUT_COUNT] = {
            [STICKS3_SHUTDOWN_NEVER] = "永不", [STICKS3_SHUTDOWN_1_HOUR] = "1小时",
            [STICKS3_SHUTDOWN_2_HOURS] = "2小时", [STICKS3_SHUTDOWN_5_HOURS] = "5小时",
        };
        char battery[16];
        if (menu->battery_percent < 0) strcpy(battery, "--");
        else snprintf(battery, sizeof(battery), "%d%%", menu->battery_percent);
        for (unsigned row = first; row < rows && row < first + VISIBLE_ROWS; row++) {
            const unsigned i = row + (!audio->offline_mode && row >= STICKS3_ROOT_TRACKS);
            const char *value = NULL;
            if (i == STICKS3_ROOT_SPEAKER) value = on_off[menu->speaker];
            if (i == STICKS3_ROOT_VOLUME) value = volumes[menu->volume];
            if (i == STICKS3_ROOT_MIC_VOLUME) value = mic_volumes[menu->mic_volume];
            if (i == STICKS3_ROOT_SHAKE) value = on_off[menu->shake_enabled];
            if (i == STICKS3_ROOT_SCREEN_TIMEOUT) value = timeouts[menu->screen_timeout];
            if (i == STICKS3_ROOT_SHUTDOWN) value = shutdown_timeouts[menu->shutdown_timeout];
            if (i == STICKS3_ROOT_BATTERY) value = battery;
            if (i == STICKS3_ROOT_ORIENTATION) value = on_off[menu->direction_locked];
            if (i == STICKS3_ROOT_WAVEFORM) value = speeds[menu->waveform_speed];
            const unsigned y = ROW_HEIGHT * (row - first);
            const bool selected = row == menu->selected;
            const uint16_t color = selected ? TEXT : SECONDARY;
            if (selected) fill_rect(pixels, 0, y, STICKS3_WIDTH, ROW_HEIGHT, MENU_HIGHLIGHT);
            draw_icon(pixels, menu_icons[i], 4, y + 3, 1, color);
            const unsigned label_width = text_width_or_draw(pixels, font, labels[i], LABEL_X, y + 1, 1, color);
            if (i == STICKS3_ROOT_SHAKE || i == STICKS3_ROOT_SCREEN_TIMEOUT || i == STICKS3_ROOT_SHUTDOWN) {
                draw_icon(pixels, save_icon, LABEL_X + label_width + 4, y + 3, 1, color);
            }
            if (value) {
                const int width = text_width_or_draw(NULL, font, value, 0, 0, 1, 0);
                text_width_or_draw(pixels, font, value, STICKS3_WIDTH - width, y + 1, 1,
                                   menu_value_color(value, color));
            }
        }
        break;
    }
    case STICKS3_MENU_TRACKS:
        text_width_or_draw(pixels, font, "音频列表", 2, 2, 1, TEXT);
        if (!menu->track_rows) text_width_or_draw(pixels, font, "没有离线音频", 2, top, 1, SECONDARY);
        for (unsigned i = 0; i < menu->track_rows; i++) {
            const sticks3_track_row_t *row = &menu->tracks[i];
            const uint32_t seconds = row->duration_ms / 1000;
            char duration[16];
            snprintf(duration, sizeof(duration), "%" PRIu32 ":%02" PRIu32, seconds / 60, seconds % 60);
            menu_row(pixels, font, top + line * i, menu->first_track + i == menu->selected,
                     row->name, duration, elapsed);
        }
        break;
    case STICKS3_MENU_STORAGE:
        draw_storage(pixels, font, &menu->storage);
        break;
    case STICKS3_MENU_HID:
        text_width_or_draw(pixels, font, "HID设置", 2, 2, 1, TEXT);
        menu_row(pixels, font, top, menu->selected == STICKS3_HID_MUTE_MODE,
                 "HID Phone Mute", menu->mute_absolute ? "Abs" : "Rel", elapsed);
        menu_row(pixels, font, top + line, menu->selected == STICKS3_HID_RING_ALERT,
                 "来电提醒", menu->ring_audible ? "响铃" : "静音", elapsed);
        break;
    case STICKS3_MENU_ABOUT: {
        text_width_or_draw(pixels, font, "关于", 2, 2, 1, TEXT);
        char flash[16], psram[16], usb_ids[sizeof("FFFF:FFFF")];
        snprintf(flash, sizeof(flash), "%" PRIu32 " MiB", menu->about.flash_mib);
        snprintf(psram, sizeof(psram), "%" PRIu32 " MiB", menu->about.psram_mib);
        snprintf(usb_ids, sizeof(usb_ids), "%04X:%04X", (unsigned)menu->about.vid, (unsigned)menu->about.pid);
        const char *const labels[] = {"固件版本", "机型", "芯片", "序列号", "Flash", "PSRAM", "VID/PID"};
        const char *const values[] = {menu->about.firmware_version, "M5Stack StickS3", "ESP32-S3",
                                      menu->about.serial, flash, psram, usb_ids};
        for (unsigned i = 0; i < sizeof(labels) / sizeof(*labels); i++) {
            menu_row(pixels, font, 20 + FONT_HEIGHT * i, false, labels[i], values[i], 0);
        }
        break;
    }
    case STICKS3_MENU_HELP: {
        const char *const pages[][4] = {
            {"帮助 1/2", "主键  播放或暂停", "侧键双击  下一首", "侧键长按  打开菜单"},
            {"帮助 2/2", "侧键单按  移动选中", "侧键长按  返回", "主键  确认或切换"},
        };
        for (unsigned i = 0; i < 4; i++) {
            text_width_or_draw(pixels, font, pages[menu->selected][i], 2, 2 + line * i, 1, TEXT);
        }
        if (menu->selected == 0) {
            text_width_or_draw(pixels, font, "侧键单击  切换麦克风静音", 2, 2 + line * 4, 1, TEXT);
        }
        text_width_or_draw(pixels, font, "按主键翻页", 2, 106, 1, SECONDARY);
        break;
    }
    case STICKS3_MENU_CLOSED: break;
    }
    if (menu->toast) draw_toast(pixels, font, menu->toast, FOOTER_Y);
}
