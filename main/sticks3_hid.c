#include "sticks3_hid.h"

#include <stdatomic.h>
#include <string.h>

#include "device/usbd_pvt.h"
#ifdef MICBRIDGE_RP2040
#include "name_storage.h"
#else
#include "nvs.h"
#endif
#include "device_identity.h"
#include "tusb.h"
#include "telephony_hid.h"
#include "usb_microphone.h"

#ifndef MICBRIDGE_RP2040
static const char *const hid_config_key = "hid_cfg";
static nvs_handle_t settings;
#endif

static atomic_flag config_lock = ATOMIC_FLAG_INIT;
static hid_config_t requested_config;
static uint32_t requested_generation;
static uint32_t active_generation;
static uint8_t active_descriptor[HID_DESCRIPTOR_MAX_BYTES];
static uint16_t active_descriptor_len;
static uint8_t active_bcd_offset = 2;

static atomic_uchar requested_flags;
static atomic_uchar active_report_id = STICKS3_HID_REPORT_ID;
static atomic_uint active_semantics_mask;
static atomic_bool active_hook_relative;
static atomic_bool hook_active;
static atomic_uchar leds;
static atomic_uchar sent_call_action;

enum {
    REQ_FLAG_MUTE_ABSOLUTE = 1u << 0,
    REQ_FLAG_CUSTOM = 1u << 1,
};

#if CONFIG_IDF_TARGET_ESP32S31
enum { LED_REPORT_RECEIVED = 0x80 };

bool sticks3_hid_read_led_report(uint8_t *value)
{
    const uint8_t snapshot = atomic_load(&leds);
    if (!(snapshot & LED_REPORT_RECEIVED)) return false;
    *value = snapshot & ~LED_REPORT_RECEIVED;
    return true;
}
#endif

static void lock_config(void)
{
    while (atomic_flag_test_and_set_explicit(&config_lock, memory_order_acquire)) {}
}

static void unlock_config(void)
{
    atomic_flag_clear_explicit(&config_lock, memory_order_release);
}

static uint32_t semantics_mask(const hid_config_t *cfg)
{
    uint32_t mask = 0;
    for (uint8_t i = 0; i < cfg->field_count; i++) {
        const uint8_t sem = cfg->fields[i].semantic;
        if (sem > 0 && sem < 32) mask |= 1u << sem;
    }
    return mask;
}

static uint8_t compute_req_flags(const hid_config_t *cfg)
{
    return (hid_config_mute_is_absolute(cfg) ? REQ_FLAG_MUTE_ABSOLUTE : 0u) |
        (!hid_config_is_default(cfg) ? REQ_FLAG_CUSTOM : 0u);
}

static bool input_ready(void) { return tud_hid_ready(); }

static bool send_input(uint8_t report_id, const uint8_t *data, uint8_t len)
{
    return tud_hid_report(report_id, data, len);
}

static void call_action_sent(sticks3_hid_action_t action) { atomic_store(&sent_call_action, action); }

// The TinyUSB task owns the active descriptor and the input report state.
static telephony_hid_t input = {.ready = input_ready, .send = send_input, .sent = call_action_sent};

static void sync_hook_active(void) { atomic_store(&hook_active, input.hook_active); }

static void publish_active_config(const hid_config_t *cfg)
{
    telephony_hid_set_config(&input, cfg);
    sync_hook_active();
    active_descriptor_len = (uint16_t)hid_config_build_descriptor(&input.config, active_descriptor,
                                                                  sizeof(active_descriptor));
    active_bcd_offset = hid_config_is_default(&input.config) ? 2u :
        hid_config_descriptor_tag(active_descriptor, active_descriptor_len);
    atomic_store(&active_report_id, hid_config_primary_report_id(&input.config));
    atomic_store(&active_semantics_mask, semantics_mask(&input.config));
    atomic_store(&active_hook_relative, hid_config_hook_is_relative(&input.config));
}

void sticks3_hid_init(void)
{
    hid_config_t loaded;
    hid_config_default(&loaded);
#ifdef MICBRIDGE_RP2040
    uint8_t raw[HID_CONFIG_MAX_BYTES];
    const size_t len = pico_hid_config_load(raw, sizeof(raw));
    if (len > 0) {
        hid_config_t parsed;
        if (hid_config_decode(&parsed, raw, len)) loaded = parsed;
    }
#else
    ESP_ERROR_CHECK(nvs_open("micbridge", NVS_READWRITE, &settings));
    uint8_t raw[HID_CONFIG_MAX_BYTES];
    size_t len = sizeof(raw);
    const esp_err_t result = nvs_get_blob(settings, hid_config_key, raw, &len);
    if (result == ESP_OK) {
        hid_config_t parsed;
        if (hid_config_decode(&parsed, raw, len)) loaded = parsed;
    } else if (result != ESP_ERR_NVS_NOT_FOUND) {
        ESP_ERROR_CHECK_WITHOUT_ABORT(result);
    }
#endif
    lock_config();
    requested_config = loaded;
    requested_generation = 1;
    active_generation = 1;
    unlock_config();
    atomic_store(&requested_flags, compute_req_flags(&loaded));
    publish_active_config(&loaded);
}

bool sticks3_hid_config_pending(void)
{
    lock_config();
    const bool pending = requested_generation != active_generation;
    unlock_config();
    return pending;
}

void sticks3_hid_apply_config(void)
{
    hid_config_t next;
    lock_config();
    next = requested_config;
    active_generation = requested_generation;
    unlock_config();
    publish_active_config(&next);
}

bool sticks3_hid_is_custom(void)
{
    return (atomic_load(&requested_flags) & REQ_FLAG_CUSTOM) != 0;
}

size_t sticks3_hid_read_config(uint8_t *out, size_t max_len)
{
    hid_config_t snapshot;
    lock_config();
    snapshot = requested_config;
    unlock_config();
    return hid_config_encode(&snapshot, out, max_len);
}

bool sticks3_hid_write_config(const uint8_t *data, size_t len)
{
    hid_config_t next;
    const bool reset_default = len == 0 || (len == 1 && data && data[0] == 0);
    if (reset_default) {
        hid_config_default(&next);
    } else {
        if (!hid_config_decode(&next, data, len)) return false;
    }

    uint8_t encoded[HID_CONFIG_MAX_BYTES];
    const size_t encoded_len = hid_config_is_default(&next) ? 0 : hid_config_encode(&next, encoded, sizeof(encoded));
    if (!hid_config_is_default(&next) && encoded_len == 0) return false;

#ifdef MICBRIDGE_RP2040
    if (!pico_hid_config_store(encoded, encoded_len)) return false;
#else
    esp_err_t result;
    if (encoded_len == 0) {
        result = nvs_erase_key(settings, hid_config_key);
        if (result == ESP_ERR_NVS_NOT_FOUND) result = ESP_OK;
    } else {
        result = nvs_set_blob(settings, hid_config_key, encoded, encoded_len);
    }
    if (result == ESP_OK) result = nvs_commit(settings);
    ESP_ERROR_CHECK_WITHOUT_ABORT(result);
    if (result != ESP_OK) return false;
#endif

    bool changed = false;
    lock_config();
    if (!hid_config_equals(&requested_config, &next)) {
        requested_config = next;
        requested_generation++;
        changed = true;
    }
    unlock_config();
    atomic_store(&requested_flags, compute_req_flags(&next));
    if (changed) usb_microphone_schedule_profile();
    return true;
}

const uint8_t *sticks3_hid_report_descriptor(uint16_t *length)
{
    if (active_descriptor_len == 0) {
        hid_config_t def;
        hid_config_default(&def);
        publish_active_config(&def);
    }
    if (length) *length = active_descriptor_len;
    return active_descriptor;
}

uint8_t sticks3_hid_descriptor_bcd_offset(void)
{
    return active_bcd_offset;
}

void sticks3_hid_reset(void)
{
    atomic_store(&leds, 0);
    telephony_hid_reset(&input);
    sync_hook_active();
    atomic_store(&sent_call_action, STICKS3_HID_NO_ACTION);
}

uint8_t sticks3_hid_leds(void)
{
#if CONFIG_IDF_TARGET_ESP32S31
    return atomic_load(&leds) & ~LED_REPORT_RECEIVED;
#else
    return atomic_load(&leds);
#endif
}

void sticks3_hid_status(uint8_t value[STICKS3_HID_STATUS_SIZE])
{
    value[0] = 1;
    value[1] = (device_usb_mic_enabled() && tud_mounted() && !tud_suspended() ? 1u : 0u) |
        ((atomic_load(&requested_flags) & REQ_FLAG_MUTE_ABSOLUTE) ? 2u : 0u);
    value[2] = sticks3_hid_leds();
    value[3] = atomic_load(&active_report_id);
    value[4] = (uint8_t)DEVICE_USB_VENDOR_ID;
    value[5] = DEVICE_USB_VENDOR_ID >> 8;
    value[6] = (uint8_t)DEVICE_USB_PRODUCT_ID;
    value[7] = DEVICE_USB_PRODUCT_ID >> 8;
}

static uint8_t action_to_semantic(uint8_t action)
{
    switch (action) {
    case STICKS3_HID_TOGGLE_MUTE: return HID_SEM_MUTE;
    case STICKS3_HID_ANSWER: return HID_SEM_HOOK;
    case STICKS3_HID_ON_HOOK: return HID_SEM_HOOK;
    case STICKS3_HID_REJECT: return HID_SEM_DROP;
    case STICKS3_HID_HANGUP: return HID_SEM_HANGUP;
    case STICKS3_HID_BUTTON1: return HID_SEM_BUTTON1;
    case STICKS3_HID_BUTTON2: return HID_SEM_BUTTON2;
    case STICKS3_HID_BUTTON3: return HID_SEM_BUTTON3;
    case STICKS3_HID_BUTTON4: return HID_SEM_BUTTON4;
    default: return HID_SEM_NONE;
    }
}

bool sticks3_hid_control(uint8_t action)
{
    const uint8_t sem = action_to_semantic(action);
    if (sem == HID_SEM_NONE || !device_usb_mic_enabled() || !tud_mounted() || tud_suspended()) return false;
    if (!(atomic_load(&active_semantics_mask) & (1u << sem))) return false;
    const uint8_t state = sticks3_hid_leds();
    if (action == STICKS3_HID_ANSWER &&
        (!(state & STICKS3_HID_LED_RING) || (state & STICKS3_HID_LED_OFF_HOOK))) return false;
    if (action == STICKS3_HID_ON_HOOK && atomic_load(&active_hook_relative) &&
        !atomic_load(&hook_active) && !(state & STICKS3_HID_LED_OFF_HOOK)) return false;
    if (action == STICKS3_HID_REJECT &&
        !(state & (STICKS3_HID_LED_RING | STICKS3_HID_LED_OFF_HOOK))) return false;
    sticks3_hid_action((sticks3_hid_action_t)action);
    return true;
}

sticks3_hid_action_t sticks3_hid_take_sent_call_action(void)
{
    return atomic_exchange(&sent_call_action, STICKS3_HID_NO_ACTION);
}

static void queue_action(void *arg)
{
    if (!device_usb_mic_enabled() || !tud_mounted()) return;
    telephony_hid_action(&input, (sticks3_hid_action_t)(uintptr_t)arg);
    sync_hook_active();
}

void sticks3_hid_action(sticks3_hid_action_t action)
{
    usbd_defer_func(queue_action, (void *)(uintptr_t)action, false);
}

void sticks3_hid_resume(void)
{
    telephony_hid_service(&input);
    sync_hook_active();
}

uint16_t tud_hid_get_report_cb(uint8_t instance, uint8_t report_id, hid_report_type_t type,
                               uint8_t *buffer, uint16_t size)
{
    if (instance) return 0;
    if (type != HID_REPORT_TYPE_INPUT && type != HID_REPORT_TYPE_OUTPUT) return 0;
    return telephony_hid_get_report(&input, report_id, type == HID_REPORT_TYPE_OUTPUT, buffer, size);
}

void tud_hid_set_report_cb(uint8_t instance, uint8_t report_id, hid_report_type_t type,
                           const uint8_t *buffer, uint16_t size)
{
    if (instance || type != HID_REPORT_TYPE_OUTPUT || !buffer || size == 0) return;
    // TinyUSB passes the ID separately for SET_REPORT and in the buffer for interrupt OUT.
    if (!report_id && hid_config_uses_report_ids(&input.config)) {
        if (size < 2) return;
        report_id = *buffer++;
        size--;
    }
    if (!telephony_hid_output_report(&input, report_id, buffer, size)) return;
    sync_hook_active();
#if CONFIG_IDF_TARGET_ESP32S31
    atomic_store(&leds, input.leds | LED_REPORT_RECEIVED);
#else
    atomic_store(&leds, input.leds);
#endif
}

void tud_hid_report_complete_cb(uint8_t instance, const uint8_t *report, uint16_t size)
{
    (void)instance;
    (void)report;
    (void)size;
    telephony_hid_complete(&input);
    sync_hook_active();
}

void tud_hid_report_failed_cb(uint8_t instance, hid_report_type_t type, const uint8_t *report, uint16_t size)
{
    (void)instance;
    (void)report;
    (void)size;
    if (type != HID_REPORT_TYPE_INPUT) return;
    telephony_hid_failed(&input);
    sync_hook_active();
}
