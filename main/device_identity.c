#include "device_identity.h"
#include "device_pairing.h"

#include <stdio.h>
#include <string.h>

#include "esp_mac.h"
#include "nvs.h"

static device_identity_t identity;
static nvs_handle_t name_storage;
static bool name_available;
#if CONFIG_IDF_TARGET_ESP32S31
static uint8_t active_mic_mode = DEVICE_MIC_MODE_USB;
static uint8_t saved_mic_mode = DEVICE_MIC_MODE_USB;
#endif

esp_err_t device_identity_init(void)
{
    uint8_t mac[6];
    const esp_err_t error = esp_read_mac(mac, ESP_MAC_WIFI_STA);
    if (error != ESP_OK) {
        return error;
    }
    snprintf(identity.serial, sizeof(identity.serial), "%02X%02X%02X%02X%02X%02X",
             mac[0], mac[1], mac[2], mac[3], mac[4], mac[5]);
    const esp_err_t storage_error = nvs_open("micbridge", NVS_READWRITE, &name_storage);
    name_available = storage_error == ESP_OK;
    if (storage_error != ESP_OK) return storage_error;
    device_pairing_storage_t pairing = {0};
    size_t size = sizeof(pairing);
    esp_err_t pairing_error = nvs_get_blob(name_storage, "pairing", &pairing, &size);
    if (pairing_error == ESP_ERR_NVS_NOT_FOUND) {
        size = sizeof(pairing.code);
        pairing_error = nvs_get_str(name_storage, "pairing_code", pairing.code, &size);
    } else if (pairing_error == ESP_OK && size != sizeof(pairing)) {
        return ESP_ERR_INVALID_SIZE;
    }
    if (pairing_error != ESP_OK && pairing_error != ESP_ERR_NVS_NOT_FOUND) return pairing_error;
    if (pairing.code[DEVICE_PAIRING_CODE_LENGTH] != 0 || pairing.count > DEVICE_PAIRING_MAX_CLIENTS ||
        !device_pairing_valid((const uint8_t *)pairing.code, strlen(pairing.code))) return ESP_ERR_INVALID_ARG;
    device_pairing_init(&pairing);
#if CONFIG_IDF_TARGET_ESP32S31
    uint8_t stored_mode = DEVICE_MIC_MODE_USB;
    const esp_err_t mode_error = nvs_get_u8(name_storage, "mic_mode", &stored_mode);
    if (mode_error == ESP_OK && stored_mode != 0 && (stored_mode & ~DEVICE_MIC_MODE_MASK) == 0) {
        active_mic_mode = stored_mode;
        saved_mic_mode = stored_mode;
    } else if (mode_error != ESP_OK && mode_error != ESP_ERR_NVS_NOT_FOUND) {
        return mode_error;
    }
#endif
    device_identity_format_names(&identity);
    return ESP_OK;
}

const device_identity_t *device_identity(void)
{
    return &identity;
}

bool device_name_available(void)
{
    return name_available;
}

bool device_name_load(char suffix[DEVICE_SUFFIX_MAX + 1])
{
    size_t size = DEVICE_SUFFIX_MAX + 1;
    return name_available && nvs_get_str(name_storage, "suffix", suffix, &size) == ESP_OK &&
        device_name_valid((const uint8_t *)suffix, size - 1);
}

bool device_name_store(const uint8_t *value, size_t length)
{
    if (!name_available || !device_name_valid(value, length)) return false;
    char suffix[DEVICE_SUFFIX_MAX + 1] = {0};
    memcpy(suffix, value, length);
    return nvs_set_str(name_storage, "suffix", suffix) == ESP_OK && nvs_commit(name_storage) == ESP_OK;
}

bool device_pairing_save(const device_pairing_storage_t *saved)
{
    return nvs_set_blob(name_storage, "pairing", saved, sizeof(*saved)) == ESP_OK && nvs_commit(name_storage) == ESP_OK;
}

#if CONFIG_IDF_TARGET_ESP32S31
uint8_t device_mic_mode_active(void)
{
    return active_mic_mode;
}

uint8_t device_mic_mode_saved(void)
{
    return saved_mic_mode;
}

bool device_mic_mode_store(uint8_t mode)
{
    if (!name_available || mode == 0 || (mode & ~DEVICE_MIC_MODE_MASK) != 0) return false;
    if (nvs_set_u8(name_storage, "mic_mode", mode) != ESP_OK || nvs_commit(name_storage) != ESP_OK) return false;
    saved_mic_mode = mode;
    return true;
}
#endif
