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
    const uint8_t sample_cfg[] = {1, 1, 1, 1, 0x0b, 0x00, 0x01, 0x00, 0, 3, 0, 1, 0, 0, 2, 6, 0x0b, 0x00, 0x2f, 0x00};
    uint8_t loaded_cfg[HID_CONFIG_MAX_BYTES];
    for (unsigned version = 1; version <= 3; version++) {
        memset(pico_test_flash, 0xff, 2 * FLASH_SECTOR_SIZE);
        name_record_t old = {.magic = version == 1 ? LEGACY_RECORD_MAGIC :
                                      version == 2 ? SETTINGS_RECORD_MAGIC : HID_RECORD_MAGIC,
                             .revision = 7, .suffix = "Desk", .format = 24000, .mute_absolute = 1};
        if (version == 1) old.format = checksum(&old, offsetof(name_record_t, format));
        else if (version == 2) old.mute_absolute = checksum(&old, offsetof(name_record_t, mute_absolute));
        else old.checksum = checksum(&old, offsetof(name_record_t, checksum));
        memcpy(pico_test_flash, &old, sizeof(old));
        const uint32_t format = version == 1 ? AUDIO_FORMAT(AUDIO_SAMPLE_RATE, 2) : AUDIO_FORMAT(24000, 2);
        assert(device_name_load(suffix) && strcmp(suffix, "Desk") == 0);
        assert(pico_format_load() == format && pico_hid_config_load(loaded_cfg, sizeof(loaded_cfg)) == 0);
        assert(pico_hid_config_store(sample_cfg, sizeof(sample_cfg)));
        assert(pico_hid_config_load(loaded_cfg, sizeof(loaded_cfg)) == sizeof(sample_cfg));
        assert(memcmp(loaded_cfg, sample_cfg, sizeof(sample_cfg)) == 0 && pico_format_load() == format);
        assert(device_name_load(suffix) && strcmp(suffix, "Desk") == 0);
        // A damaged newer record must leave the previous settings usable.
        pico_test_flash[FLASH_SECTOR_SIZE + offsetof(name_record_t, checksum)] ^= 1;
        assert(pico_hid_config_load(loaded_cfg, sizeof(loaded_cfg)) == 0 && pico_format_load() == format);
        assert(pico_hid_config_store(sample_cfg, sizeof(sample_cfg)));
        assert(device_name_store((const uint8_t *)"Room", 4));
        assert(pico_format_store(AUDIO_FORMAT(48000, 1)));
        assert(pico_hid_config_load(loaded_cfg, sizeof(loaded_cfg)) == sizeof(sample_cfg));
        assert(memcmp(loaded_cfg, sample_cfg, sizeof(sample_cfg)) == 0);
        assert(device_name_load(suffix) && strcmp(suffix, "Room") == 0);
        assert(pico_format_load() == AUDIO_FORMAT(48000, 1));
        assert(pico_hid_config_store(NULL, 0));
        assert(pico_hid_config_load(loaded_cfg, sizeof(loaded_cfg)) == 0 && pico_format_load() == AUDIO_FORMAT(48000, 1));
    }
    assert(munmap(pico_test_flash, 2 * FLASH_SECTOR_SIZE) == 0);
    puts("pico_settings: legacy migration, HID config persistence, name/format preservation, and recovery passed");
}
