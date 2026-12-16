import { md5 } from "@noble/hashes/legacy.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { ESPRESSIF_VID, ESPLoader, Transport, USB_JTAG_SERIAL_PID } from "esptool-js";
import { z } from "zod";
import { firmwareVersionSchema, type SerialFirmwareBoard } from "./firmware-version";
import { messages } from "./i18n";
import { LocalizedError } from "./ui-error";

export { flashPicoFirmware } from "./firmware-pico";
export { LocalizedError as FlashError } from "./ui-error";

const firmwareSchema = z.object({
  version: firmwareVersionSchema,
  chip: z.enum(["esp32", "esp32s3", "esp32s31"]),
  flash_size: z.enum(["4MB", "16MB", "8MB"]),
  flash_mode: z.literal("dio"),
  flash_freq: z.enum(["40m", "80m"]),
  parts: z.array(z.object({
    address: z.number().int().nonnegative().multipleOf(4096),
    data: z.string().min(1),
  })).length(3),
});

export class FirmwareError extends LocalizedError {}

async function restartBoard(transport: Transport): Promise<void> {
  await transport.setSignals(false, true);
  await new Promise<void>(resolve => setTimeout(resolve, 100));
  await transport.setSignals(false, false);
}

export type FlashProgress =
  | { readonly phase: "connecting" | "erasing" | "verifying" }
  | { readonly phase: "writing"; readonly percent: number };

export async function flashFirmware(port: SerialPort, board: SerialFirmwareBoard, expectedVersion: string,
  update: (state: FlashProgress) => void, eraseAll = false): Promise<void> {
  const sticks3 = board === "sticks3";
  const esp32s31 = board === "esp32s31";
  const classic = board === "esp32-classic";
  const signal = AbortSignal.timeout(60000);
  let manifest: unknown;
  try {
    const manifestPath = classic ? "/firmware-esp32.json" : esp32s31 ? "/firmware-esp32s31.json" :
      sticks3 ? "/firmware-sticks3.json" : "/firmware.json";
    const response = await fetch(manifestPath, { cache: "no-store", signal });
    if (!response.ok) throw new FirmwareError(messages.flash.unavailable);
    manifest = await response.json();
  } catch (error) {
    if (signal.aborted) throw new FirmwareError(messages.flash.downloadTimedOut, { cause: error });
    if (error instanceof FirmwareError) throw error;
    const message = error instanceof SyntaxError ? messages.flash.invalid : messages.flash.unavailable;
    throw new FirmwareError(message, { cause: error });
  }
  const parsed = firmwareSchema.safeParse(manifest);
  const expectedChip = classic ? "esp32" : esp32s31 ? "esp32s31" : "esp32s3";
  const expectedSize = classic ? "4MB" : sticks3 ? "8MB" : "16MB";
  if (!parsed.success || parsed.data.chip !== expectedChip || parsed.data.flash_size !== expectedSize ||
      parsed.data.flash_freq !== (classic ? "40m" : "80m")) {
    throw new FirmwareError(messages.flash.invalid);
  }
  const firmware = parsed.data;
  if (firmware.version !== expectedVersion) throw new FirmwareError(messages.flash.versionChanged);
  const fileArray = firmware.parts.map(({ address, data }) => ({
    address,
    data: Uint8Array.from(atob(data), byte => byte.charCodeAt(0)),
  }));
  const totalBytes = fileArray.reduce((sum, part) => sum + part.data.length, 0);
  const { usbVendorId, usbProductId } = port.getInfo();
  const nativeSerial = usbVendorId === ESPRESSIF_VID && usbProductId === USB_JTAG_SERIAL_PID;
  const manualBoot = sticks3 || nativeSerial;
  const transport = new Transport(port);
  const loader = new ESPLoader({ transport, baudrate: manualBoot ? 115200 : 460800 });

  update({ phase: "connecting" });
  try {
    try {
      await loader.main(manualBoot ? "no_reset" : "default_reset");
    } catch (error) {
      const hint = sticks3 ? messages.flash.sticks3ConnectFailed :
        esp32s31 ? messages.flash.esp32s31ConnectFailed :
        nativeSerial ? messages.flash.nativeConnectFailed : messages.flash.connectFailed;
      throw new FirmwareError(hint, { cause: error });
    }
    const chipName = classic ? "ESP32" : esp32s31 ? "ESP32-S31" : "ESP32-S3";
    const isTarget = !loader.secureDownloadMode && loader.chip.CHIP_NAME === chipName &&
      (await loader.detectFlashSize()) === firmware.flash_size &&
      (classic || esp32s31 || (
        (await loader.chip.getChipFeatures(loader)).some(feature => feature.startsWith("Embedded PSRAM 8MB")) &&
        (!sticks3 || (await loader.chip.getChipDescription(loader)).startsWith("ESP32-S3-PICO-1 "))));
    if (!isTarget) {
      await restartBoard(transport);
      throw new FirmwareError(classic ? messages.flash.esp32ClassicWrongBoard : esp32s31 ? messages.flash.esp32s31WrongBoard :
        sticks3 ? messages.flash.sticks3WrongBoard : messages.flash.wrongBoard);
    }
    if (eraseAll && !loader.IS_STUB) throw new FirmwareError(messages.flash.eraseFailed);
    update(eraseAll ? { phase: "erasing" } : { phase: "writing", percent: 0 });
    await loader.writeFlash({
      fileArray,
      flashSize: firmware.flash_size,
      flashMode: firmware.flash_mode,
      flashFreq: firmware.flash_freq,
      eraseAll,
      compress: true,
      calculateMD5Hash: data => bytesToHex(md5(data)),
      reportProgress(fileIndex, written, total) {
        if (fileIndex === fileArray.length - 1 && written === total) {
          update({ phase: "verifying" });
          return;
        }
        let flashed = 0;
        for (const [index, part] of fileArray.entries()) {
          if (index > fileIndex) break;
          flashed += part.data.length * (index === fileIndex ? written / total : 1);
        }
        update({ phase: "writing", percent: Math.floor(100 * flashed / totalBytes) });
      },
    });
    await restartBoard(transport);
  } finally {
    if (port.readable || port.writable) await transport.disconnect();
  }
}
