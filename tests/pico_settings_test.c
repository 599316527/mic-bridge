#define _DEFAULT_SOURCE
#include <assert.h>
#include <stdio.h>
#include <sys/mman.h>

#include "../rp2040/name_storage.c"

const uint8_t __flash_binary_end[1] = {0};
uint8_t *pico_test_flash;
static bool locked, interrupts_disabled;
const device_identity_t *device_identity(void) { static const device_identity_t identity = {0}; return &identity; }

void multicore_lockout_start_blocking(void) { assert(!locked); locked = true; }
void multicore_lockout_end_blocking(void) { assert(locked && !interrupts_disabled); locked = false; }
uint32_t save_and_disable_interrupts(void) { assert(locked); interrupts_disabled = true; return 1; }
void restore_interrupts(uint32_t state) { assert(state == 1); interrupts_disabled = false; }
void flash_range_erase(uint32_t offset, size_t length)
{
    assert(locked && interrupts_disabled && length == FLASH_SECTOR_SIZE);
    assert(offset == NAME_STORAGE_OFFSET || offset == NAME_STORAGE_OFFSET + FLASH_SECTOR_SIZE);
    memset(pico_test_flash + offset - NAME_STORAGE_OFFSET, 0xff, length);
}
void flash_range_program(uint32_t offset, const uint8_t *data, size_t length)
{
    assert(locked && interrupts_disabled && length == FLASH_PAGE_SIZE);
    memcpy(pico_test_flash + offset - NAME_STORAGE_OFFSET, data, length);
}

int main(void)
{
    pico_test_flash = mmap(NULL, 2 * FLASH_SECTOR_SIZE, PROT_READ | PROT_WRITE,
                          MAP_PRIVATE | MAP_ANONYMOUS, -1, 0);
    assert(pico_test_flash != MAP_FAILED && device_name_available());
    char suffix[DEVICE_SUFFIX_MAX + 1];
    for (unsigned version = 1; version <= 2; version++) {
        memset(pico_test_flash, 0xff, 2 * FLASH_SECTOR_SIZE);
        name_record_t old = {.magic = version == 1 ? LEGACY_RECORD_MAGIC : SETTINGS_RECORD_MAGIC,
                             .revision = 7, .suffix = "Desk", .format = 24000};
        if (version == 1) old.format = checksum(&old, offsetof(name_record_t, format));
        else old.mute_absolute = checksum(&old, offsetof(name_record_t, mute_absolute));
        memcpy(pico_test_flash, &old, sizeof(old));
        const uint32_t format = version == 1 ? AUDIO_FORMAT(AUDIO_SAMPLE_RATE, 2) : AUDIO_FORMAT(24000, 2);
        assert(device_name_load(suffix) && strcmp(suffix, "Desk") == 0);
        assert(pico_format_load() == format && !pico_hid_mute_absolute_load());
        assert(pico_hid_mute_absolute_store(true));
        assert(pico_hid_mute_absolute_load() && pico_format_load() == format);
        assert(device_name_load(suffix) && strcmp(suffix, "Desk") == 0);
        // A damaged newer record must leave the previous settings usable.
        pico_test_flash[FLASH_SECTOR_SIZE + offsetof(name_record_t, checksum)] ^= 1;
        assert(!pico_hid_mute_absolute_load() && pico_format_load() == format);
        assert(pico_hid_mute_absolute_store(true));
        assert(device_name_store((const uint8_t *)"Room", 4));
        assert(pico_format_store(AUDIO_FORMAT(48000, 1)));
        assert(pico_hid_mute_absolute_load());
        assert(device_name_load(suffix) && strcmp(suffix, "Room") == 0);
        assert(pico_format_load() == AUDIO_FORMAT(48000, 1));
        assert(pico_hid_mute_absolute_store(false));
        assert(!pico_hid_mute_absolute_load() && pico_format_load() == AUDIO_FORMAT(48000, 1));
    }
    assert(munmap(pico_test_flash, 2 * FLASH_SECTOR_SIZE) == 0);
    puts("pico_settings: legacy migration, HID persistence, name/format preservation, and recovery passed");
}
