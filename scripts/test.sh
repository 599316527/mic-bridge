#!/bin/sh
set -eu
project_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
docker run --rm --mount "type=bind,src=$project_dir,dst=/project" -w /project \
    espressif/idf:v5.5.1 sh -c \
    'cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -DESP_PLATFORM -Itests/hid_stubs -Imain main/sticks3_hid.c tests/hid_test.c -o /tmp/hid-test && /tmp/hid-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/device_pairing.c tests/device_pairing_test.c -o /tmp/device-pairing-test && /tmp/device-pairing-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/stream_core.c tests/stream_core_test.c -o /tmp/stream-core-test && /tmp/stream-core-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/stream_core.c main/offline_audio.c tests/offline_audio_test.c -o /tmp/offline-audio-test && /tmp/offline-audio-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/stream_core.c main/offline_sdcard.c tests/offline_sdcard_test.c -o /tmp/offline-sdcard-test && /tmp/offline-sdcard-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/stream_core.c main/stream_opus.c tests/stream_opus_test.c -o /tmp/stream-opus-test && /tmp/stream-opus-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/sticks3_screen.c tests/sticks3_screen_test.c -lm -o /tmp/sticks3-screen-test && /tmp/sticks3-screen-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/s31_screen.c tests/s31_screen_test.c -o /tmp/s31-screen-test && /tmp/s31-screen-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/stream_core.c main/bt_mic_buffer.c tests/bt_mic_buffer_test.c -o /tmp/bt-mic-buffer-test && /tmp/bt-mic-buffer-test &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -Imain main/sticks3_controls.c tests/sticks3_controls_test.c -o /tmp/sticks3-controls-test && /tmp/sticks3-controls-test &&
     touch /tmp/sdkconfig.h &&
     cc -std=c11 -Wall -Wextra -Werror -fsanitize=address,undefined -DESP_PLATFORM -DCONFIG_MICBRIDGE_STICKS3=1 -I/tmp -I"$IDF_PATH/components/esp_common/include" -Imain main/sticks3_menu.c main/stream_core.c tests/sticks3_menu_test.c -o /tmp/sticks3-menu-test && /tmp/sticks3-menu-test'
docker run --rm --mount "type=bind,src=$project_dir/web,dst=/web" -w /web \
    -u "$(id -u):$(id -g)" -e BUN_INSTALL_CACHE_DIR=/tmp/bun \
    oven/bun:1.3.5 sh -c 'bun install --frozen-lockfile && bun test'
