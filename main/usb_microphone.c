#include "usb_microphone.h"

#include <stdatomic.h>

#include "audio_stream.h"
#include "device_identity.h"
#include "device/usbd_pvt.h"
#include "esp_private/usb_phy.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "tusb.h"
#if CONFIG_IDF_TARGET_ESP32S31
#include "soc/usb_dwc_struct.h"
#endif
#if CFG_TUD_HID
#include "sticks3_hid.h"
#endif

enum { USB_SPEAKER_FUNCTION = 1 };

// Keep the source and advertised format in a single snapshot.
static atomic_uint microphone_profile;
static esp_timer_handle_t profile_timer;
static esp_timer_handle_t reconnect_timer;
static bool speaker_mic_active;
static atomic_uint speaker_audio_at_ms;
static uint8_t mic_frame[AUDIO_MAX_PACKET_BYTES];
static size_t mic_frame_offset;
static size_t mic_frame_size;

#if CONFIG_IDF_TARGET_ESP32S31
bool usb_microphone_bus_active(void)
{
    static portMUX_TYPE lock = portMUX_INITIALIZER_UNLOCKED;
    static uint32_t last_frame;
    static int64_t last_sof_us;
    if (!tud_mounted() || tud_suspended()) return false;

    // A cable pull can leave TinyUSB mounted while the board is externally powered.
    portENTER_CRITICAL(&lock);
    const int64_t now = esp_timer_get_time();
    const uint32_t frame = USB_OTGHS.dsts_reg.soffn;
    if (frame != last_frame) {
        last_frame = frame;
        last_sof_us = now;
    }
    const bool active = last_sof_us != 0 && now - last_sof_us < 120000;
    portEXIT_CRITICAL(&lock);
    return active;
}
#endif

static void reset_mic_frame(void)
{
    mic_frame_offset = 0;
    mic_frame_size = 0;
}

bool usb_speaker_audio_active(void)
{
    const uint32_t stamp = atomic_load(&speaker_audio_at_ms);
    return stamp != 0 && (uint32_t)(esp_timer_get_time() / 1000) - stamp < 500;
}

uint32_t usb_microphone_rate(void)
{
    return AUDIO_FORMAT_RATE(atomic_load(&microphone_profile) >> 2);
}

uint8_t usb_microphone_channels(void)
{
    return AUDIO_FORMAT_CHANNELS(atomic_load(&microphone_profile) >> 2);
}

audio_source_t usb_microphone_source(void)
{
    return atomic_load(&microphone_profile) & 3u;
}

bool usb_microphone_source_ready(audio_source_t source)
{
    const uint32_t profile = atomic_load(&microphone_profile);
    return profile == (audio_stream_format(source) << 2 | (uint32_t)source);
}

static void update_profile(void)
{
    const audio_source_t source = audio_stream_selected_source();
    atomic_store(&microphone_profile, audio_stream_format(source) << 2 | (uint32_t)source);
}

static void reconnect_profile(void *arg)
{
    (void)arg;
#if CFG_TUD_HID
    sticks3_hid_apply_mute_mode();
#endif
    update_profile();
    tud_connect();
}

static void queue_profile_reconnect(void *arg)
{
    usbd_defer_func(reconnect_profile, arg, false);
}

static void apply_profile(void *arg)
{
    (void)arg;
    const uint32_t previous = atomic_load(&microphone_profile);
    const audio_source_t source = audio_stream_selected_source();
    const uint32_t format = audio_stream_format(source);
    const uint32_t next = format << 2 | (uint32_t)source;
    bool hid_changed = false;
#if CFG_TUD_HID
    hid_changed = sticks3_hid_requested_mute_absolute() != sticks3_hid_mute_absolute();
#endif
    if (!previous || (previous == next && !hid_changed)) return;
    if (!device_usb_mic_enabled()) {
        atomic_store(&microphone_profile, next);
        return;
    }
    const audio_source_t previous_source = previous & 3u;
    if (!hid_changed && previous >> 2 == format && previous_source != AUDIO_SOURCE_SPEAKER && source != AUDIO_SOURCE_SPEAKER) {
        atomic_store(&microphone_profile, next);
        return;
    }
    tud_disconnect();
#if CFG_TUD_HID
    sticks3_hid_reset();
#endif
    atomic_store(&microphone_profile, 0);
    atomic_store(&speaker_audio_at_ms, 0);
    speaker_mic_active = false;
    audio_stream_set_connected(AUDIO_SOURCE_USB, false);
    audio_stream_usb(false);
    ESP_ERROR_CHECK(esp_timer_start_once(reconnect_timer, 300000));
}

static void queue_profile_change(void *arg)
{
    usbd_defer_func(apply_profile, arg, false);
}

void usb_microphone_schedule_profile(void)
{
    // Let the host receive the WebUSB control response before disconnecting.
    const esp_err_t result = esp_timer_start_once(profile_timer, 100000);
    if (result != ESP_ERR_INVALID_STATE) ESP_ERROR_CHECK(result);
}

static void usb_task(void *arg)
{
    (void)arg;
    while (1) tud_task();
}

esp_err_t usb_microphone_init(void)
{
    const usb_phy_config_t phy_config = {
        .controller = USB_PHY_CTRL_OTG,
#if CONFIG_IDF_TARGET_ESP32S31
        .target = USB_PHY_TARGET_UTMI,
        .otg_speed = USB_PHY_SPEED_HIGH,
#else
        .target = USB_PHY_TARGET_INT,
#endif
        .otg_mode = USB_OTG_MODE_DEVICE,
    };
    usb_phy_handle_t phy;
    esp_err_t error = usb_new_phy(&phy_config, &phy);
    if (error != ESP_OK) {
        return error;
    }
    update_profile();
#if CFG_TUD_HID
    sticks3_hid_init();
#endif
    if (!tusb_init()) {
        return ESP_FAIL;
    }
    const esp_timer_create_args_t profile_timer_config = {
        .callback = queue_profile_change, .name = "usb_profile",
    };
    error = esp_timer_create(&profile_timer_config, &profile_timer);
    if (error != ESP_OK) return error;
    const esp_timer_create_args_t reconnect_timer_config = {
        .callback = queue_profile_reconnect, .name = "usb_reconnect",
    };
    error = esp_timer_create(&reconnect_timer_config, &reconnect_timer);
    if (error != ESP_OK) return error;
    if (xTaskCreatePinnedToCore(usb_task, "usb_audio", 4096, NULL, 20,
                                NULL, 1) != pdPASS) {
        return ESP_ERR_NO_MEM;
    }
    return audio_stream_start_clock();
}

static bool write_microphone_packet(void)
{
    const size_t ms_size = usb_microphone_rate() * usb_microphone_channels() * 2u / 1000u;
#if TUD_OPT_HIGH_SPEED
    const bool high_speed = tud_speed_get() == TUSB_SPEED_HIGH;
#else
    const bool high_speed = false;
#endif
    const size_t size = high_speed ? (ms_size / 8u) : ms_size;
    if (usb_microphone_source_ready(AUDIO_SOURCE_SPEAKER)) {
        uint8_t packet[AUDIO_MAX_PACKET_BYTES] = {0};
        if (speaker_mic_active) tud_audio_n_read(USB_SPEAKER_FUNCTION, packet, size);
        return tud_audio_write(packet, size) == size;
    }
    if (!high_speed) {
        uint8_t packet[AUDIO_MAX_PACKET_BYTES] = {0};
        audio_stream_usb_read(packet, size);
        return tud_audio_write(packet, size) == size;
    }
    if (mic_frame_offset >= mic_frame_size || mic_frame_size != ms_size) {
        audio_stream_usb_read(mic_frame, ms_size);
        mic_frame_offset = 0;
        mic_frame_size = ms_size;
    }
    const bool ok = tud_audio_write(mic_frame + mic_frame_offset, size) == size;
    mic_frame_offset += size;
    return ok;
}

static void record_speaker_activity(uint8_t func_id, uint16_t received)
{
    if (func_id == USB_SPEAKER_FUNCTION && received != 0) {
        int16_t samples[AUDIO_SPEAKER_PACKET_BYTES / sizeof(int16_t)];
        const size_t bytes = tu_fifo_peek_n(tud_audio_n_get_ep_out_ff(func_id), samples, sizeof(samples));
        for (size_t i = 0; i < bytes / sizeof(samples[0]); i++) {
            if (samples[i] != 0) {
                atomic_store(&speaker_audio_at_ms, (uint32_t)(esp_timer_get_time() / 1000));
                break;
            }
        }
    }
}

#if TUSB_VERSION_NUMBER >= 1800
bool tud_audio_tx_done_isr(uint8_t rhport, uint16_t n_bytes_sent, uint8_t func_id,
                           uint8_t ep_in, uint8_t cur_alt_setting)
{
    (void)rhport;
    (void)n_bytes_sent;
    (void)func_id;
    (void)ep_in;
    (void)cur_alt_setting;
    return write_microphone_packet();
}

bool tud_audio_rx_done_isr(uint8_t rhport, uint16_t n_bytes_received, uint8_t func_id,
                           uint8_t ep_out, uint8_t cur_alt_setting)
{
    (void)rhport;
    (void)ep_out;
    (void)cur_alt_setting;
    record_speaker_activity(func_id, n_bytes_received);
    return true;
}
#else
bool tud_audio_tx_done_pre_load_cb(uint8_t rhport, uint8_t func_id,
                                  uint8_t ep_in, uint8_t alt)
{
    (void)rhport;
    (void)func_id;
    (void)ep_in;
    (void)alt;
    return write_microphone_packet();
}

bool tud_audio_rx_done_post_read_cb(uint8_t rhport, uint16_t received, uint8_t func_id,
                                   uint8_t ep_out, uint8_t alt)
{
    (void)rhport;
    (void)ep_out;
    (void)alt;
    record_speaker_activity(func_id, received);
    return true;
}
#endif

bool tud_audio_set_itf_cb(uint8_t rhport, const tusb_control_request_t *request)
{
    (void)rhport;
    if (request->wIndex == USB_MIC_INTERFACE) {
        const bool active = request->wValue == 1;
        reset_mic_frame();
        if (usb_microphone_source_ready(AUDIO_SOURCE_SPEAKER)) {
            tud_audio_n_clear_ep_out_ff(USB_SPEAKER_FUNCTION);
            speaker_mic_active = active;
        } else {
            audio_stream_usb(active);
        }
#if TUSB_VERSION_NUMBER >= 1800
        if (active) write_microphone_packet();
#endif
    }
    return true;
}

bool tud_audio_set_itf_close_EP_cb(uint8_t rhport, const tusb_control_request_t *request)
{
    (void)rhport;
    if (request->wIndex == USB_MIC_INTERFACE) {
        reset_mic_frame();
        speaker_mic_active = false;
        audio_stream_usb(false);
    }
    return true;
}

void tud_mount_cb(void)
{
#if CFG_TUD_HID
    sticks3_hid_reset();
#endif
}

void tud_resume_cb(void)
{
#if CFG_TUD_HID
    sticks3_hid_resume();
#endif
}

void tud_umount_cb(void)
{
#if CFG_TUD_HID
    sticks3_hid_reset();
#endif
    reset_mic_frame();
    speaker_mic_active = false;
    atomic_store(&speaker_audio_at_ms, 0);
    if (usb_microphone_rate()) audio_stream_set_connected(AUDIO_SOURCE_USB, false);
    audio_stream_usb(false);
    audio_stream_release(AUDIO_SOURCE_USB);
}

void tud_suspend_cb(bool remote_wakeup)
{
    (void)remote_wakeup;
    reset_mic_frame();
    if (usb_microphone_rate()) audio_stream_set_connected(AUDIO_SOURCE_USB, false);
    atomic_store(&speaker_audio_at_ms, 0);
    if (usb_microphone_source_ready(AUDIO_SOURCE_SPEAKER)) {
        tud_audio_n_clear_ep_out_ff(USB_SPEAKER_FUNCTION);
    }
    audio_stream_usb(false);
}
