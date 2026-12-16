#include "sticks3_speaker.h"
#include "sticks3_board.h"
#include "stream_core.h"

#include <stdatomic.h>
#include <string.h>
#include "driver/i2s_std.h"
#include "esp_check.h"
#include "freertos/FreeRTOS.h"
#include "freertos/queue.h"
#include "freertos/task.h"

enum {
    OUTPUT_RATE = 48000,
    OUTPUT_FRAMES = OUTPUT_RATE / 1000,
    DMA_BUFFERS = 8,
    QUEUE_PACKETS = 16,
    PREBUFFER_PACKETS = 6,
    FADE_PACKETS = 3,
    FADE_FRAMES = FADE_PACKETS * OUTPUT_FRAMES,
    SPEAKER_TASK_PRIORITY = 11,
    ENABLED = 0x80,
};
typedef struct {
    uint32_t format;
    uint32_t sequence;
    uint8_t pcm[AUDIO_MAX_PACKET_BYTES];
} speaker_packet_t;

typedef struct {
    uint32_t format;
    uint32_t sequence;
    int gain;
    int32_t last_input;
    int32_t last_output;
    int32_t fade_from;
    int fade_remaining;
} speaker_render_t;

static const char *TAG = "sticks3-speaker";
static const int16_t silence[DMA_BUFFERS * OUTPUT_FRAMES * 2];
static atomic_uint settings;
static atomic_bool ring_sound;
static QueueHandle_t packets;
static TaskHandle_t task;
static i2s_chan_handle_t tx;

bool sticks3_speaker_enabled(void) { return atomic_load(&settings) & ENABLED; }

void sticks3_speaker_set(bool enable, unsigned volume)
{
    if (!task) return;
    atomic_store(&settings, (enable ? ENABLED : 0) | volume);
    xTaskNotifyGive(task);
}

void sticks3_speaker_ring(bool active)
{
    if (task && atomic_exchange(&ring_sound, active) != active) xTaskNotifyGive(task);
}

void sticks3_speaker_feed(const uint8_t *packet, size_t bytes, uint32_t format)
{
    static uint32_t sequence;
    if (!sticks3_speaker_enabled() || atomic_load(&ring_sound)) return;
    speaker_packet_t item = {.format = format, .sequence = sequence++};
    memcpy(item.pcm, packet, bytes);
    xQueueSend(packets, &item, 0);
}

static int32_t sample16(const uint8_t *sample)
{
    return (int16_t)(sample[0] | ((uint16_t)sample[1] << 8));
}

static int32_t mono_sample(const uint8_t *pcm, unsigned frame, unsigned channels)
{
    const uint8_t *sample = pcm + frame * channels * 2;
    const int32_t left = sample16(sample);
    return channels == 2 ? (left + sample16(sample + 2)) / 2 : left;
}

static void render_packet(speaker_render_t *render, const speaker_packet_t *packet,
                          int gain, int16_t samples[OUTPUT_FRAMES * 2])
{
    const unsigned channels = packet ? AUDIO_FORMAT_CHANNELS(packet->format) : 0;
    const unsigned frames = packet ? AUDIO_FORMAT_RATE(packet->format) / 1000 : 0;
    const uint32_t format = packet && memcmp(packet->pcm, silence, frames * channels * 2) ? packet->format : 0;
    const bool continuous = format && format == render->format && packet->sequence == render->sequence + 1u;
    if (format != render->format || (format && (!continuous || gain != render->gain))) {
        render->fade_from = render->last_output;
        render->fade_remaining = FADE_FRAMES;
    }

    const int32_t previous = continuous ? render->last_input : format ? mono_sample(packet->pcm, 0, channels) : 0;
    for (unsigned i = 0; i < OUTPUT_FRAMES; i++) {
        int32_t output = 0;
        if (format) {
            const unsigned frame = i * frames / OUTPUT_FRAMES;
            int32_t mono = mono_sample(packet->pcm, frame, channels);
            if (frames != OUTPUT_FRAMES) {
                const int fraction = i * frames % OUTPUT_FRAMES;
                const int32_t left = frame ? mono_sample(packet->pcm, frame - 1, channels) : previous;
                mono = left + (mono - left) * fraction / OUTPUT_FRAMES;
            }
            output = mono * gain / 100;
        }
        if (render->fade_remaining) {
            const int remaining = --render->fade_remaining;
            output = (output * (FADE_FRAMES - remaining) + render->fade_from * remaining) / FADE_FRAMES;
        }
        samples[2 * i] = samples[2 * i + 1] = output;
    }
    render->format = format;
    render->sequence = packet ? packet->sequence : 0;
    render->gain = gain;
    render->last_input = format ? mono_sample(packet->pcm, frames - 1, channels) : 0;
    render->last_output = samples[2 * (OUTPUT_FRAMES - 1)];
}

static bool ring_packet(speaker_packet_t *packet, unsigned elapsed_ms)
{
    enum { TEMPO_BPM = 140, EIGHTH_NOTE_NUMERATOR = 30000, NOTE_GAP_MS = 18, REPEAT_GAP_MS = 1200 };
    // Nokia Tune, from Francisco Tárrega's Gran Vals. Times are cumulative eighth notes.
    static const struct { uint16_t hz; uint8_t end_eighth; } tune[] = {
        {1319, 1}, {1175, 2}, {740, 4}, {831, 6},  // E6 D6 F#5 G#5
        {1109, 7}, {988, 8}, {587, 10}, {659, 12}, // C#6 B5 D5 E5
        {988, 13}, {880, 14}, {554, 16}, {659, 18}, {880, 22}, // B5 A5 C#5 E5 A5
    };
    const unsigned note_count = sizeof(tune) / sizeof(tune[0]);
    const unsigned melody_ms = tune[note_count - 1].end_eighth * EIGHTH_NOTE_NUMERATOR / TEMPO_BPM;
    const unsigned position = elapsed_ms % (melody_ms + REPEAT_GAP_MS);
    if (position >= melody_ms) return false;
    unsigned note = 0, start = 0;
    unsigned end = tune[0].end_eighth * EIGHTH_NOTE_NUMERATOR / TEMPO_BPM;
    while (position >= end) {
        start = end;
        end = tune[++note].end_eighth * EIGHTH_NOTE_NUMERATOR / TEMPO_BPM;
    }
    if (position + NOTE_GAP_MS >= end) return false;

    packet->format = AUDIO_FORMAT(OUTPUT_RATE, 1);
    packet->sequence = elapsed_ms;
    const uint32_t phase_step = ((uint64_t)tune[note].hz << 32) / OUTPUT_RATE;
    uint32_t phase = (position - start) * OUTPUT_FRAMES * phase_step + 0x40000000u;
    for (unsigned i = 0; i < OUTPUT_FRAMES; i++) {
        const int32_t level = phase >> 16;
        const int32_t triangle = level < 32768 ? level : 65535 - level;
        const uint16_t sample = (uint16_t)((triangle - 16384) * 22000 / 16384);
        packet->pcm[2 * i] = sample & 0xff;
        packet->pcm[2 * i + 1] = sample >> 8;
        phase += phase_step;
    }
    return true;
}

static void stop_output(void)
{
    atomic_fetch_and(&settings, ~ENABLED);
    atomic_store(&ring_sound, false);
}

static bool write_samples(const int16_t samples[OUTPUT_FRAMES * 2])
{
    const esp_err_t result = i2s_channel_write(tx, samples, OUTPUT_FRAMES * 2 * sizeof(*samples), NULL, 10);
    if (result == ESP_OK) return true;
    ESP_LOGE(TAG, "I2S write: %s", esp_err_to_name(result));
    stop_output();
    return false;
}

static void speaker_task(void *arg)
{
    (void)arg;
    static const int gains[] = {5, 12, 26};
    for (;;) {
        ulTaskNotifyTake(pdTRUE, portMAX_DELAY);
        if (!sticks3_speaker_enabled() && !atomic_load(&ring_sound)) continue;
        size_t loaded;
        esp_err_t clock = i2s_channel_preload_data(tx, silence, sizeof(silence), &loaded);
        if (clock == ESP_OK) clock = i2s_channel_enable(tx);
        if (clock != ESP_OK) {
            ESP_LOGE(TAG, "I2S startup: %s", esp_err_to_name(clock));
            stop_output();
            continue;
        }
        bool output_ok = sticks3_speaker_power(true) == ESP_OK;
        if (!output_ok) stop_output();
        xQueueReset(packets);
        speaker_render_t render = {0};
        bool buffered = false;
        unsigned ring_ms = 0;
        int16_t samples[OUTPUT_FRAMES * 2];
        while (output_ok) {
            const unsigned config = atomic_load(&settings);
            const bool ringing = atomic_load(&ring_sound);
            if (!(config & ENABLED) && !ringing) break;
            speaker_packet_t packet;
            bool available;
            if (ringing) {
                if (!ring_ms) {
                    xQueueReset(packets);
                    buffered = false;
                }
                available = ring_packet(&packet, ring_ms++);
            } else {
                ring_ms = 0;
                buffered = (buffered || uxQueueMessagesWaiting(packets) >= PREBUFFER_PACKETS) &&
                    xQueueReceive(packets, &packet, 0);
                available = buffered;
            }
            render_packet(&render, available ? &packet : NULL, gains[config & 3], samples);
            output_ok = write_samples(samples);
        }
        for (unsigned i = 0; output_ok && i < FADE_PACKETS + DMA_BUFFERS; i++) {
            render_packet(&render, NULL, 0, samples);
            output_ok = write_samples(samples);
        }
        ESP_ERROR_CHECK_WITHOUT_ABORT(sticks3_speaker_power(false));
        ESP_ERROR_CHECK_WITHOUT_ABORT(i2s_channel_disable(tx));
    }
}

esp_err_t sticks3_speaker_start(void)
{
    i2s_chan_config_t channel = I2S_CHANNEL_DEFAULT_CONFIG(I2S_NUM_0, I2S_ROLE_MASTER);
    channel.dma_desc_num = DMA_BUFFERS;
    channel.dma_frame_num = OUTPUT_FRAMES;
    channel.auto_clear_after_cb = true;
    const i2s_std_config_t mode = {
        .clk_cfg = I2S_STD_CLK_DEFAULT_CONFIG(OUTPUT_RATE),
        .slot_cfg = I2S_STD_PHILIPS_SLOT_DEFAULT_CONFIG(I2S_DATA_BIT_WIDTH_16BIT, I2S_SLOT_MODE_STEREO),
        .gpio_cfg = {
            .mclk = GPIO_NUM_18, .bclk = GPIO_NUM_17, .ws = GPIO_NUM_15,
            .dout = GPIO_NUM_14, .din = I2S_GPIO_UNUSED,
        },
    };
    ESP_RETURN_ON_ERROR(i2s_new_channel(&channel, &tx, NULL), TAG, "I2S channel");
    ESP_RETURN_ON_ERROR(i2s_channel_init_std_mode(tx, &mode), TAG, "I2S mode");
    ESP_RETURN_ON_ERROR(sticks3_speaker_power(false), TAG, "speaker amp off");
    packets = xQueueCreate(QUEUE_PACKETS, sizeof(speaker_packet_t));
    ESP_RETURN_ON_FALSE(packets, ESP_ERR_NO_MEM, TAG, "speaker queue");
    return xTaskCreatePinnedToCore(speaker_task, "sticks3_speaker", 3072, NULL, SPEAKER_TASK_PRIORITY,
                                    &task, 1) == pdPASS ?
        ESP_OK : ESP_ERR_NO_MEM;
}
