import { expect, test } from "bun:test";
import { decodeLiveStatus, decodeMicMode, decodeStatus, encodeMicMode, ProtocolError } from "./api";

test("decodes acknowledged BLE progress using little endian fields and the view offset", () => {
  const wire = Buffer.from("050100000200000000000800003b000000000000003b000000004000007701000000000005020001", "hex");
  const status = decodeStatus(new DataView(wire.buffer, wire.byteOffset, wire.byteLength));
  expect([status.session, status.state, status.total, status.received, status.played,
    status.buffered, status.capacity, status.prefill, status.mtu, status.link_ready, status.sampleRate])
    .toEqual([2, "buffering", 524288, 15104, 0, 15104, 4194304, 96000, 517, true, 16000]);
});

test("rejects an old capture-gated protocol and truncated status before interpreting progress", () => {
  const old = new DataView(new ArrayBuffer(40));
  old.setUint8(0, 1);
  expect(() => decodeStatus(old)).toThrow(ProtocolError);
  expect(() => decodeStatus(new DataView(new ArrayBuffer(39)))).toThrow(ProtocolError);
});

test("encodes and decodes ESP32-S31 microphone mode bitmasks", () => {
  expect(decodeMicMode(undefined)).toBeUndefined();
  expect(decodeMicMode(new DataView(Uint8Array.of(1).buffer))).toEqual({ usb: true, bluetooth: false });
  expect(decodeMicMode(new DataView(Uint8Array.of(2).buffer))).toEqual({ usb: false, bluetooth: true });
  expect(decodeMicMode(new DataView(Uint8Array.of(3).buffer))).toEqual({ usb: true, bluetooth: true });
  expect(Array.from(encodeMicMode({ usb: true, bluetooth: false }))).toEqual([1]);
  expect(Array.from(encodeMicMode({ usb: false, bluetooth: true }))).toEqual([2]);
  expect(Array.from(encodeMicMode({ usb: true, bluetooth: true }))).toEqual([3]);
  expect(() => encodeMicMode({ usb: false, bluetooth: false })).toThrow(ProtocolError);
  expect(() => decodeMicMode(new DataView(Uint8Array.of(0).buffer))).toThrow(ProtocolError);
  expect(() => decodeMicMode(new DataView(Uint8Array.of(4).buffer))).toThrow(ProtocolError);
});

test("decodes live hardware status including Bluetooth microphone capture state and rate", () => {
  expect(decodeLiveStatus(undefined)).toBeUndefined();
  const flags = 0x01 | 0x02 | 0x04 | 0x08 | 0x10 | 0x40;
  const view = new DataView(Uint8Array.of(1, flags, 16, 1).buffer);
  expect(decodeLiveStatus(view)).toEqual({
    usbMicEnabled: true,
    usbMicCapturing: true,
    btMicEnabled: true,
    btMicConnected: true,
    btMicCapturing: true,
    btMicRateHz: 16000,
    bleConnected: false,
    usbConnected: true,
    offlinePlaying: false,
    selectedSource: "usb",
  });
  expect(decodeLiveStatus(new DataView(Uint8Array.of(1, 0x04 | 0x80, 8, 3).buffer))).toEqual({
    usbMicEnabled: false,
    usbMicCapturing: false,
    btMicEnabled: true,
    btMicConnected: false,
    btMicCapturing: false,
    btMicRateHz: 8000,
    bleConnected: false,
    usbConnected: false,
    offlinePlaying: true,
    selectedSource: "offline",
  });
  expect(() => decodeLiveStatus(new DataView(Uint8Array.of(2, 0, 0, 0).buffer))).toThrow(ProtocolError);
  expect(() => decodeLiveStatus(new DataView(Uint8Array.of(1, 0, 0, 4).buffer))).toThrow(ProtocolError);
  expect(() => decodeLiveStatus(new DataView(Uint8Array.of(1, 0, 0).buffer))).toThrow(ProtocolError);
});
