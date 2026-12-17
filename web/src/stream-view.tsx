import { HidPanel } from "./hid-panel";
import {
  IconBluetooth,
  IconBroadcast,
  IconLoader2,
  IconPlayerPauseFilled,
  IconPlayerStopFilled,
  IconPlus,
  IconUsb,
} from "@tabler/icons-react";
import type { ConnectionKind } from "./api";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { GlassLayer, GlassSwap } from "./components/liquid-glass/glass-layer";
import { DeviceCapsule } from "./device-capsule";
import { FileName } from "./file-name";
import type { FirmwareVersions } from "./firmware-version";
import { formatDuration } from "./format";
import { messages } from "./i18n";
import { player } from "./player";
import { StreamOptions } from "./stream-options";
import { StreamPlaylist } from "./stream-playlist";
import { Waveform } from "./waveform";

const zeroWaveform = new Uint8Array(512);
type PlayerState = ReturnType<typeof player.snapshot>;

// Droplet geometry for h=40 (`size-10`): GlassLayer separates by `h * (1 + DROPLET_GAP)` = 50px,
// so expanding the trailing spacer by 50px keeps the primary pill symmetrically padded in both states.
const BODY_PAD = 20;
const DROP_PULL = 50;
const transportEase = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none";

/**
 * Stream / pause body with a Stop droplet: while a stream is active the droplet splits off the
 * body's end; once stopped it melts back into the body and disappears (the ActionButton motion).
 */
function StreamTransport({
  playing,
  loading,
  canToggle,
  stopVisible,
  canStop,
  toggleLabel,
  stopLabel,
  groupLabel,
  onToggle,
  onStop,
}: {
  readonly playing: boolean;
  readonly loading: boolean;
  readonly canToggle: boolean;
  readonly stopVisible: boolean;
  readonly canStop: boolean;
  readonly toggleLabel: string;
  readonly stopLabel: string;
  readonly groupLabel: string;
  readonly onToggle: () => void;
  readonly onStop: () => void;
}) {
  const icon = loading
    ? <IconLoader2 className="animate-spin" aria-hidden="true" />
    : playing
      ? <IconPlayerPauseFilled aria-hidden="true" />
      : <IconBroadcast aria-hidden="true" />;
  return (
    <div
      role="group"
      aria-label={groupLabel}
      data-glass-host=""
      data-glass-tempo="quick"
      className={`relative inline-flex h-10 shrink-0 items-center rounded-full text-sm font-semibold whitespace-nowrap select-none text-white transition-colors ${transportEase} ${
        playing
          ? "bg-emerald-600 shadow-[0_6px_18px_rgba(16,185,129,0.28)] dark:bg-emerald-500"
          : "bg-[#007aff] shadow-[0_6px_18px_rgba(0,122,255,0.25)] dark:bg-[#0a84ff]"
      }`}
    >
      <GlassLayer material="tinted" droplet={stopVisible ? "apart" : "merged"} dropletOnPress={false} />
      <button
        type="button"
        aria-label={toggleLabel}
        title={toggleLabel}
        disabled={!canToggle}
        onClick={onToggle}
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0"
        style={{ paddingInline: BODY_PAD }}
      >
        <GlassSwap>{icon}</GlassSwap>
        <GlassSwap>{toggleLabel}</GlassSwap>
      </button>
      <span
        aria-hidden="true"
        className={`shrink-0 transition-[width] ${transportEase}`}
        style={{ width: stopVisible ? DROP_PULL : 0 }}
      />
      <button
        type="button"
        data-glass-drop=""
        aria-label={stopLabel}
        title={stopLabel}
        aria-hidden={!stopVisible || undefined}
        tabIndex={stopVisible ? 0 : -1}
        disabled={!stopVisible || !canStop}
        onClick={onStop}
        className={`absolute top-0 right-0 flex size-10 cursor-pointer items-center justify-center rounded-full outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed [&_svg]:size-4 [&_svg]:shrink-0 ${transportEase} ${
          stopVisible ? "opacity-100 disabled:opacity-40" : "pointer-events-none opacity-0"
        }`}
      >
        <IconPlayerStopFilled aria-hidden="true" />
      </button>
    </div>
  );
}

export function StreamView({
  state,
  versions,
  onAddFiles,
  onConnect,
}: {
  readonly state: PlayerState;
  readonly versions: FirmwareVersions | null | undefined;
  readonly onAddFiles: () => void;
  readonly onConnect: (kind: ConnectionKind, trigger?: Element | null) => void;
}) {
  const bundledVersion = versions?.version;
  const connecting = state.choosing !== undefined;
  const selectedSet = new Set(state.streamDeviceIds);
  const selectedDevices = state.devices.filter(device => selectedSet.has(device.id));
  const selectedOnline = selectedDevices.filter(device => device.state === "online");
  const online = selectedOnline.length > 0;
  const playing = state.phase === "playing";
  const loading = online && state.phase === "preloading";
  const currentTrack = state.tracks.find(track => track.id === state.currentId) ?? state.tracks[0];
  const playbackAction = playing ? messages.pause : messages.stream;
  const canTogglePlay = online && !loading && !state.controlling && state.tracks.length > 0;
  const canStop = !state.controlling && state.phase !== "idle" && state.phase !== "done";
  const stopVisible = state.phase !== "idle" && state.phase !== "done";

  return (
    <div className="flex flex-1 flex-col">
      {/* 1. Full-Width Sticky Top Stream Player Bar (Stream/Stop centered cleanly in 3-column grid!) */}
      <section className="workspace-sticky-bar flex flex-col gap-2" aria-label={messages.controls}>
        <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="min-w-0 justify-self-start">
            {currentTrack ? (
              <FileName className="text-base font-bold tracking-tight" name={currentTrack.file.name} />
            ) : (
              <p className="truncate text-base font-semibold text-muted-foreground">{messages.playlist}</p>
            )}
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
              <span className="sr-only">{messages.playedTime} </span>{formatDuration(state.progress?.played ?? 0)}
              {" / "}
              <span className="sr-only">{messages.loadedTime} </span>{formatDuration(state.progress?.received ?? 0)}
              {" / "}
              <span className="sr-only">{messages.totalTime} </span>
              {currentTrack?.duration === undefined ? "—" : formatDuration(currentTrack.duration)}
            </p>
          </div>

          <div className="justify-self-center">
            <StreamTransport
              playing={playing}
              loading={loading}
              canToggle={canTogglePlay}
              stopVisible={stopVisible}
              canStop={canStop}
              toggleLabel={playbackAction}
              stopLabel={messages.stop}
              groupLabel={messages.controls}
              onToggle={() => void player.togglePlayback()}
              onStop={() => void player.stop()}
            />
          </div>

          <div className="flex justify-self-start md:justify-self-end">
            <StreamOptions state={state} />
          </div>
        </div>

        {loading && <span className="sr-only" role="status">{messages.preloading}</span>}

        <Waveform
          levels={state.waveform ?? zeroWaveform}
          progress={state.progress}
          onSeek={currentTrack && online && !state.controlling ? player.seek : undefined}
        />
      </section>

      {/* 2. Two-Column Open Workspace: Full-height divider to bottom of page + sticky Right Target Devices */}
      <div className="grid flex-1 lg:grid-cols-[minmax(0,1fr)_336px]">
        {/* Left: Audio Queue Table (page scrolls naturally with this table, zero confining rounded box!) */}
        <section className="min-w-0 pt-6 pb-12 lg:pr-8">
          {state.tracks.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
              <img
                className="w-full max-w-[240px] object-contain opacity-95"
                src="/illustrations/empty-playlist.webp"
                width="264"
                height="176"
                alt=""
              />
              <GlassButton
                size="lg"
                icon={<IconPlus aria-hidden="true" />}
                iconPosition="start"
                disabled={state.controlling}
                onClick={onAddFiles}
              >
                {messages.addAudio}
              </GlassButton>
            </div>
          ) : (
            <StreamPlaylist state={state} canPlay={online} onAdd={onAddFiles} />
          )}
        </section>

        {/* Right: Full-height column (vertical divider stretches to page bottom) with sticky inner content */}
        <aside className="pt-6 pb-12 lg:border-l lg:border-border/75 lg:pl-7">
          <div className="flex flex-col gap-4 lg:sticky lg:top-[206px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold tracking-tight">{messages.streamView.targetDevices}</h2>
              <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground dark:bg-white/[0.1]">
                {messages.streamView.targetSelected(selectedDevices.length, selectedOnline.length)}
              </span>
            </div>

            {state.devices.length === 0 ? (
              <div className="flex flex-col gap-2.5 pt-1">
                <GlassButton
                  size="md"
                  material="tinted"
                  className="w-full bg-[#007aff]/14 text-[#0055cc] dark:bg-[#0a84ff]/22 dark:text-[#7ac0ff]"
                  icon={<IconBluetooth className="text-[#007aff] dark:text-[#5ab0ff]" aria-hidden="true" />}
                  iconPosition="start"
                  disabled={connecting || !bundledVersion}
                  onClick={event => onConnect("bluetooth", event.currentTarget)}
                >
                  {messages.connectBluetooth}
                </GlassButton>
                <GlassButton
                  size="md"
                  material="tinted"
                  className="w-full bg-teal-500/14 text-teal-800 dark:bg-teal-400/22 dark:text-teal-200"
                  icon={<IconUsb className="text-teal-600 dark:text-teal-400" aria-hidden="true" />}
                  iconPosition="start"
                  disabled={connecting || !bundledVersion}
                  onClick={event => onConnect("usb", event.currentTarget)}
                >
                  {messages.connectUsb}
                </GlassButton>
              </div>
            ) : (
              <>
                <p className="text-xs leading-relaxed text-muted-foreground">{messages.streamView.targetHint}</p>
                <div className="flex flex-col gap-2.5">
                  {state.devices.map(device => (
                    <DeviceCapsule
                      key={device.id}
                      device={device}
                      versions={versions}
                      mode="stream"
                      streamActive={selectedSet.has(device.id)}
                      onSelect={() => void player.toggleStreamDevice(device.id)}
                    />
                  ))}
                </div>
                {!online && (
                  <p className="text-xs font-medium text-amber-700 dark:text-amber-300">
                    {messages.streamView.noTargetDevices}
                  </p>
                )}
              </>
            )}
            <HidPanel devices={state.devices} selectedIds={state.streamDeviceIds} />
          </div>
        </aside>
      </div>
    </div>
  );
}
