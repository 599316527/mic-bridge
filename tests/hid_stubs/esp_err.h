#pragma once
#include <assert.h>
typedef int esp_err_t;
#define ESP_OK 0
#define ESP_ERR_NVS_NOT_FOUND 1
#define ESP_ERROR_CHECK(result) assert((result) == ESP_OK)
#define ESP_ERROR_CHECK_WITHOUT_ABORT(result) assert((result) == ESP_OK)
