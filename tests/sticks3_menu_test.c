#include "audio_protocol.h"
#include "sticks3_controls.h"
#include "sticks3_hid.h"
#include "sticks3_menu.h"
#include "sticks3_speaker.h"

#include <assert.h>
#include <stdio.h>
#include <string.h>

static audio_indicator_status_t status;
static unsigned stream_requests;
static unsigned stream_next_requests, offline_next_requests;
static unsigned offline_toggles;
static offline_status_t storage;
static bool speaker_enabled;
static unsigned speaker_volume;
static sticks3_mic_volume_t mic_volume;
static unsigned hid_requests;
static sticks3_hid_action_t hid_action, hid_sent_call_action;

void sticks3_hid_action(sticks3_hid_action_t action)
{
    hid_requests++;
    hid_action = action;
}

sticks3_hid_action_t sticks3_hid_take_sent_call_action(void)
{
    const sticks3_hid_action_t sent = hid_sent_call_action;
    hid_sent_call_action = STICKS3_HID_NO_ACTION;
    return sent;
}

audio_indicator_status_t audio_stream_indicator_status(void) { return status; }
void audio_protocol_request_stream(audio_source_t source) { assert(source == AUDIO_SOURCE_USB); stream_requests++; }
void audio_protocol_request_next_track(audio_source_t source)
{
    assert(source == AUDIO_SOURCE_USB);
    stream_next_requests++;
}
bool audio_stream_next_offline_track(void) { offline_next_requests++; return true; }
bool audio_stream_sticks3_select_track(uint32_t index) { (void)index; return false; }
void audio_stream_sticks3_set_mic_volume(sticks3_mic_volume_t volume) { mic_volume = volume; }
void audio_stream_toggle_offline(void) { offline_toggles++; }
void audio_stream_lock(void) {}
void audio_stream_unlock(void) {}
offline_status_t offline_audio_status(void) { return storage; }
bool offline_audio_track_info(uint32_t index, char name[OFFLINE_NAME_BYTES + 1], uint32_t *duration_ms)
{
    (void)index;
    (void)name;
    (void)duration_ms;
    return false;
}
bool sticks3_speaker_enabled(void) { return speaker_enabled; }
void sticks3_speaker_set(bool enable, unsigned volume)
{
    speaker_enabled = enable;
    speaker_volume = volume;
}

int main(void)
{
    sticks3_audio_view_t audio = {0};
    sticks3_menu_t menu = {.waveform_speed = STICKS3_WAVE_MEDIUM};
    status = (audio_indicator_status_t){
        .source = AUDIO_SOURCE_USB,
        .connected = true,
        .stream = {.state = STREAM_PLAYING, .session = 7, .playback_requested = true},
    };

    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 100);
    assert(stream_requests == 1 && !menu.toast);
    sticks3_menu_update(&menu, &audio, 0, 200);
    assert(!menu.toast);
    status.stream.state = STREAM_PAUSED;
    sticks3_menu_update(&menu, &audio, 0, 350);
    assert(menu.toast && !strcmp(menu.toast, "已暂停"));
    sticks3_menu_update(&menu, &audio, 0, 1750);
    assert(!menu.toast);

    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 1800);
    assert(stream_requests == 2 && !menu.toast);
    status.stream.state = STREAM_BUFFERING;
    sticks3_menu_update(&menu, &audio, 0, 2000);
    assert(menu.toast && !strcmp(menu.toast, "已恢复播放"));
    sticks3_menu_update(&menu, &audio, 0, 3400);
    assert(!menu.toast);

    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 3500);
    status.stream.session++;
    status.stream.state = STREAM_PAUSED;
    sticks3_menu_update(&menu, &audio, 0, 3600);
    assert(!menu.toast);

    status.stream.state = STREAM_BUFFERING;
    status.stream.playback_requested = false;
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 3700);
    status.stream.state = STREAM_PLAYING;
    status.stream.playback_requested = true;
    sticks3_menu_update(&menu, &audio, 0, 3800);
    assert(stream_requests == 4 && !menu.toast);

    status.connected = false;
    audio.offline_mode = true;
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 3900);
    assert(offline_toggles == 1 && !menu.toast);

    audio.offline_mode = false;
    status.connected = true;
    storage = (offline_status_t){.capacity = 4 * OFFLINE_SECTOR, .used = OFFLINE_SECTOR};
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 4000);
    for (unsigned i = 0; i < STICKS3_ROOT_STORAGE - 1; i++)
        sticks3_menu_update(&menu, &audio, STICKS3_SIDE_SINGLE, 4050 + 15 * i);
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 4200);
    assert(menu.page == STICKS3_MENU_STORAGE && menu.storage.capacity == storage.capacity);
    assert(menu.storage.used == OFFLINE_SECTOR && stream_requests == 4);
    storage.used *= 2;
    sticks3_menu_update(&menu, &audio, 0, 4250);
    assert(menu.storage.used == 2 * OFFLINE_SECTOR);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 4300);
    assert(menu.page == STICKS3_MENU_ROOT && menu.selected == STICKS3_ROOT_STORAGE - 1);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 4350);

    audio.offline_mode = true;
    assert(STICKS3_ROOT_SCREEN_TIMEOUT == STICKS3_ROOT_TRACKS + 1);
    sticks3_menu_t timeout = {.page = STICKS3_MENU_ROOT, .selected = STICKS3_ROOT_SCREEN_TIMEOUT};
    assert(timeout.screen_timeout == STICKS3_SCREEN_1_MINUTE);
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 4400);
    assert(timeout.screen_timeout == STICKS3_SCREEN_2_MINUTES);
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 4500);
    assert(timeout.screen_timeout == STICKS3_SCREEN_5_MINUTES);
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 4600);
    assert(timeout.screen_timeout == STICKS3_SCREEN_NEVER);
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 4700);
    assert(timeout.screen_timeout == STICKS3_SCREEN_1_MINUTE);
    timeout.selected--;
    audio.offline_mode = false;
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 4800);
    assert(timeout.screen_timeout == STICKS3_SCREEN_2_MINUTES);
    assert(timeout.page == STICKS3_MENU_ROOT && offline_toggles == 1);

    audio.offline_mode = true;
    timeout.selected = STICKS3_ROOT_SHUTDOWN;
    assert(timeout.shutdown_timeout == STICKS3_SHUTDOWN_NEVER);
    for (unsigned setting = STICKS3_SHUTDOWN_1_HOUR; setting < STICKS3_SHUTDOWN_TIMEOUT_COUNT; setting++) {
        sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 4900 + 100 * setting);
        assert(timeout.shutdown_timeout == setting);
    }
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 5300);
    assert(timeout.shutdown_timeout == STICKS3_SHUTDOWN_NEVER);
    timeout.selected = STICKS3_ROOT_SPEAKER;
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 5400);
    assert(timeout.page == STICKS3_MENU_ROOT && timeout.speaker && speaker_volume == 0);
    sticks3_menu_update(&timeout, &audio, STICKS3_SIDE_SINGLE, 5500);
    assert(timeout.selected == STICKS3_ROOT_VOLUME);
    sticks3_menu_update(&timeout, &audio, STICKS3_PRIMARY, 5600);
    assert(timeout.page == STICKS3_MENU_ROOT && timeout.speaker && speaker_volume == 1);

    assert(STICKS3_ROOT_HID + 1 == STICKS3_ROOT_HELP);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 4400);
    for (unsigned i = 0; i < STICKS3_ROOT_WAVEFORM; i++)
        sticks3_menu_update(&menu, &audio, STICKS3_SIDE_SINGLE, 4450 + 25 * i);
    assert(menu.page == STICKS3_MENU_ROOT && menu.selected == STICKS3_ROOT_WAVEFORM);
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 4900);
    assert(menu.waveform_speed == STICKS3_WAVE_FAST);
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 5000);
    assert(menu.waveform_speed == STICKS3_WAVE_SLOW);
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 5100);
    assert(menu.waveform_speed == STICKS3_WAVE_MEDIUM);

    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_SINGLE, 5200);
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 5210);
    assert(menu.page == STICKS3_MENU_STORAGE);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 5220);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_SINGLE, 5250);
    assert(menu.selected == STICKS3_ROOT_HID);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_SINGLE, 5270);
    assert(menu.selected == STICKS3_ROOT_HELP);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_SINGLE, 5300);
    assert(menu.selected == STICKS3_ROOT_ABOUT);
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 5400);
    assert(menu.page == STICKS3_MENU_ABOUT);
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 5500);
    assert(menu.page == STICKS3_MENU_ABOUT);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 5600);
    assert(menu.page == STICKS3_MENU_ROOT && menu.selected == STICKS3_ROOT_ABOUT);
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 5700);

    audio.offline_mode = false;
    sticks3_menu_update(&menu, &audio, STICKS3_SIDE_LONG, 5800);
    for (unsigned i = 0; i < STICKS3_ROOT_ABOUT - 1; i++) {
        sticks3_menu_update(&menu, &audio, STICKS3_SIDE_SINGLE, 5900 + 25 * i);
    }
    sticks3_menu_update(&menu, &audio, STICKS3_PRIMARY, 6200);
    assert(menu.page == STICKS3_MENU_ABOUT);
    assert(stream_requests == 4 && offline_toggles == 1);

    sticks3_menu_t gesture = {.page = STICKS3_MENU_ROOT, .selected = STICKS3_ROOT_SHAKE, .volume = 2};
    assert(speaker_enabled);
    sticks3_menu_update(&gesture, &audio, STICKS3_SHAKE, 6300);
    assert(speaker_enabled && !gesture.toast);
    sticks3_menu_update(&gesture, &audio, STICKS3_PRIMARY, 6400);
    assert(gesture.shake_enabled && gesture.page == STICKS3_MENU_ROOT);
    sticks3_menu_update(&gesture, &audio, STICKS3_SHAKE, 6500);
    assert(!speaker_enabled && speaker_volume == 2 && !strcmp(gesture.toast, "扬声器已关闭"));
    sticks3_menu_update(&gesture, &audio, 0, 7900);
    assert(!gesture.toast);
    gesture.page = STICKS3_MENU_CLOSED;
    sticks3_menu_update(&gesture, &audio, STICKS3_SHAKE, 8000);
    assert(speaker_enabled && !strcmp(gesture.toast, "扬声器已开启"));
    assert(stream_requests == 4 && offline_toggles == 1);

    sticks3_menu_t mic = {.page = STICKS3_MENU_ROOT, .selected = STICKS3_ROOT_VOLUME, .volume = speaker_volume};
    assert(mic.mic_volume == STICKS3_MIC_VOLUME_100);
    sticks3_menu_update(&mic, &audio, STICKS3_SIDE_SINGLE, 8100);
    assert(mic.selected == STICKS3_ROOT_MIC_VOLUME);
    sticks3_menu_update(&mic, &audio, STICKS3_PRIMARY, 8200);
    assert(mic.mic_volume == STICKS3_MIC_VOLUME_25 && mic_volume == mic.mic_volume);
    sticks3_menu_update(&mic, &audio, STICKS3_PRIMARY, 8300);
    assert(mic.mic_volume == STICKS3_MIC_VOLUME_50 && mic_volume == mic.mic_volume);
    audio.offline_mode = true;
    sticks3_menu_update(&mic, &audio, STICKS3_PRIMARY, 8400);
    assert(mic.mic_volume == STICKS3_MIC_VOLUME_75 && mic_volume == mic.mic_volume);
    sticks3_menu_update(&mic, &audio, STICKS3_PRIMARY, 8500);
    assert(mic.mic_volume == STICKS3_MIC_VOLUME_100 && mic_volume == mic.mic_volume);
    assert(mic.page == STICKS3_MENU_ROOT && speaker_enabled && speaker_volume == 2);

    sticks3_menu_t call = {.hid_leds = STICKS3_HID_LED_RING};
    sticks3_menu_update(&call, &audio, STICKS3_PRIMARY, 8600);
    assert(hid_requests == 1 && hid_action == STICKS3_HID_ANSWER && call.hid_leds == STICKS3_HID_LED_RING);
    assert(!call.toast);
    hid_sent_call_action = STICKS3_HID_ANSWER;
    sticks3_menu_update(&call, &audio, 0, 8650);
    assert(call.toast && !strcmp(call.toast, "已发送接听请求") && call.toast_at == 8650);
    sticks3_menu_update(&call, &audio, STICKS3_SIDE_SINGLE, 8700);
    assert(call.reject_call && hid_requests == 1 && call.toast_at == 8650);
    sticks3_menu_update(&call, &audio, STICKS3_PRIMARY, 8800);
    assert(hid_requests == 2 && hid_action == STICKS3_HID_REJECT && call.toast_at == 8650);
    assert(stream_requests == 4 && offline_toggles == 1);
    hid_sent_call_action = STICKS3_HID_REJECT;
    call.hid_leds = 0;
    sticks3_menu_update(&call, &audio, 0, 8850);
    assert(call.toast && !strcmp(call.toast, "已发送拒接请求") && call.toast_at == 8850);
    call.hid_leds = STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE;
    sticks3_menu_update(&call, &audio, STICKS3_SIDE_SINGLE, 8900);
    assert(hid_requests == 3 && hid_action == STICKS3_HID_TOGGLE_MUTE);
    assert(call.hid_leds == (STICKS3_HID_LED_OFF_HOOK | STICKS3_HID_LED_MUTE));
    assert(!offline_next_requests && !stream_next_requests);
    sticks3_menu_update(&call, &audio, STICKS3_PRIMARY_DOUBLE, 9000);
    assert(offline_next_requests == 1 && hid_requests == 3);
    audio.offline_mode = false;
    sticks3_menu_update(&call, &audio, STICKS3_PRIMARY_DOUBLE, 9100);
    assert(stream_next_requests == 1 && hid_requests == 3);
    for (unsigned offline = 0; offline <= 1; offline++) {
        audio.offline_mode = offline;
        const unsigned hid_row = STICKS3_ROOT_HID - !audio.offline_mode;
        const uint32_t now = 9200 + 1000 * offline;
        call.page = STICKS3_MENU_ROOT;
        call.selected = hid_row;
        sticks3_menu_update(&call, &audio, STICKS3_PRIMARY, now);
        assert(call.page == STICKS3_MENU_HID && call.selected == STICKS3_HID_MUTE_MODE);
        assert(!call.mute_absolute && !call.ring_audible);
        sticks3_menu_update(&call, &audio, STICKS3_PRIMARY, now + 100);
        assert(call.mute_absolute && !call.ring_audible);
        sticks3_menu_update(&call, &audio, STICKS3_PRIMARY, now + 200);
        assert(!call.mute_absolute);
        sticks3_menu_update(&call, &audio, STICKS3_SIDE_SINGLE, now + 300);
        assert(call.selected == STICKS3_HID_RING_ALERT);
        sticks3_menu_update(&call, &audio, STICKS3_PRIMARY, now + 400);
        assert(call.ring_audible && !call.mute_absolute);
        sticks3_menu_update(&call, &audio, STICKS3_PRIMARY, now + 500);
        assert(!call.ring_audible);
        sticks3_menu_update(&call, &audio, STICKS3_SIDE_SINGLE, now + 600);
        assert(call.selected == STICKS3_HID_MUTE_MODE);
        sticks3_menu_update(&call, &audio, STICKS3_SIDE_LONG, now + 700);
        assert(call.page == STICKS3_MENU_ROOT && call.selected == hid_row);
    }
    assert(hid_requests == 3);
    puts("sticks3_menu: playback, settings, and HID call actions passed");
}
