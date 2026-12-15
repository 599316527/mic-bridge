#define _POSIX_C_SOURCE 200809L

#include <assert.h>
#include <dirent.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

#include "offline_audio.h"
#include "offline_opus.h"

void offline_sdcard_init_dir(const char *root_dir, uint32_t capacity_limit);
void offline_sdcard_set_fail_index(bool fail);

static uint8_t decoded[2][OFFLINE_OPUS_FRAME * 4];
static char root_dir[128];

bool offline_opus_supported(void) { return true; }
bool offline_opus_ready(void) { return true; }
void offline_opus_wait(void) {}
const uint8_t *offline_opus_samples(unsigned slot) { return decoded[slot]; }

void offline_opus_decode(const uint8_t *packet, uint32_t format, unsigned slot, bool reset)
{
    const size_t frame_bytes = AUDIO_FORMAT_RATE(format) / 50u * AUDIO_FORMAT_CHANNELS(format) * 2u;
    assert(reset == (packet[0] == 7));
    memset(decoded[slot], packet[0], frame_bytes);
}

static void clean_dir(const char *dir_path)
{
    DIR *dir = opendir(dir_path);
    if (!dir) return;
    struct dirent *entry;
    while ((entry = readdir(dir)) != NULL) {
        if (!strcmp(entry->d_name, ".") || !strcmp(entry->d_name, "..")) continue;
        char path[512];
        snprintf(path, sizeof(path), "%s/%s", dir_path, entry->d_name);
        unlink(path);
    }
    closedir(dir);
}

static unsigned count_mba_files(const char *dir_path)
{
    DIR *dir = opendir(dir_path);
    assert(dir != NULL);
    unsigned count = 0;
    struct dirent *entry;
    while ((entry = readdir(dir)) != NULL) {
        const size_t len = strlen(entry->d_name);
        if (len >= 4 && !strcmp(entry->d_name + len - 4, ".MBA")) count++;
    }
    closedir(dir);
    return count;
}

static void reopen(uint32_t cap)
{
    offline_sdcard_init_dir(root_dir, cap);
}

static void write_samples(uint32_t format, const uint8_t *bytes, size_t size)
{
    assert(offline_audio_begin(format, (uint32_t)size, false, NULL, 0) == STREAM_OK);
    assert(offline_audio_append(0, bytes, 1) == STREAM_OK);
    assert(offline_audio_append(1, bytes + 1, size - 1) == STREAM_OK);
    assert(offline_audio_finish() == STREAM_OK);
}

int main(void)
{
    const uint32_t cap = OFFLINE_SECTOR * 3u;
    const uint32_t mono = AUDIO_FORMAT(16000, 1);
    const uint32_t stereo = AUDIO_FORMAT(48000, 2);
    const uint8_t first[] = {1, 2, 3, 4};
    const uint8_t second[] = {5, 6, 7, 8};
    uint8_t packet[4];

    snprintf(root_dir, sizeof(root_dir), "/tmp/micbridge-sd-test-%d", (int)getpid());
    mkdir(root_dir, 0755);
    clean_dir(root_dir);

    // Unmounted / no SD card state
    offline_sdcard_init_dir(NULL, 0);
    assert(offline_audio_status().capacity == 0);
    assert(!offline_audio_toggle());
    assert(offline_audio_begin(mono, sizeof(first), false, NULL, 0) == STREAM_FULL);

    // Fresh SD mount
    reopen(cap);
    assert(offline_audio_status().capacity == cap);
    assert(offline_audio_status().used == 0);
    assert(!offline_audio_toggle());
    assert(offline_audio_begin(stereo, 2, false, NULL, 0) == STREAM_INVALID);

    // Write first track and verify persistence
    write_samples(mono, first, sizeof(first));
    assert(count_mba_files(root_dir) == 1);
    reopen(cap);
    assert(offline_audio_status().used == OFFLINE_SECTOR);

    // Interrupted write + orphan cleanup on reopen
    assert(offline_audio_begin(stereo, sizeof(second), false, NULL, 0) == STREAM_OK);
    assert(offline_audio_append(0, second, sizeof(second)) == STREAM_OK);
    char orphan[256];
    snprintf(orphan, sizeof(orphan), "%s/DEADBEEF.MBA", root_dir);
    FILE *f = fopen(orphan, "wb");
    assert(f != NULL);
    fwrite("junk", 1, 4, f);
    fclose(f);
    reopen(cap);
    assert(offline_audio_status().used == OFFLINE_SECTOR);
    assert(offline_audio_status().total == 0);
    assert(count_mba_files(root_dir) == 1);

    // Second track + playback + pause/resume + track switching
    write_samples(stereo, second, sizeof(second));
    assert(offline_audio_status().used == 2u * OFFLINE_SECTOR);
    offline_playback_status_t playback_status = offline_audio_playback_status();
    assert(playback_status.count == 2 && playback_status.index == 0 && playback_status.total_bytes == sizeof(first));
    assert(offline_audio_begin(stereo, OFFLINE_SECTOR, false, NULL, 0) == STREAM_FULL);
    assert(offline_audio_format() == mono);

    memset(packet, 0xff, sizeof(packet));
    offline_audio_render(mono, packet, sizeof(packet));
    assert(!memcmp(packet, (uint8_t[4]){0}, sizeof(packet)));
    assert(offline_audio_toggle());
    assert(offline_audio_is_playing());
    offline_audio_render(mono, packet, 2);
    assert(!memcmp(first, packet, 2));
    assert(!offline_audio_toggle());
    playback_status = offline_audio_playback_status();
    assert(!playback_status.playing && playback_status.played_bytes == 2);
    assert(offline_audio_toggle());
    offline_audio_render(mono, packet, 2);
    assert(!memcmp(first + 2, packet, 2));
    assert(offline_audio_format() == stereo);

    char track_name[OFFLINE_NAME_BYTES + 1];
    uint32_t track_duration;
    assert(offline_audio_track_info(1, track_name, &track_duration));
    assert(!offline_audio_track_info(2, track_name, &track_duration));
    assert(offline_audio_next_track() && offline_audio_playback_status().index == 0);
    offline_audio_pause();
    assert(offline_audio_select_track(1) && offline_audio_is_playing());
    offline_audio_render(stereo, packet, sizeof(packet));
    assert(!memcmp(second, packet, sizeof(packet)));
    assert(offline_audio_format() == mono);
    offline_audio_render(mono, packet, sizeof(packet));
    assert(!memcmp(first, packet, sizeof(packet)));
    offline_audio_pause();

    // Replace with UTF-8 filename
    const uint8_t name[] = "环境录音.wav";
    assert(offline_audio_begin(stereo, sizeof(second), true, name, OFFLINE_NAME_BYTES + 1) == STREAM_INVALID);
    assert(offline_audio_begin(stereo, sizeof(second), true, name, sizeof(name) - 1) == STREAM_OK);
    assert(offline_audio_status().used == 0);
    assert(offline_audio_append(0, second, sizeof(second)) == STREAM_OK);
    assert(offline_audio_finish() == STREAM_OK);
    reopen(cap);
    assert(offline_audio_segment_size(0) == OFFLINE_SECTOR);
    uint8_t stored_name[OFFLINE_NAME_BYTES];
    assert(offline_audio_segment_name(0, stored_name) == sizeof(name) - 1);
    assert(!memcmp(stored_name, name, sizeof(name) - 1));
    playback_status = offline_audio_playback_status();
    assert(playback_status.count == 1 && !strcmp(playback_status.name, (const char *)name));
    assert(count_mba_files(root_dir) == 1);

    // Replace aborted before finish leaves storage empty on reboot
    assert(offline_audio_begin(mono, sizeof(first), true, NULL, 0) == STREAM_OK);
    reopen(cap);
    assert(offline_audio_status().used == 0);
    assert(count_mba_files(root_dir) == 0);

    // Opus playback + pause/resume mid-track + loop to PCM track
    uint8_t opus[OFFLINE_OPUS_HEADER + 2 * OFFLINE_OPUS_PACKET(2)] = {0x38, 1, 0, 0, 0xb0, 4};
    opus[OFFLINE_OPUS_HEADER] = 7;
    opus[OFFLINE_OPUS_HEADER + OFFLINE_OPUS_PACKET(2)] = 9;
    assert(offline_audio_begin(stereo | OFFLINE_FORMAT_OPUS, sizeof(opus) - 1, false, NULL, 0) == STREAM_INVALID);
    write_samples(stereo | OFFLINE_FORMAT_OPUS, opus, sizeof(opus));
    write_samples(mono, first, sizeof(first));
    reopen(cap);
    assert(offline_audio_segment_ms(0) == 25);
    playback_status = offline_audio_playback_status();
    assert(playback_status.format == (stereo | OFFLINE_FORMAT_OPUS) && playback_status.total_bytes == 1200 * 4);
    assert(offline_audio_format() == stereo);
    assert(offline_audio_toggle());
    offline_audio_render(stereo, packet, sizeof(packet));
    assert(!memcmp(packet, (uint8_t[4]){0}, sizeof(packet)));
    uint8_t playback[1200 * 4];
    offline_audio_render(stereo, playback, (960 - 312) * 4);
    assert(offline_audio_toggle() == false);
    assert(offline_audio_toggle());
    offline_audio_render(stereo, playback + (960 - 312) * 4, (1200 - 960 + 312) * 4);
    for (size_t i = 0; i < sizeof(playback); ++i) {
        assert(playback[i] == (i < (960 - 312) * 4 ? 7 : 9));
    }
    assert(offline_audio_format() == mono);
    offline_audio_render(mono, packet, sizeof(packet));
    assert(!memcmp(first, packet, sizeof(packet)));
    assert(offline_audio_format() == stereo);
    offline_audio_pause();

    // Deletion, failed index write rollback, revision conflict, reclaimed files
    clean_dir(root_dir);
    reopen(cap);
    write_samples(mono, first, sizeof(first));
    write_samples(stereo, second, sizeof(second));
    write_samples(mono, first, sizeof(first));
    assert(count_mba_files(root_dir) == 3);
    const uint32_t prev_rev = offline_audio_revision();
    offline_sdcard_set_fail_index(true);
    assert(offline_audio_delete(0, prev_rev) == STREAM_INVALID);
    offline_sdcard_set_fail_index(false);
    reopen(cap);
    assert(offline_audio_status().used == cap);
    assert(offline_audio_revision() == prev_rev);
    assert(count_mba_files(root_dir) == 3);

    assert(offline_audio_delete(2u * OFFLINE_SECTOR, prev_rev) == STREAM_OK);
    assert(offline_audio_delete(0, prev_rev) == STREAM_CONFLICT);
    assert(offline_audio_delete(0, offline_audio_revision()) == STREAM_OK);
    reopen(cap);
    assert(offline_audio_status().used == OFFLINE_SECTOR);
    assert(offline_audio_segment_format(0) == stereo);
    assert(count_mba_files(root_dir) == 1);

    // 64 MiB capacity clamping
    reopen(128u * 1024u * 1024u);
    assert(offline_audio_status().capacity == 64u * 1024u * 1024u);

    clean_dir(root_dir);
    rmdir(root_dir);
    puts("offline_sdcard: persistence, recovery, orphans, Opus, names, deletion, and 64 MiB cap passed");
    return 0;
}
