#include "bt_mic_buffer.h"
#include "stream_core.h"

#include <assert.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void drain_bluedroid_loop(bt_mic_buffer_t *buf, uint8_t *out, uint32_t sz,
                                 unsigned *frames_sent, uint32_t *nonzero_frames)
{
    /* Simulates bta_hf_client_sco_event()'s while(true) loop calling outgoing_cb until < sz. */
    unsigned iterations = 0;
    while (true) {
        assert(iterations < 16); /* Must NEVER infinite-loop! */
        const uint32_t got = bt_mic_buffer_pop(buf, out, sz);
        if (got != sz) {
            assert(got == 0);
            break;
        }
        (*frames_sent)++;
        for (uint32_t i = 0; i < sz; i++) {
            if (out[i] != 0) {
                (*nonzero_frames)++;
                break;
            }
        }
        iterations++;
    }
    assert(iterations <= 2); /* At most tx_budget frames per kick */
}

static void test_immediate_startup_and_no_rx_iphone_idle(void)
{
    bt_mic_buffer_t buf;
    bt_mic_buffer_init(&buf);
    bt_mic_buffer_open(&buf, 16000);

    uint8_t out[BT_MIC_MSBC_FRAME_BYTES];
    unsigned frames = 0;
    uint32_t nonzero = 0;

    /* Immediate t=0 kick right upon SCO open must emit exactly 1 frame and keep 1-frame cushion */
    drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
    assert(frames == 1);
    assert(nonzero == 1);
    assert(buf.count == BT_MIC_MSBC_FRAME_BYTES);
    assert(buf.tx_underflow == 0);

    /* Simulate 3 seconds of IDLE (all-zero PCM) with ZERO downlink RX packets (iPhone Voice Memos). */
    const uint8_t zeros[AUDIO_MAX_PACKET_BYTES] = {0};
    for (int ms = 1; ms <= 3000; ms++) {
        const bool kick = bt_mic_buffer_feed(&buf, zeros, 192, AUDIO_FORMAT(48000, 2), (int64_t)ms * 1000);
        if (kick) {
            drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
            /* Verify comfort noise amplitude is ultra-quiet (|sample| <= 24 -> <= -63 dBFS) */
            const int16_t *samples = (const int16_t *)out;
            for (size_t i = 0; i < sizeof(out) / 2; i++) {
                assert(samples[i] >= -24 && samples[i] <= 24);
            }
        }
    }
    /* 3000 ms / 7.5 ms = 400 frames (+1 initial prefill frame = 401) */
    assert(frames == 401);
    assert(nonzero == 401);
    assert(buf.tx_underflow == 0);
    assert(buf.self_kicks == 400);
    assert(buf.rx_pkts == 0);
}

static void test_duplex_rx_locked_and_handoff(void)
{
    bt_mic_buffer_t buf;
    bt_mic_buffer_init(&buf);
    bt_mic_buffer_open(&buf, 16000);

    uint8_t out[BT_MIC_MSBC_FRAME_BYTES];
    unsigned frames = 0;
    uint32_t nonzero = 0;
    drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
    assert(frames == 1);

    /* 1 second of duplex: feed 48kHz stereo tone every 1ms, RX every 7.5ms (15ms/2) */
    int16_t tone[96];
    for (int i = 0; i < 48; i++) {
        tone[2 * i] = 10000;
        tone[2 * i + 1] = 10000;
    }

    int next_rx_half_ms = 15; /* 7.5 ms in 0.5ms units */
    for (int ms = 1; ms <= 1000; ms++) {
        const int64_t now_us = (int64_t)ms * 1000;
        const bool kick = bt_mic_buffer_feed(&buf, (const uint8_t *)tone, sizeof(tone),
                                             AUDIO_FORMAT(48000, 2), now_us);
        if (kick) drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);

        while (next_rx_half_ms <= ms * 2) {
            assert(bt_mic_buffer_on_rx(&buf, (int64_t)next_rx_half_ms * 500));
            drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
            next_rx_half_ms += 15;
        }
    }
    /* Real audio must pass through untouched (10000) without comfort noise */
    const int16_t *last_samples = (const int16_t *)out;
    for (size_t i = 0; i < sizeof(out) / 2; i++) {
        assert(last_samples[i] == 10000);
    }
    assert(buf.tx_underflow == 0);
    assert(buf.rx_pkts >= 133);
    const uint32_t kicks_during_rx = buf.self_kicks;

    /* Now stop RX completely for 500 ms -> self-clock must seamlessly take over after 30 ms */
    for (int ms = 1001; ms <= 1500; ms++) {
        const bool kick = bt_mic_buffer_feed(&buf, (const uint8_t *)tone, sizeof(tone),
                                             AUDIO_FORMAT(48000, 2), (int64_t)ms * 1000);
        if (kick) drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
    }
    assert(buf.self_kicks > kicks_during_rx + 55);
    assert(buf.tx_underflow == 0);
}

static void test_all_sample_rates_and_cvsd_8k(void)
{
    const uint32_t rates[] = {16000, 24000, 32000, 48000};
    const uint32_t channels[] = {1, 2};
    for (size_t r = 0; r < 4; r++) {
        for (size_t c = 0; c < 2; c++) {
            bt_mic_buffer_t buf;
            bt_mic_buffer_init(&buf);
            bt_mic_buffer_open(&buf, 8000);

            uint8_t out[60]; /* 3.75 ms CVSD EV3 packet size */
            unsigned frames = 0;
            uint32_t nonzero = 0;
            drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
            assert(frames == 1);
            assert(buf.frame_bytes == 60);

            int16_t pcm[96];
            const size_t nframes = rates[r] / 1000u;
            const size_t nsamples = nframes * channels[c];
            for (size_t i = 0; i < nsamples; i++) pcm[i] = 6000;

            for (int ms = 1; ms <= 100; ms++) {
                const bool kick = bt_mic_buffer_feed(&buf, (const uint8_t *)pcm,
                    nsamples * sizeof(int16_t), AUDIO_FORMAT(rates[r], channels[c]), (int64_t)ms * 1000);
                if (kick) drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
            }
            assert(frames >= 26);
            assert(buf.tx_underflow == 0);
            const int16_t *out_s = (const int16_t *)out;
            for (size_t i = 0; i < sizeof(out) / 2; i++) {
                assert(out_s[i] == 6000);
            }
        }
    }
}

static void test_underflow_never_drops_slot_and_closes_cleanly(void)
{
    bt_mic_buffer_t buf;
    bt_mic_buffer_init(&buf);
    bt_mic_buffer_open(&buf, 16000);

    uint8_t out[BT_MIC_MSBC_FRAME_BYTES];
    unsigned frames = 0;
    uint32_t nonzero = 0;

    /* Force 5 RX triggers without feeding anything -> must pad comfort noise without dropping slots */
    for (int i = 0; i < 5; i++) {
        bt_mic_buffer_on_rx(&buf, (int64_t)(i + 1) * 7500);
        drain_bluedroid_loop(&buf, out, sizeof(out), &frames, &nonzero);
    }
    assert(frames >= 5);
    assert(buf.tx_underflow >= 3);

    bt_mic_buffer_close(&buf);
    assert(bt_mic_buffer_pop(&buf, out, sizeof(out)) == 0);
    assert(!bt_mic_buffer_on_rx(&buf, 100000));
}

int main(void)
{
    test_immediate_startup_and_no_rx_iphone_idle();
    test_duplex_rx_locked_and_handoff();
    test_all_sample_rates_and_cvsd_8k();
    test_underflow_never_drops_slot_and_closes_cleanly();
    puts("bt_mic_buffer_test: PASS");
    return 0;
}
