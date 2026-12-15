#include "bt_mic_buffer.h"
#include "stream_core.h"

#include <string.h>

enum {
    /* ~-63 dBFS peak (-68 dBFS RMS) comfort noise floor for idle HFP uplink so iOS
     * never treats the Bluetooth mic as dead/muted when no audio is playing. */
    BT_MIC_COMFORT_AMP = 24,
};

static int16_t next_comfort_sample(uint32_t *state)
{
    uint32_t x = *state;
    if (x == 0) x = 0x6d2b79f5u;
    x ^= x << 13;
    x ^= x >> 17;
    x ^= x << 5;
    *state = x;
    /* Triangular-like dither in [-BT_MIC_COMFORT_AMP, +BT_MIC_COMFORT_AMP] */
    const int32_t a = (int32_t)(x & 0xffu) - 128;
    const int32_t b = (int32_t)((x >> 8) & 0xffu) - 128;
    return (int16_t)(((a + b) * BT_MIC_COMFORT_AMP) / 256);
}

static void fill_comfort_noise(uint32_t *state, uint8_t *dst, size_t bytes)
{
    int16_t *samples = (int16_t *)dst;
    const size_t count = bytes / sizeof(int16_t);
    for (size_t i = 0; i < count; i++) {
        samples[i] = next_comfort_sample(state);
    }
    if (bytes & 1u) dst[bytes - 1u] = 0;
}

static void ring_push(bt_mic_buffer_t *buf, const uint8_t *data, size_t len, size_t max_buffered)
{
    if (len == 0 || len > BT_MIC_RING_SIZE) return;
    if (max_buffered > BT_MIC_RING_SIZE) max_buffered = BT_MIC_RING_SIZE;
    if (buf->count + len > max_buffered) {
        size_t drop = (buf->count + len - max_buffered + 1u) & ~(size_t)1u;
        if (drop >= buf->count) {
            buf->read_pos = buf->write_pos;
            buf->count = 0;
        } else {
            buf->read_pos = (buf->read_pos + drop) % BT_MIC_RING_SIZE;
            buf->count -= drop;
        }
    }
    const size_t first = len < BT_MIC_RING_SIZE - buf->write_pos ? len : BT_MIC_RING_SIZE - buf->write_pos;
    memcpy(buf->ring + buf->write_pos, data, first);
    if (len > first) memcpy(buf->ring, data + first, len - first);
    buf->write_pos = (buf->write_pos + len) % BT_MIC_RING_SIZE;
    buf->count += len;
}

void bt_mic_buffer_init(bt_mic_buffer_t *buf)
{
    memset(buf, 0, sizeof(*buf));
    buf->dither_state = 0x6d2b79f5u;
}

void bt_mic_buffer_open(bt_mic_buffer_t *buf, uint32_t rate)
{
    const uint32_t frame = rate == 8000u ? BT_MIC_CVSD_FRAME_BYTES : BT_MIC_MSBC_FRAME_BYTES;
    const size_t prefill = frame * 2u;
    buf->read_pos = 0;
    buf->write_pos = prefill % BT_MIC_RING_SIZE;
    buf->count = prefill;
    fill_comfort_noise(&buf->dither_state, buf->ring, prefill);
    buf->rate = rate;
    buf->frame_bytes = frame;
    buf->tx_budget = 1;
    buf->tx_accum = 0;
    buf->has_rx = false;
    buf->last_rx_us = 0;
    buf->rx_pkts = 0;
    buf->tx_ok = 0;
    buf->tx_underflow = 0;
    buf->tx_nonzero = 0;
    buf->self_kicks = 0;
}

void bt_mic_buffer_close(bt_mic_buffer_t *buf)
{
    buf->rate = 0;
    buf->read_pos = 0;
    buf->write_pos = 0;
    buf->count = 0;
    buf->tx_budget = 0;
    buf->tx_accum = 0;
    buf->has_rx = false;
    buf->last_rx_us = 0;
}

bool bt_mic_buffer_feed(bt_mic_buffer_t *buf, const uint8_t *pcm, size_t size,
                        uint32_t format, int64_t now_us)
{
    const uint32_t target_rate = buf->rate;
    if (target_rate == 0 || size == 0) return false;

    const uint32_t in_ch = AUDIO_FORMAT_CHANNELS(format);
    if (in_ch != 1 && in_ch != 2) return false;
    const size_t in_frames = size / (2u * in_ch);
    if (in_frames != 16 && in_frames != 24 && in_frames != 32 && in_frames != 48) return false;

    int16_t mono[48];
    const int16_t *samples = (const int16_t *)pcm;
    if (in_ch == 1) {
        memcpy(mono, samples, in_frames * sizeof(int16_t));
    } else {
        for (size_t i = 0; i < in_frames; i++) {
            mono[i] = (int16_t)(((int32_t)samples[2 * i] + (int32_t)samples[2 * i + 1]) >> 1);
        }
    }

    int16_t pcm16k[16];
    switch (in_frames) {
    case 16:
        memcpy(pcm16k, mono, sizeof(pcm16k));
        break;
    case 24:
        for (size_t g = 0; g < 8; g++) {
            pcm16k[2 * g] = mono[3 * g];
            pcm16k[2 * g + 1] = (int16_t)(((int32_t)mono[3 * g + 1] + (int32_t)mono[3 * g + 2]) >> 1);
        }
        break;
    case 32:
        for (size_t i = 0; i < 16; i++) {
            pcm16k[i] = (int16_t)(((int32_t)mono[2 * i] + (int32_t)mono[2 * i + 1]) >> 1);
        }
        break;
    case 48:
        for (size_t i = 0; i < 16; i++) {
            pcm16k[i] = (int16_t)(((int32_t)mono[3 * i] + (int32_t)mono[3 * i + 1] + (int32_t)mono[3 * i + 2]) / 3);
        }
        break;
    }

    int16_t pcm8k[8];
    int16_t *out_samples;
    size_t out_count;
    size_t max_buffered;
    if (target_rate == 8000u) {
        for (size_t i = 0; i < 8; i++) {
            pcm8k[i] = (int16_t)(((int32_t)pcm16k[2 * i] + (int32_t)pcm16k[2 * i + 1]) >> 1);
        }
        out_samples = pcm8k;
        out_count = 8;
        max_buffered = BT_MIC_CVSD_FRAME_BYTES * 4u;
    } else {
        out_samples = pcm16k;
        out_count = 16;
        max_buffered = BT_MIC_MSBC_FRAME_BYTES * 4u;
    }

    bool all_zero = true;
    for (size_t i = 0; i < out_count; i++) {
        if (out_samples[i] != 0) {
            all_zero = false;
            break;
        }
    }
    if (all_zero) {
        for (size_t i = 0; i < out_count; i++) {
            out_samples[i] = next_comfort_sample(&buf->dither_state);
        }
    }

    const size_t out_bytes = out_count * sizeof(int16_t);
    ring_push(buf, (const uint8_t *)out_samples, out_bytes, max_buffered);

    const bool rx_active = buf->has_rx && now_us >= buf->last_rx_us &&
                           (now_us - buf->last_rx_us) < BT_MIC_RX_ACTIVE_US;
    if (rx_active) {
        buf->tx_accum = 0;
        return false;
    }

    const uint32_t frame = buf->frame_bytes ? buf->frame_bytes :
        (target_rate == 8000u ? BT_MIC_CVSD_FRAME_BYTES : BT_MIC_MSBC_FRAME_BYTES);
    buf->tx_accum += out_bytes;
    if (buf->tx_accum >= frame) {
        buf->tx_accum -= frame;
        if (buf->tx_budget < 2) buf->tx_budget++;
        buf->self_kicks++;
        return true;
    }
    return false;
}

bool bt_mic_buffer_on_rx(bt_mic_buffer_t *buf, int64_t now_us)
{
    if (buf->rate == 0) return false;
    buf->rx_pkts++;
    buf->has_rx = true;
    buf->last_rx_us = now_us;
    buf->tx_accum = 0;
    if (buf->tx_budget < 2) buf->tx_budget++;
    return true;
}

uint32_t bt_mic_buffer_pop(bt_mic_buffer_t *buf, uint8_t *out, uint32_t sz)
{
    if (buf->rate == 0 || sz == 0 || buf->tx_budget <= 0) return 0;
    buf->tx_budget--;
    if (sz >= 16 && sz <= BT_MIC_RING_SIZE) buf->frame_bytes = sz;

    const size_t avail = buf->count < sz ? buf->count : sz;
    if (avail > 0) {
        const size_t first = avail < BT_MIC_RING_SIZE - buf->read_pos ? avail : BT_MIC_RING_SIZE - buf->read_pos;
        memcpy(out, buf->ring + buf->read_pos, first);
        if (avail > first) memcpy(out + first, buf->ring, avail - first);
        buf->read_pos = (buf->read_pos + avail) % BT_MIC_RING_SIZE;
        buf->count -= avail;
    }
    if (avail < sz) {
        fill_comfort_noise(&buf->dither_state, out + avail, sz - avail);
        buf->tx_underflow++;
    }

    buf->tx_ok++;
    for (uint32_t i = 0; i < sz; i++) {
        if (out[i] != 0) {
            buf->tx_nonzero++;
            break;
        }
    }
    return sz;
}
