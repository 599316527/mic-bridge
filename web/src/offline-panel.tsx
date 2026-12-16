import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { IconArrowBackUp, IconDownload, IconLoader2, IconPlus, IconTrash } from "@tabler/icons-react";
import { sampleRates } from "./api";
import { CodecOpusIcon, CodecPcmIcon } from "./codec-icons";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { Switch } from "./components/liquid-glass/controls/Switch";
import { Button } from "./components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./components/ui/tooltip";
import type { Device } from "./devices";
import { feedback } from "./feedback";
import { FileName } from "./file-name";
import { formatDuration } from "./format";
import { messages } from "./i18n";
import { useDarkTheme } from "./lib/theme";
import { opusBytes, opusSeconds, supportsOfflineOpus } from "./offline-opus";
import { compressionFirmwareVersion, deleteFirmwareVersion, fileNameFirmwareVersion, fitAudio } from "./offline-transfer";
import type { StorageSegment } from "./offline-transfer";
import { readAudioDuration } from "./pcm";
import type { AudioFormat } from "./pcm";
import { player } from "./player";
import type { Track } from "./player";
import { readOfflinePreferences, saveOfflinePreferences } from "./preferences";
import type { OfflinePreferences } from "./preferences";
import { localizedMessage } from "./ui-error";

const selectClass = "h-8 rounded-lg border border-border bg-background/80 px-2 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:opacity-50";

function audioSeconds(bytes: number, format: AudioFormat, compressed: boolean): number {
  return compressed ? opusSeconds(bytes, format.channels) : bytes / (format.sampleRate * format.channels * 2);
}

const storageTime = (seconds: number) => formatDuration(seconds).padStart(5, "0");

type FileSettings = AudioFormat & { compress: boolean; storeNames: boolean };
type FileOverrides = OfflinePreferences["files"];
type PlannedTrack = { track: Track; settings: FileSettings; bytes: number; duration: number; partial: boolean };

function AudioSettingsCells({
  settings,
  disabled,
  compressionHint,
  namesUnavailable,
  dark,
  onChange,
}: {
  settings?: FileSettings;
  disabled: boolean;
  compressionHint: string;
  namesUnavailable: boolean;
  dark: boolean;
  onChange: (changes: Partial<FileSettings>) => void;
}) {
  const labels = messages.deviceDownload;
  return (
    <>
      <td>
        <select
          aria-label={labels.sampleRate}
          className={selectClass}
          value={settings?.sampleRate ?? ""}
          disabled={disabled}
          onChange={event => onChange({ sampleRate: Number(event.target.value) })}
        >
          {!settings && <option value="" disabled>{labels.sampleRate}</option>}
          {sampleRates.map(rate => <option key={rate} value={rate}>{rate / 1000} kHz</option>)}
        </select>
      </td>
      <td>
        <select
          aria-label={labels.channels}
          className={selectClass}
          value={settings?.channels ?? ""}
          disabled={disabled}
          onChange={event => onChange({ channels: event.target.value === "2" ? 2 : 1 })}
        >
          {!settings && <option value="" disabled>{labels.channels}</option>}
          <option value={1}>{messages.deviceChannels.mono}</option>
          <option value={2}>{messages.deviceChannels.stereo}</option>
        </select>
      </td>
      <td title={compressionHint || undefined}>
        <div
          role="radiogroup"
          aria-label={labels.compression}
          className="inline-flex items-center rounded-full bg-black/[0.06] p-0.5 dark:bg-white/[0.1]"
        >
          <button
            type="button"
            role="radio"
            aria-checked={settings ? !settings.compress : false}
            disabled={disabled}
            onClick={() => onChange({ compress: false })}
            className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-xs font-semibold transition-colors disabled:opacity-40 ${
              settings && !settings.compress
                ? "bg-white text-foreground shadow-xs dark:bg-neutral-700 dark:text-white"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CodecPcmIcon className="size-3.5" />
            <span>PCM</span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={settings ? settings.compress : false}
            disabled={disabled || !!compressionHint}
            onClick={() => onChange({ compress: true })}
            className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-xs font-semibold transition-colors disabled:opacity-40 ${
              settings && settings.compress
                ? "bg-white text-foreground shadow-xs dark:bg-neutral-700 dark:text-white"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CodecOpusIcon className="size-3.5" />
            <span>Opus</span>
          </button>
        </div>
      </td>
      <td title={namesUnavailable ? labels.storeNamesFirmware(fileNameFirmwareVersion) : undefined}>
        {settings ? (
          <Switch
            size="sm"
            theme={dark ? "dark" : "light"}
            color={dark ? "#818cf8" : "#6366f1"}
            label=""
            checked={settings.storeNames}
            disabled={disabled || namesUnavailable}
            onChange={storeNames => onChange({ storeNames })}
          />
        ) : (
          <select
            aria-label={labels.storeNames}
            className={selectClass}
            value=""
            disabled={disabled || namesUnavailable}
            onChange={event => onChange({ storeNames: event.target.value === "on" })}
          >
            <option value="" disabled>{labels.storeNames}</option>
            <option value="on">{labels.on}</option>
            <option value="off">{labels.off}</option>
          </select>
        )}
      </td>
    </>
  );
}

function AudioRow({
  disabled,
  deleteHint,
  pendingDelete = false,
  initialHint,
  onDelete,
  children,
}: {
  disabled: boolean;
  deleteHint?: string;
  pendingDelete?: boolean;
  initialHint?: { message: string; dismiss: () => void } | undefined;
  onDelete: () => void;
  children: ReactNode;
}) {
  const ActionIcon = pendingDelete ? IconArrowBackUp : IconTrash;
  const actionLabel = deleteHint ?? (pendingDelete ? messages.deviceDownload.undoDelete : messages.deleteAudio);
  return (
    <tr>
      {children}
      <td className="cell-actions w-14">
        <Tooltip defaultOpen={!!initialHint} onOpenChange={open => { if (!open) initialHint?.dismiss(); }}>
          <TooltipTrigger asChild>
            <span className="inline-flex rounded-md" tabIndex={disabled || !!deleteHint ? 0 : undefined}>
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                className="hover:text-destructive"
                aria-label={actionLabel}
                disabled={disabled || !!deleteHint}
                onClick={onDelete}
              >
                <ActionIcon aria-hidden="true" />
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>{initialHint?.message ?? actionLabel}</TooltipContent>
        </Tooltip>
      </td>
    </tr>
  );
}

function planTracks(
  tracks: readonly Track[],
  selected: ReadonlySet<string>,
  available: number,
  settingsFor: (id: string) => FileSettings,
) {
  const tracksById = new Map(tracks.map(track => [track.id, track]));
  const planned = new Map<string, PlannedTrack>();
  let allocated = 0;
  for (const id of selected) {
    const track = tracksById.get(id);
    if (!track?.duration) continue;
    const settings = settingsFor(id);
    const { compress: compressed } = settings;
    const format = settings;
    const bytes = compressed
      ? opusBytes(track.duration, format.channels)
      : Math.round(track.duration * format.sampleRate) * format.channels * 2;
    const fit = fitAudio(bytes, available - allocated, format, compressed);
    if (!fit.payload) break;
    const partial = fit.payload < bytes;
    const duration = partial ? Math.min(track.duration, audioSeconds(fit.payload, format, compressed)) : track.duration;
    planned.set(track.id, { track, settings, bytes: fit.allocated, duration, partial });
    allocated += fit.allocated;
  }
  return { planned, allocated };
}

type Storage = Awaited<ReturnType<typeof player.readDeviceStorage>>;
type Transfer = { stored: StorageSegment[]; queued: PlannedTrack[]; completed: number; staged: number; progress: number };
type PendingDeletes = { revision: number; offsets: ReadonlySet<number> };

export function OfflinePanel({
  device,
  tracks,
  controlling,
}: {
  readonly device: Device;
  readonly tracks: readonly Track[];
  readonly controlling: boolean;
}) {
  const dark = useDarkTheme();
  const labels = messages.deviceDownload;
  const [files, setFiles] = useState(tracks);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [deletes, setDeletes] = useState<PendingDeletes>();
  const [showInitialStorageHint, setShowInitialStorageHint] = useState<boolean>();
  const [preferences, setPreferences] = useState(readOfflinePreferences);
  const [fileSettings, setFileSettings] = useState(() => preferences.files);
  const defaultFormat: AudioFormat = {
    sampleRate: preferences.format?.sampleRate ?? device.sampleRate ?? sampleRates[0],
    channels: preferences.format?.channels ?? device.channels ?? 1,
  };
  const [opusSupported, setOpusSupported] = useState<boolean>();
  const [storage, setStorage] = useState<Storage>();
  const [reading, setReading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [transfer, setTransfer] = useState<Transfer>();
  const filesId = useId();
  const picker = useRef<HTMLInputElement>(null);

  const ready = device.state === "online" && device.supportsStorage;
  const canCompress = !!device.firmwareVersion &&
    device.firmwareVersion.localeCompare(compressionFirmwareVersion, "en", { numeric: true }) >= 0;
  const canStoreNames = !!device.firmwareVersion &&
    device.firmwareVersion.localeCompare(fileNameFirmwareVersion, "en", { numeric: true }) >= 0;
  const compressionHint = !canCompress
    ? labels.compressionFirmware(compressionFirmwareVersion)
    : opusSupported === true ? "" : labels.compressionBrowser;
  const compressionSupported = canCompress && opusSupported === true;

  function settingsFor(id: string, overrides: FileOverrides = fileSettings): FileSettings {
    const custom = overrides[id];
    return {
      sampleRate: custom?.sampleRate ?? defaultFormat.sampleRate,
      channels: custom?.channels ?? defaultFormat.channels,
      compress: compressionSupported && (custom?.compress ?? preferences.compress),
      storeNames: canStoreNames && (custom?.storeNames ?? preferences.storeNames),
    };
  }

  const pendingDeletes = deletes?.revision === storage?.revision ? deletes : undefined;
  const retained = storage?.segments.filter(segment => !pendingDeletes?.offsets.has(segment.offset)) ?? [];
  const capacity = storage?.capacity ?? 0;
  const baseUsed = retained.reduce((total, segment) => total + segment.bytes, 0);
  const available = capacity - baseUsed;
  const plan = planTracks(files, selected, available, settingsFor);
  const writing = transfer !== undefined;
  const busy = !ready || reading || adding || writing || controlling;
  const canSelectAnother = available > plan.allocated;
  const canDeleteStored = storage?.revision !== undefined;

  useEffect(() => {
    let current = true;
    void Promise.all([supportsOfflineOpus(1), supportsOfflineOpus(2)]).then(results => {
      if (current) setOpusSupported(results.every(Boolean));
    });
    return () => { current = false; };
  }, []);

  useEffect(() => {
    const updated = new Map(tracks.map(track => [track.id, track]));
    setFiles(current => current.map(track => updated.get(track.id) ?? track));
  }, [tracks]);

  useEffect(() => {
    if (!ready) {
      setDeletes(undefined);
      setStorage(undefined);
      setReading(false);
      return;
    }
    let current = true;
    setReading(true);
    void player.readDeviceStorage(device.id).then(space => {
      if (!current) return;
      setShowInitialStorageHint(shown => shown ??
        (space.revision !== undefined && space.used === space.capacity && space.segments.length > 0));
      setStorage(space);
    }, error => {
      if (current) feedback.toast("error", localizedMessage(error, labels.spaceFailed));
    }).finally(() => {
      if (current) setReading(false);
    });
    return () => { current = false; };
  }, [device.id, device.state, ready, labels.spaceFailed]);

  const applySelection = (next: ReadonlySet<string>, source = files, overrides = fileSettings) => {
    setSelected(new Set(planTracks(source, next, available, id => settingsFor(id, overrides)).planned.keys()));
  };

  function updatePreferences(changes: Partial<OfflinePreferences>): void {
    const next = { ...preferences, ...changes };
    setPreferences(next);
    saveOfflinePreferences(next);
  }

  function changeSettings(ids: readonly string[], changes: Partial<FileSettings>): void {
    const next = { ...fileSettings };
    const saved = { ...preferences.files };
    const savedIds = new Set(tracks.map(track => track.id));
    for (const id of ids) {
      next[id] = { ...next[id], ...changes };
      if (savedIds.has(id)) saved[id] = next[id];
    }
    setFileSettings(next);
    updatePreferences({ files: saved });
    applySelection(selected, files, next);
  }

  async function refreshStorage(): Promise<Storage | undefined> {
    try {
      const updated = await player.readDeviceStorage(device.id);
      setStorage(updated);
      return updated;
    } catch (error) {
      setStorage(undefined);
      feedback.toast("error", localizedMessage(error, labels.spaceFailed));
    }
  }

  function removeLocal(ids: readonly string[]): void {
    const removed = new Set(ids);
    const next = files.filter(file => !removed.has(file.id));
    setFiles(next);
    applySelection(selected, next);
  }

  function removeFiles(ids: readonly string[], offsets: readonly number[]): void {
    if (busy) return;
    if (ids.length) removeLocal(ids);
    if (!offsets.length) return;
    const revision = storage?.revision;
    if (revision === undefined) {
      feedback.toast("warning", labels.deleteFirmware(deleteFirmwareVersion));
      return;
    }
    setDeletes({ revision, offsets: new Set([...(pendingDeletes?.offsets ?? []), ...offsets]) });
  }

  function undoDelete(offset: number): void {
    if (!pendingDeletes) return;
    const offsets = new Set(pendingDeletes.offsets);
    offsets.delete(offset);
    setDeletes(offsets.size ? { ...pendingDeletes, offsets } : undefined);
  }

  async function addFiles(added: File[]): Promise<void> {
    if (busy || !added.length) return;
    setAdding(true);
    try {
      const extra = await Promise.all(added.map(async file => ({
        id: crypto.randomUUID(), file, duration: await readAudioDuration(file),
      })));
      if (extra.some(track => track.duration === undefined)) feedback.toast("error", messages.errors.audioDecodeFailed);
      const next = [...files, ...extra];
      setFiles(next);
      applySelection(new Set([...selected, ...extra.map(track => track.id)]), next);
    } catch (error) {
      feedback.toast("error", localizedMessage(error, messages.errors.audioDecodeFailed));
    } finally {
      setAdding(false);
    }
  }

  async function download(): Promise<void> {
    if (busy || !storage || (!plan.planned.size && !pendingDeletes)) return;
    const queued = [...plan.planned.values()];
    const segments = [...retained];
    const remaining = new Set(pendingDeletes?.offsets);
    let expectedRevision = pendingDeletes?.revision;
    let completed = 0;
    let written = 0;
    setTransfer({ stored: [...segments], queued, completed, staged: 0, progress: 0 });
    try {
      await player.syncDeviceAudio(
        device.id,
        queued.map(({ track, settings }) => ({
          file: track.file, format: settings, compressed: settings.compress, storeNames: settings.storeNames,
        })),
        (staged, segment) => {
          if (segment) {
            segments.push(segment);
            ++completed;
            written += segment.bytes;
          }
          setTransfer({
            stored: [...segments],
            queued,
            completed,
            staged,
            progress: Math.min(100, Math.round((100 * (written + staged)) / (plan.allocated || 1))),
          });
        },
        pendingDeletes && {
          offsets: [...pendingDeletes.offsets],
          revision: pendingDeletes.revision,
          onDeleted: offset => {
            remaining.delete(offset);
            expectedRevision = pendingDeletes.revision + pendingDeletes.offsets.size - remaining.size;
          },
        },
      );
      feedback.toast("success", queued.length ? labels.done : labels.deleteDone);
    } catch (error) {
      feedback.toast("error", localizedMessage(error, labels.failed));
    } finally {
      const fresh = await refreshStorage();
      setDeletes(remaining.size && expectedRevision !== undefined && fresh?.revision === expectedRevision
        ? { revision: expectedRevision, offsets: remaining }
        : undefined);
      if (completed) {
        setSelected(current => {
          const next = new Set(current);
          for (const { track } of queued.slice(0, completed)) next.delete(track.id);
          return next;
        });
      }
      setTransfer(undefined);
    }
  }

  function startTransfer(): void {
    if (!pendingDeletes) {
      void download();
      return;
    }
    feedback.alert({
      title: labels.download,
      message: labels.deleteOnTransfer(pendingDeletes.offsets.size),
      action: { label: labels.download, run: () => void download() },
    });
  }

  const stored = transfer?.stored ?? retained;
  const pending = transfer ? transfer.queued.slice(transfer.completed) : [...plan.planned.values()];
  const storedBytes = stored.reduce((total, segment) => total + segment.bytes, 0);
  const pendingBytes = pending.reduce((total, segment) => total + segment.bytes, 0);
  const usedDuration = stored.reduce((total, segment) => total +
    (segment.duration ?? audioSeconds(segment.bytes, defaultFormat, false)), 0);
  const pendingDuration = pending.reduce((total, segment) => total + segment.duration, 0);
  const referenceFormat = pending[0]?.settings ?? defaultFormat;
  const referenceCompressed = pending[0]?.settings.compress ?? (compressionSupported && preferences.compress);
  const freePayload = fitAudio(Infinity, capacity - storedBytes - pendingBytes, referenceFormat, referenceCompressed).payload;
  const storageBlocks = [
    ...stored.map(({ bytes, offset }) => ({ key: offset, bytes, pending: false, staged: 0 })),
    ...pending.map(({ bytes, track }, i) => ({ key: track.id, bytes, pending: true, staged: i === 0 ? transfer?.staged ?? 0 : 0 })),
  ];
  const percent = (bytes: number) => `${Math.min(100, (100 * bytes) / (capacity || 1))}%`;
  const selectedIds = [...plan.planned.keys()];
  const selectedCount = selectedIds.length;
  const selectableIds = files.filter(track => Boolean(track.duration)).map(track => track.id);
  const allLocalSelected = selectableIds.length > 0 && selectedCount === selectableIds.length;

  return (
    <div className="flex flex-col gap-5">
      <input
        ref={picker}
        type="file"
        accept="audio/*"
        hidden
        multiple
        onChange={event => {
          const added = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          void addFiles(added);
        }}
      />

      {!device.supportsStorage && device.state === "online" && (
        <div className="border-l-2 border-amber-500 pl-3.5 text-sm font-medium text-amber-800 dark:text-amber-200">
          {labels.unavailable}
        </div>
      )}

      {/* Storage Capacity Strip (Open, full-width, zero outer box) */}
      <div className="flex flex-col gap-2">
        {!!transfer?.queued.length && (
          <span className="sr-only" role="progressbar" aria-label={labels.working} aria-valuenow={transfer.progress} />
        )}
        <div className="flex h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          {storageBlocks.map(({ key, bytes, pending: isPending, staged }) => (
            <span
              key={key}
              className={`offline-segment ${isPending ? "bg-primary/35" : "bg-foreground/65"}`}
              style={{ width: percent(bytes) }}
            >
              {staged > 0 && (
                <span className="block h-full bg-primary" style={{ width: `${Math.min(100, (100 * staged) / bytes)}%` }} />
              )}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs tabular-nums text-muted-foreground">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-foreground/65" aria-hidden="true" />
              {pendingDeletes ? labels.retained : labels.used} {storageTime(usedDuration)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-primary/35" aria-hidden="true" />
              {labels.toWrite} {storageTime(pendingDuration)}
            </span>
            <span>{labels.free} {storageTime(audioSeconds(freePayload, referenceFormat, referenceCompressed))}</span>
          </div>
          <span>{labels.formatChange}</span>
        </div>
      </div>

      {/* Unified Open Audio Table Toolbar (matches StreamPlaylist toolbar: Add Audio LEFT of Selected Count!) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <GlassButton
            size="sm"
            icon={<IconPlus aria-hidden="true" />}
            iconPosition="start"
            disabled={busy}
            onClick={() => picker.current?.click()}
          >
            {labels.add}
          </GlassButton>
          <span className="text-xs font-medium tabular-nums text-muted-foreground">
            {labels.selectedFiles(selectedCount)}
          </span>
          {selectedCount > 0 && (
            <GlassButton
              size="sm"
              className="text-destructive"
              icon={<IconTrash aria-hidden="true" />}
              iconPosition="start"
              disabled={busy}
              onClick={() => removeFiles(selectedIds, [])}
            >
              {labels.deleteSelected}
            </GlassButton>
          )}
          {adding && <span role="status" className="text-xs text-muted-foreground">{labels.reading}</span>}
        </div>

        <GlassButton
          size="md"
          material="tinted"
          className="bg-teal-600 text-white shadow-[0_6px_16px_rgba(13,148,136,0.24)] dark:bg-teal-500"
          icon={writing ? <IconLoader2 className="animate-spin" aria-hidden="true" /> : <IconDownload aria-hidden="true" />}
          iconPosition="start"
          disabled={busy || !storage || (!plan.planned.size && !pendingDeletes)}
          onClick={startTransfer}
        >
          {transfer ? (transfer.queued.length ? labels.working : labels.deleting) : labels.download}
        </GlassButton>
      </div>

      {/* Unified Full-Page-Scrolling Audio Table (page scrolls cleanly, zero inner vertical scrollbar!) */}
      <div className="min-w-0 overflow-x-auto lg:overflow-visible">
        <TooltipProvider>
          <table className="audio-table w-full min-w-[700px] lg:min-w-0 table-fixed" aria-label={labels.offlinePlayback}>
            <colgroup>
              <col className="w-11" />
              <col />
              <col className="w-[70px]" />
              <col className="w-[96px]" />
              <col className="w-[92px]" />
              <col className="w-[152px]" />
              <col className="w-[96px]" />
              <col className="w-12" />
            </colgroup>
            <thead>
              {selectedCount > 1 && (
                <tr className="bg-[#007aff]/[0.05] dark:bg-[#38a1ff]/[0.08]">
                  <td colSpan={3} className="py-2 px-3 text-xs font-semibold text-[#005ecb] dark:text-[#7ac0ff]">
                    {labels.selectedFiles(selectedCount)}
                  </td>
                  <AudioSettingsCells
                    disabled={busy || !selectedIds.length}
                    compressionHint={compressionHint}
                    namesUnavailable={!canStoreNames}
                    dark={dark}
                    onChange={changes => changeSettings(selectedIds, changes)}
                  />
                  <td />
                </tr>
              )}
              <tr>
                <th scope="col" className="cell-check">
                  <input
                    type="checkbox"
                    className="audio-checkbox"
                    checked={allLocalSelected}
                    disabled={busy || selectableIds.length === 0 || (!allLocalSelected && !canSelectAnother)}
                    aria-label={messages.selectAllTracks}
                    ref={node => { if (node) node.indeterminate = selectedCount > 0 && !allLocalSelected; }}
                    onChange={event => applySelection(event.currentTarget.checked ? new Set(selectableIds) : new Set())}
                  />
                </th>
                <th scope="col">{labels.fileName}</th>
                <th scope="col">{labels.duration}</th>
                <th scope="col">{labels.sampleRate}</th>
                <th scope="col">{labels.channels}</th>
                <th scope="col" title={labels.compressionCodec}>{labels.compression}</th>
                <th scope="col">{labels.storeNames}</th>
                <th scope="col"><span className="sr-only">{messages.deleteAudio}</span></th>
              </tr>
            </thead>
            <tbody>
              {storage?.segments.map(({ offset, name, duration, format, compressed }, i) => {
                const nameId = `${filesId}-stored-${offset}`;
                const marked = pendingDeletes?.offsets.has(offset) ?? false;
                return (
                  <AudioRow
                    key={offset}
                    disabled={busy}
                    pendingDelete={marked}
                    initialHint={i === 0 && showInitialStorageHint ? {
                      message: labels.storageFullDeleteHint, dismiss: () => setShowInitialStorageHint(false),
                    } : undefined}
                    {...(!canDeleteStored ? { deleteHint: labels.deleteFirmware(deleteFirmwareVersion) } : {})}
                    onDelete={() => marked ? undoDelete(offset) : removeFiles([], [offset])}
                  >
                    <td className="cell-check" />
                    <td>
                      <div className="flex min-w-0 items-center gap-2">
                        <FileName
                          id={nameId}
                          name={name ?? labels.storedAudio(i + 1)}
                          className={marked ? "font-medium line-through text-muted-foreground" : "font-medium"}
                        />
                        <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
                          {labels.onDevice}
                        </span>
                        {marked && <span className="sr-only">{labels.pendingDelete}</span>}
                      </div>
                    </td>
                    <td className="cell-duration">{duration === undefined ? "—" : formatDuration(duration)}</td>
                    <td className="tabular-nums text-[13px]">{format ? `${format.sampleRate / 1000} kHz` : "—"}</td>
                    <td className="text-[13px]">{format ? format.channels === 1 ? messages.deviceChannels.mono : messages.deviceChannels.stereo : "—"}</td>
                    <td className="text-[13px]">
                      {compressed === undefined ? (
                        "—"
                      ) : compressed ? (
                        <span className="inline-flex items-center gap-1 font-medium text-[#005ecb] dark:text-[#7ac0ff]">
                          <CodecOpusIcon className="size-3.5" />
                          Opus
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-medium text-foreground">
                          <CodecPcmIcon className="size-3.5" />
                          PCM
                        </span>
                      )}
                    </td>
                    <td className="text-[13px]">{name ? labels.on : labels.off}</td>
                  </AudioRow>
                );
              })}

              {files.map(track => {
                const queued = plan.planned.get(track.id);
                const checked = writing ? selected.has(track.id) : !!queued;
                const nameId = `${filesId}-${track.id}`;
                return (
                  <AudioRow key={track.id} disabled={busy} onDelete={() => removeFiles([track.id], [])}>
                    <td className="cell-check">
                      <input
                        type="checkbox"
                        className="audio-checkbox"
                        checked={checked}
                        aria-labelledby={nameId}
                        aria-describedby={queued?.partial ? `${nameId}-partial` : undefined}
                        disabled={busy || !track.duration || (!checked && !canSelectAnother)}
                        onChange={event => {
                          const next = new Set(selected);
                          if (event.target.checked) next.add(track.id);
                          else next.delete(track.id);
                          applySelection(next);
                        }}
                      />
                    </td>
                    <td>
                      <FileName id={nameId} name={track.file.name} className="font-medium" />
                      {queued?.partial && (
                        <p id={`${nameId}-partial`} className="text-xs whitespace-normal text-muted-foreground">
                          {labels.partial}
                        </p>
                      )}
                    </td>
                    <td className="cell-duration">{track.duration === undefined ? "—" : formatDuration(track.duration)}</td>
                    <AudioSettingsCells
                      settings={settingsFor(track.id)}
                      disabled={busy}
                      compressionHint={compressionHint}
                      namesUnavailable={!canStoreNames}
                      dark={dark}
                      onChange={changes => changeSettings([track.id], changes)}
                    />
                  </AudioRow>
                );
              })}
            </tbody>
          </table>
        </TooltipProvider>
      </div>
    </div>
  );
}
