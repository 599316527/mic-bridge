import { chooseDevice, connect, DeviceSelectionCancelled, IncompatibleFirmware, usbConnectionTarget } from "./api";
import type { AudioConnection, ConnectionKind, ConnectionTarget, DeviceLiveStatus, MicMode } from "./api";
import { deviceNamePrefix } from "./device-name";
import { feedback } from "./feedback";
import { messages } from "./i18n";
import type { HidTransport } from "./hid";
import { hidConfigsEqual } from "./hid-config";
import type { HidConfig } from "./hid-config";
import type { AudioChannels, AudioFormat, ExpectedAudioFormat } from "./pcm";
import { readSavedUsbDevices, saveUsbDevices } from "./preferences";
import { LocalizedError, localizedMessage } from "./ui-error";
import { stopDevice } from "./upload";
import { PairingError } from "./pairing";

export type Device = {
  readonly id: string;
  readonly kind: ConnectionKind;
  readonly name: string;
  readonly suffix: string | undefined;
  readonly supportsRestart: boolean;
  readonly supportsSampleRate: boolean;
  readonly supportsChannels: boolean;
  readonly supportsStorage: boolean;
  readonly supportsHid?: boolean;
  readonly supportsHidConfig?: boolean;
  readonly hidConfig?: HidConfig | undefined;
  readonly hidTransports?: readonly HidTransport[] | undefined;
  readonly board: "esp32s3" | "pico";
  readonly state: "connecting" | "online" | "offline" | "restarting";
  readonly error: string;
  readonly firmwareVersion: string | undefined;
  readonly sampleRate: number | undefined;
  readonly channels: AudioChannels | undefined;
  readonly pairingCode?: string | undefined;
  readonly pairingRequest?: number;
  readonly micMode?: MicMode | undefined;
  readonly liveStatus?: DeviceLiveStatus | undefined;
  readonly usbCapturing?: boolean | undefined;
};

export type DeviceState = {
  readonly devices: readonly Device[];
  readonly choosing: ConnectionKind | undefined;
};

type Entry = {
  readonly target: ConnectionTarget;
  readonly bundledVersion: string;
  device: Device;
  connection: AudioConnection | undefined;
  serial: string | undefined;
  attempts: number;
  timer: ReturnType<typeof setTimeout> | undefined;
};

const reconnectDelays = [1000, 2000, 4000, 8000] as const;

export function createDevices(update: (state: DeviceState) => void, onLost: (device: Device) => void,
  onStreamRequest: () => void, onNextTrackRequest: () => void, onReplaced?: (oldId: string, newId: string) => void) {
  const entries = new Map<string, Entry>();
  const closing = new Set<string>();
  let choosing: ConnectionKind | undefined;
  let autoReconnect = true;

  const rememberUsb = (target: ConnectionTarget): void => {
    if (target.kind !== "usb" || !target.device.serialNumber) return;
    const saved = readSavedUsbDevices();
    if (saved.some(d => d.vendorId === target.device.vendorId &&
        d.productId === target.device.productId &&
        d.serialNumber === target.device.serialNumber)) {
      return;
    }
    saveUsbDevices([...saved, {
      vendorId: target.device.vendorId,
      productId: target.device.productId,
      serialNumber: target.device.serialNumber,
    }]);
  };

  const forgetUsb = (target: ConnectionTarget): void => {
    if (target.kind !== "usb" || !target.device.serialNumber) return;
    const saved = readSavedUsbDevices();
    const next = saved.filter(d => !(d.vendorId === target.device.vendorId &&
      d.productId === target.device.productId &&
      d.serialNumber === target.device.serialNumber));
    if (next.length !== saved.length) saveUsbDevices(next);
  };

  const makeEntry = (target: ConnectionTarget, bundledVersion: string): Entry => ({
    target, bundledVersion, attempts: 0, timer: undefined, connection: undefined,
    serial: target.kind === "usb" ? target.device.serialNumber?.toUpperCase() : undefined,
    device: {
      id: target.id, kind: target.kind, name: target.name, state: "offline", error: "",
      suffix: undefined, board: target.kind === "usb" && target.device.vendorId === 0xcafe ? "pico" : "esp32s3",
      firmwareVersion: undefined, sampleRate: undefined, channels: undefined,
      supportsRestart: false, supportsSampleRate: false, supportsChannels: false, supportsStorage: false,
    },
  });

  const publish = (): void => update({
    devices: [...entries.values()].map(entry => entry.device), choosing,
  });

  function cancelRetry(entry: Entry): void {
    clearTimeout(entry.timer);
    entry.timer = undefined;
    entry.attempts = 0;
  }

  function schedule(entry: Entry): void {
    const delay = reconnectDelays[entry.attempts];
    if (!autoReconnect || entry.device.pairingRequest || entry.timer !== undefined || entry.device.state !== "offline" || delay === undefined) return;
    entry.timer = setTimeout(() => {
      entry.timer = undefined;
      entry.attempts++;
      void open(entry, true, true);
    }, delay);
  }

  function disconnect(entry: Entry, link: AudioConnection, reason = ""): void {
    if (entry.connection !== link) return;
    const restarting = entry.device.state === "restarting";
    entry.connection = undefined;
    entry.device = { ...entry.device, state: "offline", error: reason };
    if (!restarting) onLost(entry.device);
    publish();
    schedule(entry);
  }

  async function open(entry: Entry, reconnecting: boolean, automatic: boolean, expectedFormat?: ExpectedAudioFormat,
    pairingCode?: string): Promise<void> {
    const { target } = entry;
    if (entries.get(target.id) !== entry || entry.device.state !== "offline") return;
    if (!automatic) cancelRetry(entry);
    entry.device = { ...entry.device, state: "connecting", error: "" };
    publish();
    try {
      const link = await connect(target, reason => disconnect(entry, link, reason),
        entry.bundledVersion, reconnecting, onStreamRequest, expectedFormat, onNextTrackRequest, pairingCode);
      const serial = link.deviceName?.serial ?? entry.serial;
      const duplicate = serial ? [...entries.entries()].find(([, other]) => other !== entry && other.serial === serial) : undefined;
      if (duplicate) {
        const [oldId, oldEntry] = duplicate;
        if (oldEntry.target.kind === entry.target.kind) {
          await link.close();
          entries.delete(target.id);
          feedback.toast("info", messages.deviceAlreadyAdded);
          publish();
          return;
        }
        cancelRetry(oldEntry);
        entries.delete(oldId);
        const oldLink = oldEntry.connection;
        oldEntry.connection = undefined;
        if (oldLink) {
          await stopDevice(oldLink).catch(error => console.warn(error));
          await oldLink.close().catch(error => console.warn(error));
        }
        forgetUsb(oldEntry.target);
        onReplaced?.(oldId, target.id);
        const switchedName = link.deviceName ? deviceNamePrefix + link.deviceName.suffix : entry.device.name;
        feedback.toast("info", messages.deviceSwitchedTransport(switchedName, entry.target.kind));
      }
      entry.serial = serial;
      entry.connection = link;
      cancelRetry(entry);
      const hidConfig = await link.hid?.readConfig?.().catch(() => undefined);
      entry.device = {
        ...entry.device, state: "online", firmwareVersion: link.firmwareVersion, sampleRate: link.sampleRate,
        name: link.deviceName ? deviceNamePrefix + link.deviceName.suffix : entry.device.name,
        suffix: link.deviceName?.suffix,
        supportsRestart: !!link.restart,
        supportsSampleRate: link.supportsSampleRate,
        supportsChannels: link.supportsChannels, channels: link.channels,
        supportsStorage: !!link.offline,
        supportsHid: !!link.hid,
        supportsHidConfig: !!hidConfig && !!link.hid?.writeConfig,
        hidConfig,
        hidTransports: link.hid?.transports,
        pairingCode: link.pairingCode, pairingRequest: 0,
        micMode: link.micMode,
      };
      rememberUsb(target);
      publish();
    } catch (error) {
      const fallback = target.kind === "usb" ? messages.errors.usbConnectFailed : messages.errors.bluetoothConnectFailed;
      entry.device = { ...entry.device, state: "offline", error: localizedMessage(error, fallback) };
      publish();
      if (error instanceof PairingError) {
        entry.device = { ...entry.device, pairingRequest: (entry.device.pairingRequest ?? 0) + 1 };
        publish();
        return;
      }
      if (error instanceof IncompatibleFirmware) {
        feedback.alert({ title: messages.errors.firmwareIncompatibleTitle, message: error.message });
      } else if (!expectedFormat && (!automatic || entry.attempts >= reconnectDelays.length)) {
        feedback.toast("error", entry.device.error);
      } else if (automatic) {
        schedule(entry);
      }
    }
  }

  async function add(kind: ConnectionKind, bundledVersion: string, single = false): Promise<void> {
    if (choosing) return;
    choosing = kind;
    publish();
    try {
      const target = await chooseDevice(kind);
      if (single) {
        for (const [id, entry] of entries) {
          if (id !== target.id && entry.device.state === "offline") {
            cancelRetry(entry);
            entries.delete(id);
          }
        }
      }
      const existing = entries.get(target.id);
      if (existing) {
        if (existing.device.state === "offline") await open(existing, true, false);
        else feedback.toast("info", messages.deviceAlreadyAdded);
        return;
      }
      const usbSerial = target.kind === "usb" ? target.device.serialNumber?.toUpperCase() : undefined;
      const alternate = [...entries.entries()].find(([, { target: added, device, serial }]) => {
        if (usbSerial && serial === usbSerial) return true;
        if (device.suffix !== undefined) return false;
        if (added.kind === target.kind || added.name !== target.name) return false;
        const usb = target.kind === "usb" ? target : added.kind === "usb" ? added : undefined;
        return usb?.device.vendorId === 0x303a && /^MicBridge-[0-9A-F]{4}$/.test(target.name);
      });
      if (closing.has(target.id)) {
        feedback.toast("info", messages.deviceAlreadyAdded);
        return;
      }
      let switchedFrom: string | undefined;
      if (alternate) {
        const [oldId, oldEntry] = alternate;
        if (oldEntry.target.kind === target.kind) {
          feedback.toast("info", messages.deviceAlreadyAdded);
          return;
        }
        if (oldEntry.device.state === "connecting" || oldEntry.device.state === "restarting") {
          feedback.toast("info", messages.deviceAlreadyAdded);
          return;
        }
        switchedFrom = oldEntry.device.name;
        cancelRetry(oldEntry);
        entries.delete(oldId);
        const oldLink = oldEntry.connection;
        oldEntry.connection = undefined;
        if (oldLink) {
          await stopDevice(oldLink).catch(error => console.warn(error));
          await oldLink.close().catch(error => console.warn(error));
        }
        forgetUsb(oldEntry.target);
        onReplaced?.(oldId, target.id);
      }
      const entry = makeEntry(target, bundledVersion);
      entries.set(target.id, entry);
      await open(entry, false, false);
      if (switchedFrom && entries.get(target.id)?.device.state === "online") {
        feedback.toast("info", messages.deviceSwitchedTransport(entries.get(target.id)!.device.name, kind));
      }
    } catch (error) {
      const fallback = kind === "usb" ? messages.errors.usbConnectFailed : messages.errors.bluetoothConnectFailed;
      feedback.toast(error instanceof DeviceSelectionCancelled ? "info" : "error", localizedMessage(error, fallback));
    } finally {
      choosing = undefined;
      publish();
    }
  }

  async function remove(id: string): Promise<void> {
    const entry = entries.get(id);
    if (!entry || entry.device.state === "connecting" || entry.device.state === "restarting") return;
    cancelRetry(entry);
    entries.delete(id);
    forgetUsb(entry.target);
    closing.add(id);
    const { connection } = entry;
    entry.connection = undefined;
    publish();
    try {
      if (connection) {
        try {
          await stopDevice(connection);
        } finally {
          await connection.close();
        }
      }
    } catch (error) {
      console.warn(error);
    } finally {
      closing.delete(id);
    }
  }

  async function rename(id: string, suffix: string): Promise<void> {
    const entry = entries.get(id);
    const link = entry?.connection;
    if (!entry || !link?.rename) throw new LocalizedError(messages.deviceRename.unavailable);
    const saved = await link.rename(suffix);
    if (entries.get(id) !== entry || entry.connection !== link) return;
    entry.device = { ...entry.device, name: deviceNamePrefix + saved.suffix, suffix: saved.suffix };
    publish();
  }

  async function setFormat(id: string, format: AudioFormat): Promise<void> {
    const entry = entries.get(id);
    const link = entry?.connection;
    if (!entry || !link?.supportsSampleRate) throw new LocalizedError(messages.deviceSampleRate.unavailable);
    if (link.channels !== format.channels && !link.supportsChannels) throw new LocalizedError(messages.deviceChannels.unavailable);
    if (link.sampleRate === format.sampleRate && link.channels === format.channels) return;
    entry.connection = undefined;
    entry.device = { ...entry.device, state: "connecting", error: "" };
    publish();
    try {
      if (link.supportsChannels) await link.control("format", format.channels << 16 | format.sampleRate);
      else await link.control("sampleRate", format.sampleRate);
    } catch (error) {
      entry.connection = link;
      entry.device = { ...entry.device, state: "online" };
      try {
        await link.readAudio();
        publish();
      } catch {
        disconnect(entry, link);
      }
      throw error;
    }
    if (entry.target.kind === "bluetooth") {
      entry.connection = link;
      entry.device = { ...entry.device, state: "online", sampleRate: link.sampleRate, channels: link.channels };
      publish();
      return;
    }
    await link.close().catch(error => console.warn(error));
    entry.device = { ...entry.device, state: "offline" };
    await open(entry, true, false, link.supportsChannels ? format : { sampleRate: format.sampleRate });
  }

  async function refreshLiveStatus(id: string): Promise<void> {
    const entry = entries.get(id);
    const link = entry?.connection;
    if (!entry || !link || entry.device.state !== "online") return;
    if (link.readLiveStatus) {
      const liveStatus = await link.readLiveStatus();
      if (entries.get(id) !== entry || entry.connection !== link || !liveStatus) return;
      entry.device = {
        ...entry.device,
        liveStatus,
        usbCapturing: liveStatus.usbMicCapturing,
      };
      publish();
      return;
    }
    const status = await link.readAudio();
    if (entries.get(id) !== entry || entry.connection !== link) return;
    entry.device = { ...entry.device, usbCapturing: status.usb_active };
    publish();
  }

  async function setPairingCode(id: string, code: string): Promise<void> {
    const entry = entries.get(id);
    const link = entry?.connection;
    if (!entry || !link?.setPairingCode) throw new LocalizedError(messages.devicePairing.unavailable);
    const saved = await link.setPairingCode(code);
    if (entries.get(id) !== entry || entry.connection !== link) return;
    entry.device = { ...entry.device, pairingCode: saved };
    publish();
  }

  async function setMicMode(id: string, mode: MicMode): Promise<void> {
    const entry = entries.get(id);
    const link = entry?.connection;
    if (!entry || !link?.setMicMode) throw new LocalizedError(messages.deviceMicMode.unavailable);
    const saved = await link.setMicMode(mode);
    if (entries.get(id) !== entry || entry.connection !== link) return;
    entry.device = { ...entry.device, micMode: saved };
    publish();
  }

  async function restart(id: string): Promise<boolean> {
    const entry = entries.get(id);
    const link = entry?.connection;
    if (!entry || !link?.restart || entry.device.state !== "online") return false;
    entry.device = { ...entry.device, state: "restarting", error: "" };
    publish();
    try {
      await link.restart();
    } catch (error) {
      if (entry.connection === link) {
        entry.device = { ...entry.device, state: "online", error: localizedMessage(error, messages.deviceRestart.failed) };
        publish();
        feedback.toast("error", entry.device.error);
      }
      return false;
    }
    try {
      await link.close();
    } catch (error) {
      console.warn(error);
    } finally {
      disconnect(entry, link);
    }
    return true;
  }

  async function setHidConfig(id: string, config: HidConfig): Promise<void> {
    const entry = entries.get(id);
    const link = entry?.connection;
    const hid = link?.hid;
    if (!entry || !link || !hid?.writeConfig || !hid.readConfig) {
      throw new LocalizedError(messages.hid.configUnavailable);
    }
    const previous = entry.device.hidConfig;
    if (previous && hidConfigsEqual(previous, config)) return;
    if (entry.target.kind === "bluetooth") {
      await hid.writeConfig(config);
      const saved = await hid.readConfig();
      if (!saved || !hidConfigsEqual(saved, config)) {
        throw new LocalizedError(messages.hid.configFailed);
      }
      if (entries.get(id) !== entry || entry.connection !== link) return;
      entry.device = { ...entry.device, hidConfig: saved };
      publish();
      return;
    }
    entry.connection = undefined;
    entry.device = { ...entry.device, state: "connecting", error: "" };
    publish();
    try {
      await hid.writeConfig(config);
    } catch (error) {
      entry.connection = link;
      entry.device = { ...entry.device, state: "online" };
      try {
        await link.readAudio();
        publish();
      } catch {
        disconnect(entry, link);
      }
      throw error;
    }
    await link.close().catch(error => console.warn(error));
    entry.device = { ...entry.device, state: "offline" };
    // Wait for firmware's 100 ms delay + 300 ms USB disconnect/reconnect cycle.
    await new Promise<void>(resolve => setTimeout(resolve, 450));
    await open(entry, true, false, {
      sampleRate: link.sampleRate,
      ...(link.supportsChannels ? { channels: link.channels } : {}),
    });
    const refreshed = entries.get(id);
    if (!refreshed || refreshed.device.state !== "online" || !refreshed.device.hidConfig ||
        !hidConfigsEqual(refreshed.device.hidConfig, config)) {
      throw new LocalizedError(refreshed?.device.error || messages.hid.configFailed);
    }
  }

  async function restoreUsb(bundledVersion: string): Promise<void> {
    if (!autoReconnect || typeof navigator === "undefined" || !navigator.usb?.getDevices) return;
    const saved = readSavedUsbDevices();
    if (saved.length === 0) return;
    let authorized: USBDevice[];
    try {
      authorized = await navigator.usb.getDevices();
    } catch (error) {
      console.warn("Could not list authorized USB devices", error);
      return;
    }
    const matches = authorized.filter(device =>
      device.serialNumber &&
      saved.some(s => s.vendorId === device.vendorId &&
        s.productId === device.productId &&
        s.serialNumber === device.serialNumber),
    );
    await Promise.all(matches.map(async device => {
      const target = usbConnectionTarget(device);
      if (!target || entries.has(target.id) || closing.has(target.id)) return;
      const entry = makeEntry(target, bundledVersion);
      entries.set(target.id, entry);
      await open(entry, true, true);
    }));
  }

  return {
    add, remove, rename, restart, setFormat, refreshLiveStatus, setPairingCode, setMicMode, setHidConfig, restoreUsb,
    connection: (id: string) => entries.get(id)?.connection,
    reconnect(id: string, pairingCode?: string) {
      const entry = entries.get(id);
      if (!entry) return;
      return open(entry, true, false, undefined, pairingCode);
    },
    setAutoReconnect(enabled: boolean) {
      autoReconnect = enabled;
      for (const entry of entries.values()) {
        cancelRetry(entry);
        if (enabled) schedule(entry);
      }
    },
  };
}
