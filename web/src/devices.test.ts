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
