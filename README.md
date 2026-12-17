# MicBridge · USB Audio Bridge

MicBridge is an open-source hardware audio bridge that appears as a USB or
Bluetooth microphone to a phone or computer. It feeds dumped audio into a
recording app for replay tests, avoiding the voices and room noise a phone can
pick up when recording from computer speakers. Flash a supported board and use
the web app to stream audio to MicBridge.

| Board | Control connection | Microphone output |
| --- | --- | --- |
| Classic ESP32 DevKit (4 MB Flash) | Bluetooth LE | Bluetooth HFP, 16 kHz mSBC or 8 kHz CVSD, mono |
| YD-ESP32-S3, Maple ESP32-S31 Alef, or M5Stack StickS3 | USB or Bluetooth LE | 16, 24, 32, or 48 kHz, mono or stereo. Defaults to 48 kHz stereo over USB and 16 kHz mono over Bluetooth |
| RP2040 | USB | 16, 24, 32, or 48 kHz, mono or stereo. Defaults to 16 kHz stereo |

### YD-ESP32-S3 hardware

Bluetooth uses `MicBridge-XXXX` and USB
audio uses `BridgeMic-XXXX`. Both names end in the last four characters of the
device's USB serial number, in uppercase hexadecimal.

- 16 MB Quad SPI Flash, 8 MB Octal PSRAM.
- UART0 console at 115200 baud through the COM Type-C port.
- USB Audio Class 2 microphone and PCM16 transfer at the configured rate and channel count.
- A 4 MB PSRAM ring buffer. Playback advances
  independently of whether the computer is capturing the USB microphone.
- No router credentials, network authentication, or additional modules are needed.
- Startup logs show the ESP-IDF version and detected memory sizes.
- PSRAM is tested during startup. In streaming mode, the GPIO48 RGB LED is off
  when disconnected or stopped, dim green when connected or paused, and pulses
  green while streaming. Losing the connection during a stream makes it pulse red.

Connect the native USB data port to use `BridgeMic-XXXX` on macOS.
Playback uses a 1 ms device clock independent of USB
capture. USB audio reaches the computer while its host polls the microphone;
opening, stopping, or closing the recording application no longer changes the
device playback timeline. A delivery underrun pauses playback and shows a
warning; playback resumes automatically after the selected duration of audio load.

The ESP32-S3 starts in Bluetooth/USB streaming mode. With the board running,
hold **BOOT** for one second to switch to USB speaker mode. The RGB LED
flashes purple three times, then stays dim purple and pulses when speaker
audio is present. After USB reconnects, select
**BridgeIn-XXXX** as the computer's audio output and **BridgeMic-XXXX** as
the recording input. The board routes the speaker audio into the microphone at
48 kHz mono. Hold **BOOT** again to return to Bluetooth/USB streaming.
With the web app connected over Bluetooth or USB, tap **BOOT** to start, pause,
or resume streaming the current track. The RGB LED turns white for one second.

### Maple ESP32-S31 Alef hardware

- ESP32-S31-WROOM-3 module with 16 MB Quad SPI Flash and 16 MB Octal SPI PSRAM.
- UART0 console at 115200 baud and CH343P automatic download circuit on the **UART** Type-C port.
- USB 2.0 High-Speed OTG on the **HOST** Type-C port exposing `BridgeMic-XXXX` (and `BridgeIn-XXXX` in speaker mode) plus the WebUSB control interface.
- Dual-mode Bluedroid stack supports USB and BLE control with **USB microphone** (default), **Bluetooth microphone** (Classic Bluetooth HFP), or both outputs enabled.
- The GPIO60 RGB LED breathes green during streaming and offline playback and stays dim green at other times. Tap **BOOT** on GPIO61 to start or pause playback. Hold it for 1 second to toggle USB speaker loopback when the USB microphone is enabled.

### Classic ESP32 DevKit

Use an original ESP32 board such as an ESP32-WROOM-32 DevKit with 4 MB Flash.
Its USB-to-UART port supplies power and provides firmware flashing and logs.
The firmware runs without PSRAM and uses a 48 KiB streaming buffer.

1. On the recording device, pair **BridgeMic-XXXX** in the system Bluetooth
   settings and select it as the recording app's microphone.
2. In MicBridge, choose **Connect via Bluetooth** and select **MicBridge-XXXX**.
   The BLE connection carries the audio and controls while the HFP microphone
   sends audio to the recording app. Start with 16 kHz mono and select **Opus**
   in the streaming controls. PCM can underrun when BLE and HFP share the
   original ESP32's Bluetooth radio. In the CLI, use `micbridge stream --compress`.
3. Open the recording input, then start the MicBridge stream. HFP negotiates
   16 kHz or 8 kHz mono with the recording device.

For offline audio, upload through BLE, disconnect the MicBridge client, then
press **BOOT** to start or pause playback over HFP.

## Use with a USB microphone

1. Connect the board's USB data port to the computer running the recording
   application. On YD-ESP32-S3, use the COM port for flashing and logs.
2. Build the project, run `sh scripts/serve.sh`, and open
   **http://localhost:18765** in desktop Chrome or Edge. To flash the board,
   follow the instructions for [Pico](#build-and-flash-rp2040) or
   [StickS3](#build-and-flash-m5stack-sticks3), or use **Flash firmware** on
   the home screen for YD-ESP32-S3.
3. Choose **Connect via USB** if the browser and recording app are on the same computer.
   Use a data cable on the board's **USB** port. The browser sends audio and the
   recording app receives it through the same cable. On ESP32-S3, choose
   **Connect via Bluetooth** and select **MicBridge-XXXX** when the browser is on a separate device. Use the device
   button in the banner to reconnect or edit the microphone sample rate and channel count.
   The board saves both settings separately for USB and Bluetooth. The microphone briefly
   reconnects when either setting changes.
4. Add local audio files and drag the handles to reorder them. The first track
   preloads automatically. Use the settings menu to turn on playlist looping.
5. Select **BridgeMic-XXXX** with the matching suffix in the recording application.
6. Click the stream icon once 1 second is loaded, or once the whole track is
   loaded if it is shorter. While waiting to start, the page keeps preloading
   until the entire track is loaded or the device buffer is full. Tracks play in
   order in the selected microphone format, with
   pause and resume controls, whether or not the computer opens the USB microphone.
   USB audio reaches the computer while its host requests microphone packets.
   Keep the page open and the computer awake. Stop returns playback to the start of the list.

The ESP32-S3 uses a custom GATT service. Pairing through the OS Bluetooth speaker
settings is unnecessary. The page requires localhost or HTTPS and either WebUSB
or Web Bluetooth. The firmware accepts one playback session at a time.
The USB input stays silent outside playback. The audio ring buffer uses 4 MB of
PSRAM on ESP32-S3 and 212,992 bytes of RAM on RP2040 (about 1.11 seconds at 48 kHz stereo).
Files larger than the ring are supported by continuous flow control. PCM16 requires
two bytes per channel per sample. The browser converts files to the configured
sample rate and channel count.
The Mac keeps its existing network; firmware does not enable Wi-Fi.

## HID microphone controls

ESP32-S3, StickS3, ESP32-S31, and RP2040/Pico expose USB Telephony HID through
their native USB data port. Classic ESP32 and ESP32-S31 also expose Classic
Bluetooth Telephony HID alongside their HFP Bluetooth microphone. Pair
**BridgeMic-XXXX** with the phone or computer running the calling app; HID and
HFP connect to the same host.

Use the streaming page's **HID control** panel or the CLI to send Mute, Answer,
and Reject. Classic ESP32 accepts controls over BLE, RP2040/Pico over USB, and
ESP32-S3, StickS3 and ESP32-S31 over USB or BLE. The selector beneath the
**HID control** title lists each device and its HID links. ESP32-S31 has separate
**USB HID** and **Bluetooth HID** entries. The panel defaults to the first
available entry and sends call controls to the selected device and link.
If a selected link disconnects, the panel uses the other available link on that
device. The ESP32-S31 display follows its active HID link.

The panel below Streaming Targets shows a flat conference speakerphone with a
perforated grille, a triangular control panel, and three clickable buttons.
Drag the model to rotate it and scroll to zoom. The microphone glows green when
unmuted and red when muted. Incoming calls animate the light rings and illuminate
Answer and Reject; the Answer light stays on while the host reports Off-Hook.
Each button plays a different sound. Host output reports determine the displayed
state, so sending Answer does not immediately mark a call as connected.
The calling app must support Telephony HID over the selected transport and send its LED output reports.

```sh
micbridge connect usb <usb-serial>   # or connect bt <device-id>
micbridge hid status
micbridge hid status --watch --json
micbridge hid mute                 # toggle microphone mute
micbridge hid answer               # incoming calls only
micbridge hid reject               # incoming calls only
```

Use `--serial <device-id>` to target a particular connected board. The firmware
keeps its existing VID/PID: ESP32-S3 and ESP32-S31 `303A:4001`, StickS3 `303A:8456`,
RP2040/Pico `CAFE:4030`.
HID report ID remains **3**. Input bits 0/1/2 are Hook Switch, Phone Mute,
and Drop; output bits 0/1/2 are Ring, Off-Hook, and Mute. Relative/absolute
mute behavior over USB continues to use the existing StickS3 implementation.
Bluetooth HID uses relative mute reports.
Classic ESP32 and ESP32-S31 also publish a primary Bluetooth Device Identification
record with USB vendor ID source, VID `303A`, and PID `4001`, so host HID APIs can
read their IDs. Hosts may cache the earlier identity; remove and pair the board
again after upgrading from firmware that omitted this record.

The control transport reads eight bytes through vendor request `0x50` on the
existing USB data interface or BLE characteristic
`83b90013-0c40-4b33-ae46-8a7b612bed12`: version `1`, flags (bit 0 selected HID
connection ready; bit 1 absolute mute mode), host LED bits, report ID `3`,
then little-endian board VID and PID. Writing one byte (`1` Mute, `2` Answer, `3`
Reject) queues the HID action. USB and Bluetooth keep separate report state;
disconnecting either connection clears its host LEDs and pending actions.

ESP32-S31 additionally exposes USB request `0x51` and BLE characteristic
`83b90014-0c40-4b33-ae46-8a7b612bed12`. The read starts with a ready-link mask
(USB `1`, Bluetooth `2`) and the active link (`0`, `1`, or `2`), followed by
the eight-byte HID status. A one-byte write selects a connected link. A two-byte
write contains the target link and action. If the target
is no longer active, the command fails.

## Offline playback

Open the **Offline** tab and connect your device. Choose playlist files or add
files for this download only, then select the output sample rate and channel count.
Turn on **Compress** to store lossy Opus at 32 kbps for mono or 64 kbps for
stereo. Compression requires firmware v0.2.14 or newer and
a browser with WebCodecs Opus encoding support. Leave it off for PCM16 replay.
Use **Append** to keep existing audio. Turn it off to replace all saved audio.
If only part of the last file fits, MicBridge saves that part.
Replacing stored audio requires firmware v0.2.13 or newer.

After disconnecting the web app or CLI, leave the board's USB data port plugged
into the recording device. Press **KEY1** on StickS3, **BOOT** on YD-ESP32-S3 or
Maple ESP32-S31 Alef, or **BOOTSEL** on Pico to start or pause the saved audio.
Double-click the same button to skip to the next track. The device loops through saved tracks and starts
paused from the beginning after a restart. Each track uses the format selected
when it was written. Switching between tracks with different formats causes the
USB microphone to reconnect.
During offline playback, the YD-ESP32-S3 LED pulses yellow and the Pico LED
alternates one second on and one second off.

## CLI for macOS and Windows

Build the single `micbridge` executable with Go and the Xcode command line
tools. It uses the built-in macOS USB and Bluetooth frameworks at runtime.

```sh
sh scripts/build-cli.sh
./build/micbridge devices usb
./build/micbridge connect usb <usb-serial>
./build/micbridge status
./build/micbridge stream ./audio-48k.wav
./build/micbridge disconnect
```

Build the Windows x64 executable with `sh scripts/build-cli.sh windows`.
Copy `build/micbridge.exe` to Windows and run it from PowerShell:

```powershell
.\micbridge.exe devices usb
.\micbridge.exe connect usb <usb-serial>
.\micbridge.exe status
.\micbridge.exe stream .\audio-48k.wav
.\micbridge.exe disconnect
```

Use the board's USB data port. Windows uses the firmware's
WinUSB interface for USB and the system Bluetooth LE adapter for Bluetooth.

For Bluetooth LE, run `micbridge devices bt`, then `micbridge pair <device-id>` and `micbridge connect bt`. Use the ID from the scan output:
a Bluetooth UUID on macOS or a Bluetooth address on Windows.
`pair` saves the paired Bluetooth device as the default. You can
also connect directly with `micbridge connect <bt|usb> <device-id>`.
Allow your terminal to use Bluetooth in macOS privacy settings if prompted.

Each ESP32-S3 or StickS3 device has an optional **Wireless pairing code** in its
settings. The code is five digits (including leading zeroes); leaving it empty
turns off wireless authentication. The Random button generates a new code.
Changing or clearing the code revokes existing pairings.
USB connections do not require a code, so USB can also be used to change or clear it.
The firmware saves the code across restarts.

```sh
micbridge connect usb <usb-serial>
micbridge configure --pairing-code 00123
micbridge disconnect
micbridge pair <device-id> 00123
micbridge connect bt
# With multiple connections, select the device with -s:
micbridge -s <device-id> configure --pairing-code ""
```

`pair` checks the wireless pairing code and saves a pairing credential for that
device, then closes the temporary connection. If the code is omitted, the CLI
prompts for it. `connect` uses the saved credential without asking for the code.
The device and client both retain pairing credentials across restarts. USB can
connect directly without pairing. In the web app, pairing and connecting happen
in one dialog; the browser remembers the pairing for later connections. Changing
the code in settings revokes previous pairings and pairs the current Bluetooth
client again.

Run `connect` for each board to keep multiple connections. `stream`, `status`,
`watch`, `pause`, `resume`, `stop`, `reconnect`, and `disconnect` apply to all
connected boards by default. Use `-s <device-id>` to select one. Commands that
edit a device or its offline files require a device selection when multiple
boards are connected. Release the device in the browser before connecting it
by USB in the CLI.

Use `micbridge configure --name desk --sample-rate 24000 --channels 1 --restart`
to save settings and restart in one step. The individual `rename`,
`sample-rate`, `channels`, and `restart` commands are also available. The
firmware saves USB and Bluetooth formats separately. `status` shows the installed
firmware version and reports when an update is available.

`micbridge stream a.mp3 b.wav` streams files in order. Add `--loop` to repeat
them. Use `playlist add`, `playlist list`, `playlist move`, `playlist remove`,
and `playlist clear` to manage a saved queue. Start it with `playlist play`, or
run `playlist preload` and then `resume` from another terminal. Playback starts
after one second has loaded, or when the complete track is shorter. `watch` shows
loading, playback, storage transfer, and connection status. Use
`settings loop on`, `settings auto-reconnect on`, or `settings notifications off`
to save preferences. Stream notifications appear in the terminal.

Enable **Compress** in the web streaming settings, or use
`micbridge stream --compress a.mp3` in the CLI, to send Opus and decode it on
the device. Compressed streaming requires v0.3.1 or later and preserves the
selected USB microphone format.

`micbridge download --compress --store-filenames a.mp3 b.wav` stores Opus-audio
at 32 kbps mono or 64 kbps stereo. Downloads use the device microphone format
by default. Choose a separate offline format with `--sample-rate` and
`--channels`. Matching PCM16 WAV files work directly. Other formats, sample-rate
or channel conversion, and Opus encoding require [FFmpeg with libopus](https://ffmpeg.org/ffmpeg-codecs.html#libopus)
on PATH.

`offline list` shows the stored files in playback order. Use `offline delete 1 3`
to remove them by current number. Use `download --delete 1,3 new.wav` to delete
and add files in one operation, or `--overwrite` to start from empty storage.
Downloads append by default, and the last file is shortened if space runs out.
Add `--plan` to preview space usage without writing. For different settings per
file, use `--manifest tracks.json` with a JSON array such as:

```json
[
  {"path": "voice.mp3", "sampleRate": 16000, "channels": 1, "compress": true, "storeName": true},
  {"path": "music.wav", "sampleRate": 48000, "channels": 2}
]
```

Flash the same firmware as the browser with the CLI:

- `micbridge flash esp32 --port /dev/cu.usbserial...` for a classic ESP32 DevKit with 4 MB Flash.
- `micbridge flash esp32s3 --port /dev/cu.usbmodem...` for YD-ESP32-S3.
- `micbridge flash esp32s31 --port /dev/cu.wchusbserial...` for Maple ESP32-S31 Alef.
- `micbridge flash sticks3 --port /dev/cu.usbmodem...` for StickS3 in download mode.
- `micbridge flash pico` for Raspberry Pi Pico in BOOTSEL mode.

Add `--source web/dist` to use a local Docker build. `--erase-flash` also removes
the board's offline audio and settings. Install [esptool v5](https://docs.espressif.com/projects/esptool/en/latest/esp32s3/esptool/basic-commands.html)
(v5.6.0+ for ESP32-S31) for ESP32 boards, or [picotool](https://github.com/raspberrypi/picotool)
for Pico. `micbridge version` reports the shared CLI and firmware version.

## Build with Docker

Requires a running Docker engine. The build script uses `espressif/idf:v5.5.1`
for classic ESP32, YD-ESP32-S3 and StickS3, `espressif/idf:v6.1.1` for Maple ESP32-S31 Alef,
and Pico SDK 2.2.0 for Raspberry Pi Pico.

```sh
sh scripts/build.sh
```

Firmware is generated in `build/`. The build packages `firmware-esp32.json`, `firmware.json`,
`firmware-esp32s31.json`, `firmware-sticks3.json`, and `micbridge-rp2040.uf2`
in `web/dist/` alongside `firmware-version.json` for all five boards.

The [GitHub Releases](https://github.com/599316527/mic-bridge/releases) firmware
assets are generated in `build/release-v<version>/`. Flash the board-specific
`micbridge-firmware-esp32-*.bin`, `micbridge-firmware-esp32s3-*.bin`,
`micbridge-firmware-esp32s31-*.bin`, or `micbridge-firmware-sticks3-*.bin` at `0x0`.
Copy `micbridge-firmware-rp2040-*.uf2` to `RPI-RP2` in BOOTSEL mode.

## Build and flash classic ESP32

Run `sh scripts/build-esp32.sh` to build only the classic ESP32 firmware.
To flash from the generated files, substitute the board's USB-to-UART port:

```sh
cd build/esp32
esptool --chip esp32 --port /dev/cu.usbserial-0001 write-flash @flash_args
```

## Build and flash Maple ESP32-S31 Alef

Run `sh scripts/build-esp32s31.sh` with Docker running (`espressif/idf:v6.1.1`).
Connect the board's **UART** Type-C port and flash with:

```sh
sh scripts/flash-esp32s31.sh /dev/cu.wchusbserialYOUR_DEVICE
```

Then connect the **HOST** Type-C port to the computer or phone running the
recording app. If automatic download mode fails, hold **BOOT**, tap **EN**,
then release **BOOT**.

Offline audio on Maple ESP32-S31 Alef is stored on the onboard MicroSD card
(FAT32, under `/MICBRG/`, up to 64 MiB). The onboard SPI LCD connector drives a
128×128 ST7735 screen showing USB and BLE control connections, USB and Bluetooth
microphone connections, and Telephony HID status. Enabled microphone icons are gray
until their hosts connect. The Bluetooth microphone name appears while it is
waiting to connect. The screen also shows the audio format, waveform and loaded
stream duration, or the offline filename, elapsed time and playback progress.

## Build and flash M5Stack StickS3

Run `sh scripts/build-sticks3.sh` with Docker running to build the 8 MB image.
Connect the StickS3's USB-C data port and hold the power button until the green
LED blinks. Release it to enter download mode, then flash with esptool v5:

```sh
cd build/sticks3
esptool --chip esp32s3 --port /dev/cu.usbmodem1101 --before usb-reset --after watchdog-reset write-flash @flash_args
```

Replace `/dev/cu.usbmodem1101` with the board's serial port. After flashing,
the same USB-C port exposes `BridgeMic-XXXX`. Press the front **KEY1** button
to play, pause, or resume the connected playlist or saved offline audio. The
power button remains the download-mode and power control.

The screen stays in landscape and flips when **KEY1** moves to the other side.
During streaming it shows the audio format, loaded duration, and waveform.
Offline playback shows the file name, audio format, elapsed and total time,
and a progress bar. Long file names scroll left, with a three-second pause at
the start of each loop.

On the main screen, double-click **KEY1** for the next track. Tap the side
button (**KEY2**) once to toggle microphone mute over USB HID, or hold it for
600 ms to open the menu. In the menu, a single side-button press moves the selection, a
long press goes back, and **KEY1** confirms. The menu keeps playback running. Use
**扬声器同步输出** to monitor the microphone feed through the built-in speaker,
and **扬声器音量** to set its volume. **麦克风输出音量** sets the USB microphone
output for streaming and offline playback to 25%, 50%, 75%, or 100%. It starts at
100% each time the device boots. Turn on **摇一摇开关扬声器** to toggle
the speaker by shaking the device back and forth two to three times. **电量** shows the estimated battery level.
**自动关机** powers off the board after the selected interval on battery without
button activity. **方向锁定** holds the current orientation. In offline mode,
**音频列表** starts playback of the selected file. Streaming track changes
from **KEY2** require a web console or CLI built from this checkout.

## Build and flash RP2040

```sh
sh scripts/build-rp2040.sh
```

The Docker build uses Pico SDK 2.2.0 and produces
`build/rp2040/pico/micbridge_rp2040.uf2` for Raspberry Pi Pico. For another
RP2040 board supported by the Pico SDK, pass its board name as the script's
first argument.

Hold **BOOTSEL** while plugging the board into the computer. Copy the UF2 file
to the **RPI-RP2** drive, or use `picotool load -v -x
build/rp2040/pico/micbridge_rp2040.uf2` from the command line in BOOTSEL mode.
After the board restarts, choose **Connect via USB** in the web app and select
**BridgeMic-XXXX** as the recording input. The USB interface uses TinyUSB's
development vendor ID (`cafe:4030`).

## Flash in the browser

Run `sh scripts/serve.sh` and open **http://localhost:18765** in desktop Chrome
or Edge. Click **Flash firmware** in the top-right corner of the MicBridge home screen.

- **ESP32 DevKit (4 MB Flash)**. Connect the USB-to-UART port with a USB data cable
  and select its serial port. If needed, hold **BOOT**, tap **EN**, then release **BOOT**.
- **ESP32-S3 N16R8**. Connect the COM Type-C port with a USB data cable, choose
  **ESP32-S3**, then choose the serial port under **Select port and flash**.
- **Maple ESP32-S31 Alef**. Connect the UART Type-C port with a USB data cable,
  choose **Maple ESP32-S31 Alef**, then choose the serial port under
  **Select port and flash**.
- **M5Stack StickS3**. Connect the USB-C data port. Hold the power button until
  the green LED blinks, then release it. Choose **M5Stack StickS3** and select
  the serial port under **Select port and flash**.
- **Raspberry Pi Pico (RP2040)**. Hold **BOOTSEL** while connecting the USB data
  cable. Choose **Raspberry Pi Pico**, click **Select Pico and flash**, then
  select **RP2 Boot**. On Windows, direct WebUSB flashing requires WinUSB on
  **RP2 Boot (Interface 1)**.

Keep the cable connected until the page reports completion.

## Flash from macOS

Connect the board's COM Type-C port. Install the host-side flashing tools:

```sh
uv venv .venv
uv pip install --python .venv/bin/python -r requirements-tools.txt
sh scripts/flash.sh
```

The default port is `/dev/cu.wchusbserial5D330483301`. To use another port:

```sh
sh scripts/flash.sh /dev/cu.wchusbserialYOUR_DEVICE
```

If automatic download mode fails, hold BOOT, tap RST, then release BOOT.

## Monitor

```sh
.venv/bin/python -m serial.tools.miniterm /dev/cu.wchusbserial5D330483301 115200 --raw
```

Press RST to see startup logs. Exit miniterm with Ctrl+]. Close the monitor
before flashing again.

Requirements are in `requirement.md`. Run buffer and PCM tests with:

```sh
sh scripts/test.sh
```

For a real BLE-to-USB sample comparison, use a 16 kHz mono PCM16 WAV:

```sh
uv run tests/ble_capture.py /absolute/path/reference.wav
```

Close the browser's BLE connection first. Results and captured WAV are written
to `build/ble-capture.json` and `build/ble-capture.wav`. The verifier captures
float32 to avoid PortAudio's default integer-conversion dithering, and compares
all samples exactly against PCM16 divided by 32768. It checks sequence continuity,
sample count and sample values, rather than relying only on firmware counters.

## BLE protocol v5

Service UUID: `83b90001-0c40-4b33-ae46-8a7b612bed12`.
Characteristics use the same suffix, with `0002` (control), `0003` (data),
`0004` (status), `0005` (firmware version, read-only UTF-8), and
`0009` (audio profile, read-only: configured rate as u16 followed by a 0/1 readiness byte),
`000a` (receive progress notifications, in the same format as status), and
`000b` (configured channel count, read-only u8).
All multi-byte integers and PCM samples are little endian.

| Characteristic | Operation | Value |
| --- | --- | --- |
| Control | Write with response | 5 bytes: opcode u8, argument u32 |
| Data | Write without response | session u32, PCM byte offset u32, even-length PCM16 payload |
| Status | Read | 40-byte status, layout below |

Control opcodes: 1 begins a mono session and 9 begins a stereo session (argument:
total PCM bytes, aligned to complete sample frames, 1..INT32_MAX);
2 starts playback after prebuffering; 3 stops; 4 pauses; 5 resumes (each takes the session);
6 sets the prebuffer duration in seconds (1..30) before a session begins.
7 saves the sample rate in Hz for the current transport while streaming is stopped.
8 saves the sample rate in the low 16 bits and the channel count in the high
16 bits for the current transport while streaming is stopped.
Beginning while a session is active is rejected. Status reports the new session ID.
Only one BLE connection is supported. Wireless pairing is optional and disabled
by default. When a code is set, each BLE connection must authenticate before
reading device state or settings, sending commands, transferring audio, or
receiving progress notifications. Firmware version and the pairing requirement
remain readable before authentication.

The pairing characteristic `83b9000f-0c40-4b33-ae46-8a7b612bed12` reads one byte
(0: no pairing required, 1: pairing required). A write with response registers a
client using opcode 1, five ASCII code digits, and a random 32-byte credential.
Subsequent connections authenticate with opcode 2 and the saved credential;
the pairing code is not sent again. The device stores up to eight client
credentials, retaining existing credentials when the same client pairs again.
When a new client pairs at capacity, the earliest registered credential is
replaced. Repeated pairing and authentication do not change registration order.
Changing or clearing the pairing code revokes all saved credentials.

The pairing configuration characteristic
`83b90010-0c40-4b33-ae46-8a7b612bed12` requires authentication and reads/writes a
version byte (1) followed by zero or five ASCII digits. USB vendor request
`0x4d` uses the same configuration payload without authentication on ESP32-S3
and StickS3; Pico has no wireless pairing configuration. Setting a code through
an authenticated BLE session keeps that session authorized so it can register
its credential again. Updating it through USB revokes existing Bluetooth
pairings. This follows ADB's pair-then-connect workflow using MicBridge's BLE
protocol; it does not implement ADB's cryptographic pairing protocol.

| Offset | Type | Field |
| --- | --- | --- |
| 0 | u8 | Version 5, PCM16 in the configured format |
| 1 | u8 | State: idle=0, buffering=1, armed=2, playing=3, done=4, failed=5, paused=6 |
| 2 | u8 | USB capture active, 0/1 |
| 3 | u8 | Last write result: OK=0, invalid=1, conflict=2, full=3 |
| 4, 8, 12, 16 | u32 each | Session, total bytes, received bytes, played bytes |
| 20, 24, 28, 32 | u32 each | Buffered bytes, capacity, prebuffer bytes, underruns |
| 36 | u16 | Negotiated ATT MTU |
| 38 | u8 | Notice: none=0, buffering after underrun=1, rejected packet failure=2 |
| 39 | u8 | Link parameter requests complete, 0/1 |

Wait for link setup before streaming. The web app and CLI send up to 486 PCM bytes
per write, so a full write, including headers, fits in two 251-byte link packets.
They advance the send window using the device's acknowledged byte count, with
up to 40 writes outstanding when notifications are available and 24 when polling.
Leave room for outstanding writes in the reported free buffer and stop on
rejection, session change, or playback failure.
The firmware requests 251-byte link packets, 2M PHY, and a 15 ms connection interval
in separate steps to avoid colliding with the central's initial negotiation.
The central ultimately selects connection parameters.

## WebUSB protocol

On the same composite device as the UAC2 microphone, claim the vendor-specific
interface (class `ff`, subclass `42`, protocol `01`, hex). On that interface,
vendor control request `0x40` (IN) reads status version 6. The status uses the
same layout with the current microphone sample rate at offset 36, where BLE
reports MTU. On ESP32-S3, request `0x43` (OUT, no payload) selects the USB profile
while idle. Request `0x48` (IN, 3 bytes) reads the configured USB rate and readiness.
Request `0x49` (IN, 1 byte) reads the configured USB channel count.
Request `0x44` (IN, up to 32 bytes) reads the firmware version as UTF-8.
If the rate or channel count changes, reopen the device with the same serial number after it
enumerates again. Request `0x41` (OUT) writes the same 5-byte command. Check
the result in status after each command.

Write 4096-byte frames to bulk OUT endpoint 2. Each frame begins with the session,
PCM byte offset and PCM payload length (all little-endian u32). The payload
follows, up to 4084 bytes, with zero padding to the end of the frame. Pace
transfers using the reported free space and acknowledged byte offset.
