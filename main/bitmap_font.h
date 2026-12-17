#pragma once

#include <stddef.h>
#include <stdint.h>

static inline uint16_t bitmap_font_u16(const uint8_t *bytes)
{
    return bytes[0] | ((uint16_t)bytes[1] << 8);
}

static inline const uint8_t *bitmap_font_find(const uint8_t *table, unsigned entries, unsigned stride,
                                              uint32_t codepoint)
{
    unsigned first = 0;
    while (first < entries) {
        const unsigned middle = first + (entries - first) / 2;
        const uint8_t *entry = table + middle * stride;
        const uint16_t code = bitmap_font_u16(entry);
        if (code == codepoint) return entry + 2;
        if (code < codepoint) first = middle + 1;
        else entries = middle;
    }
    return NULL;
}

static inline const uint8_t *bitmap_font_glyph(const uint8_t *font, uint32_t codepoint, unsigned *width)
{
    const unsigned narrow_count = bitmap_font_u16(font);
    const uint8_t *narrow = font + 4;
    const uint8_t *wide = narrow + narrow_count * 18;
    *width = 8;
    const uint8_t *glyph = bitmap_font_find(narrow, narrow_count, 18, codepoint);
    if (glyph) return glyph;
    glyph = bitmap_font_find(wide, bitmap_font_u16(font + 2), 34, codepoint);
    if (glyph) {
        *width = 16;
        return glyph;
    }
    return bitmap_font_find(narrow, narrow_count, 18, '?');
}

static inline uint32_t bitmap_font_next_codepoint(const char **text)
{
    const uint8_t *bytes = (const uint8_t *)*text;
    const uint8_t first = *bytes++;
    *text = (const char *)bytes;
    if (first < 0x80) return first;
    if (first < 0xc2 || first >= 0xf5) return '?';
    const unsigned count = first < 0xe0 ? 1 : first < 0xf0 ? 2 : 3;
    uint32_t codepoint = first & (0x7f >> (count + 1));
    for (unsigned i = 0; i < count; i++) {
        if ((bytes[i] & 0xc0) != 0x80) return '?';
        codepoint = (codepoint << 6) | (bytes[i] & 0x3f);
    }
    *text += count;
    return codepoint;
}
