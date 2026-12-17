#pragma once

#include <stdbool.h>
#include <stdint.h>

typedef struct {
    uint32_t released_at;
    bool pending;
} playback_click_t;

typedef enum { PLAYBACK_CLICK_NONE, PLAYBACK_CLICK_SINGLE, PLAYBACK_CLICK_DOUBLE } playback_click_event_t;

static inline playback_click_event_t playback_click_update(playback_click_t *click, bool released,
                                                            bool allow_double, uint32_t now)
{
    enum { DOUBLE_CLICK_MS = 280 };
    if (!allow_double) {
        click->pending = false;
        return released ? PLAYBACK_CLICK_SINGLE : PLAYBACK_CLICK_NONE;
    }

    const bool single = click->pending && now - click->released_at >= DOUBLE_CLICK_MS;
    if (single) click->pending = false;
    if (released) {
        if (click->pending) {
            click->pending = false;
            return PLAYBACK_CLICK_DOUBLE;
        }
        click->pending = true;
        click->released_at = now;
    }
    return single ? PLAYBACK_CLICK_SINGLE : PLAYBACK_CLICK_NONE;
}
