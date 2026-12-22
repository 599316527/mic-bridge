import { z } from "zod";
import { sampleRates } from "./api";

const key = "micbridge:preferences";
const onboardedKey = "micbridge:onboarded";

export function isOnboarded(): boolean {
  try {
    return localStorage.getItem(onboardedKey) === "1";
  } catch {
    return false;
  }
}

export function markOnboarded(): void {
  try {
    localStorage.setItem(onboardedKey, "1");
  } catch (error) {
    console.warn("Could not save onboarding state", error);
  }
}
export const playbackModes = ["none", "all", "single"] as const;
export type PlaybackMode = typeof playbackModes[number];
const schema = z.object({
  playbackMode: z.enum(playbackModes).default("none").catch("none"),
  compress: z.boolean().default(true).catch(true),
  autoReconnect: z.boolean().default(true).catch(true),
});

const offlineKey = "micbridge:offline-preferences";
const offlineFileSchema = z.object({
  sampleRate: z.number().refine(value => sampleRates.some(rate => rate === value)).optional().catch(undefined),
  channels: z.union([z.literal(1), z.literal(2)]).optional().catch(undefined),
  compress: z.boolean().optional().catch(undefined),
});
const offlineSchema = z.object({
  format: offlineFileSchema.pick({ sampleRate: true, channels: true }).optional().catch(undefined),
  compress: z.boolean().catch(true),
  files: z.record(offlineFileSchema).catch({}),
});

export type Preferences = Readonly<z.infer<typeof schema>>;
export type OfflinePreferences = Readonly<z.infer<typeof offlineSchema>>;

export function readPreferences(): Preferences {
  try {
    const stored = JSON.parse(localStorage.getItem(key) ?? "{}");
    if (stored?.playbackMode === undefined && stored?.loop === true) stored.playbackMode = "all";
    const value = schema.safeParse(stored);
    if (value.success) return value.data;
  } catch (error) {
    console.warn("Could not read MicBridge preferences", error);
  }
  return schema.parse({});
}

export function savePreferences({ playbackMode, compress, autoReconnect }: Preferences): void {
  try {
    localStorage.setItem(key, JSON.stringify({ playbackMode, compress, autoReconnect }));
  } catch (error) {
    console.warn("Could not save MicBridge preferences", error);
  }
}

export function readOfflinePreferences(): OfflinePreferences {
  try {
    const value = offlineSchema.safeParse(JSON.parse(localStorage.getItem(offlineKey) ?? "{}"));
    if (value.success) return value.data;
  } catch (error) {
    console.warn("Could not read MicBridge offline preferences", error);
  }
  return offlineSchema.parse({});
}

export function saveOfflinePreferences(preferences: OfflinePreferences): void {
  try {
    localStorage.setItem(offlineKey, JSON.stringify(preferences));
  } catch (error) {
    console.warn("Could not save MicBridge offline preferences", error);
  }
}

const usbDevicesKey = "micbridge:usb-devices";
const savedUsbDeviceSchema = z.object({
  vendorId: z.number().int().nonnegative(),
  productId: z.number().int().nonnegative(),
  serialNumber: z.string().min(1),
});
const savedUsbDevicesSchema = z.array(savedUsbDeviceSchema).catch([]);
export type SavedUsbDevice = Readonly<z.infer<typeof savedUsbDeviceSchema>>;

export function readSavedUsbDevices(): SavedUsbDevice[] {
  try {
    return savedUsbDevicesSchema.parse(JSON.parse(localStorage.getItem(usbDevicesKey) ?? "[]"));
  } catch {
    return [];
  }
}

export function saveUsbDevices(devices: readonly SavedUsbDevice[]): void {
  try {
    localStorage.setItem(usbDevicesKey, JSON.stringify(devices));
  } catch (error) {
    console.warn("Could not save MicBridge USB devices", error);
  }
}
