import { useEffect, useState } from "react";
import {
  IconBluetooth,
  IconChevronRight,
  IconCircleArrowUp,
  IconDevices,
  IconDownload,
  IconLayoutGrid,
  IconLoader2,
  IconPlugConnectedX,
  IconPower,
  IconRefresh,
  IconSettings,
  IconUsb,
} from "@tabler/icons-react";
import type { ConnectionKind } from "./api";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { GlassTabs } from "./components/liquid-glass/glass-tabs";
import { reconnectWithSweep } from "./connect-sweep";
import { DeviceSettingsPanel } from "./device-settings-panel";
import type { Device } from "./devices";
import type { FirmwareVersions } from "./firmware-version";
import { messages } from "./i18n";
import { OfflinePanel } from "./offline-panel";
import { player } from "./player";

type PlayerState = ReturnType<typeof player.snapshot>;

function StatusRow({
  label,
  value,
  subValue,
  tone = "neutral",
}: {
  readonly label: string;
  readonly value: string;
  readonly subValue?: string;
  readonly tone?: "neutral" | "active" | "warning" | "offline";
}) {
  const dotClass = tone === "active"
    ? "bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.45)]"
    : tone === "warning"
      ? "bg-amber-500"
      : tone === "offline"
        ? "bg-neutral-400 dark:bg-neutral-500"
        : "bg-[#007aff] dark:bg-[#38a1ff]";

  return (
    <div className="flex items-center justify-between gap-3 text-xs">
      <span className="shrink-0 text-muted-foreground">{label}</span>
      <span className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
        <span className={`size-1.5 shrink-0 rounded-full ${dotClass}`} aria-hidden="true" />
        <span className="truncate">{value}</span>
        {subValue && <span className="truncate font-normal text-muted-foreground">· {subValue}</span>}
      </span>
    </div>
  );
}

function DeviceStatusCard({
  device,
  versions,
  controlling,
  selected,
  compact,
  onSelect,
}: {
  readonly device: Device;
  readonly versions: FirmwareVersions | null | undefined;
  readonly controlling: boolean;
  readonly selected: boolean;
  readonly compact: boolean;
  readonly onSelect: () => void;
}) {
  const Icon = device.kind === "usb" ? IconUsb : IconBluetooth;
  const online = device.state === "online";
  const restarting = device.state === "restarting";
  const latest = device.board === "pico" ? versions?.pico?.version : versions?.version;
  const version = device.firmwareVersion;
  const needsUpgrade = online && latest && (!version || version.localeCompare(latest, "en", { numeric: true }) < 0);
  const canRestart = !controlling && online && device.supportsRestart;
  const canDisconnect = !controlling && device.state !== "connecting" && !restarting;

  const live = device.liveStatus;
  const controlText = !online
    ? (device.state === "connecting" ? messages.reconnecting : restarting ? messages.deviceRestart.restarting : messages.deviceView.controlDisconnected)
    : device.kind === "usb" ? messages.deviceView.controlConnectedUsb : messages.deviceView.controlConnectedBle;

  const usbMicEnabled = live ? live.usbMicEnabled : (device.micMode?.usb ?? true);
  const usbCapturing = live ? live.usbMicCapturing : !!device.usbCapturing;
  const usbMicValue = !online
    ? messages.deviceOffline
    : !usbMicEnabled
      ? messages.deviceView.micDisabled
      : usbCapturing
        ? messages.deviceView.micCapturing
        : messages.deviceView.micIdle;
  const usbMicSub = online && device.sampleRate
    ? messages.deviceAudioFormat(device.sampleRate, device.channels ?? 1)
    : undefined;

  const showBtMic = live?.btMicEnabled || device.micMode !== undefined;
  const btMicEnabled = live ? live.btMicEnabled : !!device.micMode?.bluetooth;
  const btConnected = live?.btMicConnected ?? false;
  const btCapturing = live?.btMicCapturing ?? false;
  const btRate = live?.btMicRateHz ?? 0;
  const btValue = !online
    ? messages.deviceOffline
    : !btMicEnabled
      ? messages.deviceView.micDisabled
      : btCapturing
        ? messages.deviceView.micCapturing
        : btConnected
          ? messages.deviceView.btConnected
          : messages.deviceView.btWaiting;
  const btSub = online && btMicEnabled && btCapturing && btRate
    ? `${btRate / 1000} kHz`
    : undefined;

  const activeSourceValue = !online
    ? messages.deviceOffline
    : live
      ? messages.deviceView.sources[live.selectedSource]
      : (device.kind === "usb" ? messages.deviceView.sources.usb : messages.deviceView.sources.ble);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={`group relative flex cursor-pointer flex-col gap-3.5 rounded-[24px] border p-4 text-left backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff]/50 ${
        selected
          ? "border-[#007aff]/65 bg-white/92 ring-2 ring-[#007aff]/15 shadow-[0_10px_28px_rgba(0,122,255,0.12)] dark:border-[#38a1ff]/65 dark:bg-white/[0.1] dark:ring-[#38a1ff]/20"
          : "border-white/85 bg-white/75 shadow-[0_4px_18px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-[#007aff]/35 hover:bg-white/90 hover:shadow-[0_10px_26px_rgba(0,122,255,0.10)] dark:border-white/[0.12] dark:bg-white/[0.06] dark:hover:border-[#38a1ff]/40 dark:hover:bg-white/[0.1]"
      }`}
    >
      {/* Card Top Row: Identity + Quick Hardware Actions */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex size-9 shrink-0 items-center justify-center rounded-2xl ${
              device.kind === "usb"
                ? "bg-teal-500/12 text-teal-600 dark:bg-teal-400/18 dark:text-teal-300"
                : "bg-[#007aff]/12 text-[#007aff] dark:bg-[#38a1ff]/18 dark:text-[#5ab0ff]"
            }`}
          >
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-[15px] font-bold tracking-tight">{device.name}</h3>
              {!compact && (
                <IconChevronRight
                  className="size-4 shrink-0 text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#007aff] dark:group-hover:text-[#38a1ff]"
                  aria-hidden="true"
                />
              )}
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                {device.kind === "usb" ? "USB" : "BLE"}
              </span>
              {version && (
                <span className="rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-semibold text-muted-foreground dark:bg-white/[0.1]">
                  v{version}
                </span>
              )}
              {needsUpgrade && latest && (
                <span
                  className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300"
                  title={messages.firmwareUpgrade(latest)}
                >
                  <IconCircleArrowUp className="size-3" aria-hidden="true" />
                  v{latest}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Direct per-device actions without interfering with card click */}
        <div
          className="flex shrink-0 items-center gap-1"
          onClick={event => event.stopPropagation()}
          onKeyDown={event => event.stopPropagation()}
        >
          {device.state === "offline" && (
            <button
              type="button"
              onClick={event => void reconnectWithSweep(device.id, event.currentTarget)}
              title={device.pairingRequest ? messages.devicePairing.action : messages.reconnect(device.name)}
              aria-label={device.pairingRequest ? messages.devicePairing.action : messages.reconnect(device.name)}
              className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/[0.07] hover:text-foreground dark:hover:bg-white/[0.12]"
            >
              <IconRefresh className="size-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            disabled={!canRestart}
            onClick={() => void player.restartDevice(device.id)}
            title={messages.deviceRestart.action(device.name)}
            aria-label={messages.deviceRestart.action(device.name)}
            className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/[0.07] hover:text-foreground disabled:pointer-events-none disabled:opacity-35 dark:hover:bg-white/[0.12]"
          >
            {restarting ? <IconLoader2 className="size-4 animate-spin" aria-hidden="true" /> : <IconPower className="size-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            disabled={!canDisconnect}
            onClick={() => void player.removeDevice(device.id)}
            title={messages.disconnectDevice}
            aria-label={messages.disconnectDevice}
            className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-rose-500/12 hover:text-destructive disabled:pointer-events-none disabled:opacity-35"
          >
            <IconPlugConnectedX className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live Hardware Status inside the card */}
      <div className="flex flex-col gap-2 border-t border-border/55 pt-3">
        <StatusRow
          label={messages.deviceView.controlLink}
          value={controlText}
          tone={online ? "active" : device.state === "offline" ? "offline" : "warning"}
        />
        <StatusRow
          label={messages.deviceView.usbMic}
          value={usbMicValue}
          subValue={usbMicSub}
          tone={!online ? "offline" : !usbMicEnabled ? "neutral" : usbCapturing ? "active" : "neutral"}
        />
        {showBtMic && (
          <StatusRow
            label={messages.deviceView.btMic}
            value={btValue}
            subValue={btSub}
            tone={!online ? "offline" : !btMicEnabled ? "neutral" : btCapturing || btConnected ? "active" : "warning"}
          />
        )}
        <StatusRow
          label={messages.deviceView.activeSource}
          value={activeSourceValue}
          tone={online ? "neutral" : "offline"}
        />
      </div>
    </div>
  );
}

export function DeviceView({
  state,
  versions,
  onConnect,
}: {
  readonly state: PlayerState;
  readonly versions: FirmwareVersions | null | undefined;
  readonly onConnect: (kind: ConnectionKind, trigger?: Element | null) => void;
}) {
  const [focusedDeviceId, setFocusedDeviceId] = useState<string | null>(() =>
    state.devices.length === 1 ? state.devices[0].id : null,
  );
  const [subTab, setSubTab] = useState<"settings" | "offline">("settings");
  const bundledVersion = versions?.version;
  const connecting = state.choosing !== undefined;
  const focusedDevice = focusedDeviceId
    ? state.devices.find(device => device.id === focusedDeviceId)
    : undefined;
  const busy = state.phase === "playing" || state.phase === "preloading" || state.controlling;
  const rateBusy = state.controlling || state.phase === "playing" || state.phase === "paused";

  // Clear focus cleanly if the focused device was disconnected
  useEffect(() => {
    if (focusedDeviceId && !state.devices.some(device => device.id === focusedDeviceId)) {
      setFocusedDeviceId(null);
    }
  }, [focusedDeviceId, state.devices]);

  // Poll live status for every online device so all Device Status Cards stay live
  const onlineIdsKey = state.devices
    .filter(device => device.state === "online")
    .map(device => device.id)
    .join(",");

  useEffect(() => {
    if (!onlineIdsKey || state.controlling || state.phase === "playing") return;
    const ids = onlineIdsKey.split(",");
    let cancelled = false;
    const poll = async () => {
      for (const id of ids) {
        if (cancelled || player.snapshot().controlling || player.snapshot().phase === "playing") return;
        await player.refreshDeviceStatus(id).catch(() => {});
      }
    };
    void poll();
    const timer = setInterval(() => void poll(), 1800);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [onlineIdsKey, state.controlling, state.phase]);

  if (state.devices.length === 0) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-md flex-col items-center justify-center gap-5 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-3xl bg-[#007aff]/12 text-[#007aff] dark:bg-[#38a1ff]/18 dark:text-[#5ab0ff]">
          <IconDevices className="size-7" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">{messages.deviceView.emptyTitle}</h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GlassButton
            material="tinted"
            size="lg"
            className="bg-[#007aff]/14 text-[#0055cc] dark:bg-[#0a84ff]/22 dark:text-[#7ac0ff]"
            icon={<IconBluetooth className="text-[#007aff] dark:text-[#5ab0ff]" aria-hidden="true" />}
            iconPosition="start"
            disabled={connecting || !bundledVersion}
            onClick={event => onConnect("bluetooth", event.currentTarget)}
          >
            {messages.connectBluetooth}
          </GlassButton>
          <GlassButton
            material="tinted"
            size="lg"
            className="bg-teal-500/14 text-teal-800 dark:bg-teal-400/22 dark:text-teal-200"
            icon={<IconUsb className="text-teal-600 dark:text-teal-400" aria-hidden="true" />}
            iconPosition="start"
            disabled={connecting || !bundledVersion}
            onClick={event => onConnect("usb", event.currentTarget)}
          >
            {messages.connectUsb}
          </GlassButton>
        </div>
      </div>
    );
  }

  // Step 1 — Tiled Device Status Cards Grid
  if (!focusedDevice) {
    return (
      <div className="grid gap-5 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {state.devices.map(device => (
          <DeviceStatusCard
            key={device.id}
            device={device}
            versions={versions}
            controlling={state.controlling}
            selected={false}
            compact={false}
            onSelect={() => {
              player.selectDevice(device.id);
              setFocusedDeviceId(device.id);
            }}
          />
        ))}
      </div>
    );
  }

  // Step 2 — Master-Detail Split Layout: Full-height divider to page bottom, Left = Sticky Devices, Right = Full-Page Scroll Workspace
  return (
    <div className="grid flex-1 lg:grid-cols-[340px_minmax(0,1fr)]">
      <aside className="pt-6 pb-12 lg:border-r lg:border-border/75 lg:pr-7">
        <div className="flex flex-col gap-3.5 lg:sticky lg:top-[82px]">
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="text-xs font-bold tracking-wide text-muted-foreground">
              {messages.deviceView.allDevices} ({state.devices.length})
            </span>
            <button
              type="button"
              onClick={() => setFocusedDeviceId(null)}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-black/[0.06] hover:text-foreground dark:hover:bg-white/[0.1]"
            >
              <IconLayoutGrid className="size-3.5" aria-hidden="true" />
              <span>{messages.deviceView.gridView}</span>
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {state.devices.map(device => (
              <DeviceStatusCard
                key={device.id}
                device={device}
                versions={versions}
                controlling={state.controlling}
                selected={device.id === focusedDevice.id}
                compact
                onSelect={() => {
                  player.selectDevice(device.id);
                  setFocusedDeviceId(device.id);
                }}
              />
            ))}
          </div>
        </div>
      </aside>

      <section className="flex min-w-0 flex-col gap-6 pt-6 pb-12 lg:pl-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/65 pb-4">
          <GlassTabs<"settings" | "offline">
            aria-label={messages.deviceView.title}
            value={subTab}
            onValueChange={setSubTab}
            options={[
              { value: "settings", label: messages.deviceView.settingsTab, icon: <IconSettings aria-hidden="true" /> },
              { value: "offline", label: messages.deviceView.offlineTab, icon: <IconDownload aria-hidden="true" /> },
            ]}
          />
        </div>

        {subTab === "settings" ? (
          <DeviceSettingsPanel device={focusedDevice} busy={busy} rateBusy={rateBusy} />
        ) : (
          <OfflinePanel
            key={focusedDevice.id}
            device={focusedDevice}
            tracks={state.tracks}
            controlling={state.controlling}
          />
        )}
      </section>
    </div>
  );
}
