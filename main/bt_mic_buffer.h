#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

enum {
    BT_MIC_RING_SIZE = 4096,
    BT_MIC_MSBC_FRAME_BYTES = 240, /* 120 samples @ 16 kHz = 7.5 ms */
    BT_MIC_CVSD_FRAME_BYTES = 120, /*  60 samples @  8 kHz = 7.5 ms */
    BT_MIC_RX_ACTIVE_US = 30000,   /* 30 ms without valid RX -> self-clock TX */
};

typedef struct {
    uint8_t ring[BT_MIC_RING_SIZE];
    size_t read_pos;
    size_t write_pos;
    size_t count;
    uint32_t rate;
    uint32_t frame_bytes;
    int tx_budget;
    size_t tx_accum;
    bool has_rx;
    int64_t last_rx_us;
    uint32_t dither_state;
    uint32_t rx_pkts;
    uint32_t tx_ok;
    uint32_t tx_underflow;
    uint32_t tx_nonzero;
    uint32_t self_kicks;
} bt_mic_buffer_t;

void bt_mic_buffer_init(bt_mic_buffer_t *buf);
void bt_mic_buffer_open(bt_mic_buffer_t *buf, uint32_t rate);
void bt_mic_buffer_close(bt_mic_buffer_t *buf);

/* Push 1 ms of PCM (16/24/32/48 kHz, 1 or 2 ch). Returns true if TX should be kicked. */
bool bt_mic_buffer_feed(bt_mic_buffer_t *buf, const uint8_t *pcm, size_t size,
                        uint32_t format, int64_t now_us);

/* Record a decoded downlink SCO frame. Always returns true (caller kicks TX). */
bool bt_mic_buffer_on_rx(bt_mic_buffer_t *buf, int64_t now_us);

/* Pop at most one SCO frame per TX budget grant; returns sz or 0 to stop Bluedroid's while(true) loop. */
uint32_t bt_mic_buffer_pop(bt_mic_buffer_t *buf, uint8_t *out, uint32_t sz);
