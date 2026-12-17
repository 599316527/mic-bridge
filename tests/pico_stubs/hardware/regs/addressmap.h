#pragma once
#include <stdint.h>
extern uint8_t *pico_test_flash;
#define XIP_BASE ((uintptr_t)pico_test_flash - NAME_STORAGE_OFFSET)
