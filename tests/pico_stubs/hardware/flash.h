#pragma once
#include <stddef.h>
#include <stdint.h>
#define PICO_FLASH_SIZE_BYTES (2 * 1024 * 1024)
#define FLASH_SECTOR_SIZE 4096
#define FLASH_PAGE_SIZE 256
void flash_range_erase(uint32_t offset, size_t length);
void flash_range_program(uint32_t offset, const uint8_t *data, size_t length);
