#!/bin/sh
set -eu

project_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
exec docker run --rm \
    --mount "type=bind,src=$project_dir,dst=/project" -w /project \
    -u "$(id -u):$(id -g)" -e HOME=/tmp -e IDF_TARGET=esp32 \
    espressif/idf:v5.5.1 idf.py -B build/esp32 \
    -D SDKCONFIG=/project/build/esp32/sdkconfig \
    -D SDKCONFIG_DEFAULTS=sdkconfig.esp32 \
    -D DEPENDENCIES_LOCK=/project/dependencies.esp32.lock build
