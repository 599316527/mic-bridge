---
name: micbridge-cli
description: 介绍已下载的 MicBridge CLI 的用法。适用于在 macOS 或 Windows 上发现和连接 MicBridge 设备、管理播放列表和推流、写入离线音频、控制 HID 麦克风及刷写固件。
---

# MicBridge CLI 使用说明

MicBridge 将电脑上的音频送到开发板，再从开发板的原生 USB 口以麦克风信号输出。在录音应用中选择 `BridgeMic-XXXX`，其中 `XXXX` 是开发板序列号后四位。

## 下载并运行 CLI

按操作系统和处理器架构（amd64 或 arm64）选择对应的 CLI 压缩包。[从 GitHub Releases 下载 MicBridge CLI](https://github.com/599316527/mic-bridge/releases)

在终端中进入二进制所在目录。如果下载的是压缩包，先解压。

- macOS 用 `./micbridge --help`。若终端提示文件没有执行权限，先运行 `chmod +x ./micbridge`。
- Windows 用 PowerShell 运行 `.\micbridge.exe --help`。

下文以 `micbridge` 表示可执行文件，可按系统替换为 `./micbridge` 或 `.\micbridge.exe`。

## 选择链路和设备

| 链路 | 接线和用途 | 默认音频格式 | `DEVICE ID` |
| --- | --- | --- | --- |
| `usb` | 推流和录音在同一台电脑。用 USB 数据线连接开发板 | ESP32-S3 为 48 kHz 双声道，RP2040 为 16 kHz 双声道 | 完整 USB 序列号 |
| `bt` | 电脑通过 BLE 推流。ESP32-S3 和 RP2040 使用板载 USB 麦克风；Classic ESP32 DevKit 通过 HFP 输出麦克风音频 | ESP32-S3 为 16 kHz 单声道；Classic ESP32 从 16 kHz 单声道开始 | macOS 上是 UUID，Windows 上是蓝牙地址 |

先运行 `micbridge devices usb` 或 `micbridge devices bt`，从对应结果的 `DEVICE ID` 列取值。`micbridge devices` 扫描两种链路。

- `micbridge pair usb DEVICE_ID` 验证目标并保存该链路的默认设备，之后可用 `micbridge connect usb` 连接。
- `micbridge connect usb DEVICE_ID` 可直接连接指定设备。连接蓝牙时，把上述命令里的 `usb` 换成 `bt`。
- 分别执行 `connect` 可同时连接多块板。推流和控制命令默认面向全部已连接设备，可用 `-s DEVICE_ID` 指定一台。修改设置和操作离线文件时，多台设备在线则必须指定一台。

使用 Classic ESP32 DevKit 时，先在录音设备的蓝牙设置中配对 `BridgeMic-XXXX`，再用 CLI 连接 BLE 设备 `MicBridge-XXXX`。将流格式设为 16 kHz 单声道，并用 `micbridge stream --compress audio.wav` 推流；录音应用从 HFP 麦克风接收音频。

## 推流和控制

用 `micbridge configure --name desk --sample-rate 24000 --channels 1 --restart` 保存设备名称后缀、当前链路的麦克风格式并重启。也可分别使用 `rename`、`sample-rate`、`channels`、`restart`。

推荐使用 Opus 压缩推流，以降低传输带宽，尤其适合 BLE 链路。`micbridge stream --compress a.mp3 b.wav` 按顺序推流，加 `--loop` 循环。默认预加载 1 秒，短音频加载完即可开始。
Opus 推流需要 v0.3.1 或更新的固件，以及 PATH 中支持 libopus 的 FFmpeg。用 `micbridge settings compression on` 保存推流压缩偏好。使用 PCM 时，格式匹配的 PCM16 WAV 可直接推流，其他格式和格式转换需要 FFmpeg。

用 `playlist add`、`playlist list`、`playlist move`、`playlist remove`、`playlist clear` 管理本地播放列表。`playlist play` 开始推流。`playlist preload` 先加载首个文件，之后在另一终端运行 `micbridge resume`。用 `settings loop on`、`settings auto-reconnect on`、`settings notifications off` 修改本地设置。推流断开通知显示在终端。

| 命令 | 作用 |
| --- | --- |
| `micbridge status` / `micbridge watch` | 查看或持续显示连接、加载、推流和传输状态 |
| `micbridge pause` / `micbridge resume` | 暂停或继续当前推流 |
| `micbridge stop` | 结束当前推流并保留连接 |
| `micbridge reconnect` / `micbridge disconnect` | 重连或释放设备连接 |

## HID 麦克风控制

ESP32-S3 和 StickS3 可通过 USB 或 BLE 控制通话麦克风；Classic ESP32 DevKit 使用 BLE，ESP32-S31 根据麦克风模式使用 USB 或 BLE，RP2040/Pico 使用 USB。先用对应链路连接设备，再运行 `micbridge hid status` 查看主机报告的通话状态（多台设备在线时加 `-s DEVICE_ID`）。主机必须支持所用链路上的 HID 定义，并发送状态报告。

### 状态与按键

- `micbridge hid status --watch --json`：持续查看主机状态（`ready`、`ring`、`off_hook`、`mute`、`mute_absolute`、`report_id`、`vid`、`pid`）。
- `micbridge hid mute`：触发 `PhoneMute`（静音 Toggle）。
- `micbridge hid answer`：触发 `HookSwitch` `0 -> 1`（仅来电响铃且未接通时可用）。
- `micbridge hid on-hook`：关闭/挂断 `HookSwitch`（`Abs` 模式下直接发 `0`，不伪造 `1`；`Rel` 模式下仅 `hook` 已置位或 `OffHook = 1` 时发 `1 -> 0` 脉冲）。
- `micbridge hid reject`：触发 `Drop`（来电响铃时拒接，通话中挂断）。
- `micbridge hid hangup` / `micbridge hid button1`..`button4`：触发自定义定义里声明的 `ProgrammableButton` 或 `Button1`..`Button4`。

### 配置 HID 定义

支持通过 CLI 读写和持久化自定义 HID 定义（USB 保存后自动重枚举生效；蓝牙 HID 需重连主机生效）：

| 命令 | 作用 |
| --- | --- |
| `micbridge hid config get [--json]` | 查看当前 HID 定义与编译后的 Report Descriptor Hex；加 `--json` 导出为可复用 JSON |
| `micbridge hid config preset [name]` | 列出全部内置预设，或导出指定预设的 JSON 模板 |
| `micbridge hid config set <file.json\|->` | 从文件或标准输入下发 JSON 配置 |
| `micbridge hid config set --preset <name>` | 直接应用内置预设 |
| `micbridge hid config set --inline '<json>'` | 直接传入内联 JSON 配置 |
| `micbridge hid config reset` | 恢复默认标准 Telephony HID 定义 |

内置预设（共 12 个）：`standard`、`standard-abs`、`standard-extra`、`split-output`（3 个 LED 拆分为 Report ID 4/5/6）、`split-io`、`split-reports`、`unnumbered`（无 Report ID `0`）、`padded-bits`、`vendor`、`vendor-abs`、`vendor-extra`、`multi-collection`。

JSON 格式使用 HID 标准字段名（Input：`HookSwitch`、`PhoneMute`、`Drop`、`ProgrammableButton`、`Button1`..`Button4`；Output：`Ring`、`OffHook`、`Mute`；`"0"` 表示无 Report ID，`null` 表示保留位）：

```json
{
  "collection": [ "0x0B", "0x01" ],
  "map": {
    "HookSwitch": [ "0x0B", "0x20" ],
    "PhoneMute": [ "0x0B", "0x2F", "rel" ],
    "Drop": [ "0x0B", "0x26" ],
    "Ring": [ "0x08", "0x18" ],
    "OffHook": [ "0x08", "0x17" ],
    "Mute": [ "0x08", "0x09" ]
  },
  "input": {
    "3": [ "HookSwitch", "PhoneMute", "Drop" ]
  },
  "output": {
    "3": [ "Ring", "OffHook", "Mute" ]
  }
}
```

- `map` 每项支持 `[page, usage]`、`[page, usage, "rel"|"abs"|"0x06"]` 或 `{ "page": ..., "usage": ..., "flags": ... }`；数值支持十六进制字符串和十进制整数。
- 多 Collection 可使用顶层 `"collections": [{ "usage": [page, usage], "input": {...}, "output": {...} }]`（与顶层 `collection`/`input`/`output` 二选一）。
- 同一份描述符不能混用无 Report ID（`"0"`）与带 Report ID（`"1"`..`"255"`）。

## 下载到设备

推荐使用 Opus 保存离线音频，以减少存储占用。先连接设备并停止推流。`micbridge download --compress --store-filenames a.mp3 b.wav` 将音频编码为 Opus，并在设备上保留文件名。压缩需要 PATH 中的 FFmpeg，且支持 libopus。省略 `--compress` 时写入 PCM16。

离线播放默认使用设备当前的麦克风格式。用 `--sample-rate` 和 `--channels` 单独设置离线格式。用 `--manifest tracks.json` 指定每个文件的设置，JSON 数组内每项支持 `path`、`sampleRate`、`channels`、`compress`、`storeName`。

下载默认追加，最后一首仅写入剩余空间可容纳的部分。`--overwrite` 覆盖全部离线音频。`offline list` 查看设备文件及编号，`offline delete 1 3` 删除指定文件。`download --delete 1,3 new.wav` 在一次操作中删除并写入，加 `--plan` 可先预览空间占用。

执行 `micbridge disconnect` 后，按 ESP32-S3 的 BOOT、StickS3 的正面按键（KEY1）或 Pico 的 BOOTSEL 播放或暂停离线音频。

## 刷固件

- ESP32-S3 使用 `micbridge flash esp32s3 --port 串口节点`，要求 PATH 中有 esptool v5。手动进入下载模式后可加 `--manual-boot`。
- Classic ESP32 DevKit 使用 `micbridge flash esp32 --port 串口节点`，要求 PATH 中有 esptool v5。
- Maple ESP32-S31 Alef 连接开发板的 UART 口后使用 `micbridge flash esp32s31 --port 串口节点`，要求 PATH 中有 esptool v5.6+。
- StickS3 用 USB-C 数据线连接，长按电源键直到绿色 LED 闪烁，松开后运行 `micbridge flash sticks3 --port 串口节点`，同样需要 esptool v5。
- Pico 进入 BOOTSEL 后使用 `micbridge flash pico`，要求 PATH 中有 picotool。
- 加 `--source web/dist` 使用本地构建。加 `--erase-flash` 清空设备内的离线音频和设置。
- `micbridge version` 查看 CLI 和同一发行版的固件版本。

## 常见问题

- USB 列表为空时，检查 USB 线是否支持数据传输。ESP32-S3 需要接标有 USB 的接口，COM 口用于烧录和日志。
- 连接被占用时，按实际情况释放浏览器里的设备连接，或用 `micbridge disconnect` 释放 CLI 的活动连接后重试。macOS 蓝牙扫描被拒绝时，检查终端的蓝牙权限。
- `USB capture false` 表示录音端当前未采集。用 `status` 中的状态和已输出字节数判断推流进度，录音端则在应用中选择 `BridgeMic-XXXX`。
