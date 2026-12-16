#include "audio_protocol.h"
#include "device_identity.h"
#include "usb_microphone.h"
#if CONFIG_IDF_TARGET_ESP32S31
#include "ble_audio.h"
#endif

#include <string.h>

#ifdef ESP_PLATFORM
#include <stdatomic.h>

static atomic_uchar stream_requests[AUDIO_SOURCE_SPEAKER];
#else
static uint8_t stream_requests[AUDIO_SOURCE_SPEAKER];
#endif

void audio_protocol_request_stream(audio_source_t source)
{
#ifdef ESP_PLATFORM
    atomic_fetch_add(&stream_requests[source], 1);
#else
    stream_requests[source]++;
#endif
}

#if CONFIG_MICBRIDGE_STICKS3
static atomic_uchar next_track_requests[AUDIO_SOURCE_SPEAKER];

void audio_protocol_request_next_track(audio_source_t source)
{
    atomic_fetch_add(&next_track_requests[source], 1);
}

uint8_t audio_protocol_next_track_requests(audio_source_t source)
{
    return atomic_load(&next_track_requests[source]);
}
#endif

uint8_t audio_protocol_stream_requests(audio_source_t source)
{
#ifdef ESP_PLATFORM
    return atomic_load(&stream_requests[source]);
#else
    return stream_requests[source];
#endif
}

uint32_t audio_protocol_read32(const uint8_t *p)
{
    return (uint32_t)p[0] | (uint32_t)p[1] << 8 |
           (uint32_t)p[2] << 16 | (uint32_t)p[3] << 24;
}

void audio_protocol_profile(uint8_t value[AUDIO_PROFILE_SIZE], audio_source_t source)
{
    const uint32_t rate = AUDIO_FORMAT_RATE(audio_stream_format(source));
    value[0] = rate;
    value[1] = rate >> 8;
    value[2] = usb_microphone_source_ready(source);
}

bool audio_protocol_rename(const uint8_t *suffix, size_t length)
{
    const stream_core_t stream = audio_stream_status();
    if (stream.state == STREAM_ARMED || stream.state == STREAM_PLAYING ||
        (stream.state == STREAM_BUFFERING && stream.playback_requested)) return false;
    return device_name_store(suffix, length);
}

static void write32(uint8_t *p, uint32_t value)
{
    for (unsigned i = 0; i < 4; i++) p[i] = value >> (i * 8);
}

static audio_source_t store_owner;
static stream_result_t store_result[AUDIO_SOURCE_SPEAKER];
static bool writing;

bool audio_protocol_store_busy(void)
{
    return writing;
}

void audio_protocol_store_disconnect(audio_source_t source)
{
    if (writing && store_owner == source) {
        offline_audio_abort();
        writing = false;
    }
}

void audio_protocol_store_status(audio_source_t source, uint8_t value[OFFLINE_STATUS_SIZE])
{
    audio_stream_lock();
    const offline_status_t status = offline_audio_status();
    write32(value, status.capacity);
    write32(value + 4, status.used);
    write32(value + 8, status.received);
    write32(value + 12, status.total);
    write32(value + 16, store_result[source]);
    audio_stream_unlock();
}

size_t audio_protocol_store_segments(uint16_t sector, uint8_t value[OFFLINE_SEGMENTS_SIZE])
{
    const bool formats = (sector & 0xc000u) == 0xc000u;
    const bool names = sector & 0x4000u;
    const bool durations = names || (sector & 0x8000u);
    const size_t fixed_size = sizeof(uint32_t) + (durations ? sizeof(uint32_t) : 0) +
        (formats ? sizeof(uint32_t) : 0) + (names ? 1 : 0);
    uint32_t offset = (uint32_t)(sector & 0x3fffu) * OFFLINE_SECTOR;
    size_t length = 0;
    audio_stream_lock();
    if (formats) {
        write32(value, offline_audio_revision());
        length += sizeof(uint32_t);
    }
    while (fixed_size <= OFFLINE_SEGMENTS_SIZE - length) {
        const uint32_t size = offline_audio_segment_size(offset);
        if (!size) break;
        uint8_t name[OFFLINE_NAME_BYTES];
        const size_t name_length = names ? offline_audio_segment_name(offset, name) : 0;
        if (fixed_size + name_length > OFFLINE_SEGMENTS_SIZE - length) break;
        write32(value + length, size);
        length += sizeof(size);
        if (durations) {
            write32(value + length, offline_audio_segment_ms(offset));
            length += sizeof(uint32_t);
        }
        if (formats) {
            write32(value + length, offline_audio_segment_format(offset));
            length += sizeof(uint32_t);
        }
        if (names) {
            value[length++] = name_length;
            memcpy(value + length, name, name_length);
            length += name_length;
        }
        offset += size;
    }
    audio_stream_unlock();
    return length;
}

stream_result_t audio_protocol_store_command(audio_source_t source, const uint8_t *value, size_t size)
{
    audio_stream_lock();
    stream_result_t result = STREAM_INVALID;
    if (size >= OFFLINE_BEGIN_BYTES && size <= OFFLINE_BEGIN_BYTES + OFFLINE_NAME_BYTES &&
        (value[0] == OFFLINE_BEGIN || value[0] == OFFLINE_REPLACE)) {
        if (writing || !audio_stream_prepare_store()) {
            result = STREAM_CONFLICT;
        } else {
            result = offline_audio_begin(audio_protocol_read32(value + 1), audio_protocol_read32(value + 5),
                                         value[0] == OFFLINE_REPLACE, value + OFFLINE_BEGIN_BYTES, size - OFFLINE_BEGIN_BYTES);
            if (result == STREAM_OK) {
                store_owner = source;
                writing = true;
            }
        }
    } else if (size == 9 && value[0] == OFFLINE_DELETE) {
        if (writing || !audio_stream_prepare_store()) {
            result = STREAM_CONFLICT;
        } else {
            result = offline_audio_delete(audio_protocol_read32(value + 1), audio_protocol_read32(value + 5));
        }
    } else if (size == 1 && (value[0] == OFFLINE_FINISH || value[0] == OFFLINE_ABORT)) {
        if (writing && store_owner == source) {
            if (value[0] == OFFLINE_FINISH) {
                result = offline_audio_finish();
                writing = offline_audio_status().total != 0;
            } else {
                audio_protocol_store_disconnect(source);
                result = STREAM_OK;
            }
        } else {
            result = value[0] == OFFLINE_ABORT && !writing ? STREAM_OK : STREAM_CONFLICT;
        }
    }
    store_result[source] = result;
    audio_stream_unlock();
    return result;
}

stream_result_t audio_protocol_store_data(audio_source_t source, uint32_t offset, const uint8_t *data, size_t size)
{
    audio_stream_lock();
    stream_result_t result = STREAM_CONFLICT;
    if (writing && store_owner == source) {
        result = offline_audio_append(offset, data, size);
        writing = offline_audio_status().total != 0;
    }
    store_result[source] = result;
    audio_stream_unlock();
    return result;
}

void audio_protocol_status(uint8_t value[AUDIO_STATUS_SIZE], stream_result_t result,
                           uint16_t mtu, bool ready, audio_source_t source)
{
    const stream_core_t s = audio_stream_status();
    value[0] = source == AUDIO_SOURCE_USB ? 6 : 5;
    value[1] = s.state;
#if CONFIG_IDF_TARGET_ESP32S31
    value[2] = s.usb_active || bt_mic_audio_active();
#else
    value[2] = s.usb_active;
#endif
    value[3] = result;
    write32(value + 4, s.session);
    write32(value + 8, s.total);
    write32(value + 12, s.received);
    write32(value + 16, s.played);
    write32(value + 20, s.buffered);
    write32(value + 24, s.capacity);
    write32(value + 28, s.prefill_bytes);
    write32(value + 32, s.underruns);
    const uint16_t link_parameter = source == AUDIO_SOURCE_USB ? usb_microphone_rate() : mtu;
    value[36] = link_parameter;
    value[37] = link_parameter >> 8;
    value[38] = s.state == STREAM_BUFFERING && s.underruns ? 1 :
        s.state == STREAM_FAILED && strcmp(s.error, "Audio packet rejected") == 0 ? 2 : 0;
    value[39] = ready;
}

void audio_protocol_live_status(uint8_t value[AUDIO_LIVE_STATUS_SIZE])
{
    audio_live_info_t info;
    audio_stream_live_info(&info);
    uint8_t flags = 0;
    if (device_usb_mic_enabled()) flags |= 0x01u;
    if (info.usb_active) flags |= 0x02u;
    if (device_bt_mic_enabled()) flags |= 0x04u;
#if CONFIG_IDF_TARGET_ESP32S31
    if (bt_mic_is_connected()) flags |= 0x08u;
    if (bt_mic_audio_active()) flags |= 0x10u;
    const uint32_t bt_rate_khz = bt_mic_audio_rate() / 1000u;
#else
    const uint32_t bt_rate_khz = 0;
#endif
    if (info.ble_connected) flags |= 0x20u;
    if (info.usb_connected) flags |= 0x40u;
    if (info.offline_playing) flags |= 0x80u;
    value[0] = 1;
    value[1] = flags;
    value[2] = (uint8_t)bt_rate_khz;
    value[3] = (uint8_t)info.selected_source;
}

void audio_protocol_formats(uint8_t value[AUDIO_FORMATS_SIZE])
{
    memset(value, 0, AUDIO_FORMATS_SIZE);
    const uint32_t usb = audio_stream_format(AUDIO_SOURCE_USB);
    value[4] = (uint8_t)AUDIO_FORMAT_RATE(usb);
    value[5] = (uint8_t)(AUDIO_FORMAT_RATE(usb) >> 8);
    value[6] = (uint8_t)AUDIO_FORMAT_CHANNELS(usb);
#ifdef MICBRIDGE_RP2040
    value[3] = 0x02u;
#else
    const uint32_t ble = audio_stream_format(AUDIO_SOURCE_BLE);
    value[0] = (uint8_t)AUDIO_FORMAT_RATE(ble);
    value[1] = (uint8_t)(AUDIO_FORMAT_RATE(ble) >> 8);
    value[2] = (uint8_t)AUDIO_FORMAT_CHANNELS(ble);
    value[3] = 0x03u;
#endif
}

bool audio_protocol_set_formats(const uint8_t value[AUDIO_FORMATS_SIZE])
{
    const uint16_t ble_rate = (uint16_t)value[0] | ((uint16_t)value[1] << 8);
    const uint8_t ble_ch = value[2];
    const uint8_t flags = value[3];
    const uint16_t usb_rate = (uint16_t)value[4] | ((uint16_t)value[5] << 8);
    const uint8_t usb_ch = value[6];
    const uint32_t ble_fmt = (flags & 0x01u) ? AUDIO_FORMAT(ble_rate, ble_ch) : 0;
    const uint32_t usb_fmt = (flags & 0x02u) ? AUDIO_FORMAT(usb_rate, usb_ch) : 0;
    return audio_stream_set_all_formats(ble_fmt, usb_fmt) == STREAM_OK;
}
