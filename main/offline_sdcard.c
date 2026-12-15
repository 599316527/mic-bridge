#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif

#include "offline_audio.h"
#include "offline_opus.h"

#include <dirent.h>
#include <errno.h>
#include <inttypes.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

#ifdef ESP_PLATFORM
#include "driver/sdmmc_host.h"
#include "esp_heap_caps.h"
#include "esp_log.h"
#include "esp_vfs_fat.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "sdmmc_cmd.h"
#endif

#define SD_MOUNT_POINT "/sdcard"
#define SD_SUBDIR "MICBRG"
#define SD_INDEX_MAGIC UINT32_C(0x4d425331)
#define SD_MAX_TRACKS 256u
#define SD_MAX_CAPACITY (16384u * OFFLINE_SECTOR)
#define SD_HEADROOM_BYTES (256u * 1024u)
#define SD_WRITE_BUF_BYTES (16u * 1024u)
#define SD_READ_CHUNK_BYTES (16u * 1024u)
#define SD_CACHE_BYTES (256u * 1024u)
#define SD_ROOT_MAX 64u
#define SD_PATH_MAX 128u

typedef struct {
    uint32_t id;
    uint32_t format;
    uint32_t bytes;
    uint32_t allocated;
    uint32_t opus_pre_skip;
    uint32_t opus_frames;
    uint8_t name_length;
    uint8_t name[OFFLINE_NAME_BYTES];
    uint8_t reserved[3];
} sd_track_t;

typedef struct {
    uint32_t magic;
    uint32_t revision;
    uint32_t next_id;
    uint32_t count;
    uint32_t check;
} sd_index_header_t;

#ifdef ESP_PLATFORM
static const char *TAG = "offline_sd";
static sdmmc_card_t *sd_card;
static bool sd_mounted;
static TaskHandle_t reader_task;
static portMUX_TYPE reader_mux = portMUX_INITIALIZER_UNLOCKED;
static uint8_t *reader_ring;
static uint8_t *reader_chunk;
static uint32_t reader_generation;
static uint32_t reader_track_id;
static uint32_t reader_track_bytes;
static uint32_t reader_base_pos;
static uint32_t reader_read_pos;
static uint32_t reader_write_pos;
static bool reader_paused;
static bool reader_idle = true;
#else
static bool test_fail_index;
static FILE *host_play_file;
static uint32_t host_play_track_id;
static uint32_t host_play_pos;
#endif

static char storage_root[SD_ROOT_MAX];
static bool storage_ready;
static uint32_t capacity;
static uint32_t used;
static uint32_t received;
static uint32_t total;
static uint32_t write_format;
static uint32_t revision;
static uint32_t next_track_id = 1;
static sd_track_t tracks[SD_MAX_TRACKS];
static uint32_t track_count;
static uint32_t track_index;
static uint32_t position;
static bool playing;
static uint8_t write_name_length;
static uint8_t write_name[OFFLINE_NAME_BYTES];
static uint8_t write_opus_header[OFFLINE_OPUS_HEADER];
static FILE *stage_file;
static uint8_t *stage_buf;
static uint8_t opus_packet[OFFLINE_OPUS_PACKET(2)];
static struct {
    uint32_t next;
    uint32_t ready[2];
    bool pending;
} opus_playback;

static uint32_t read32(const uint8_t *data)
{
    return data[0] | (uint32_t)data[1] << 8 | (uint32_t)data[2] << 16 | (uint32_t)data[3] << 24;
}

static uint32_t hash_bytes(uint32_t hash, const void *value, size_t length)
{
    const uint8_t *bytes = value;
    for (size_t i = 0; i < length; ++i) hash = (hash ^ bytes[i]) * UINT32_C(16777619);
    return hash;
}

static uint32_t index_hash(const sd_index_header_t *header, const sd_track_t *list, uint32_t count)
{
    uint32_t hash = hash_bytes(UINT32_C(2166136261), header, offsetof(sd_index_header_t, check));
    if (count) hash = hash_bytes(hash, list, count * sizeof(*list));
    return hash;
}

static uint32_t footprint(uint32_t bytes)
{
    return (bytes + OFFLINE_PAGE + OFFLINE_SECTOR - 1u) & ~(OFFLINE_SECTOR - 1u);
}

static bool valid_size(uint32_t format, uint32_t bytes)
{
    const uint32_t pcm = format & ~OFFLINE_FORMAT_OPUS;
    if (!stream_core_valid_format(pcm) || !bytes) return false;
    const uint32_t channels = AUDIO_FORMAT_CHANNELS(pcm);
    if (!(format & OFFLINE_FORMAT_OPUS)) return bytes % (2u * channels) == 0;
    return bytes > OFFLINE_OPUS_HEADER &&
           (bytes - OFFLINE_OPUS_HEADER) % OFFLINE_OPUS_PACKET(channels) == 0;
}

static bool valid_opus_values(uint32_t format, uint32_t bytes, uint32_t pre_skip, uint32_t frames)
{
    if (!(format & OFFLINE_FORMAT_OPUS)) return true;
    const uint32_t pcm = format & ~OFFLINE_FORMAT_OPUS;
    const uint32_t packets = (bytes - OFFLINE_OPUS_HEADER) /
        OFFLINE_OPUS_PACKET(AUDIO_FORMAT_CHANNELS(pcm));
    return pre_skip < OFFLINE_OPUS_FRAME && frames &&
           frames <= packets * OFFLINE_OPUS_FRAME - pre_skip &&
           frames + pre_skip > (packets - 1u) * OFFLINE_OPUS_FRAME;
}

static uint32_t opus_pcm_bytes(uint32_t opus_frames, uint32_t format)
{
    const uint32_t rate = AUDIO_FORMAT_RATE(format);
    const uint32_t frames = (uint32_t)(((uint64_t)opus_frames * rate + 47999u) / 48000u);
    return frames * 2u * AUDIO_FORMAT_CHANNELS(format);
}

static bool ascii_ieq(const char *a, const char *b)
{
    while (*a && *b) {
        unsigned char ca = (unsigned char)*a++;
        unsigned char cb = (unsigned char)*b++;
        if (ca >= 'A' && ca <= 'Z') ca = (unsigned char)(ca - 'A' + 'a');
        if (cb >= 'A' && cb <= 'Z') cb = (unsigned char)(cb - 'A' + 'a');
        if (ca != cb) return false;
    }
    return *a == '\0' && *b == '\0';
}

static void make_index_path(char out[SD_PATH_MAX], unsigned slot)
{
    snprintf(out, SD_PATH_MAX, "%s/IDX%u.BIN", storage_root, slot & 1u);
}

static void make_stage_path(char out[SD_PATH_MAX])
{
    snprintf(out, SD_PATH_MAX, "%s/STAGE.MBA", storage_root);
}

static void make_track_filename(char out[16], uint32_t id)
{
    snprintf(out, 16, "%08" PRIX32 ".MBA", id);
}

static void make_track_path(char out[SD_PATH_MAX], uint32_t id)
{
    char name[16];
    make_track_filename(name, id);
    snprintf(out, SD_PATH_MAX, "%s/%s", storage_root, name);
}

static uint32_t track_file_offset(const sd_track_t *t, uint32_t pcm_pos)
{
    if (!(t->format & OFFLINE_FORMAT_OPUS)) return pcm_pos;
    const uint32_t pcm_fmt = t->format & ~OFFLINE_FORMAT_OPUS;
    const uint32_t channels = AUDIO_FORMAT_CHANNELS(pcm_fmt);
    const uint32_t rate = AUDIO_FORMAT_RATE(pcm_fmt);
    const uint32_t frame_bytes = 2u * channels;
    const uint32_t pcm_bytes = rate / 50u * frame_bytes;
    const uint32_t skip = (t->opus_pre_skip * rate / 48000u) * frame_bytes;
    const uint32_t packet = (pcm_pos + skip) / pcm_bytes;
    const uint32_t offset = OFFLINE_OPUS_HEADER + packet * OFFLINE_OPUS_PACKET(channels);
    return offset < t->bytes ? offset : t->bytes;
}

static void reset_decoder(bool wait)
{
    if (wait && opus_playback.pending) {
        offline_opus_wait();
        opus_playback.pending = false;
    }
    opus_playback.next = UINT32_MAX;
    opus_playback.ready[0] = opus_playback.ready[1] = UINT32_MAX;
}

#ifdef ESP_PLATFORM
static void sd_reader_task(void *arg)
{
    (void)arg;
    FILE *file = NULL;
    uint32_t open_id = 0;
    uint32_t open_pos = 0;
    while (true) {
        bool should_sleep = false;
        uint32_t gen = 0, tid = 0, tbytes = 0, wpos = 0, rpos = 0;
        bool paused = false;

        portENTER_CRITICAL(&reader_mux);
        paused = reader_paused || reader_track_id == 0 || !storage_ready;
        if (!paused) {
            gen = reader_generation;
            tid = reader_track_id;
            tbytes = reader_track_bytes;
            wpos = reader_write_pos;
            rpos = reader_read_pos;
            reader_idle = false;
        }
        portEXIT_CRITICAL(&reader_mux);

        if (paused) {
            if (file) {
                fclose(file);
                file = NULL;
                open_id = 0;
                open_pos = 0;
            }
            portENTER_CRITICAL(&reader_mux);
            if (reader_paused || reader_track_id == 0 || !storage_ready) {
                reader_idle = true;
                should_sleep = true;
            }
            portEXIT_CRITICAL(&reader_mux);
            if (should_sleep) ulTaskNotifyTake(pdTRUE, pdMS_TO_TICKS(50));
            continue;
        }

        const uint32_t free_space = SD_CACHE_BYTES - (wpos - rpos);
        const uint32_t remaining = tbytes > wpos ? tbytes - wpos : 0;
        if (remaining == 0 || (free_space < SD_READ_CHUNK_BYTES && free_space < remaining)) {
            ulTaskNotifyTake(pdTRUE, pdMS_TO_TICKS(20));
            continue;
        }

        if (open_id != tid) {
            if (file) {
                fclose(file);
                file = NULL;
                open_id = 0;
                open_pos = 0;
            }
            char path[SD_PATH_MAX];
            make_track_path(path, tid);
            file = fopen(path, "rb");
            if (!file) {
                ulTaskNotifyTake(pdTRUE, pdMS_TO_TICKS(50));
                continue;
            }
            open_id = tid;
            open_pos = 0;
        }

        if (open_pos != wpos) {
            if (fseek(file, (long)wpos, SEEK_SET) != 0) {
                fclose(file);
                file = NULL;
                open_id = 0;
                open_pos = 0;
                ulTaskNotifyTake(pdTRUE, pdMS_TO_TICKS(50));
                continue;
            }
            open_pos = wpos;
        }

        uint32_t want = remaining < free_space ? remaining : free_space;
        if (want > SD_READ_CHUNK_BYTES) want = SD_READ_CHUNK_BYTES;
        const size_t got = fread(reader_chunk, 1, want, file);
        if (got == 0) {
            fclose(file);
            file = NULL;
            open_id = 0;
            open_pos = 0;
            ulTaskNotifyTake(pdTRUE, pdMS_TO_TICKS(50));
            continue;
        }
        open_pos += (uint32_t)got;

        portENTER_CRITICAL(&reader_mux);
        if (reader_generation == gen && !reader_paused) {
            const uint32_t mask = SD_CACHE_BYTES - 1u;
            const uint32_t start = wpos & mask;
            const uint32_t first = SD_CACHE_BYTES - start;
            if (got <= first) {
                memcpy(reader_ring + start, reader_chunk, got);
            } else {
                memcpy(reader_ring + start, reader_chunk, first);
                memcpy(reader_ring, reader_chunk + first, got - first);
            }
            reader_write_pos += (uint32_t)got;
            if (reader_write_pos - reader_base_pos > SD_CACHE_BYTES) {
                reader_base_pos = reader_write_pos - SD_CACHE_BYTES;
            }
        }
        portEXIT_CRITICAL(&reader_mux);
    }
}

static void sd_reader_ensure_started(void)
{
    if (!reader_ring) {
        reader_ring = heap_caps_malloc(SD_CACHE_BYTES, MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
        if (!reader_ring) reader_ring = heap_caps_malloc(SD_CACHE_BYTES, MALLOC_CAP_8BIT);
    }
    if (!reader_chunk) {
        reader_chunk = heap_caps_malloc(SD_READ_CHUNK_BYTES, MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
        if (!reader_chunk) reader_chunk = heap_caps_malloc(SD_READ_CHUNK_BYTES, MALLOC_CAP_8BIT);
    }
    if (!reader_task && reader_ring && reader_chunk) {
        xTaskCreatePinnedToCore(sd_reader_task, "offline_sd", 6144, NULL, 5, &reader_task, 1);
    }
}

static void sd_reader_pause(void)
{
    if (!reader_task) return;
    portENTER_CRITICAL(&reader_mux);
    reader_paused = true;
    reader_generation++;
    reader_track_id = 0;
    reader_base_pos = reader_read_pos = reader_write_pos = 0;
    portEXIT_CRITICAL(&reader_mux);
    xTaskNotifyGive(reader_task);
    for (int i = 0; i < 200; ++i) {
        portENTER_CRITICAL(&reader_mux);
        const bool idle = reader_idle;
        portEXIT_CRITICAL(&reader_mux);
        if (idle) return;
        vTaskDelay(1);
    }
}

static void sd_reader_seek(uint32_t tid, uint32_t tbytes, uint32_t offset)
{
    if (!reader_task || !reader_ring) return;
    bool need_wake = false;
    portENTER_CRITICAL(&reader_mux);
    reader_paused = false;
    if (reader_track_id == tid && offset >= reader_base_pos && offset <= reader_write_pos) {
        reader_read_pos = offset;
        need_wake = reader_write_pos < reader_track_bytes &&
                    (reader_write_pos - reader_read_pos) < SD_CACHE_BYTES / 2u;
    } else {
        reader_generation++;
        reader_track_id = tid;
        reader_track_bytes = tbytes;
        reader_base_pos = offset;
        reader_read_pos = offset;
        reader_write_pos = offset;
        need_wake = tid != 0 && offset < tbytes;
    }
    portEXIT_CRITICAL(&reader_mux);
    if (need_wake) xTaskNotifyGive(reader_task);
}

static uint32_t sd_reader_available(uint32_t offset)
{
    if (!reader_ring) return 0;
    uint32_t avail = 0;
    bool need_wake = false;
    portENTER_CRITICAL(&reader_mux);
    if (!reader_paused && reader_track_id != 0 && offset >= reader_base_pos && offset <= reader_write_pos) {
        avail = reader_write_pos - offset;
        need_wake = reader_write_pos < reader_track_bytes &&
                    (reader_write_pos - offset) < SD_CACHE_BYTES / 2u;
    } else if (!reader_paused && reader_track_id != 0) {
        reader_generation++;
        reader_base_pos = offset;
        reader_read_pos = offset;
        reader_write_pos = offset;
        need_wake = offset < reader_track_bytes;
    }
    portEXIT_CRITICAL(&reader_mux);
    if (need_wake && reader_task) xTaskNotifyGive(reader_task);
    return avail;
}

static size_t sd_reader_read(uint32_t offset, uint8_t *dst, size_t len)
{
    if (!reader_ring || !len) return 0;
    size_t count = 0;
    bool need_wake = false;
    portENTER_CRITICAL(&reader_mux);
    if (!reader_paused && reader_track_id != 0 && offset >= reader_base_pos && offset < reader_write_pos) {
        const uint32_t avail = reader_write_pos - offset;
        count = len < avail ? len : avail;
        const uint32_t mask = SD_CACHE_BYTES - 1u;
        const uint32_t start = offset & mask;
        const uint32_t first = SD_CACHE_BYTES - start;
        if (count <= first) {
            memcpy(dst, reader_ring + start, count);
        } else {
            memcpy(dst, reader_ring + start, first);
            memcpy(dst + first, reader_ring, count - first);
        }
        reader_read_pos = offset + (uint32_t)count;
        need_wake = reader_write_pos < reader_track_bytes &&
                    (reader_write_pos - reader_read_pos) < SD_CACHE_BYTES / 2u;
    } else if (!reader_paused && reader_track_id != 0) {
        if (offset < reader_base_pos || offset > reader_write_pos) {
            reader_generation++;
            reader_base_pos = offset;
            reader_read_pos = offset;
            reader_write_pos = offset;
        }
        need_wake = offset < reader_track_bytes;
    }
    portEXIT_CRITICAL(&reader_mux);
    if (need_wake && reader_task) xTaskNotifyGive(reader_task);
    return count;
}
#else
static void sd_reader_ensure_started(void) {}

static void sd_reader_pause(void)
{
    if (host_play_file) {
        fclose(host_play_file);
        host_play_file = NULL;
        host_play_track_id = 0;
        host_play_pos = 0;
    }
}

static void sd_reader_seek(uint32_t tid, uint32_t tbytes, uint32_t offset)
{
    (void)tbytes;
    if (host_play_track_id != tid) {
        sd_reader_pause();
        if (tid) {
            char path[SD_PATH_MAX];
            make_track_path(path, tid);
            host_play_file = fopen(path, "rb");
            if (host_play_file) {
                host_play_track_id = tid;
                host_play_pos = 0;
            }
        }
    }
    if (host_play_file && host_play_pos != offset) {
        if (fseek(host_play_file, (long)offset, SEEK_SET) == 0) host_play_pos = offset;
    }
}

static uint32_t sd_reader_available(uint32_t offset)
{
    if (!track_count) return 0;
    const sd_track_t *t = &tracks[track_index];
    return offset < t->bytes ? t->bytes - offset : 0;
}

static size_t sd_reader_read(uint32_t offset, uint8_t *dst, size_t len)
{
    if (!track_count || !len) return 0;
    const sd_track_t *t = &tracks[track_index];
    sd_reader_seek(t->id, t->bytes, offset);
    if (!host_play_file) return 0;
    const size_t got = fread(dst, 1, len, host_play_file);
    host_play_pos += (uint32_t)got;
    return got;
}
#endif

static bool read_index_slot(unsigned slot, sd_index_header_t *out_header, sd_track_t *out_tracks)
{
    char path[SD_PATH_MAX];
    make_index_path(path, slot);
    FILE *file = fopen(path, "rb");
    if (!file) return false;
    sd_index_header_t header;
    bool ok = fread(&header, sizeof(header), 1, file) == 1 &&
              header.magic == SD_INDEX_MAGIC &&
              header.revision > 0 &&
              header.count <= SD_MAX_TRACKS;
    if (ok && header.count > 0) {
        ok = fread(out_tracks, sizeof(*out_tracks), header.count, file) == header.count;
    }
    fclose(file);
    if (!ok) return false;
    if (header.check != index_hash(&header, out_tracks, header.count)) return false;
    *out_header = header;
    return true;
}

static bool save_index_list(const sd_track_t *list, uint32_t count, uint32_t next_id_value)
{
#ifndef ESP_PLATFORM
    if (test_fail_index) return false;
#endif
    sd_index_header_t header = {
        .magic = SD_INDEX_MAGIC,
        .revision = revision + 1u,
        .next_id = next_id_value,
        .count = count,
    };
    header.check = index_hash(&header, list, count);
    char path[SD_PATH_MAX];
    make_index_path(path, header.revision & 1u);
    FILE *file = fopen(path, "wb");
    if (!file) return false;
    bool ok = fwrite(&header, sizeof(header), 1, file) == 1;
    if (ok && count > 0) {
        ok = fwrite(list, sizeof(*list), count, file) == count;
    }
    if (ok) ok = fflush(file) == 0 && fsync(fileno(file)) == 0;
    if (fclose(file) != 0) ok = false;
    if (!ok) {
        unlink(path);
        return false;
    }
    revision = header.revision;
    return true;
}

static bool track_id_active(uint32_t id)
{
    for (uint32_t i = 0; i < track_count; ++i) {
        if (tracks[i].id == id) return true;
    }
    return false;
}

static bool parse_track_filename(const char *name, uint32_t *out_id)
{
    if (strlen(name) != 12) return false;
    if (!ascii_ieq(name + 8, ".MBA")) return false;
    uint32_t id = 0;
    for (int i = 0; i < 8; ++i) {
        const char c = name[i];
        uint32_t nibble;
        if (c >= '0' && c <= '9') nibble = (uint32_t)(c - '0');
        else if (c >= 'a' && c <= 'f') nibble = (uint32_t)(c - 'a' + 10);
        else if (c >= 'A' && c <= 'F') nibble = (uint32_t)(c - 'A' + 10);
        else return false;
        id = (id << 4) | nibble;
    }
    *out_id = id;
    return true;
}

static void cleanup_orphans(void)
{
    DIR *dir = opendir(storage_root);
    if (!dir) return;
    struct dirent *entry;
    while ((entry = readdir(dir)) != NULL) {
        uint32_t id = 0;
        const bool is_stage = ascii_ieq(entry->d_name, "STAGE.MBA");
        const bool is_track = !is_stage && parse_track_filename(entry->d_name, &id);
        if (is_stage || (is_track && !track_id_active(id))) {
            char path[SD_ROOT_MAX + 32u];
            snprintf(path, sizeof(path), "%s/%.16s", storage_root, entry->d_name);
            unlink(path);
        }
    }
    closedir(dir);
}

static void load_storage(uint32_t capacity_limit)
{
    sd_reader_pause();
    used = 0;
    track_count = 0;
    track_index = 0;
    position = 0;
    revision = 0;
    next_track_id = 1;
    playing = false;
    reset_decoder(true);
    offline_audio_abort();

    if (!storage_ready) {
        capacity = 0;
        return;
    }

    sd_index_header_t h0 = {0}, h1 = {0};
    sd_track_t *buf0 = malloc(sizeof(tracks));
    sd_track_t *buf1 = malloc(sizeof(tracks));
    if (!buf0 || !buf1) {
        free(buf0);
        free(buf1);
        capacity = 0;
        storage_ready = false;
        return;
    }
    const bool ok0 = read_index_slot(0, &h0, buf0);
    const bool ok1 = read_index_slot(1, &h1, buf1);
    const sd_index_header_t *best = NULL;
    const sd_track_t *best_tracks = NULL;
    if (ok0 && (!ok1 || h0.revision >= h1.revision)) {
        best = &h0;
        best_tracks = buf0;
    } else if (ok1) {
        best = &h1;
        best_tracks = buf1;
    }

    if (best) {
        revision = best->revision;
        next_track_id = best->next_id ? best->next_id : 1u;
        for (uint32_t i = 0; i < best->count; ++i) {
            const sd_track_t *t = &best_tracks[i];
            if (!t->id || !valid_size(t->format, t->bytes) ||
                t->allocated != footprint(t->bytes) ||
                t->name_length > OFFLINE_NAME_BYTES ||
                !valid_opus_values(t->format, t->bytes, t->opus_pre_skip, t->opus_frames)) {
                continue;
            }
            char path[SD_PATH_MAX];
            make_track_path(path, t->id);
            struct stat st;
            if (stat(path, &st) != 0 || (uint64_t)st.st_size != t->bytes) continue;
            if (t->allocated > SD_MAX_CAPACITY - used) break;
            tracks[track_count++] = *t;
            used += t->allocated;
            if (t->id >= next_track_id) next_track_id = t->id + 1u;
        }
    }
    free(buf0);
    free(buf1);

    cleanup_orphans();

    uint32_t cap = capacity_limit & ~(OFFLINE_SECTOR - 1u);
    if (cap > SD_MAX_CAPACITY) cap = SD_MAX_CAPACITY;
    if (cap < used) cap = used;
    capacity = cap;

    if (track_count > 0) {
        sd_reader_ensure_started();
        sd_reader_seek(tracks[0].id, tracks[0].bytes, 0);
    }
}

#ifdef ESP_PLATFORM
static esp_err_t mount_sdcard(void)
{
    if (sd_mounted) return ESP_OK;
    const esp_vfs_fat_sdmmc_mount_config_t mount_config = {
        .format_if_mount_failed = false,
        .max_files = 4,
        .allocation_unit_size = 16 * 1024,
    };
    sdmmc_host_t host = SDMMC_HOST_DEFAULT();
    host.max_freq_khz = SDMMC_FREQ_DEFAULT;
    sdmmc_slot_config_t slot_config = SDMMC_SLOT_CONFIG_DEFAULT();
    slot_config.width = 4;
    slot_config.flags |= SDMMC_SLOT_FLAG_INTERNAL_PULLUP;

    esp_err_t ret = esp_vfs_fat_sdmmc_mount(SD_MOUNT_POINT, &host, &slot_config, &mount_config, &sd_card);
    if (ret != ESP_OK && ret != ESP_FAIL) {
        ESP_LOGW(TAG, "SDMMC 4-bit mount failed (%s), retrying 1-bit", esp_err_to_name(ret));
        slot_config.width = 1;
        ret = esp_vfs_fat_sdmmc_mount(SD_MOUNT_POINT, &host, &slot_config, &mount_config, &sd_card);
    }
    if (ret != ESP_OK) {
        if (ret == ESP_FAIL) {
            ESP_LOGW(TAG, "SD card detected but FAT filesystem mount failed; format as FAT32");
        } else {
            ESP_LOGW(TAG, "SD card not detected (%s); offline audio storage disabled", esp_err_to_name(ret));
        }
        sd_card = NULL;
        return ret;
    }
    sd_mounted = true;
    return ESP_OK;
}

offline_flash_t offline_board_flash(void)
{
    if (mount_sdcard() != ESP_OK) {
        storage_ready = false;
        return (offline_flash_t){0};
    }
    snprintf(storage_root, sizeof(storage_root), "%s/%s", SD_MOUNT_POINT, SD_SUBDIR);
    if (mkdir(storage_root, 0755) != 0 && errno != EEXIST) {
        ESP_LOGE(TAG, "Failed to create %s (errno=%d)", storage_root, errno);
        storage_ready = false;
        return (offline_flash_t){0};
    }
    storage_ready = true;
    return (offline_flash_t){ .capacity = SD_MAX_CAPACITY };
}

void offline_audio_init(offline_flash_t flash)
{
    (void)flash;
    if (storage_ready && sd_mounted) {
        load_storage(SD_MAX_CAPACITY);
        uint32_t cap = SD_MAX_CAPACITY;
        uint64_t fs_total = 0, fs_free = 0;
        if (esp_vfs_fat_info(SD_MOUNT_POINT, &fs_total, &fs_free) == ESP_OK) {
            const uint64_t usable_free = fs_free > SD_HEADROOM_BYTES ? fs_free - SD_HEADROOM_BYTES : 0;
            uint64_t total_usable = (uint64_t)used + usable_free;
            if (total_usable > SD_MAX_CAPACITY) total_usable = SD_MAX_CAPACITY;
            cap = (uint32_t)(total_usable & ~(uint64_t)(OFFLINE_SECTOR - 1u));
            if (cap < used) cap = used;
            ESP_LOGI(TAG, "SD card ready: %s (card %" PRIu64 " MB, FAT %" PRIu64 " KB total, %" PRIu64 " KB free)",
                     sd_card->cid.name,
                     ((uint64_t)sd_card->csd.capacity * sd_card->csd.sector_size) / (1024u * 1024u),
                     fs_total / 1024u, fs_free / 1024u);
        }
        capacity = cap;
        ESP_LOGI(TAG, "SD offline storage: %" PRIu32 " KB capacity, %" PRIu32 " KB used, %" PRIu32 " track(s)",
                 capacity / 1024u, used / 1024u, track_count);
    } else {
        load_storage(0);
    }
}
#else
void offline_sdcard_set_fail_index(bool fail)
{
    test_fail_index = fail;
}

void offline_sdcard_init_dir(const char *root_dir, uint32_t capacity_limit)
{
    if (!root_dir || !root_dir[0] || strlen(root_dir) >= SD_ROOT_MAX) {
        storage_ready = false;
        load_storage(0);
        return;
    }
    snprintf(storage_root, sizeof(storage_root), "%s", root_dir);
    if (mkdir(storage_root, 0755) != 0 && errno != EEXIST) {
        storage_ready = false;
        load_storage(0);
        return;
    }
    storage_ready = true;
    load_storage(capacity_limit);
}

offline_flash_t offline_board_flash(void)
{
    return (offline_flash_t){0};
}

void offline_audio_init(offline_flash_t flash)
{
    load_storage(flash.capacity);
}
#endif

static int find_track_by_offset(uint32_t offset)
{
    uint32_t cursor = 0;
    for (uint32_t i = 0; i < track_count; ++i) {
        if (cursor == offset) return (int)i;
        if (cursor > offset) return -1;
        cursor += tracks[i].allocated;
    }
    return -1;
}

uint32_t offline_audio_revision(void) { return revision; }

offline_status_t offline_audio_status(void)
{
    return (offline_status_t){
        .capacity = capacity,
        .used = used,
        .received = received,
        .total = total,
    };
}

uint32_t offline_audio_segment_size(uint32_t offset)
{
    const int idx = find_track_by_offset(offset);
    return idx >= 0 ? tracks[idx].allocated : 0;
}

uint32_t offline_audio_segment_ms(uint32_t offset)
{
    const int idx = find_track_by_offset(offset);
    if (idx < 0) return 0;
    const sd_track_t *t = &tracks[idx];
    if (t->format & OFFLINE_FORMAT_OPUS) return t->opus_frames / 48u;
    const uint32_t frames = t->bytes / (2u * AUDIO_FORMAT_CHANNELS(t->format));
    return (uint32_t)((uint64_t)frames * 1000u / AUDIO_FORMAT_RATE(t->format));
}

uint32_t offline_audio_segment_format(uint32_t offset)
{
    const int idx = find_track_by_offset(offset);
    return idx >= 0 ? tracks[idx].format : 0;
}

size_t offline_audio_segment_name(uint32_t offset, uint8_t value[OFFLINE_NAME_BYTES])
{
    const int idx = find_track_by_offset(offset);
    if (idx < 0 || !tracks[idx].name_length) return 0;
    memcpy(value, tracks[idx].name, tracks[idx].name_length);
    return tracks[idx].name_length;
}

stream_result_t offline_audio_delete(uint32_t offset, uint32_t expected_revision)
{
    if (!storage_ready || total || playing || revision != expected_revision) return STREAM_CONFLICT;
    const int idx = find_track_by_offset(offset);
    if (idx < 0) return STREAM_INVALID;
    reset_decoder(true);
    sd_reader_pause();

    sd_track_t *updated = malloc(sizeof(tracks));
    if (!updated) return STREAM_INVALID;
    const uint32_t new_count = track_count - 1u;
    if (idx > 0) memcpy(updated, tracks, (size_t)idx * sizeof(*updated));
    if ((uint32_t)idx < new_count) {
        memcpy(updated + idx, tracks + idx + 1, (size_t)(new_count - (uint32_t)idx) * sizeof(*updated));
    }
    const bool saved = save_index_list(updated, new_count, next_track_id);
    if (!saved) {
        free(updated);
        if (track_count > 0) {
            sd_reader_seek(tracks[track_index].id, tracks[track_index].bytes,
                           track_file_offset(&tracks[track_index], position));
        }
        return STREAM_INVALID;
    }

    char path[SD_PATH_MAX];
    make_track_path(path, tracks[idx].id);
    const uint32_t removed_allocated = tracks[idx].allocated;
    memcpy(tracks, updated, new_count * sizeof(*tracks));
    free(updated);
    unlink(path);

    used -= removed_allocated;
    track_count = new_count;
    track_index = 0;
    position = 0;
    if (track_count > 0) {
        sd_reader_ensure_started();
        sd_reader_seek(tracks[0].id, tracks[0].bytes, 0);
    }
    return STREAM_OK;
}

stream_result_t offline_audio_begin(uint32_t format, uint32_t bytes, bool replace,
                                    const uint8_t *name, size_t name_length)
{
    if (!storage_ready || !capacity) return STREAM_FULL;
    if (total || playing) return STREAM_CONFLICT;
    if (name_length > OFFLINE_NAME_BYTES || !valid_size(format, bytes) ||
        ((format & OFFLINE_FORMAT_OPUS) && !offline_opus_supported())) {
        return STREAM_INVALID;
    }
    const uint32_t available = capacity - (replace ? 0 : used);
    if (available <= OFFLINE_PAGE || bytes > available - OFFLINE_PAGE) {
        return STREAM_FULL;
    }
    if (!replace && track_count >= SD_MAX_TRACKS) {
        return STREAM_FULL;
    }
    reset_decoder(true);
    sd_reader_pause();

    if (replace) {
        if (!save_index_list(NULL, 0, next_track_id)) {
            offline_audio_abort();
            return STREAM_INVALID;
        }
        for (uint32_t i = 0; i < track_count; ++i) {
            char old_path[SD_PATH_MAX];
            make_track_path(old_path, tracks[i].id);
            unlink(old_path);
        }
        used = 0;
        track_count = 0;
        track_index = 0;
        position = 0;
    }

    char stage_path[SD_PATH_MAX];
    make_stage_path(stage_path);
    stage_file = fopen(stage_path, "wb");
    if (!stage_file) {
        offline_audio_abort();
        return STREAM_INVALID;
    }
    if (!stage_buf) {
#ifdef ESP_PLATFORM
        stage_buf = heap_caps_malloc(SD_WRITE_BUF_BYTES, MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
        if (!stage_buf) stage_buf = heap_caps_malloc(SD_WRITE_BUF_BYTES, MALLOC_CAP_8BIT);
#else
        stage_buf = malloc(SD_WRITE_BUF_BYTES);
#endif
    }
    if (stage_buf) setvbuf(stage_file, (char *)stage_buf, _IOFBF, SD_WRITE_BUF_BYTES);

    total = bytes;
    received = 0;
    write_format = format;
    write_name_length = (uint8_t)name_length;
    memset(write_name, 0, sizeof(write_name));
    if (name_length && name) memcpy(write_name, name, name_length);
    memset(write_opus_header, 0, sizeof(write_opus_header));
    return STREAM_OK;
}

stream_result_t offline_audio_append(uint32_t offset, const uint8_t *data, size_t size)
{
    if (!total || !stage_file) return STREAM_CONFLICT;
    if (offset != received || !size || size > total - received) return STREAM_INVALID;
    if (offset < OFFLINE_OPUS_HEADER) {
        const size_t copy = size < OFFLINE_OPUS_HEADER - offset ? size : OFFLINE_OPUS_HEADER - offset;
        memcpy(write_opus_header + offset, data, copy);
    }
    if (fwrite(data, 1, size, stage_file) != size) {
        offline_audio_abort();
        return STREAM_INVALID;
    }
    received += (uint32_t)size;
    return STREAM_OK;
}

stream_result_t offline_audio_finish(void)
{
    if (!total || !stage_file || received != total) return STREAM_CONFLICT;
    uint32_t pre_skip = 0, frames = 0;
    if (write_format & OFFLINE_FORMAT_OPUS) {
        pre_skip = read32(write_opus_header);
        frames = read32(write_opus_header + 4);
        if (!valid_opus_values(write_format, total, pre_skip, frames)) {
            offline_audio_abort();
            return STREAM_INVALID;
        }
    }
    bool ok = fflush(stage_file) == 0 && fsync(fileno(stage_file)) == 0;
    if (fclose(stage_file) != 0) ok = false;
    stage_file = NULL;
    if (!ok) {
        offline_audio_abort();
        return STREAM_INVALID;
    }

    const uint32_t id = next_track_id ? next_track_id : 1u;
    const uint32_t next_id_after = (id + 1u) ? (id + 1u) : 1u;
    char stage_path[SD_PATH_MAX], track_path[SD_PATH_MAX];
    make_stage_path(stage_path);
    make_track_path(track_path, id);
    unlink(track_path);
    if (rename(stage_path, track_path) != 0) {
        offline_audio_abort();
        return STREAM_INVALID;
    }

    sd_track_t entry = {
        .id = id,
        .format = write_format,
        .bytes = total,
        .allocated = footprint(total),
        .opus_pre_skip = pre_skip,
        .opus_frames = frames,
        .name_length = write_name_length,
    };
    if (write_name_length) memcpy(entry.name, write_name, write_name_length);

    tracks[track_count] = entry;
    if (!save_index_list(tracks, track_count + 1u, next_id_after)) {
        unlink(track_path);
        offline_audio_abort();
        return STREAM_INVALID;
    }
    next_track_id = next_id_after;
    track_count++;
    used += entry.allocated;
    total = received = 0;
    if (track_count == 1u) {
        track_index = 0;
        position = 0;
        sd_reader_ensure_started();
        sd_reader_seek(tracks[0].id, tracks[0].bytes, 0);
    } else if (track_index < track_count) {
        sd_reader_ensure_started();
        sd_reader_seek(tracks[track_index].id, tracks[track_index].bytes,
                       track_file_offset(&tracks[track_index], position));
    }
    return STREAM_OK;
}

void offline_audio_abort(void)
{
    if (stage_file) {
        fclose(stage_file);
        stage_file = NULL;
    }
    if (storage_ready) {
        char stage_path[SD_PATH_MAX];
        make_stage_path(stage_path);
        unlink(stage_path);
    }
    received = total = 0;
    if (track_count > 0 && track_index < track_count) {
        sd_reader_ensure_started();
        sd_reader_seek(tracks[track_index].id, tracks[track_index].bytes,
                       track_file_offset(&tracks[track_index], position));
    }
}

bool offline_audio_toggle(void)
{
    if (track_count && !total) {
        playing = !playing;
        if (playing) {
            sd_reader_ensure_started();
            sd_reader_seek(tracks[track_index].id, tracks[track_index].bytes,
                           track_file_offset(&tracks[track_index], position));
        }
    }
    return playing;
}

void offline_audio_pause(void)
{
    playing = false;
    reset_decoder(true);
}

bool offline_audio_is_playing(void)
{
    return playing;
}

uint32_t offline_audio_format(void)
{
    return track_count ? (tracks[track_index].format & ~OFFLINE_FORMAT_OPUS) : 0;
}

bool offline_audio_track_info(uint32_t index, char name[OFFLINE_NAME_BYTES + 1], uint32_t *duration_ms)
{
    if (index >= track_count) return false;
    const sd_track_t *t = &tracks[index];
    if (t->name_length) memcpy(name, t->name, t->name_length);
    name[t->name_length] = '\0';
    if (t->format & OFFLINE_FORMAT_OPUS) {
        *duration_ms = t->opus_frames / 48u;
    } else {
        const uint32_t frames = t->bytes / (2u * AUDIO_FORMAT_CHANNELS(t->format));
        *duration_ms = (uint32_t)((uint64_t)frames * 1000u / AUDIO_FORMAT_RATE(t->format));
    }
    return true;
}

bool offline_audio_select_track(uint32_t index)
{
    if (index >= track_count || total) return false;
    reset_decoder(true);
    track_index = index;
    position = 0;
    playing = true;
    sd_reader_ensure_started();
    sd_reader_seek(tracks[track_index].id, tracks[track_index].bytes, 0);
    return true;
}

bool offline_audio_next_track(void)
{
    if (track_count < 2 || total) return false;
    reset_decoder(true);
    if (++track_index == track_count) track_index = 0;
    position = 0;
    sd_reader_ensure_started();
    sd_reader_seek(tracks[track_index].id, tracks[track_index].bytes, 0);
    return true;
}

offline_playback_status_t offline_audio_playback_status(void)
{
    if (!track_count) return (offline_playback_status_t){0};
    const sd_track_t *t = &tracks[track_index];
    offline_playback_status_t status = {
        .format = t->format,
        .played_bytes = position,
        .total_bytes = (t->format & OFFLINE_FORMAT_OPUS) ?
            opus_pcm_bytes(t->opus_frames, t->format & ~OFFLINE_FORMAT_OPUS) : t->bytes,
        .index = track_index,
        .count = track_count,
        .playing = playing,
    };
    if (t->name_length) memcpy(status.name, t->name, t->name_length);
    status.name[t->name_length] = '\0';
    return status;
}

static size_t render_opus(const sd_track_t *t, uint32_t format, uint8_t *output, size_t size, uint32_t *end)
{
    const uint32_t channels = AUDIO_FORMAT_CHANNELS(format);
    const uint32_t rate = AUDIO_FORMAT_RATE(format);
    const uint32_t frame_bytes = 2u * channels;
    const uint32_t packet_bytes = OFFLINE_OPUS_PACKET(channels);
    const uint32_t pcm_bytes = rate / 50u * frame_bytes;
    const uint32_t skip = (t->opus_pre_skip * rate / 48000u) * frame_bytes;
    *end = opus_pcm_bytes(t->opus_frames, format);
    if (!offline_opus_supported()) return *end - position < size ? *end - position : size;
    const uint32_t offset = position + skip;
    const uint32_t current = offset / pcm_bytes;
    const uint32_t in_packet = offset % pcm_bytes;
    const unsigned slot = current & 1u;
    if (opus_playback.pending && offline_opus_ready()) {
        if (opus_playback.next != UINT32_MAX) {
            const uint32_t packet = opus_playback.next - 1u;
            opus_playback.ready[packet & 1u] = packet;
        }
        opus_playback.pending = false;
    }
    const bool restart = opus_playback.next == UINT32_MAX;
    const uint32_t next = restart ? current : opus_playback.next;
    if (!opus_playback.pending && offline_opus_ready() && next <= current + 1u &&
        next < (t->bytes - OFFLINE_OPUS_HEADER) / packet_bytes) {
        const uint32_t packet_offset = OFFLINE_OPUS_HEADER + next * packet_bytes;
        if (sd_reader_available(packet_offset) >= packet_bytes) {
            const unsigned write_slot = next & 1u;
            opus_playback.ready[write_slot] = UINT32_MAX;
            if (sd_reader_read(packet_offset, opus_packet, packet_bytes) == packet_bytes) {
                offline_opus_decode(opus_packet, format, write_slot, restart);
                opus_playback.next = next + 1u;
                opus_playback.pending = true;
            }
        }
    }
    if (opus_playback.ready[slot] != current) return 0;
    size_t count = *end - position;
    if (count > pcm_bytes - in_packet) count = pcm_bytes - in_packet;
    if (count > size) count = size;
    memcpy(output, offline_opus_samples(slot) + in_packet, count);
    return count;
}

void offline_audio_render(uint32_t format, uint8_t *output, size_t size)
{
    memset(output, 0, size);
    if (!playing || !track_count) return;
    while (size) {
        const sd_track_t *t = &tracks[track_index];
        if ((t->format & ~OFFLINE_FORMAT_OPUS) != format) return;
        uint32_t end = t->bytes;
        size_t count;
        if (t->format & OFFLINE_FORMAT_OPUS) {
            count = render_opus(t, format, output, size, &end);
            if (!count && position != end) return;
        } else {
            const size_t remaining = end - position;
            const size_t wanted = remaining < size ? remaining : size;
            count = sd_reader_read(position, output, wanted);
            if (!count && position != end) return;
        }
        position += (uint32_t)count;
        output += count;
        size -= count;
        if (position == end) {
            if (++track_index == track_count) track_index = 0;
            position = 0;
            reset_decoder(false);
            sd_reader_seek(tracks[track_index].id, tracks[track_index].bytes, 0);
        }
    }
}
