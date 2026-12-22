#include "device_identity.h"
#include "hid_config.h"
#include "name_storage.h"
#include "stream_core.h"

#include <string.h>

#include "hardware/flash.h"
#include "hardware/regs/addressmap.h"
#include "hardware/sync.h"
#include "pico/multicore.h"

#define NAME_STORAGE_ADDRESS (XIP_BASE + NAME_STORAGE_OFFSET)
#define LEGACY_RECORD_MAGIC UINT32_C(0x4d424e31)
#define SETTINGS_RECORD_MAGIC UINT32_C(0x4d424e32)
#define HID_RECORD_MAGIC UINT32_C(0x4d424e33)
#define HID_CONFIG_RECORD_MAGIC UINT32_C(0x4d424e34)

typedef struct {
    uint32_t magic;
    uint32_t revision;
    char suffix[DEVICE_SUFFIX_MAX + 1];
    uint32_t format;
    uint32_t mute_absolute; // v2: checksum; v3: 0|1; v4: hid_config_len
    uint32_t checksum;
    uint8_t hid_config[HID_CONFIG_MAX_BYTES];
} name_record_t;

_Static_assert(sizeof(name_record_t) <= FLASH_PAGE_SIZE, "RP2040 settings record exceeds flash page");

extern const uint8_t __flash_binary_end[];

bool device_name_available(void)
{
    return (uintptr_t)__flash_binary_end <= NAME_STORAGE_ADDRESS;
}

static uint32_t checksum_update(uint32_t hash, const void *data, size_t length)
{
    const uint8_t *bytes = (const uint8_t *)data;
    for (size_t i = 0; i < length; ++i) {
        hash = (hash ^ bytes[i]) * UINT32_C(16777619);
    }
    return hash;
}

static uint32_t checksum(const name_record_t *record, size_t length)
{
    return checksum_update(UINT32_C(2166136261), record, length);
}

static uint32_t v4_checksum(const name_record_t *record, size_t hid_len)
{
    uint32_t hash = checksum(record, offsetof(name_record_t, checksum));
    return checksum_update(hash, record->hid_config, hid_len);
}

static bool record_valid(const name_record_t *record)
{
    if (record->suffix[DEVICE_SUFFIX_MAX] != '\0') return false;
    const size_t length = strlen(record->suffix);
    if (length && !device_name_valid((const uint8_t *)record->suffix, length)) return false;
    if (record->magic == LEGACY_RECORD_MAGIC) {
        return length && record->format == checksum(record, offsetof(name_record_t, format));
    }
    if (!stream_core_valid_format(record->format) && !stream_core_valid_sample_rate(record->format)) return false;
    if (record->magic == SETTINGS_RECORD_MAGIC) {
        return record->mute_absolute == checksum(record, offsetof(name_record_t, mute_absolute));
    }
    if (record->magic == HID_RECORD_MAGIC) {
        return record->mute_absolute <= 1 &&
            record->checksum == checksum(record, offsetof(name_record_t, checksum));
    }
    return record->magic == HID_CONFIG_RECORD_MAGIC &&
        record->mute_absolute <= HID_CONFIG_MAX_BYTES &&
        record->checksum == v4_checksum(record, record->mute_absolute);
}

static const name_record_t *current_record(void)
{
    const name_record_t *first = (const name_record_t *)NAME_STORAGE_ADDRESS;
    const name_record_t *second = (const name_record_t *)(NAME_STORAGE_ADDRESS + FLASH_SECTOR_SIZE);
    const bool first_valid = record_valid(first);
    const bool second_valid = record_valid(second);
    if (!first_valid) return second_valid ? second : NULL;
    return second_valid && second->revision > first->revision ? second : first;
}

bool device_name_load(char suffix[DEVICE_SUFFIX_MAX + 1])
{
    if (!device_name_available()) return false;
    const name_record_t *record = current_record();
    if (!record || !record->suffix[0]) return false;
    memcpy(suffix, record->suffix, sizeof(record->suffix));
    return true;
}

static uint32_t record_format(const name_record_t *record)
{
    if (!record || record->magic == LEGACY_RECORD_MAGIC) return AUDIO_FORMAT(AUDIO_SAMPLE_RATE, 2);
    return stream_core_valid_sample_rate(record->format) ? AUDIO_FORMAT(record->format, 2) : record->format;
}

static size_t record_hid_config(const name_record_t *record, uint8_t *out, size_t max_len)
{
    if (!record || record->magic != HID_CONFIG_RECORD_MAGIC || record->mute_absolute == 0) return 0;
    const size_t len = record->mute_absolute;
    if (len > max_len) return 0;
    if (out) memcpy(out, record->hid_config, len);
    return len;
}

static bool store_record(const name_record_t *current, const void *suffix, size_t length, uint32_t format,
                         const uint8_t *hid_data, size_t hid_len)
{
    if (hid_len > HID_CONFIG_MAX_BYTES) return false;
    const uint32_t offset = NAME_STORAGE_OFFSET +
        ((uintptr_t)current == NAME_STORAGE_ADDRESS ? FLASH_SECTOR_SIZE : 0);
    union {
        name_record_t record;
        uint8_t page[FLASH_PAGE_SIZE];
    } next = { .page = {0} };
    next.record.magic = HID_CONFIG_RECORD_MAGIC;
    next.record.revision = current ? current->revision + 1 : 1;
    memcpy(next.record.suffix, suffix, length);
    next.record.format = format;
    next.record.mute_absolute = (uint32_t)hid_len;
    if (hid_len > 0 && hid_data) memcpy(next.record.hid_config, hid_data, hid_len);
    next.record.checksum = v4_checksum(&next.record, hid_len);
    // Keep the previous record in the other sector until the new page is verified.
    multicore_lockout_start_blocking();
    const uint32_t irq = save_and_disable_interrupts();
    flash_range_erase(offset, FLASH_SECTOR_SIZE);
    flash_range_program(offset, next.page, sizeof(next.page));
    restore_interrupts(irq);
    multicore_lockout_end_blocking();
    const name_record_t *written = (const name_record_t *)(XIP_BASE + offset);
    return memcmp(written, next.page, sizeof(next.page)) == 0;
}

bool device_name_store(const uint8_t *value, size_t length)
{
    if (!device_name_available() || !device_name_valid(value, length)) return false;
    const name_record_t *current = current_record();
    if (current && strlen(current->suffix) == length && memcmp(current->suffix, value, length) == 0) {
        return true;
    }
    uint8_t hid_buf[HID_CONFIG_MAX_BYTES];
    const size_t hid_len = record_hid_config(current, hid_buf, sizeof(hid_buf));
    return store_record(current, value, length, record_format(current), hid_buf, hid_len);
}

uint32_t pico_format_load(void)
{
    return record_format(device_name_available() ? current_record() : NULL);
}

bool pico_format_store(uint32_t format)
{
    if (!device_name_available() || !stream_core_valid_format(format)) return false;
    const name_record_t *current = current_record();
    if (record_format(current) == format) return true;
    const char *suffix = current ? current->suffix : "";
    uint8_t hid_buf[HID_CONFIG_MAX_BYTES];
    const size_t hid_len = record_hid_config(current, hid_buf, sizeof(hid_buf));
    return store_record(current, suffix, strlen(suffix), format, hid_buf, hid_len);
}

size_t pico_hid_config_load(uint8_t *out, size_t max_len)
{
    return record_hid_config(device_name_available() ? current_record() : NULL, out, max_len);
}

bool pico_hid_config_store(const uint8_t *data, size_t len)
{
    if (!device_name_available() || len > HID_CONFIG_MAX_BYTES) return false;
    const name_record_t *current = current_record();
    uint8_t existing[HID_CONFIG_MAX_BYTES];
    const size_t existing_len = record_hid_config(current, existing, sizeof(existing));
    if (existing_len == len && (len == 0 || (data && memcmp(existing, data, len) == 0))) return true;
    const char *suffix = current ? current->suffix : "";
    return store_record(current, suffix, strlen(suffix), record_format(current), data, len);
}
