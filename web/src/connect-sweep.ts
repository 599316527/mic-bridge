import { sweepFrom, sweepPage } from "./components/liquid-glass/glass-sweep";
import { player } from "./player";

const SWEEP_COLORS = ["#4f46e5", "#007aff", "#22d3ee", "#e0f2fe"] as const;

export type SweepOrigin = {
  readonly element: Element | null;
  readonly point: { readonly x: number; readonly y: number };
};

/** Capture a clicked button's viewport center before async work might unmount it. */
export function captureSweepOrigin(element: Element | null): SweepOrigin {
  if (element?.isConnected) {
    const rect = element.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      return {
        element,
        point: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      };
    }
  }
  const fallback = typeof window !== "undefined"
    ? { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    : { x: 0, y: 0 };
  return { element: null, point: fallback };
}

/** Play the Liquid Glass distortion wave outward from a previously captured connect button. */
export function playConnectSweep(origin: SweepOrigin, change: () => void = () => {}): boolean {
  const el = origin.element;
  let useElement = false;
  if (el?.isConnected) {
    const rect = el.getBoundingClientRect();
    useElement = rect.width > 0 || rect.height > 0;
  }
  const source = useElement && el
    ? sweepFrom(el, "center")
    : { at: origin.point, from: "center" as const };
  const started = sweepPage({
    ...source,
    colors: SWEEP_COLORS,
    work: Promise.resolve(),
    change,
  });
  if (!started) change();
  return started;
}

/** Reconnect an offline device and play the sweep wave from the clicked button once online. */
export async function reconnectWithSweep(
  deviceId: string,
  trigger: Element | null,
  pairingCode?: string,
): Promise<boolean> {
  const origin = captureSweepOrigin(trigger);
  const wasOnline = player.snapshot().devices.some(d => d.id === deviceId && d.state === "online");
  await player.reconnect(deviceId, pairingCode);
  const isOnline = player.snapshot().devices.some(d => d.id === deviceId && d.state === "online");
  if (!wasOnline && isOnline) {
    playConnectSweep(origin);
    return true;
  }
  return false;
}
