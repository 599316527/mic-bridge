#include "device_pairing.h"

#include <assert.h>
#include <stdio.h>
#include <string.h>

static device_pairing_storage_t persisted;
static bool fail_save;
static bool locked;

void audio_stream_lock(void) { assert(!locked); locked = true; }
void audio_stream_unlock(void) { assert(locked); locked = false; }

bool device_pairing_save(const device_pairing_storage_t *saved)
{
    assert(locked);
    if (fail_save) return false;
    persisted = *saved;
    return true;
}

int main(void)
{
    assert(device_pairing_valid(NULL, 0));
    assert(device_pairing_valid((const uint8_t *)"00000", 5));
    assert(!device_pairing_valid((const uint8_t *)"1234", 4));
    assert(!device_pairing_valid((const uint8_t *)"123456", 6));
    assert(!device_pairing_valid((const uint8_t *)"12a45", 5));

    device_pairing_init(&persisted);
    assert(!device_pairing_required());
    device_pairing_connect(7);
    assert(device_pairing_authorized(7));
    assert(!device_pairing_authorized(8));
    const uint8_t config[] = {1, '0', '0', '1', '2', '3'};
    assert(device_pairing_store(DEVICE_PAIRING_USB, config, sizeof(config)));
    assert(strcmp(persisted.code, "00123") == 0);
    assert(device_pairing_required());
    assert(!device_pairing_authorized(7));

    uint8_t request[DEVICE_PAIRING_REQUEST_SIZE] = {DEVICE_PAIRING_PAIR};
    memcpy(request + 1, "99999", 5);
    memset(request + 6, 0x42, DEVICE_PAIRING_CREDENTIAL_SIZE);
    uint8_t auth[1 + DEVICE_PAIRING_CREDENTIAL_SIZE] = {DEVICE_PAIRING_AUTHENTICATE};
    memcpy(auth + 1, request + 6, DEVICE_PAIRING_CREDENTIAL_SIZE);
    assert(!device_pairing_pair(7, auth, sizeof(auth)));
    assert(!device_pairing_pair(7, request, sizeof(request)));
    assert(!device_pairing_authorized(7));
    assert(persisted.count == 0);
    assert(!device_pairing_pair(7, request, 5));
    memcpy(request + 1, "00123", 5);
    assert(!device_pairing_pair(8, request, sizeof(request)));
    fail_save = true;
    assert(!device_pairing_pair(7, request, sizeof(request)));
    assert(!device_pairing_authorized(7));
    fail_save = false;
    assert(device_pairing_pair(7, request, sizeof(request)));
    assert(!device_pairing_authorized(7));
    assert(device_pairing_pair(7, auth, sizeof(auth)));
    assert(device_pairing_authorized(7));
    assert(persisted.count == 1);
    assert(device_pairing_pair(7, request, sizeof(request)));
    assert(persisted.count == 1);

    device_pairing_disconnect();
    device_pairing_connect(7);
    assert(!device_pairing_authorized(7));
    auth[1] ^= 1;
    assert(!device_pairing_pair(7, auth, sizeof(auth)));
    auth[1] ^= 1;
    assert(device_pairing_pair(7, auth, sizeof(auth)));
    device_pairing_init(&persisted);
    device_pairing_connect(7);
    assert(!device_pairing_authorized(7));
    assert(device_pairing_pair(7, auth, sizeof(auth)));

    const uint8_t changed[] = {1, '5', '4', '3', '2', '1'};
    fail_save = true;
    assert(!device_pairing_store(7, changed, sizeof(changed)));
    assert(persisted.count == 1);
    fail_save = false;
    assert(device_pairing_store(7, config, sizeof(config)));
    assert(persisted.count == 1);
    assert(device_pairing_store(7, changed, sizeof(changed)));
    assert(persisted.count == 0);
    assert(device_pairing_authorized(7));
    device_pairing_disconnect();
    device_pairing_connect(7);
    assert(!device_pairing_pair(7, auth, sizeof(auth)));
    memcpy(request + 1, "54321", 5);
    for (unsigned i = 0; i < DEVICE_PAIRING_MAX_CLIENTS; ++i) {
        request[6] = i;
        assert(device_pairing_pair(7, request, sizeof(request)));
    }
    assert(persisted.count == DEVICE_PAIRING_MAX_CLIENTS);
    const device_pairing_storage_t full = persisted;
    request[6] = 0;
    assert(device_pairing_pair(7, request, sizeof(request)));
    assert(memcmp(&persisted, &full, sizeof(full)) == 0);
    memcpy(auth + 1, request + 6, DEVICE_PAIRING_CREDENTIAL_SIZE);
    assert(device_pairing_pair(7, auth, sizeof(auth)));

    request[6] = DEVICE_PAIRING_MAX_CLIENTS;
    memcpy(request + 1, "99999", 5);
    assert(!device_pairing_pair(7, request, sizeof(request)));
    assert(memcmp(&persisted, &full, sizeof(full)) == 0);
    memcpy(request + 1, "54321", 5);
    fail_save = true;
    assert(!device_pairing_pair(7, request, sizeof(request)));
    assert(memcmp(&persisted, &full, sizeof(full)) == 0);
    assert(device_pairing_pair(7, auth, sizeof(auth)));
    fail_save = false;
    assert(device_pairing_pair(7, request, sizeof(request)));
    assert(persisted.count == DEVICE_PAIRING_MAX_CLIENTS);
    for (unsigned i = 0; i < DEVICE_PAIRING_MAX_CLIENTS - 1; ++i) {
        assert(memcmp(persisted.credentials[i], full.credentials[i + 1], DEVICE_PAIRING_CREDENTIAL_SIZE) == 0);
    }
    assert(memcmp(persisted.credentials[DEVICE_PAIRING_MAX_CLIENTS - 1], request + 6, DEVICE_PAIRING_CREDENTIAL_SIZE) == 0);
    assert(!device_pairing_pair(7, auth, sizeof(auth)));
    device_pairing_init(&persisted);
    device_pairing_connect(7);
    assert(!device_pairing_pair(7, auth, sizeof(auth)));
    for (unsigned i = 1; i <= DEVICE_PAIRING_MAX_CLIENTS; ++i) {
        auth[1] = i;
        assert(device_pairing_pair(7, auth, sizeof(auth)));
    }
    request[6] = DEVICE_PAIRING_MAX_CLIENTS + 1;
    assert(device_pairing_pair(7, request, sizeof(request)));
    assert(persisted.count == DEVICE_PAIRING_MAX_CLIENTS);
    auth[1] = 1;
    assert(!device_pairing_pair(7, auth, sizeof(auth)));
    auth[1] = 2;
    assert(device_pairing_pair(7, auth, sizeof(auth)));
    memcpy(auth + 1, request + 6, DEVICE_PAIRING_CREDENTIAL_SIZE);
    assert(device_pairing_pair(7, auth, sizeof(auth)));
    device_pairing_disconnect();
    device_pairing_connect(7);
    assert(!device_pairing_authorized(7));
    const uint8_t clear[] = {1};
    assert(!device_pairing_store(7, clear, sizeof(clear)));
    assert(device_pairing_store(DEVICE_PAIRING_USB, clear, sizeof(clear)));
    assert(!device_pairing_required());
    assert(device_pairing_authorized(7));
    assert(persisted.count == 0 && persisted.code[0] == 0);
    uint8_t read[6];
    assert(device_pairing_read(read) == 1 && read[0] == 1);
    assert(!device_pairing_store(DEVICE_PAIRING_USB, (const uint8_t *)"1abcde", 6));
    assert(!device_pairing_store(DEVICE_PAIRING_USB, config, 0));
    assert(!locked);
    puts("device_pairing: registration, FIFO eviction, credential authentication, persistence and revocation passed");
    return 0;
}
