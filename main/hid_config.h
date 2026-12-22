#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

enum {
    HID_CONFIG_VERSION = 1,
    HID_CONFIG_MAX_COLLECTIONS = 4,
    HID_CONFIG_MAX_REPORTS = 8,
    HID_CONFIG_MAX_FIELDS = 20,
    HID_CONFIG_HEADER_BYTES = 4,
    HID_CONFIG_COLLECTION_BYTES = 4,
    HID_CONFIG_REPORT_BYTES = 4,
    HID_CONFIG_FIELD_BYTES = 8,
    HID_CONFIG_MAX_BYTES = HID_CONFIG_HEADER_BYTES +
        HID_CONFIG_MAX_COLLECTIONS * HID_CONFIG_COLLECTION_BYTES +
        HID_CONFIG_MAX_REPORTS * HID_CONFIG_REPORT_BYTES +
        HID_CONFIG_MAX_FIELDS * HID_CONFIG_FIELD_BYTES,
    HID_DESCRIPTOR_MAX_BYTES = 384,
    HID_REPORT_MAX_BYTES = 8,
    HID_DIR_INPUT = 0,
    HID_DIR_OUTPUT = 1,
    HID_FLAG_CONSTANT = 0x01,
    HID_FLAG_VARIABLE = 0x02,
    HID_FLAG_RELATIVE = 0x04,
};

typedef enum {
    HID_SEM_NONE = 0,
    HID_SEM_HOOK = 1,
    HID_SEM_MUTE = 2,
    HID_SEM_DROP = 3,
    HID_SEM_HANGUP = 4,
    HID_SEM_BUTTON1 = 5,
    HID_SEM_BUTTON2 = 6,
    HID_SEM_BUTTON3 = 7,
    HID_SEM_BUTTON4 = 8,
    HID_SEM_LED_RING = 16,
    HID_SEM_LED_OFF_HOOK = 17,
    HID_SEM_LED_MUTE = 18,
} hid_semantic_t;

typedef struct {
    uint16_t usage_page;
    uint16_t usage;
} hid_collection_def_t;

typedef struct {
    uint8_t collection_idx;
    uint8_t report_id;
    uint8_t direction;
    uint8_t bit_count;
} hid_report_def_t;

typedef struct {
    uint8_t report_idx;
    uint8_t bit_offset;
    uint8_t semantic;
    uint8_t flags;
    uint16_t usage_page;
    uint16_t usage;
} hid_field_def_t;

typedef struct {
    uint8_t collection_count;
    uint8_t report_count;
    uint8_t field_count;
    hid_collection_def_t collections[HID_CONFIG_MAX_COLLECTIONS];
    hid_report_def_t reports[HID_CONFIG_MAX_REPORTS];
    hid_field_def_t fields[HID_CONFIG_MAX_FIELDS];
} hid_config_t;

void hid_config_default(hid_config_t *cfg);
bool hid_config_equals(const hid_config_t *a, const hid_config_t *b);
bool hid_config_is_default(const hid_config_t *cfg);
bool hid_config_validate(const hid_config_t *cfg);
size_t hid_config_encode(const hid_config_t *cfg, uint8_t *out, size_t max_len);
bool hid_config_decode(hid_config_t *cfg, const uint8_t *data, size_t len);
size_t hid_config_build_descriptor(const hid_config_t *cfg, uint8_t *out, size_t max_len);
int hid_config_find_semantic(const hid_config_t *cfg, hid_semantic_t semantic);
int hid_config_find_report(const hid_config_t *cfg, uint8_t direction, uint8_t report_id);
bool hid_config_uses_report_ids(const hid_config_t *cfg);
uint8_t hid_config_primary_report_id(const hid_config_t *cfg);
bool hid_config_mute_is_absolute(const hid_config_t *cfg);
bool hid_config_hook_is_relative(const hid_config_t *cfg);
uint8_t hid_config_report_byte_len(const hid_report_def_t *report);
uint8_t hid_config_descriptor_tag(const uint8_t *desc, size_t len);
