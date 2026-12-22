import { hidConfigHasSemantic } from "./hid-config";
import type { HidConfig } from "./hid-config";
import { messages } from "./i18n";
import { LocalizedError } from "./ui-error";

export type HidAction = "mute" | "answer" | "reject";
export const hidActions: Record<HidAction, number> = { mute: 1, answer: 2, reject: 3 };
export const hidTransports = { usb: 1, bluetooth: 2 } as const;
export type HidTransport = keyof typeof hidTransports;
export type HidStatus = {
  readonly ready: boolean;
  readonly absoluteMute: boolean;
  readonly ring: boolean;
  readonly offHook: boolean;
  readonly mute: boolean;
  readonly leds: number;
  readonly reportId: number;
  readonly vid: number;
  readonly pid: number;
  readonly routes?: {
    readonly usb: boolean;
    readonly bluetooth: boolean;
    readonly active: HidTransport | undefined;
  };
};
export type HidControl = {
  readonly transports?: readonly HidTransport[];
  readonly read: () => Promise<HidStatus>;
  readonly readConfig?: () => Promise<HidConfig | undefined>;
  readonly writeConfig?: (config: HidConfig) => Promise<void>;
  readonly press: (action: HidAction, transport?: HidTransport) => Promise<void>;
  readonly selectTransport?: (transport: HidTransport) => Promise<HidStatus>;
};

export function decodeHidStatus(view: DataView | undefined): HidStatus | undefined {
  if (!view) return undefined;
  if (view.byteLength !== 8 || view.getUint8(0) !== 1 || (view.getUint8(1) & ~3) ||
      (view.getUint8(2) & ~7)) {
    throw new LocalizedError(messages.errors.protocolVersion);
  }
  const flags = view.getUint8(1);
  const leds = view.getUint8(2);
  return { ready: !!(flags & 1), absoluteMute: !!(flags & 2), ring: !!(leds & 1),
    offHook: !!(leds & 2), mute: !!(leds & 4), leds, reportId: view.getUint8(3),
    vid: view.getUint16(4, true), pid: view.getUint16(6, true) };
}

export function decodeHidRoutes(view: DataView | undefined): HidStatus | undefined {
  if (!view) return undefined;
  if (view.byteLength !== 10) throw new LocalizedError(messages.errors.protocolVersion);
  const ready = view.getUint8(0);
  const selected = view.getUint8(1);
  const { usb, bluetooth } = hidTransports;
  const status = decodeHidStatus(new DataView(view.buffer, view.byteOffset + 2, 8))!;
  if ((ready & ~(usb | bluetooth)) || (selected !== 0 && selected !== usb && selected !== bluetooth) ||
      (selected !== 0 && !(selected & ready)) || (ready !== (usb | bluetooth) && selected !== ready) ||
      status.ready !== !!selected) {
    throw new LocalizedError(messages.errors.protocolVersion);
  }
  return { ...status, routes: { usb: !!(ready & usb), bluetooth: !!(ready & bluetooth),
    active: selected === usb ? "usb" : selected === bluetooth ? "bluetooth" : undefined } };
}

export function canPressHid(status: HidStatus | undefined, action: HidAction, config?: HidConfig): boolean {
  if (!status?.ready) return false;
  if (action === "mute") return config ? hidConfigHasSemantic(config, "mute") : true;
  if (action === "answer") return status.ring && !status.offHook && (config ? hidConfigHasSemantic(config, "hook") : true);
  if (action === "reject") return (status.ring || status.offHook) && (config ? hidConfigHasSemantic(config, "drop") : true);
  return false;
}
