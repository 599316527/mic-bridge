import { expect, spyOn, test } from "bun:test";
import * as api from "./api";
import { createDevices } from "./devices";
import type { DeviceState } from "./devices";
import { messages } from "./i18n";
import { PairingError } from "./pairing";

test("device management requests pairing before going online and retains the pairing for reconnection", async () => {
  const target: api.ConnectionTarget = { kind: "bluetooth", id: "bt:pairing-test", name: "Test",
    device: {} as BluetoothDevice };
  const choose = spyOn(api, "chooseDevice").mockResolvedValue(target);
  let stored = "00123";
  let paired = false;
  const link: api.AudioConnection = {
    sampleRate: 16000, channels: 1, supportsSampleRate: false, supportsChannels: false,
    firmwareVersion: "0.3.3", deviceName: undefined, rename: undefined, restart: undefined,
    get pairingCode() { return stored; }, setPairingCode: async code => { stored = code; paired = true; return code; },
    readAudio: async () => { throw new Error("Unexpected status read"); },
    control: async () => { throw new Error("Unexpected command"); },
    sendPacket: async () => {}, close: async () => {},
  };
  let disconnect!: (reason?: string) => void;
  const opened = spyOn(api, "connect").mockImplementation(async (...args) => {
    if (args[7] !== undefined) {
      if (args[7] !== stored) throw new PairingError(messages.devicePairing.rejected);
      paired = true;
    } else if (stored && !paired) throw new PairingError(messages.devicePairing.required);
    disconnect = args[1];
    return link;
  });
  let state: DeviceState = { devices: [], choosing: undefined };
  const devices = createDevices(next => { state = next; }, () => {}, () => {}, () => {});
  devices.setAutoReconnect(false);
  try {
    await devices.add("bluetooth", "0.3.3");
    expect(state.devices[0]?.state).toBe("offline");
    expect(state.devices[0]?.pairingRequest).toBe(1);
    await devices.reconnect(target.id, "99999");
    expect(state.devices[0]?.pairingRequest).toBe(2);
    expect(state.devices[0]?.error).toBe(messages.devicePairing.rejected);
    await devices.reconnect(target.id, "00123");
    expect(state.devices[0]?.state).toBe("online");
    expect(state.devices[0]?.pairingRequest).toBe(0);
    await devices.setPairingCode(target.id, "00000");
    expect(state.devices[0]?.pairingCode).toBe("00000");
    expect(devices.connection(target.id)).toBe(link);
    disconnect();
    expect(state.devices[0]?.state).toBe("offline");
    await devices.reconnect(target.id);
    expect(opened.mock.calls.at(-1)?.[7]).toBeUndefined();
    expect(state.devices[0]?.state).toBe("online");
  } finally {
    choose.mockRestore();
    opened.mockRestore();
  }
});

test("device management supports multi-device connections and seamless transport switching", async () => {
  const bleTarget: api.ConnectionTarget = {
    kind: "bluetooth",
    id: "bt:same-board",
    name: "MicBridge-ABCD",
    device: {} as BluetoothDevice,
  };
  const usbSameBoard: api.ConnectionTarget = {
    kind: "usb",
    id: "usb:same-board",
    name: "MicBridge-ABCD",
    device: { serialNumber: "AABBCCDDEEFF", vendorId: 0x303a, productId: 0x4001 } as USBDevice,
  };
  const usbOtherBoard: api.ConnectionTarget = {
    kind: "usb",
    id: "usb:other-board",
    name: "MicBridge-9999",
    device: { serialNumber: "112233445566", vendorId: 0x303a, productId: 0x4001 } as USBDevice,
  };

  let closedBle = false;
  const bleLink: api.AudioConnection = {
    sampleRate: 16000, channels: 1, supportsSampleRate: true, supportsChannels: true,
    firmwareVersion: "0.3.4",
    deviceName: { serial: "AABBCCDDEEFF", suffix: "ABCD" },
    rename: undefined, restart: undefined,
    readAudio: async () => ({
      session: 0, state: "idle", error: "", total: 0, received: 0, played: 0, buffered: 0,
      capacity: 1024, prefill: 1, underruns: 0, usb_active: false, mtu: 251, sampleRate: 16000, result: 0, link_ready: true,
    }),
    control: async () => { throw new Error("Unexpected command"); },
    sendPacket: async () => {},
    close: async () => { closedBle = true; },
  };
  const usbSameLink: api.AudioConnection = {
    ...bleLink,
    sampleRate: 48000,
    channels: 2,
    close: async () => {},
  };
  const usbOtherLink: api.AudioConnection = {
    ...bleLink,
    deviceName: { serial: "112233445566", suffix: "9999" },
    sampleRate: 48000,
    channels: 1,
    close: async () => {},
  };

  const queue = [bleTarget, usbOtherBoard, usbSameBoard];
  const choose = spyOn(api, "chooseDevice").mockImplementation(async () => queue.shift()!);
  const opened = spyOn(api, "connect").mockImplementation(async target => {
    if (target.id === bleTarget.id) return bleLink;
    if (target.id === usbOtherBoard.id) return usbOtherLink;
    return usbSameLink;
  });

  let state: DeviceState = { devices: [], choosing: undefined };
  const replaced: [string, string][] = [];
  const devices = createDevices(
    next => { state = next; },
    () => {},
    () => {},
    () => {},
    (oldId, newId) => replaced.push([oldId, newId]),
  );
  devices.setAutoReconnect(false);

  try {
    await devices.add("bluetooth", "0.3.4");
    await devices.add("usb", "0.3.4");
    expect(state.devices.map(d => d.id)).toEqual([bleTarget.id, usbOtherBoard.id]);

    // Connecting the same board over USB switches its transport cleanly without error
    await devices.add("usb", "0.3.4");
    expect(closedBle).toBe(true);
    expect(replaced).toEqual([[bleTarget.id, usbSameBoard.id]]);
    expect(state.devices.map(d => d.id)).toEqual([usbOtherBoard.id, usbSameBoard.id]);
  } finally {
    choose.mockRestore();
    opened.mockRestore();
  }
});

test("USB devices reconnect automatically after reload and stay forgotten after removal", async () => {
  const storageMap = new Map<string, string>();
  const originalStorage = globalThis.localStorage;
  const originalNavigator = globalThis.navigator;
  const usbDevice = {
    vendorId: 0x303a,
    productId: 0x4001,
    serialNumber: "D885ACDDDEC8",
    productName: "BridgeMic-S3",
  } as USBDevice;
  const targetId = `usb:${usbDevice.vendorId}:${usbDevice.productId}:${usbDevice.serialNumber}`;
  const link: api.AudioConnection = {
    sampleRate: 48000, channels: 2, supportsSampleRate: true, supportsChannels: true,
    firmwareVersion: "0.4.5",
    deviceName: { serial: "D885ACDDDEC8", suffix: "S3" },
    rename: undefined, restart: undefined,
    readAudio: async () => ({
      session: 0, state: "idle", error: "", total: 0, received: 0, played: 0, buffered: 0,
      capacity: 1024, prefill: 1, underruns: 0, usb_active: false, mtu: 0, sampleRate: 48000, result: 0, link_ready: true,
    }),
    control: async () => { throw new Error("Unexpected command"); },
    sendPacket: async () => {},
    close: async () => {},
  };
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (k: string) => storageMap.get(k) ?? null,
      setItem: (k: string, v: string) => { storageMap.set(k, v); },
      removeItem: (k: string) => { storageMap.delete(k); },
    },
  });
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: {
      ...originalNavigator,
      usb: { getDevices: async () => [usbDevice] },
    },
  });
  const choose = spyOn(api, "chooseDevice").mockResolvedValue({
    kind: "usb", id: targetId, name: "MicBridge-S3", device: usbDevice,
  });
  const opened = spyOn(api, "connect").mockResolvedValue(link);

  try {
    let firstState: DeviceState = { devices: [], choosing: undefined };
    const first = createDevices(next => { firstState = next; }, () => {}, () => {}, () => {});
    await first.add("usb", "0.4.5");
    expect(firstState.devices[0]?.state).toBe("online");

    // Simulate a page reload with a fresh manager instance.
    let secondState: DeviceState = { devices: [], choosing: undefined };
    const second = createDevices(next => { secondState = next; }, () => {}, () => {}, () => {});
    await second.restoreUsb("0.4.5");
    expect(secondState.devices).toHaveLength(1);
    expect(secondState.devices[0]?.id).toBe(targetId);
    expect(secondState.devices[0]?.state).toBe("online");

    // Explicitly removing the device forgets it so the next reload does not reconnect.
    await second.remove(targetId);
    let thirdState: DeviceState = { devices: [], choosing: undefined };
    const third = createDevices(next => { thirdState = next; }, () => {}, () => {}, () => {});
    await third.restoreUsb("0.4.5");
    expect(thirdState.devices).toHaveLength(0);
  } finally {
    choose.mockRestore();
    opened.mockRestore();
    Object.defineProperty(globalThis, "localStorage", { configurable: true, value: originalStorage });
    Object.defineProperty(globalThis, "navigator", { configurable: true, value: originalNavigator });
  }
});
