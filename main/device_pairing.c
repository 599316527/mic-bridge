#include "device_pairing.h"
#include "audio_stream.h"

#include <string.h>

static device_pairing_storage_t storage;
static uint16_t link = DEVICE_PAIRING_USB;
static bool paired;

bool device_pairing_valid(const uint8_t *code, size_t length)
{
    if (length != 0 && length != DEVICE_PAIRING_CODE_LENGTH) return false;
    for (size_t i = 0; i < length; ++i) {
        if (code[i] < '0' || code[i] > '9') return false;
    }
    return true;
}

void device_pairing_init(const device_pairing_storage_t *saved)
{
    storage = *saved;
    link = DEVICE_PAIRING_USB;
    paired = false;
}

void device_pairing_connect(uint16_t connection)
{
    audio_stream_lock();
    link = connection;
    paired = false;
    audio_stream_unlock();
}

void device_pairing_disconnect(void)
{
    device_pairing_connect(DEVICE_PAIRING_USB);
}

bool device_pairing_required(void)
{
    audio_stream_lock();
    const bool required = storage.code[0] != 0;
    audio_stream_unlock();
    return required;
}

bool device_pairing_authorized(uint16_t connection)
{
    audio_stream_lock();
    const bool authorized = connection == link && connection != DEVICE_PAIRING_USB &&
        (!storage.code[0] || paired);
    audio_stream_unlock();
    return authorized;
}

static bool credential_equal(const uint8_t *first, const uint8_t *second)
{
    uint8_t difference = 0;
    for (size_t i = 0; i < DEVICE_PAIRING_CREDENTIAL_SIZE; ++i) difference |= first[i] ^ second[i];
    return difference == 0;
}

bool device_pairing_pair(uint16_t connection, const uint8_t *value, size_t length)
{
    if (!length) return false;
    const bool registering = value[0] == DEVICE_PAIRING_PAIR && length == DEVICE_PAIRING_REQUEST_SIZE;
    const bool authenticating = value[0] == DEVICE_PAIRING_AUTHENTICATE && length == 1 + DEVICE_PAIRING_CREDENTIAL_SIZE;
    if (!registering && !authenticating) return false;
    if (registering && !device_pairing_valid(value + 1, DEVICE_PAIRING_CODE_LENGTH)) return false;
    audio_stream_lock();
    bool accepted = false;
    if (connection == link && connection != DEVICE_PAIRING_USB) {
        const uint8_t *credential = value + 1 + (registering ? DEVICE_PAIRING_CODE_LENGTH : 0);
        if (registering && storage.code[0] && memcmp(storage.code, value + 1, DEVICE_PAIRING_CODE_LENGTH) == 0) {
            unsigned index = 0;
            while (index < storage.count && !credential_equal(storage.credentials[index], credential)) ++index;
            if (index < storage.count) {
                accepted = true;
            } else {
                device_pairing_storage_t next = storage;
                if (next.count == DEVICE_PAIRING_MAX_CLIENTS) {
                    memmove(next.credentials, next.credentials + 1,
                            sizeof(next.credentials) - sizeof(next.credentials[0]));
                    --next.count;
                }
                memcpy(next.credentials[next.count++], credential, DEVICE_PAIRING_CREDENTIAL_SIZE);
                accepted = device_pairing_save(&next);
                if (accepted) storage = next;
            }
        } else if (authenticating) {
            for (unsigned i = 0; i < storage.count; ++i) accepted |= credential_equal(storage.credentials[i], credential);
        }
        if (authenticating || !accepted) paired = accepted;
    }
    audio_stream_unlock();
    return accepted;
}

size_t device_pairing_read(uint8_t value[DEVICE_PAIRING_CONFIG_SIZE])
{
    audio_stream_lock();
    const size_t length = strlen(storage.code);
    value[0] = 1;
    memcpy(value + 1, storage.code, length);
    audio_stream_unlock();
    return 1 + length;
}

bool device_pairing_store(uint16_t connection, const uint8_t *value, size_t length)
{
    if (!length || value[0] != 1 || !device_pairing_valid(value + 1, length - 1)) return false;
    char code[DEVICE_PAIRING_CODE_LENGTH + 1] = {0};
    memcpy(code, value + 1, length - 1);
    audio_stream_lock();
    const bool authorized = connection == DEVICE_PAIRING_USB ||
        (connection == link && (!storage.code[0] || paired));
    const bool changed = strcmp(storage.code, code) != 0;
    device_pairing_storage_t next = storage;
    if (changed) {
        memset(&next, 0, sizeof(next));
        strcpy(next.code, code);
    }
    const bool saved = authorized && device_pairing_save(&next);
    if (saved) {
        storage = next;
        if (changed) paired = connection != DEVICE_PAIRING_USB && connection == link;
    }
    audio_stream_unlock();
    return saved;
}
