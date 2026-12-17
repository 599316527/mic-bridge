import { expect, test } from "bun:test";
import { canPressHid, decodeHidStatus } from "./hid";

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
  expect(canPressHid(state, "reject")).toBe(false);
  view.setUint8(2, 7);
  expect(canPressHid(decodeHidStatus(view), "answer")).toBe(false);
  view.setUint8(1, 0);
  expect(canPressHid(decodeHidStatus(view), "mute")).toBe(false);
  expect(canPressHid(undefined, "mute")).toBe(false);
});

test("HID decoder rejects malformed or incompatible reports and tolerates unsupported firmware", () => {
  expect(decodeHidStatus(undefined)).toBeUndefined();
  for (const value of [[], [1], [2, 1, 0, 3, 0, 0, 0, 0], [1, 4, 0, 3, 0, 0, 0, 0],
    [1, 1, 8, 3, 0, 0, 0, 0], [1, 1, 0, 2, 0, 0, 0, 0]]) {
    expect(() => decodeHidStatus(new DataView(Uint8Array.from(value).buffer))).toThrow();
  }
});

test.each([true, false])("BLE exposes HID controls only when firmware supports them (%s)", async supported => {
  const { connect } = await import("./api");
  let leds = 1;
  const actions: number[] = [];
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
          case "0013": if (supported) return {
            readValue: async () => view(Uint8Array.of(1, 1, leds, 3, 0x3a, 0x30, 1, 0x40)),
            writeValueWithResponse: async (value: Uint8Array) => { actions.push(value[0]!); },
          };
        }
        throw new DOMException("Unsupported characteristic", "NotFoundError");
      } };
    },
  };
  const device = { id: "hid-test", gatt, addEventListener() {}, removeEventListener() {} } as unknown as BluetoothDevice;
  const link = await connect({ kind: "bluetooth", id: "bt:hid-test", name: "Test", device }, () => {}, "0.3.2");
  try {
    if (!supported) { expect(link.hid).toBeUndefined(); return; }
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
