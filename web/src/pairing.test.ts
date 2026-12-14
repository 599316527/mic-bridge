import { expect, test } from "bun:test";
import { connect } from "./api";
import { decodePairingConfig, encodePairingConfig, PairingError, randomPairingCode, validPairingCode } from "./pairing";

test("pairing codes preserve leading zeroes and reject anything except five ASCII digits", () => {
  for (const code of ["00000", "00123", "99999"]) {
    expect(validPairingCode(code)).toBe(true);
    const packet = encodePairingConfig(code);
    expect(decodePairingConfig(new DataView(packet.buffer))).toBe(code);
  }
  for (const code of ["1234", "123456", "12a45", "１２３４５", " 12345"]) {
    expect(validPairingCode(code)).toBe(false);
    expect(() => encodePairingConfig(code)).toThrow();
  }
  expect(decodePairingConfig(new DataView(encodePairingConfig("").buffer))).toBe("");
  expect(decodePairingConfig(undefined)).toBeUndefined();
  for (const packet of [[], [0], [1, 48, 49], [1, 97, 98, 99, 100, 101]]) {
    expect(() => decodePairingConfig(new DataView(Uint8Array.from(packet).buffer))).toThrow();
  }
  for (let i = 0; i < 100; ++i) expect(validPairingCode(randomPairingCode())).toBe(true);
});

test("BLE pairs once, connects using persistent credentials and rejects revoked pairings", async () => {
  let code = "";
  let paired = false;
  const credentials = new Set<string>();
  const saved = new Map<string, string>();
  const originalStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
    removeItem: (key: string) => saved.delete(key),
  } });
  const requests: number[] = [];
  let statusReads = 0;
  let closed = 0;
  const view = (value: Uint8Array) => new DataView(value.buffer, value.byteOffset, value.byteLength);
  const authorized = () => {
    if (code && !paired) throw new DOMException("Pairing required", "NetworkError");
  };
  const gatt = {
    connected: false,
    async connect() { this.connected = true; paired = false; return this; },
    disconnect() { this.connected = false; closed++; },
    async getPrimaryService() {
      return {
        async getCharacteristic(uuid: string) {
          switch (uuid.slice(4, 8)) {
            case "0005": return { readValue: async () => view(new TextEncoder().encode("0.3.2")) };
            case "000f": return {
              readValue: async () => view(Uint8Array.of(Number(!!code))),
              async writeValueWithResponse(value: Uint8Array<ArrayBuffer>) {
                requests.push(value[0]!);
                const token = Array.from(value.subarray(value[0] === 1 ? 6 : 1)).join(",");
                if (value[0] === 1 && value.byteLength === 38 && new TextDecoder().decode(value.subarray(1, 6)) === code) {
                  credentials.add(token);
                } else if (value[0] !== 2 || value.byteLength !== 33 || !credentials.has(token)) {
                  throw new DOMException("Pairing rejected", "NetworkError");
                }
                paired = true;
              },
            };
            case "0010": return {
              async readValue() { authorized(); return view(encodePairingConfig(code)); },
              async writeValueWithResponse(value: Uint8Array<ArrayBuffer>) {
                authorized();
                const next = decodePairingConfig(view(value))!;
                if (next !== code) credentials.clear();
                code = next; paired = true;
              },
            };
            case "0004": return { async readValue() {
              authorized(); statusReads++;
              const status = new DataView(new ArrayBuffer(40));
              status.setUint8(0, 5);
              status.setUint32(24, 4096, true);
              status.setUint32(28, 16000, true);
              status.setUint16(36, 247, true);
              status.setUint8(39, 1);
              return status;
            } };
            case "0002": return { writeValueWithResponse: async () => authorized() };
            case "0003": return { writeValueWithoutResponse: async () => authorized() };
            default: throw new DOMException("Unsupported characteristic", "NotFoundError");
          }
        },
      };
    },
  };
  const device = { id: "pairing-test", gatt, addEventListener() {}, removeEventListener() {} } as unknown as BluetoothDevice;
  const target = { kind: "bluetooth" as const, id: "bt:test", name: "Test", device };
  const open = (pairingCode?: string) => connect(target, () => {}, "0.3.2", false, undefined, undefined, undefined, pairingCode);
  try {
    const first = await open();
    expect(first.pairingCode).toBe("");
    await first.close();
    code = "00123";
    const reads = statusReads;
    await expect(open()).rejects.toBeInstanceOf(PairingError);
    await expect(open("99999")).rejects.toBeInstanceOf(PairingError);
    expect(statusReads).toBe(reads);
    expect(saved.size).toBe(0);
    expect(gatt.connected).toBe(false);
    expect(closed).toBe(3);
    const matched = await open("00123");
    expect(matched.pairingCode).toBe("00123");
    expect(requests.slice(-2)).toEqual([1, 2]);
    expect(saved.get("micbridge.paired.pairing-test")).toMatch(/^[0-9a-f]{64}$/);
    await matched.close();
    const remembered = await open();
    expect(requests.at(-1)).toBe(2);
    await remembered.setPairingCode!("54321");
    expect(requests.slice(-2)).toEqual([1, 2]);
    expect(remembered.pairingCode).toBe("54321");
    await remembered.close();
    const reconnect = await open();
    expect(requests.at(-1)).toBe(2);
    await reconnect.close();
    credentials.clear();
    await expect(open()).rejects.toBeInstanceOf(PairingError);
    const repaired = await open("54321");
    await repaired.setPairingCode!("");
    expect(saved.size).toBe(0);
    await repaired.close();
    const unprotected = await open();
    expect(unprotected.pairingCode).toBe("");
    await unprotected.close();
  } finally {
    if (originalStorage) Object.defineProperty(globalThis, "localStorage", originalStorage);
    else Reflect.deleteProperty(globalThis, "localStorage");
  }
});
