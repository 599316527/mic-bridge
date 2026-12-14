import { messages } from "./i18n";
import { LocalizedError } from "./ui-error";

export const validPairingCode = (code: string): boolean => /^[0-9]{5}$/.test(code);

export class PairingError extends LocalizedError {}

export function readPairingCredential(id: string): Uint8Array<ArrayBuffer> | undefined {
  const saved = localStorage.getItem(`micbridge.paired.${id}`);
  if (saved === null) return undefined;
  if (!/^[0-9a-f]{64}$/.test(saved)) throw new PairingError(messages.devicePairing.expired);
  return Uint8Array.from(saved.match(/../g)!, byte => parseInt(byte, 16));
}

export function savePairingCredential(id: string, credential: Uint8Array): void {
  localStorage.setItem(`micbridge.paired.${id}`, Array.from(credential, byte => byte.toString(16).padStart(2, "0")).join(""));
}

export function forgetPairingCredential(id: string): void {
  localStorage.removeItem(`micbridge.paired.${id}`);
}

export function encodePairingRequest(code: string, credential: Uint8Array): Uint8Array<ArrayBuffer> {
  if (!validPairingCode(code)) throw new PairingError(messages.devicePairing.invalid);
  return Uint8Array.of(1, ...Array.from(code, digit => digit.charCodeAt(0)), ...credential);
}

export function randomPairingCode(): string {
  const value = new Uint32Array(1);
  do { crypto.getRandomValues(value); } while (value[0]! >= 4294900000);
  return String(value[0]! % 100000).padStart(5, "0");
}

export function encodePairingConfig(code: string): Uint8Array<ArrayBuffer> {
  if (code && !validPairingCode(code)) throw new LocalizedError(messages.devicePairing.invalid);
  return Uint8Array.of(1, ...Array.from(code, digit => digit.charCodeAt(0)));
}

export function decodePairingConfig(value: DataView | undefined): string | undefined {
  if (!value) return undefined;
  if ((value.byteLength !== 1 && value.byteLength !== 6) || value.getUint8(0) !== 1) {
    throw new LocalizedError(messages.devicePairing.failed);
  }
  const code = new TextDecoder().decode(new Uint8Array(value.buffer, value.byteOffset + 1, value.byteLength - 1));
  if (code && !validPairingCode(code)) throw new LocalizedError(messages.devicePairing.failed);
  return code;
}
