#include "hid_config.h"

#include <string.h>

static void write_u16_le(uint8_t *dst, uint16_t v)
{
    dst[0] = (uint8_t)(v & 0xffu);
    dst[1] = (uint8_t)(v >> 8);
}

static uint16_t read_u16_le(const uint8_t *src)
{
    return (uint16_t)src[0] | ((uint16_t)src[1] << 8);
}

static bool valid_input_semantic(uint8_t sem)
{
    return sem == HID_SEM_NONE || (sem >= HID_SEM_HOOK && sem <= HID_SEM_BUTTON4);
}

static bool valid_output_semantic(uint8_t sem)
{
    return sem == HID_SEM_NONE || (sem >= HID_SEM_LED_RING && sem <= HID_SEM_LED_MUTE);
}

void hid_config_default(hid_config_t *cfg)
{
    memset(cfg, 0, sizeof(*cfg));
    cfg->collection_count = 1;
    cfg->collections[0] = (hid_collection_def_t){.usage_page = 0x0b, .usage = 0x01};
    cfg->report_count = 2;
    cfg->reports[0] = (hid_report_def_t){.collection_idx = 0, .report_id = 3, .direction = HID_DIR_INPUT, .bit_count = 3};
    cfg->reports[1] = (hid_report_def_t){.collection_idx = 0, .report_id = 3, .direction = HID_DIR_OUTPUT, .bit_count = 3};
    cfg->field_count = 6;
    cfg->fields[0] = (hid_field_def_t){.report_idx = 0, .bit_offset = 0, .semantic = HID_SEM_HOOK, .flags = 0x02, .usage_page = 0x0b, .usage = 0x20};
    cfg->fields[1] = (hid_field_def_t){.report_idx = 0, .bit_offset = 1, .semantic = HID_SEM_MUTE, .flags = 0x06, .usage_page = 0x0b, .usage = 0x2f};
    cfg->fields[2] = (hid_field_def_t){.report_idx = 0, .bit_offset = 2, .semantic = HID_SEM_DROP, .flags = 0x02, .usage_page = 0x0b, .usage = 0x26};
    cfg->fields[3] = (hid_field_def_t){.report_idx = 1, .bit_offset = 0, .semantic = HID_SEM_LED_RING, .flags = 0x02, .usage_page = 0x08, .usage = 0x18};
    cfg->fields[4] = (hid_field_def_t){.report_idx = 1, .bit_offset = 1, .semantic = HID_SEM_LED_OFF_HOOK, .flags = 0x02, .usage_page = 0x08, .usage = 0x17};
    cfg->fields[5] = (hid_field_def_t){.report_idx = 1, .bit_offset = 2, .semantic = HID_SEM_LED_MUTE, .flags = 0x02, .usage_page = 0x08, .usage = 0x09};
}

bool hid_config_equals(const hid_config_t *a, const hid_config_t *b)
{
    if (a->collection_count != b->collection_count ||
        a->report_count != b->report_count ||
        a->field_count != b->field_count) return false;
    for (uint8_t i = 0; i < a->collection_count; i++) {
        if (a->collections[i].usage_page != b->collections[i].usage_page ||
            a->collections[i].usage != b->collections[i].usage) return false;
    }
    for (uint8_t i = 0; i < a->report_count; i++) {
        if (a->reports[i].collection_idx != b->reports[i].collection_idx ||
            a->reports[i].report_id != b->reports[i].report_id ||
            a->reports[i].direction != b->reports[i].direction ||
            a->reports[i].bit_count != b->reports[i].bit_count) return false;
    }
    for (uint8_t i = 0; i < a->field_count; i++) {
        if (a->fields[i].report_idx != b->fields[i].report_idx ||
            a->fields[i].bit_offset != b->fields[i].bit_offset ||
            a->fields[i].semantic != b->fields[i].semantic ||
            a->fields[i].flags != b->fields[i].flags ||
            a->fields[i].usage_page != b->fields[i].usage_page ||
            a->fields[i].usage != b->fields[i].usage) return false;
    }
    return true;
}

bool hid_config_is_default(const hid_config_t *cfg)
{
    hid_config_t def;
    hid_config_default(&def);
    return hid_config_equals(cfg, &def);
}

uint8_t hid_config_report_byte_len(const hid_report_def_t *report)
{
    return (uint8_t)((report->bit_count + 7u) / 8u);
}

bool hid_config_validate(const hid_config_t *cfg)
{
    if (!cfg) return false;
    if (cfg->collection_count == 0 || cfg->collection_count > HID_CONFIG_MAX_COLLECTIONS) return false;
    if (cfg->report_count == 0 || cfg->report_count > HID_CONFIG_MAX_REPORTS) return false;
    if (cfg->field_count == 0 || cfg->field_count > HID_CONFIG_MAX_FIELDS) return false;

    for (uint8_t i = 0; i < cfg->collection_count; i++) {
        if (cfg->collections[i].usage_page == 0 || cfg->collections[i].usage == 0) return false;
    }

    const bool numbered = cfg->reports[0].report_id != 0;
    for (uint8_t i = 0; i < cfg->report_count; i++) {
        const hid_report_def_t *r = &cfg->reports[i];
        if (r->collection_idx >= cfg->collection_count) return false;
        if (r->direction > HID_DIR_OUTPUT) return false;
        if ((r->report_id != 0) != numbered) return false;
        const uint8_t max_bits = numbered ? 56u : 64u;
        if (r->bit_count == 0 || r->bit_count > max_bits) return false;
        for (uint8_t j = 0; j < i; j++) {
            if (cfg->reports[j].direction == r->direction && cfg->reports[j].report_id == r->report_id) {
                return false;
            }
        }
    }

    uint32_t semantic_seen = 0;
    int last_bit[HID_CONFIG_MAX_REPORTS];
    for (uint8_t i = 0; i < cfg->report_count; i++) last_bit[i] = -1;

    for (uint8_t i = 0; i < cfg->field_count; i++) {
        const hid_field_def_t *f = &cfg->fields[i];
        if (f->report_idx >= cfg->report_count) return false;
        const hid_report_def_t *r = &cfg->reports[f->report_idx];
        if (f->bit_offset >= r->bit_count) return false;
        if ((int)f->bit_offset <= last_bit[f->report_idx]) return false;
        last_bit[f->report_idx] = (int)f->bit_offset;
        if (f->usage_page == 0 || f->usage == 0) return false;
        if (f->flags & HID_FLAG_CONSTANT) return false;
        if (r->direction == HID_DIR_INPUT ? !valid_input_semantic(f->semantic) : !valid_output_semantic(f->semantic)) {
            return false;
        }
        if (f->semantic != HID_SEM_NONE) {
            if (f->semantic >= 32) return false;
            const uint32_t mask = 1u << f->semantic;
            if (semantic_seen & mask) return false;
            semantic_seen |= mask;
        }
    }

    uint8_t scratch[HID_DESCRIPTOR_MAX_BYTES];
    return hid_config_build_descriptor(cfg, scratch, sizeof(scratch)) > 0;
}

size_t hid_config_encode(const hid_config_t *cfg, uint8_t *out, size_t max_len)
{
    if (!hid_config_validate(cfg)) return 0;
    const size_t total = HID_CONFIG_HEADER_BYTES +
        (size_t)cfg->collection_count * HID_CONFIG_COLLECTION_BYTES +
        (size_t)cfg->report_count * HID_CONFIG_REPORT_BYTES +
        (size_t)cfg->field_count * HID_CONFIG_FIELD_BYTES;
    if (!out || total > max_len) return 0;

    uint8_t *p = out;
    *p++ = HID_CONFIG_VERSION;
    *p++ = cfg->collection_count;
    *p++ = cfg->report_count;
    *p++ = cfg->field_count;
    for (uint8_t i = 0; i < cfg->collection_count; i++) {
        write_u16_le(p, cfg->collections[i].usage_page);
        write_u16_le(p + 2, cfg->collections[i].usage);
        p += 4;
    }
    for (uint8_t i = 0; i < cfg->report_count; i++) {
        *p++ = cfg->reports[i].collection_idx;
        *p++ = cfg->reports[i].report_id;
        *p++ = cfg->reports[i].direction;
        *p++ = cfg->reports[i].bit_count;
    }
    for (uint8_t i = 0; i < cfg->field_count; i++) {
        *p++ = cfg->fields[i].report_idx;
        *p++ = cfg->fields[i].bit_offset;
        *p++ = cfg->fields[i].semantic;
        *p++ = cfg->fields[i].flags;
        write_u16_le(p, cfg->fields[i].usage_page);
        write_u16_le(p + 2, cfg->fields[i].usage);
        p += 4;
    }
    return total;
}

bool hid_config_decode(hid_config_t *cfg, const uint8_t *data, size_t len)
{
    if (!cfg || !data || len < HID_CONFIG_HEADER_BYTES || data[0] != HID_CONFIG_VERSION) return false;
    const uint8_t cc = data[1];
    const uint8_t rc = data[2];
    const uint8_t fc = data[3];
    if (cc == 0 || cc > HID_CONFIG_MAX_COLLECTIONS ||
        rc == 0 || rc > HID_CONFIG_MAX_REPORTS ||
        fc == 0 || fc > HID_CONFIG_MAX_FIELDS) return false;
    const size_t expected = HID_CONFIG_HEADER_BYTES +
        (size_t)cc * HID_CONFIG_COLLECTION_BYTES +
        (size_t)rc * HID_CONFIG_REPORT_BYTES +
        (size_t)fc * HID_CONFIG_FIELD_BYTES;
    if (len != expected) return false;

    hid_config_t parsed = {0};
    parsed.collection_count = cc;
    parsed.report_count = rc;
    parsed.field_count = fc;
    const uint8_t *p = data + HID_CONFIG_HEADER_BYTES;
    for (uint8_t i = 0; i < cc; i++) {
        parsed.collections[i].usage_page = read_u16_le(p);
        parsed.collections[i].usage = read_u16_le(p + 2);
        p += 4;
    }
    for (uint8_t i = 0; i < rc; i++) {
        parsed.reports[i].collection_idx = *p++;
        parsed.reports[i].report_id = *p++;
        parsed.reports[i].direction = *p++;
        parsed.reports[i].bit_count = *p++;
    }
    for (uint8_t i = 0; i < fc; i++) {
        parsed.fields[i].report_idx = *p++;
        parsed.fields[i].bit_offset = *p++;
        parsed.fields[i].semantic = *p++;
        parsed.fields[i].flags = *p++;
        parsed.fields[i].usage_page = read_u16_le(p);
        parsed.fields[i].usage = read_u16_le(p + 2);
        p += 4;
    }
    if (!hid_config_validate(&parsed)) return false;
    *cfg = parsed;
    return true;
}

typedef struct {
    uint8_t *buf;
    size_t pos;
    size_t cap;
    bool overflow;
} desc_writer_t;

static void emit_byte(desc_writer_t *w, uint8_t b)
{
    if (w->pos < w->cap) w->buf[w->pos++] = b;
    else w->overflow = true;
}

static void emit_item_u8(desc_writer_t *w, uint8_t tag, uint8_t val)
{
    emit_byte(w, tag);
    emit_byte(w, val);
}

static void emit_usage_page(desc_writer_t *w, uint16_t page)
{
    if (page <= 0xffu) {
        emit_item_u8(w, 0x05, (uint8_t)page);
    } else {
        emit_byte(w, 0x06);
        emit_byte(w, (uint8_t)(page & 0xffu));
        emit_byte(w, (uint8_t)(page >> 8));
    }
}

static void emit_usage(desc_writer_t *w, uint16_t usage)
{
    if (usage <= 0xffu) {
        emit_item_u8(w, 0x09, (uint8_t)usage);
    } else {
        emit_byte(w, 0x0a);
        emit_byte(w, (uint8_t)(usage & 0xffu));
        emit_byte(w, (uint8_t)(usage >> 8));
    }
}

size_t hid_config_build_descriptor(const hid_config_t *cfg, uint8_t *out, size_t max_len)
{
    if (!cfg || !out || max_len == 0) return 0;
    desc_writer_t w = {.buf = out, .pos = 0, .cap = max_len, .overflow = false};
    bool globals_emitted = false;
    int current_report_id = -1;
    int current_count = -1;
    uint32_t current_usage_page = 0xffffffffu;

    for (uint8_t c = 0; c < cfg->collection_count; c++) {
        const hid_collection_def_t *col = &cfg->collections[c];
        emit_usage_page(&w, col->usage_page);
        current_usage_page = col->usage_page;
        emit_usage(&w, col->usage);
        emit_item_u8(&w, 0xa1, 0x01); // Collection (Application)

        for (uint8_t r = 0; r < cfg->report_count; r++) {
            const hid_report_def_t *rep = &cfg->reports[r];
            if (rep->collection_idx != c) continue;
            if (rep->report_id != 0 && (int)rep->report_id != current_report_id) {
                emit_item_u8(&w, 0x85, rep->report_id);
                current_report_id = rep->report_id;
            }
            if (!globals_emitted) {
                emit_item_u8(&w, 0x15, 0x00); // Logical Minimum (0)
                emit_item_u8(&w, 0x25, 0x01); // Logical Maximum (1)
                emit_item_u8(&w, 0x75, 0x01); // Report Size (1)
                globals_emitted = true;
            }
            const uint8_t main_tag = rep->direction == HID_DIR_INPUT ? 0x81 : 0x91;

            // Gather field indices belonging to report r (validated to be strictly ascending by bit_offset).
            uint8_t rf[HID_CONFIG_MAX_FIELDS];
            uint8_t rf_count = 0;
            for (uint8_t i = 0; i < cfg->field_count; i++) {
                if (cfg->fields[i].report_idx == r) rf[rf_count++] = i;
            }

            uint8_t cursor = 0;
            uint8_t idx = 0;
            while (idx < rf_count) {
                const hid_field_def_t *first = &cfg->fields[rf[idx]];
                if (first->bit_offset > cursor) {
                    const uint8_t gap = (uint8_t)(first->bit_offset - cursor);
                    if (current_count != (int)gap) {
                        emit_item_u8(&w, 0x95, gap);
                        current_count = gap;
                    }
                    emit_item_u8(&w, main_tag, HID_FLAG_CONSTANT);
                    cursor = first->bit_offset;
                }
                // Group contiguous bits sharing the same usage_page and flags.
                uint8_t run = 1;
                while ((uint8_t)(idx + run) < rf_count) {
                    const hid_field_def_t *next = &cfg->fields[rf[idx + run]];
                    if (next->bit_offset != (uint8_t)(cursor + run) ||
                        next->usage_page != first->usage_page ||
                        next->flags != first->flags) break;
                    run++;
                }
                if (current_usage_page != first->usage_page) {
                    emit_usage_page(&w, first->usage_page);
                    current_usage_page = first->usage_page;
                }
                if (run == 1) {
                    if (current_count != 1) {
                        emit_item_u8(&w, 0x95, 1);
                        current_count = 1;
                    }
                    emit_usage(&w, first->usage);
                } else {
                    for (uint8_t k = 0; k < run; k++) {
                        emit_usage(&w, cfg->fields[rf[idx + k]].usage);
                    }
                    if (current_count != (int)run) {
                        emit_item_u8(&w, 0x95, run);
                        current_count = run;
                    }
                }
                emit_item_u8(&w, main_tag, first->flags);
                cursor = (uint8_t)(cursor + run);
                idx = (uint8_t)(idx + run);
            }

            const uint8_t padded_bits = (uint8_t)(((rep->bit_count + 7u) / 8u) * 8u);
            if (padded_bits > cursor) {
                const uint8_t pad = (uint8_t)(padded_bits - cursor);
                if (current_count != (int)pad) {
                    emit_item_u8(&w, 0x95, pad);
                    current_count = pad;
                }
                emit_item_u8(&w, main_tag, HID_FLAG_CONSTANT);
            }
        }
        emit_byte(&w, 0xc0); // End Collection
    }
    return w.overflow ? 0 : w.pos;
}

int hid_config_find_semantic(const hid_config_t *cfg, hid_semantic_t semantic)
{
    for (uint8_t i = 0; i < cfg->field_count; i++) {
        if (cfg->fields[i].semantic == (uint8_t)semantic) return (int)i;
    }
    return -1;
}

int hid_config_find_report(const hid_config_t *cfg, uint8_t direction, uint8_t report_id)
{
    for (uint8_t i = 0; i < cfg->report_count; i++) {
        if (cfg->reports[i].direction == direction && cfg->reports[i].report_id == report_id) {
            return (int)i;
        }
    }
    return -1;
}

bool hid_config_uses_report_ids(const hid_config_t *cfg)
{
    return cfg->report_count > 0 && cfg->reports[0].report_id != 0;
}

uint8_t hid_config_primary_report_id(const hid_config_t *cfg)
{
    for (uint8_t i = 0; i < cfg->report_count; i++) {
        if (cfg->reports[i].direction == HID_DIR_INPUT) return cfg->reports[i].report_id;
    }
    return cfg->report_count > 0 ? cfg->reports[0].report_id : 0;
}

bool hid_config_mute_is_absolute(const hid_config_t *cfg)
{
    const int idx = hid_config_find_semantic(cfg, HID_SEM_MUTE);
    return idx >= 0 && (cfg->fields[idx].flags & HID_FLAG_RELATIVE) == 0;
}

bool hid_config_hook_is_relative(const hid_config_t *cfg)
{
    const int idx = hid_config_find_semantic(cfg, HID_SEM_HOOK);
    return idx >= 0 && (cfg->fields[idx].flags & HID_FLAG_RELATIVE) != 0;
}

uint8_t hid_config_descriptor_tag(const uint8_t *desc, size_t len)
{
    uint32_t hash = UINT32_C(2166136261);
    for (size_t i = 0; i < len; i++) {
        hash = (hash ^ desc[i]) * UINT32_C(16777619);
    }
    // Map into 0x03..0xfe so 0x02 remains reserved for the default Telephony descriptor.
    return (uint8_t)(3u + (hash % 252u));
}
