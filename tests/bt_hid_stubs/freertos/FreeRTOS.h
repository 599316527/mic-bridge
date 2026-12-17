#pragma once
#include <stdbool.h>
#include <stdint.h>
#define portMAX_DELAY UINT32_MAX
typedef struct { bool taken; } StaticSemaphore_t;
typedef StaticSemaphore_t *SemaphoreHandle_t;
