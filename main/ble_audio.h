#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#include "sdkconfig.h"
#include "esp_err.h"

esp_err_t ble_audio_init(void);
#if CONFIG_BT_HFP_CLIENT_ENABLE
void bt_mic_feed(const uint8_t *pcm, size_t size, uint32_t format);
bool bt_mic_is_connected(void);
bool bt_mic_audio_active(void);
uint32_t bt_mic_audio_rate(void);
#endif
