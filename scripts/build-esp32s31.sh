#!/bin/sh
set -eu

project_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
exec docker run --rm \
    --mount "type=bind,src=$project_dir,dst=/project" -w /project \
    -u "$(id -u):$(id -g)" -e HOME=/tmp -e IDF_TARGET=esp32s31 \
    espressif/idf:v6.1.1 idf.py -B build/esp32s31 \
    -D SDKCONFIG=/project/build/esp32s31/sdkconfig \
    -D 'SDKCONFIG_DEFAULTS=sdkconfig.defaults;sdkconfig.esp32s31' \
    -D DEPENDENCIES_LOCK=/project/dependencies.esp32s31.lock build
