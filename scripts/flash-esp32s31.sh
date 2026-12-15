#!/bin/sh
set -eu

project_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
port=${1:-/dev/cu.wchusbserial5D640155171}
cd "$project_dir/build/esp32s31"
exec "$project_dir/.venv/bin/python" -m esptool \
    --chip esp32s31 --port "$port" --baud 460800 \
    write-flash @flash_args
