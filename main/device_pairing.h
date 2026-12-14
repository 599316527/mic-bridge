#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define DEVICE_PAIRING_CODE_LENGTH 5
#define DEVICE_PAIRING_CONFIG_SIZE (1 + DEVICE_PAIRING_CODE_LENGTH)
#define DEVICE_PAIRING_CREDENTIAL_SIZE 32
#define DEVICE_PAIRING_MAX_CLIENTS 8
#define DEVICE_PAIRING_REQUEST_SIZE (1 + DEVICE_PAIRING_CODE_LENGTH + DEVICE_PAIRING_CREDENTIAL_SIZE)
#define DEVICE_PAIRING_PAIR 1
#define DEVICE_PAIRING_AUTHENTICATE 2
#define DEVICE_PAIRING_USB UINT16_MAX

bool device_pairing_valid(const uint8_t *code, size_t length);
typedef struct {
    char code[DEVICE_PAIRING_CODE_LENGTH + 1];
    uint8_t count;
    uint8_t credentials[DEVICE_PAIRING_MAX_CLIENTS][DEVICE_PAIRING_CREDENTIAL_SIZE];
} device_pairing_storage_t;

void device_pairing_init(const device_pairing_storage_t *saved);
bool device_pairing_save(const device_pairing_storage_t *saved);
void device_pairing_connect(uint16_t connection);
void device_pairing_disconnect(void);
bool device_pairing_required(void);
bool device_pairing_authorized(uint16_t connection);
bool device_pairing_pair(uint16_t connection, const uint8_t *code, size_t length);
size_t device_pairing_read(uint8_t value[DEVICE_PAIRING_CONFIG_SIZE]);
bool device_pairing_store(uint16_t connection, const uint8_t *value, size_t length);
