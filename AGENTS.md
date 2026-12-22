# Project Conventions

- Build the CLI via `sh scripts/build-cli.sh` (or `sh scripts/build-cli.sh windows`) so output always goes to `build/micbridge` (or `build/micbridge.exe`). Do not emit CLI binaries into `cli/` or `/tmp/`.
- Keep firmware, CLI, and release build outputs under `build/` (matching `scripts/build-cli.sh`, `scripts/flash.sh`, and `scripts/package-firmware.py`).
