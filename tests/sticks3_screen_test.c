#include "sticks3_screen.h"
#include "sticks3_hid.h"

#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static uint16_t pixels[STICKS3_WIDTH * STICKS3_HEIGHT];
static uint16_t origin[STICKS3_WIDTH * 18];

static uint16_t pixel(unsigned x, unsigned y)
{
    return pixels[y * STICKS3_WIDTH + x];
}

static void assert_smoothed_icon(unsigned x, unsigned y, unsigned size, uint16_t color)
{
    unsigned solid = 0, edge = 0;
    for (unsigned row = y; row < y + size; row++) {
        for (unsigned col = x; col < x + size; col++) {
            const uint16_t value = pixel(col, row);
            solid += value == color;
            edge += value && value != color;
        }
    }
    assert(solid > 0 && edge > 0);
}

static void assert_status_icon_bounds(unsigned slot_x)
{
    unsigned left = 24, right = 0, top = 24, bottom = 0;
    for (unsigned y = 0; y < 24; y++) {
        for (unsigned x = 0; x < 24; x++) {
            if (!pixel(slot_x + x, 20 + y)) continue;
            if (x < left) left = x;
            if (x > right) right = x;
            if (y < top) top = y;
            if (y > bottom) bottom = y;
        }
    }
    assert(left == 3 && right == 21 && top == 2 && bottom == 20);
}

static unsigned menu_value_pixels(unsigned row, uint16_t color)
{
    unsigned count = 0;
    for (unsigned y = 19 * row + 1; y <= 19 * row + 16; y++) {
        for (unsigned x = STICKS3_WIDTH - 48; x < STICKS3_WIDTH; x++) count += pixel(x, y) == color;
    }
    return count;
}

static void assert_footer(const uint8_t *font, const char *text)
{
    static uint16_t expected_pixels[STICKS3_WIDTH * STICKS3_HEIGHT];
    sticks3_screen_t screen = {0};
    sticks3_audio_view_t expected = {.offline_mode = true};
    strcpy(expected.offline.name, text);
    sticks3_screen_draw(&screen, expected_pixels, font, &expected, 0);
    for (unsigned y = 0; y < 14; y++) {
        for (unsigned x = 0; x < STICKS3_WIDTH; x++) {
            assert((pixel(x, STICKS3_HEIGHT - 15 + y) != 0) ==
                   (expected_pixels[(1 + y) * STICKS3_WIDTH + x] != 0));
        }
    }
}

int main(void)
{
    FILE *file = fopen("main/fonts/sticks3-font.bin", "rb");
    assert(file);
    assert(!fseek(file, 0, SEEK_END));
    const long font_bytes = ftell(file);
    assert(font_bytes > 0);
    rewind(file);
    uint8_t *font = malloc(font_bytes);
    assert(font && fread(font, 1, font_bytes, file) == (size_t)font_bytes);
    fclose(file);

    sticks3_screen_t screen = {0};
    sticks3_audio_view_t view = {
        .format = AUDIO_FORMAT(48000, 2), .loaded_seconds = 147,
        .waveform = { [60] = { .low = INT16_MIN, .high = INT16_MAX } },
    };
    sticks3_screen_draw(&screen, pixels, font, &view, 0);
    assert(pixel(60, 46) && !pixel(59, 46) && !pixel(60, 45));
    assert(pixel(60, 116) == pixel(60, 46));
    assert_footer(font, "02:27 loaded");
    for (unsigned x = 0; x < STICKS3_WIDTH; x++) assert(!pixel(x, STICKS3_HEIGHT - 1));
    assert_smoothed_icon(212, 20, 24, 0x5eeb);
    assert(!pixel(190, 29));
    for (unsigned side = 0; side < 2; side++) {
        for (unsigned offline = 0; offline < 2; offline++) {
            enum { MIC_X = 212, STATUS_Y = 20, SIZE = 24, GREEN_MAX = 55, RED_MAX = 31 };
            int green[SIZE][SIZE];
            screen.primary_left = side == 1;
            view.offline_mode = offline == 1;
            for (unsigned muted = 0; muted < 2; muted++) {
                screen.hid_leds = STICKS3_HID_LED_OFF_HOOK | (muted ? STICKS3_HID_LED_MUTE : 0);
                sticks3_screen_draw(&screen, pixels, font, &view, 0);
                assert_status_icon_bounds(184);
                assert_status_icon_bounds(MIC_X);
                assert_smoothed_icon(184, STATUS_Y, SIZE, 0x5eeb);
                assert_smoothed_icon(MIC_X, STATUS_Y, SIZE, muted ? 0xf986 : 0x5eeb);
                unsigned added_ink = 0;
                for (unsigned y = 0; y < SIZE; y++) {
                    for (unsigned x = 0; x < SIZE; x++) {
                        const uint16_t value = pixel(MIC_X + x, STATUS_Y + y);
                        if (!muted) {
                            green[y][x] = (value >> 5) & 0x3f;
                            continue;
                        }
                        // Compare coverage across colors, allowing RGB565 rounding.
                        const int difference = (value >> 11) * GREEN_MAX - green[y][x] * RED_MAX;
                        const int tolerance = (GREEN_MAX + RED_MAX) / 2;
                        if (abs((int)x - (int)y - 1) > 3) assert(abs(difference) <= tolerance);
                        added_ink += difference > tolerance;
                    }
                }
                if (muted) assert(added_ink > 0);
            }
        }
    }
    view.offline_mode = false;
    sticks3_menu_t call = {.hid_leds = STICKS3_HID_LED_RING};
    assert(pixel(0, 134));
    sticks3_screen_overlay(pixels, font, &view, &call, 0);
    assert(pixel(26, 33) == 0x5eeb && !pixel(146, 33));
    assert_smoothed_icon(36, 43, 48, 0x5eeb);
    assert_smoothed_icon(156, 43, 48, 0xf986);
    assert(pixel(0, 0) == 0xff40 && pixel(239, 0) == 0xff40);
    assert(!pixel(0, 134) && !pixel(239, 134) && !pixel(0, 30));
    call.reject_call = true;
    sticks3_screen_overlay(pixels, font, &view, &call, 500);
    assert(!pixel(26, 33) && pixel(146, 33) == 0xf986);
    assert(!pixel(0, 0) && !pixel(239, 0));
    call.toast = "已发送拒接请求";
    sticks3_screen_overlay(pixels, font, &view, &call, 500);
    assert(pixel(146, 99) == 0xf986 && !pixel(120, 106) && pixel(120, 107));
    unsigned call_toast_ink = 0;
    for (unsigned y = 111; y < 127; y++) {
        for (unsigned x = 64; x < 176; x++) call_toast_ink += pixel(x, y) == 0xffff;
    }
    assert(call_toast_ink > 50);
    screen = (sticks3_screen_t){0};
    sticks3_screen_draw(&screen, pixels, font, &view, 0);
    const sticks3_menu_t toast = {.toast = "已恢复播放"};
    sticks3_screen_overlay(pixels, font, &view, &toast, 0);
    assert_footer(font, "02:27 loaded");
    view.waveform[60] = (sticks3_waveform_point_t){0};
    sticks3_screen_draw(&screen, pixels, font, &view, 0);
    memcpy(origin, pixels, sizeof(origin));
    view.bluetooth = true;
    sticks3_screen_draw(&screen, pixels, font, &view, 0);
    bool icon_differs = false;
    for (unsigned y = 0; y < 18; y++) {
        icon_differs |= memcmp(pixels + y * STICKS3_WIDTH, origin + y * STICKS3_WIDTH, 14 * sizeof(*pixels)) != 0;
        assert(!memcmp(pixels + y * STICKS3_WIDTH + 14, origin + y * STICKS3_WIDTH + 14,
                       (STICKS3_WIDTH - 14) * sizeof(*pixels)));
    }
    assert(icon_differs);
    const sticks3_audio_view_t expected = {
        .offline_mode = true,
        .offline = {.name = "48kHz 2ch PCM16"},
    };
    sticks3_screen_draw(&screen, pixels, font, &expected, 0);
    for (unsigned y = 0; y < 18; y++) {
        for (unsigned x = 14; x < STICKS3_WIDTH; x++) {
            assert((origin[y * STICKS3_WIDTH + x] != 0) == (pixel(x - 14, y) != 0));
        }
    }
    view.waveform[60] = (sticks3_waveform_point_t){ .low = INT16_MIN, .high = INT16_MAX };
    view.compressed = true;
    sticks3_screen_draw(&screen, pixels, font, &view, 40);
    assert(memcmp(origin, pixels, sizeof(origin)));

    view.offline_mode = true;
    view.offline = (offline_playback_status_t){
        .format = AUDIO_FORMAT(24000, 1), .index = 1, .count = 4,
        .played_bytes = 16 * 48000, .total_bytes = 64 * 48000,
        .name = "ABCDEFGHIJKLMNOPQRSTUVWXYZ012345",
    };
    sticks3_screen_draw(&screen, pixels, font, &view, 100);
    assert(!pixel(239, 45));
    assert(pixel(60, 46) && !pixel(60, 45));
    assert(pixel(113, 81) == 0xffff && pixel(127, 81) == 0xffff && pixel(120, 81) != 0xffff);
    assert_footer(font, "00:16" "                    " "01:04");
    for (unsigned x = 0; x < STICKS3_WIDTH; x++) {
        assert(pixel(x, 134) == pixel(x < 60 ? 0 : 239, 134));
    }
    assert(pixel(59, 134) != pixel(60, 134));
    uint16_t arrow[16][28];
    for (unsigned y = 0; y < 16; y++) memcpy(arrow[y], pixels + (46 + y) * STICKS3_WIDTH + 212, sizeof(arrow[y]));
    for (unsigned side = 0; side < 2; side++) {
        screen.primary_left = side == 1;
        sticks3_screen_draw(&screen, pixels, font, &view, 100);
        assert(pixel(0, 81) == pixel(60, 81) && pixel(239, 81) == pixel(60, 81));
        unsigned arrow_ink = 0;
        unsigned text_ink = 0;
        for (unsigned y = 46; y < 116; y++) {
            for (unsigned x = 0; x < 28; x++) {
                const bool ink = pixel(x + (side ? 0 : 212), y) == 0xffff;
                if (y < 60) arrow_ink += ink;
                else text_ink += ink;
                assert(pixel(x + (side ? 212 : 0), y) != 0xffff);
            }
        }
        assert(arrow_ink > 0 && text_ink > 40);
    }
    bool arrow_differs = false;
    for (unsigned y = 0; y < 16; y++) arrow_differs |= memcmp(arrow[y], pixels + (46 + y) * STICKS3_WIDTH, sizeof(arrow[y])) != 0;
    assert(arrow_differs);
    screen.primary_left = false;
    sticks3_screen_draw(&screen, pixels, font, &view, 100);
    memcpy(origin, pixels, sizeof(origin));
    sticks3_screen_draw(&screen, pixels, font, &view, 3099);
    assert(!memcmp(pixels, origin, sizeof(origin)));
    sticks3_screen_draw(&screen, pixels, font, &view, 3100);
    for (unsigned y = 0; y < 18; y++) {
        assert(!memcmp(pixels + 240 * y, origin + 240 * y + 1, 239 * sizeof(*pixels)));
    }
    sticks3_screen_draw(&screen, pixels, font, &view, 3100 + 255 * 40);
    for (unsigned y = 0; y < 18; y++) {
        for (unsigned x = 0; x < 32; x++) assert(!pixel(x, y));
        assert(!memcmp(pixels + 240 * y + 32, origin + 240 * y, 208 * sizeof(*pixels)));
    }
    sticks3_screen_draw(&screen, pixels, font, &view, 3100 + 287 * 40);
    assert(!memcmp(pixels, origin, sizeof(origin)));
    sticks3_screen_draw(&screen, pixels, font, &view, 3100 + 287 * 40 + 2999);
    assert(!memcmp(pixels, origin, sizeof(origin)));

    view.offline.playing = true;
    view.offline.format |= OFFLINE_FORMAT_OPUS;
    view.offline.played_bytes = 17 * 48000;
    view.offline.index = 0;
    view.offline.count = 1;
    strcpy(view.offline.name, "环境录音.wav");
    sticks3_screen_draw(&screen, pixels, font, &view, 20000);
    assert(pixel(60, 46) && !pixel(59, 46));
    assert(!pixel(239, 0) && !pixel(239, 45));
    assert_footer(font, "00:17" "                    " "01:04");
    memcpy(origin, pixels, sizeof(origin));
    sticks3_screen_draw(&screen, pixels, font, &view, 27500);
    assert(!memcmp(pixels, origin, sizeof(origin)));

    const sticks3_menu_t menu = {
        .page = STICKS3_MENU_TRACKS, .track_rows = 1,
        .tracks = {{.name = "ABCDEFGHIJKLMNOPQRSTUVWXYZ012345", .duration_ms = 82000}},
    };
    sticks3_screen_draw(&screen, pixels, font, &view, 0);
    sticks3_screen_overlay(pixels, font, &view, &menu, 0);
    uint16_t duration[16][32];
    for (unsigned y = 0; y < 16; y++) memcpy(duration[y], pixels + (23 + y) * 240 + 208, sizeof(duration[y]));
    memcpy(origin, pixels + 23 * STICKS3_WIDTH, sizeof(origin));
    assert(pixel(60, 84) == pixel(59, 84));
    sticks3_screen_draw(&screen, pixels, font, &view, 8000);
    sticks3_screen_overlay(pixels, font, &view, &menu, 8000);
    for (unsigned y = 0; y < 16; y++) assert(!memcmp(duration[y], pixels + (23 + y) * 240 + 208, sizeof(duration[y])));
    assert(memcmp(origin, pixels + 23 * STICKS3_WIDTH, sizeof(origin)));
    assert(pixel(60, 84) == pixel(59, 84));
    sticks3_menu_t storage = {
        .page = STICKS3_MENU_STORAGE, .storage = {.capacity = 4 * 1024 * 1024, .used = 1024 * 1024},
    };
    sticks3_screen_overlay(pixels, font, &view, &storage, 8000);
    const uint16_t used_color = pixel(68, 60);
    const uint16_t free_color = pixel(38, 60);
    const uint16_t storage_background = pixel(8, 30);
    assert(used_color != free_color && storage_background != used_color && storage_background != free_color);
    assert(pixel(38, 90) == free_color && pixel(68, 90) == free_color);
    assert(pixel(105, 55) == used_color && pixel(105, 77) == free_color);
    storage.storage.used = 3 * 1024 * 1024;
    sticks3_screen_overlay(pixels, font, &view, &storage, 8000);
    assert(pixel(38, 60) == free_color && pixel(38, 90) == used_color && pixel(68, 90) == used_color);
    storage.storage.used = 0;
    sticks3_screen_overlay(pixels, font, &view, &storage, 8000);
    assert(pixel(53, 75) == free_color && pixel(68, 60) == free_color);
    storage.storage.used = storage.storage.capacity;
    sticks3_screen_overlay(pixels, font, &view, &storage, 8000);
    assert(pixel(53, 75) == used_color && pixel(38, 60) == used_color);

    sticks3_menu_t about = {
        .page = STICKS3_MENU_ROOT, .selected = STICKS3_ROOT_VOLUME,
        .about = {
            .firmware_version = "0.3.1", .serial = "14C19FD5528C", .flash_mib = 8, .psram_mib = 2,
            .vid = 0x303a, .pid = 0x8456,
        },
    };
    const sticks3_audio_view_t first_root_label = {.offline_mode = true, .offline = {.name = "扬声器同步输出"}};
    sticks3_screen_draw(&screen, pixels, font, &first_root_label, 0);
    memcpy(origin, pixels, sizeof(origin));
    sticks3_screen_overlay(pixels, font, &view, &about, 0);
    const uint16_t menu_background = pixel(150, 0);
    for (unsigned y = 1; y <= 16; y++) {
        for (unsigned x = 0; x < 112; x++) {
            assert((pixel(x + 22, y) != menu_background) == (origin[y * STICKS3_WIDTH + x] != 0));
        }
    }
    for (unsigned i = 0; i < STICKS3_ROOT_COUNT; i++) {
        about.selected = i;
        sticks3_screen_overlay(pixels, font, &view, &about, 0);
        const unsigned row = i < 7 ? i : 6;
        unsigned icon_ink = 0;
        for (unsigned y = 19 * row + 3; y < 19 * row + 15; y++) {
            for (unsigned x = 4; x < 16; x++) icon_ink += pixel(x, y) == 0xffff;
        }
        assert(icon_ink > 10);
    }
    about.selected = STICKS3_ROOT_VOLUME;
    sticks3_screen_overlay(pixels, font, &view, &about, 0);
    assert(pixel(150, 18) == menu_background && pixel(150, 19) != menu_background);
    assert(menu_value_pixels(STICKS3_ROOT_SPEAKER, 0xf986) > 0);
    assert(menu_value_pixels(STICKS3_ROOT_SHAKE, 0xf986) > 0);
    assert(menu_value_pixels(STICKS3_ROOT_SHUTDOWN, 0xf986) > 0);
    about.speaker = true;
    about.shake_enabled = true;
    about.screen_timeout = STICKS3_SCREEN_NEVER;
    sticks3_screen_overlay(pixels, font, &view, &about, 0);
    assert(menu_value_pixels(STICKS3_ROOT_SPEAKER, 0x5eeb) > 0);
    assert(menu_value_pixels(STICKS3_ROOT_SHAKE, 0x5eeb) > 0);
    assert(menu_value_pixels(STICKS3_ROOT_SCREEN_TIMEOUT, 0xf986) > 0);

    const struct { unsigned item, icon_x; bool saved; } setting_icons[] = {
        {STICKS3_ROOT_VOLUME, 106, false}, {STICKS3_ROOT_MIC_VOLUME, 138, false},
        {STICKS3_ROOT_SHAKE, 154, true}, {STICKS3_ROOT_SCREEN_TIMEOUT, 90, true},
        {STICKS3_ROOT_SHUTDOWN, 90, true}, {STICKS3_ROOT_ORIENTATION, 90, false},
        {STICKS3_ROOT_WAVEFORM, 122, false},
    };
    sticks3_audio_view_t menu_view = view;
    sticks3_menu_t setting = {.page = STICKS3_MENU_ROOT};
    for (unsigned mode = 0; mode < 2; mode++) {
        menu_view.offline_mode = mode == 1;
        for (unsigned i = 0; i < sizeof(setting_icons) / sizeof(setting_icons[0]); i++) {
            const unsigned item = setting_icons[i].item;
            setting.selected = item - (!menu_view.offline_mode && item >= STICKS3_ROOT_TRACKS);
            sticks3_screen_overlay(pixels, font, &menu_view, &setting, 0);
            const unsigned row = setting.selected < 7 ? setting.selected : 6;
            unsigned ink = 0;
            for (unsigned y = row * 19 + 3; y < row * 19 + 15; y++) {
                for (unsigned x = setting_icons[i].icon_x; x < setting_icons[i].icon_x + 12; x++) {
                    ink += pixel(x, y) == 0xffff;
                }
            }
            assert(setting_icons[i].saved ? ink > 30 : ink == 0);
        }
    }

    sticks3_menu_t hid = {.page = STICKS3_MENU_HID};
    sticks3_screen_overlay(pixels, font, &view, &hid, 0);
    uint16_t values[STICKS3_HID_SETTING_COUNT][16][32];
    for (unsigned i = 0; i < STICKS3_HID_SETTING_COUNT; i++) {
        for (unsigned y = 0; y < 16; y++) {
            memcpy(values[i][y], pixels + (23 + 20 * i + y) * STICKS3_WIDTH + STICKS3_WIDTH - 32,
                   sizeof(values[i][y]));
        }
    }
    hid.mute_absolute = true;
    hid.ring_audible = true;
    sticks3_screen_overlay(pixels, font, &view, &hid, 0);
    for (unsigned i = 0; i < STICKS3_HID_SETTING_COUNT; i++) {
        bool value_changed = false;
        for (unsigned y = 0; y < 16; y++) {
            value_changed |= memcmp(values[i][y], pixels + (23 + 20 * i + y) * STICKS3_WIDTH + STICKS3_WIDTH - 32,
                                    sizeof(values[i][y])) != 0;
        }
        assert(value_changed);
    }

    sticks3_menu_t mic = {.page = STICKS3_MENU_ROOT, .selected = STICKS3_ROOT_MIC_VOLUME};
    const char *const mic_values[] = {"100%", "25%", "50%", "75%"};
    for (unsigned i = 0; i < STICKS3_MIC_VOLUME_COUNT; i++) {
        sticks3_audio_view_t mic_value = {.offline_mode = true};
        strcpy(mic_value.offline.name, mic_values[i]);
        sticks3_screen_draw(&screen, pixels, font, &mic_value, 0);
        memcpy(origin, pixels, sizeof(origin));
        mic.mic_volume = i;
        sticks3_screen_overlay(pixels, font, &view, &mic, 0);
        const unsigned mic_y = STICKS3_ROOT_MIC_VOLUME * 19;
        const unsigned width = strlen(mic_values[i]) * 8;
        for (unsigned y = 1; y <= 16; y++) {
            for (unsigned x = 0; x < width; x++) {
                assert((pixel(STICKS3_WIDTH - width + x, mic_y + y) == 0xffff) ==
                       (origin[y * STICKS3_WIDTH + x] != 0));
            }
        }
    }

    about.selected = STICKS3_ROOT_ABOUT;
    sticks3_screen_overlay(pixels, font, &view, &about, 0);
    const unsigned about_y = 6 * 19;
    const uint16_t selected_background = pixel(100, about_y);
    assert(selected_background != menu_background && pixel(0, about_y) == selected_background);
    unsigned about_ink = 0;
    for (unsigned y = about_y + 1; y <= about_y + 16; y++) {
        for (unsigned x = 0; x < 32; x++) about_ink += pixel(x, y) != selected_background;
    }
    assert(about_ink > 40);
    about.page = STICKS3_MENU_ABOUT;
    sticks3_screen_overlay(pixels, font, &view, &about, 0);
    enum { ABOUT_TOP = 20, ABOUT_ROW_HEIGHT = 19 };
    for (unsigned i = 0; i < 6; i++) {
        unsigned label_ink = 0, value_ink = 0;
        const unsigned top = ABOUT_TOP + ABOUT_ROW_HEIGHT * i;
        for (unsigned y = top; y < top + 16; y++) {
            for (unsigned x = 14; x < 78; x++) label_ink += pixel(x, y) != menu_background;
            for (unsigned x = 120; x < STICKS3_WIDTH; x++) value_ink += pixel(x, y) != menu_background;
        }
        assert(label_ink > 0 && value_ink > 0);
        for (unsigned y = top + 16; y < top + ABOUT_ROW_HEIGHT; y++) {
            for (unsigned x = 0; x < STICKS3_WIDTH; x++) assert(pixel(x, y) == menu_background);
        }
    }
    const char *const about_values[] = {"8 / 2 MiB", "303A:8456"};
    for (unsigned i = 0; i < 2; i++) {
        sticks3_audio_view_t expected = {.offline_mode = true};
        strcpy(expected.offline.name, about_values[i]);
        sticks3_screen_draw(&screen, pixels, font, &expected, 0);
        memcpy(origin, pixels, sizeof(origin));
        sticks3_screen_overlay(pixels, font, &view, &about, 0);
        const unsigned width = strlen(about_values[i]) * 8;
        for (unsigned y = 0; y < 16; y++) {
            for (unsigned x = 0; x < width; x++) {
                assert((pixel(STICKS3_WIDTH - width + x, ABOUT_TOP + ABOUT_ROW_HEIGHT * (4 + i) + y) != menu_background) ==
                       (origin[(1 + y) * STICKS3_WIDTH + x] != 0));
            }
        }
    }

    const sticks3_menu_t timeout = {
        .page = STICKS3_MENU_ROOT, .selected = STICKS3_ROOT_SCREEN_TIMEOUT,
        .screen_timeout = STICKS3_SCREEN_5_MINUTES,
        .battery_percent = 72,
    };
    const sticks3_audio_view_t timeout_value = {.offline_mode = true, .offline = {.name = "5分钟"}};
    sticks3_screen_draw(&screen, pixels, font, &timeout_value, 0);
    memcpy(origin, pixels, sizeof(origin));
    sticks3_screen_overlay(pixels, font, &view, &timeout, 0);
    const unsigned timeout_y = STICKS3_ROOT_SCREEN_TIMEOUT * 19;
    assert(pixel(100, timeout_y) == selected_background);
    for (unsigned y = 0; y < 16; y++) {
        for (unsigned x = 0; x < 40; x++) {
            assert((pixel(STICKS3_WIDTH - 40 + x, timeout_y + y + 1) != selected_background) ==
                   (origin[(y + 1) * STICKS3_WIDTH + x] != 0));
        }
    }
    const sticks3_audio_view_t battery_value = {.offline_mode = true, .offline = {.name = "72%"}};
    sticks3_screen_draw(&screen, pixels, font, &battery_value, 0);
    memcpy(origin, pixels, sizeof(origin));
    sticks3_menu_t battery = timeout;
    battery.selected = STICKS3_ROOT_BATTERY;
    sticks3_screen_overlay(pixels, font, &view, &battery, 0);
    for (unsigned y = 1; y <= 16; y++) {
        for (unsigned x = 0; x < 24; x++) {
            assert((pixel(STICKS3_WIDTH - 24 + x, 6 * 19 + y) != selected_background) ==
                   (origin[y * STICKS3_WIDTH + x] != 0));
        }
    }
    sticks3_menu_t shake_toast = timeout;
    shake_toast.toast = "扬声器已开启";
    sticks3_screen_overlay(pixels, font, &view, &shake_toast, 0);
    unsigned toast_pixels = 0;
    for (unsigned y = 97; y <= 112; y++) {
        for (unsigned x = 72; x < 168; x++) toast_pixels += pixel(x, y) == 0xffff;
    }
    assert(toast_pixels > 50 && pixel(66, 116) == selected_background);
    free(font);
    puts("sticks3_screen: playback, menu icons and colors, battery, storage pie, toast and About passed");
}
