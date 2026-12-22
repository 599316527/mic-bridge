import { expect, test } from "bun:test";
import { canPressHid, decodeHidStatus } from "./hid";
import {
  buildHidReportDescriptor,
  decodeHidConfig,
  defaultHidConfig,
  encodeHidConfig,
  formatDescriptorHex,
  getHidPreset,
  hidConfigToJson,
  hidPresetKeys,
  matchHidPreset,
  parseHidConfigJson,
} from "./hid-config";

test("HID host reports drive Ring, Off-Hook, and Mute independently", () => {
  const bytes = Uint8Array.of(99, 1, 1, 0, 3, 0x3a, 0x30, 1, 0x40, 99);
  const view = new DataView(bytes.buffer, 1, 8);
  let state = decodeHidStatus(view)!;
  expect(state).toMatchObject({ ready: true, ring: false, offHook: false, mute: false, vid: 0x303a, pid: 0x4001 });
  expect(canPressHid(state, "mute")).toBe(true);
  expect(canPressHid(state, "answer")).toBe(false);
  view.setUint8(2, 5);
  state = decodeHidStatus(view)!;
  expect(state).toMatchObject({ ring: true, mute: true, offHook: false });
  expect(canPressHid(state, "answer")).toBe(true);
  expect(canPressHid(state, "reject")).toBe(true);
  view.setUint8(2, 6);
  state = decodeHidStatus(view)!;
  expect(state).toMatchObject({ ring: false, mute: true, offHook: true });
  expect(canPressHid(state, "answer")).toBe(false);
  expect(canPressHid(state, "reject")).toBe(true);
  view.setUint8(2, 7);
  expect(canPressHid(decodeHidStatus(view), "answer")).toBe(false);
  expect(canPressHid(decodeHidStatus(view), "reject")).toBe(true);
  view.setUint8(1, 0);
  expect(canPressHid(decodeHidStatus(view), "mute")).toBe(false);
  expect(canPressHid(undefined, "mute")).toBe(false);
});

test("HID decoder rejects malformed or incompatible reports and tolerates unsupported firmware", () => {
  expect(decodeHidStatus(undefined)).toBeUndefined();
  for (const value of [[], [1], [2, 1, 0, 3, 0, 0, 0, 0], [1, 4, 0, 3, 0, 0, 0, 0],
    [1, 1, 8, 3, 0, 0, 0, 0]]) {
    expect(() => decodeHidStatus(new DataView(Uint8Array.from(value).buffer))).toThrow();
  }
  expect(decodeHidStatus(new DataView(Uint8Array.of(1, 1, 0, 0, 0x3a, 0x30, 1, 0x40).buffer))?.reportId).toBe(0);
});

test("HID config encodes, decodes, builds standard descriptor, and lets Drop trigger in call", () => {
  const def = defaultHidConfig(false);
  const raw = encodeHidConfig(def);
  const decoded = decodeHidConfig(new DataView(raw.buffer))!;
  expect(decoded).toEqual(def);
  expect(formatDescriptorHex(buildHidReportDescriptor(decoded))).toBe(
    "05 0B 09 01 A1 01 85 03 15 00 25 01 75 01 95 01 09 20 81 02 " +
    "09 2F 81 06 09 26 81 02 95 05 81 01 05 08 09 18 09 17 09 09 " +
    "95 03 91 02 95 05 91 01 C0",
  );
  expect(JSON.parse(hidConfigToJson(decoded))).toMatchObject({
    collection: ["0x0B", "0x01"],
    input: { "3": ["HookSwitch", "PhoneMute", "Drop"] },
    output: { "3": ["Ring", "OffHook", "Mute"] },
  });

  const inCall = { ready: true, absoluteMute: false, ring: false, offHook: true, mute: false, leds: 2, reportId: 3, vid: 0x303a, pid: 0x4001 };
  const idle = { ...inCall, offHook: false, leds: 0 };
  expect(canPressHid(idle, "reject", def)).toBe(false);
  expect(canPressHid(inCall, "reject", def)).toBe(true);
});

test("all HID presets round-trip through JSON parsing and preset matching", () => {
  for (const key of hidPresetKeys) {
    const preset = getHidPreset(key)!;
    const raw = encodeHidConfig(preset);
    const decoded = decodeHidConfig(new DataView(raw.buffer))!;
    expect(matchHidPreset(decoded)).toBe(key);
    const reparsed = parseHidConfigJson(hidConfigToJson(decoded));
    expect(matchHidPreset(reparsed)).toBe(key);
    expect(encodeHidConfig(reparsed)).toEqual(raw);
  }
  const custom = parseHidConfigJson(JSON.stringify({
    collection: ["0xFF01", "0x01"],
    map: { PhoneMute: ["0xFF01", "0x05", "rel"], Ring: ["0xFF01", "0x10"] },
    input: { "7": [null, "PhoneMute"] },
    output: { "8": ["Ring"] },
  }));
  expect(matchHidPreset(custom)).toBe("custom");
  for (const bad of [
    "{not json",
    `{"input": {"0": ["PhoneMute"], "3": ["Drop"]}}`,
    `{"input": {"3": ["unknownUsage"]}}`,
    `{"input": {"3": ["PhoneMute", "Phone Mute"]}}`,
    `{"input": {"3": ["Ring"]}}`,
  ]) {
    expect(() => parseHidConfigJson(bad)).toThrow();
  }
});

test.each(["legacy-usb", "legacy-bluetooth", "dual", "unsupported"])("BLE discovers HID controls and optional link selection (%s)", async support => {
  const { connect } = await import("./api");
  let leds = 1;
  const actions: number[] = [];
  const routeWrites: number[][] = [];
  let ready = 3;
  let preferred = 0;
  const active = () => ready === 3 ? preferred : ready;
  const view = (bytes: Uint8Array) => new DataView(bytes.buffer);
  const gatt = {
    connected: false,
    async connect() { this.connected = true; return this; },
    disconnect() { this.connected = false; },
    async getPrimaryService() {
      return { async getCharacteristic(uuid: string) {
        switch (uuid.slice(4, 8)) {
          case "0005": return { readValue: async () => view(new TextEncoder().encode("0.3.2")) };
          case "0004": return { readValue: async () => {
            const status = new DataView(new ArrayBuffer(40));
            status.setUint8(0, 5); status.setUint32(24, 4096, true);
            status.setUint32(28, 1024, true); status.setUint16(36, 247, true);
            status.setUint8(39, 1);
            return status;
          } };
          case "0002": return { writeValueWithResponse: async () => {} };
          case "0003": return { writeValueWithoutResponse: async () => {} };
          case "0012": return {
            readValue: async () => view(Uint8Array.of(1, support === "legacy-bluetooth" ? 0x24 : 0x21, 0, 0)),
          };
          case "0013": if (support !== "unsupported") return {
            readValue: async () => view(Uint8Array.of(1, 1, leds, 3, 0x3a, 0x30, 1, 0x40)),
            writeValueWithResponse: async (value: Uint8Array) => { actions.push(value[0]!); },
          };
          break;
          case "0014": if (support === "dual") return {
            readValue: async () => view(Uint8Array.of(
              ready, active(), 1, Number(!!active()), active() === 2 ? 4 : active() ? leds : 0, 3, 0x3a, 0x30, 1, 0x40)),
            writeValueWithResponse: async (value: Uint8Array) => {
              if (value.length === 1) preferred = value[0]!;
              else if (value[0] !== active()) throw new Error("Inactive HID link");
              routeWrites.push([...value]);
            },
          };
          break;
        }
        throw new DOMException("Unsupported characteristic", "NotFoundError");
      } };
    },
  };
  const device = { id: "hid-test", gatt, addEventListener() {}, removeEventListener() {} } as unknown as BluetoothDevice;
  const link = await connect({ kind: "bluetooth", id: "bt:hid-test", name: "Test", device }, () => {}, "0.3.2");
  try {
    if (support === "unsupported") { expect(link.hid).toBeUndefined(); return; }
    if (support === "dual") {
      const hid = link.hid!;
      expect(hid.transports).toEqual(["usb", "bluetooth"]);
      expect(await hid.read()).toMatchObject({ ready: false, routes: { usb: true, bluetooth: true, active: undefined } });
      await expect(hid.press("mute")).rejects.toThrow();
      expect(await hid.selectTransport!("usb")).toMatchObject({ ring: true, routes: { active: "usb" } });
      await hid.press("answer", "usb");
      expect(await hid.selectTransport!("bluetooth")).toMatchObject({ mute: true, ring: false, routes: { active: "bluetooth" } });
      ready = 1;
      await expect(hid.press("mute", "bluetooth")).rejects.toThrow("Inactive HID link");
      expect(await hid.read()).toMatchObject({ routes: { usb: true, bluetooth: false, active: "usb" } });
      await hid.press("reject", "usb");
      ready = 3;
      expect((await hid.read()).routes?.active).toBe("bluetooth");
      expect(routeWrites).toEqual([[1], [1, 2], [2], [1, 3]]);
      expect(actions).toEqual([]);
      return;
    }
    expect(link.hid!.transports).toEqual([support === "legacy-bluetooth" ? "bluetooth" : "usb"]);
    expect(link.hid!.selectTransport).toBeUndefined();
    expect(await link.hid!.read()).toMatchObject({ ring: true, offHook: false, mute: false });
    await link.hid!.press("answer");
    expect((await link.hid!.read()).offHook).toBe(false);
    leds = 2;
    expect(await link.hid!.read()).toMatchObject({ ring: false, offHook: true, mute: false });
    await link.hid!.press("mute");
    leds = 6;
    expect((await link.hid!.read()).mute).toBe(true);
    leds = 1;
    await link.hid!.press("reject");
    expect(actions).toEqual([2, 1, 3]);
  } finally { await link.close(); }
  expect(gatt.connected).toBe(false);
});
