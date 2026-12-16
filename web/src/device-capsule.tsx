import {
  IconBluetooth,
  IconCheck,
  IconCircleArrowUp,
  IconLoader2,
  IconRefresh,
  IconUsb,
} from "@tabler/icons-react";
import { reconnectWithSweep } from "./connect-sweep";
import type { Device } from "./devices";
import type { FirmwareVersions } from "./firmware-version";
import { messages } from "./i18n";

type DeviceCapsuleProps = {
  device: Device;
  versions: FirmwareVersions | null | undefined;
  mode: "manage" | "stream";
  selected?: boolean;
  streamActive?: boolean;
  onSelect?: () => void;
};

export function DeviceCapsule({
  device,
  versions,
  mode,
  selected = false,
  streamActive = false,
  onSelect,
}: DeviceCapsuleProps) {
  const Icon = device.kind === "usb" ? IconUsb : IconBluetooth;
  const online = device.state === "online";
  const connecting = device.state === "connecting" || device.state === "restarting";
  const latest = device.board === "pico" ? versions?.pico?.version : versions?.version;
  const version = device.firmwareVersion;
  const needsUpgrade = online && latest && (!version || version.localeCompare(latest, "en", { numeric: true }) < 0);
  const upgradeLabel = needsUpgrade ? messages.firmwareUpgrade(latest) : undefined;

  const formatText = online && device.sampleRate !== undefined
    ? `${device.sampleRate / 1000} kHz · ${device.channels === 2 ? messages.deviceChannels.stereo : messages.deviceChannels.mono}`
    : device.state === "restarting"
      ? messages.deviceRestart.restarting
      : device.state === "connecting"
        ? messages.reconnecting
        : messages.deviceOffline;

  const dotClass = online
    ? "bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
    : connecting
      ? "bg-amber-500 animate-pulse"
      : "bg-neutral-400 dark:bg-neutral-500";

  return (
    <div
      className="device-capsule group"
      data-selected={mode === "manage" && selected ? "true" : undefined}
      data-stream-active={mode === "stream" && streamActive ? "true" : undefined}
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex min-w-0 flex-1 items-center gap-2.5 text-start outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
      >
        <span
          className={`relative flex size-7 shrink-0 items-center justify-center rounded-full ${
            device.kind === "usb"
              ? "bg-teal-500/12 text-teal-600 dark:bg-teal-400/18 dark:text-teal-300"
              : "bg-[#007aff]/12 text-[#007aff] dark:bg-[#38a1ff]/18 dark:text-[#5ab0ff]"
          }`}
        >
          {connecting
            ? <IconLoader2 className="size-4 animate-spin text-amber-500" aria-hidden="true" />
            : <Icon className="size-4" aria-hidden="true" />}
          <span className={`device-status-dot absolute -right-0.5 -bottom-0.5 ring-2 ring-white dark:ring-slate-900 ${dotClass}`} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5">
            <span className="truncate text-[13px] font-semibold leading-tight">{device.name}</span>
            {upgradeLabel && (
              <span className="shrink-0 text-amber-500" title={upgradeLabel} aria-label={upgradeLabel}>
                <IconCircleArrowUp className="size-3.5" aria-hidden="true" />
              </span>
            )}
          </span>
          <span className="mt-0.5 flex items-center gap-1 truncate text-[11px] font-medium text-muted-foreground leading-tight">
            <span className="truncate">{formatText}</span>
            {online && version && <span className="shrink-0 opacity-75">· v{version}</span>}
          </span>
        </span>

        {mode === "stream" && (
          <span
            aria-hidden="true"
            className={`flex size-5 shrink-0 items-center justify-center rounded-full transition-colors ${
              streamActive
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-transparent text-transparent"
            }`}
          >
            <IconCheck className="size-3" stroke={2.5} />
          </span>
        )}
      </button>

      {device.state === "offline" && (
        <button
          type="button"
          onClick={event => void reconnectWithSweep(device.id, event.currentTarget)}
          title={device.pairingRequest ? messages.devicePairing.action : messages.reconnect(device.name)}
          aria-label={device.pairingRequest ? messages.devicePairing.action : messages.reconnect(device.name)}
          className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-black/[0.06] px-2.5 text-xs font-medium hover:bg-black/[0.12] dark:bg-white/[0.1] dark:hover:bg-white/[0.18]"
        >
          <IconRefresh className="size-3.5" aria-hidden="true" />
          {device.pairingRequest && <span>{messages.devicePairing.action}</span>}
        </button>
      )}
    </div>
  );
}
