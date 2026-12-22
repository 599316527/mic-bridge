import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IconCheck, IconCode, IconCopy } from "@tabler/icons-react";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "./components/liquid-glass/glass-dialog";
import type { Device } from "./devices";
import { canPressHid } from "./hid";
import type { HidAction, HidStatus } from "./hid";
import {
  buildHidReportDescriptor,
  defaultHidConfig,
  formatDescriptorHex,
  formatHex,
  formatHidFlags,
  formatUsageName,
  formatUsagePageName,
  hidConfigToJson,
  hidSemanticNames,
  isDefaultHidConfig,
} from "./hid-config";
import type { HidConfig } from "./hid-config";
import { HidMicrophone } from "./hid-microphone";
import { messages } from "./i18n";
import { player } from "./player";
import { localizedMessage } from "./ui-error";

type HidObservation = { status?: HidStatus | undefined; error?: string };

export function hidTargets(devices: readonly Device[], observed: ReadonlyMap<string, HidObservation>, chosenKey: string) {
  const options = devices.flatMap(device => {
    const status = observed.get(device.id)?.status;
    return (device.hidTransports ?? [undefined]).map(transport => ({
      key: `${device.id}/${transport ?? ""}`, device, transport,
      disabled: observed.has(device.id) && !(transport && status?.routes ? status.routes[transport] : status?.ready),
    }));
  });
  const chosen = options.find(option => option.key === chosenKey);
  const target = chosen?.disabled
    ? options.find(option => option.device.id === chosen.device.id && !option.disabled) ?? chosen
    : chosen ?? options.find(option => !option.disabled) ?? options[0];
  return { options, target };
}

function HidDefinitionDialog({
  open,
  onOpenChange,
  deviceName,
  status,
  config,
  isLegacy,
}: {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly deviceName: string;
  readonly status: HidStatus | undefined;
  readonly config: HidConfig;
  readonly isLegacy: boolean;
}) {
  const [copiedKey, setCopiedKey] = useState<string>("");
  const descriptor = useMemo(() => buildHidReportDescriptor(config), [config]);
  const descriptorHex = useMemo(() => formatDescriptorHex(descriptor), [descriptor]);
  const configJson = useMemo(() => hidConfigToJson(config), [config]);
  const isStandard = useMemo(() => isDefaultHidConfig(config), [config]);

  const copyText = (key: string, text: string) => {
    void navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(current => current === key ? "" : current), 1600);
    });
  };

  const vidPid = status
    ? `${status.vid.toString(16).toUpperCase().padStart(4, "0")}:${status.pid.toString(16).toUpperCase().padStart(4, "0")}`
    : undefined;

  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent className="w-[min(42rem,calc(100%-2rem))] text-left">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <GlassDialogTitle>{messages.hid.definitionTitle}</GlassDialogTitle>
          <div className="flex items-center gap-1.5 text-xs font-medium">
            <span className={`rounded-full px-2.5 py-0.5 ${isStandard ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-sky-500/15 text-sky-700 dark:text-sky-300"}`}>
              {isStandard ? messages.hid.definitionStandard : messages.hid.definitionCustom}
            </span>
            {vidPid && (
              <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground dark:bg-white/[0.1]">
                {vidPid}
              </span>
            )}
            <span className="rounded-full bg-black/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground dark:bg-white/[0.1]">
              {descriptor.length} B
            </span>
          </div>
        </div>
        <GlassDialogDescription>
          {deviceName}
          {isLegacy ? ` · ${messages.hid.definitionLegacyNote}` : ""}
        </GlassDialogDescription>

        <div className="flex min-h-0 flex-col gap-4 overflow-y-auto pr-1 text-xs">
          {/* Collections & Report Bit Layout */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
              {messages.hid.collections}
            </h3>
            {config.collections.map((col, ci) => {
              const reports = config.reports
                .map((rep, ri) => ({ rep, ri }))
                .filter(({ rep }) => rep.collectionIdx === ci);
              return (
                <div key={ci} className="rounded-2xl border border-border/70 bg-background/55 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-medium">
                    <span>
                      Collection #{ci}:{" "}
                      <span className="font-mono">{formatHex(col.usagePage)}</span> ({formatUsagePageName(col.usagePage)}) /{" "}
                      <span className="font-mono">{formatHex(col.usage)}</span> ({formatUsageName(col.usagePage, col.usage)})
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-col gap-2">
                    {reports.map(({ rep, ri }) => {
                      const paddedBits = Math.ceil(rep.bitCount / 8) * 8;
                      const byBit = new Map(
                        config.fields.filter(f => f.reportIdx === ri).map(f => [f.bitOffset, f]),
                      );
                      return (
                        <div key={ri} className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                            <span className={`rounded px-1.5 py-0.5 font-semibold ${rep.direction === "input" ? "bg-blue-500/15 text-blue-700 dark:text-blue-300" : "bg-amber-500/15 text-amber-700 dark:text-amber-300"}`}>
                              {rep.direction === "input" ? messages.hid.inputReport : messages.hid.outputReport}
                            </span>
                            <span className="font-mono">
                              {rep.reportId === 0 ? messages.hid.noReportId : `Report ID ${rep.reportId}`}
                            </span>
                            <span>· {rep.bitCount} bit ({paddedBits / 8} B)</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {Array.from({ length: paddedBits }, (_, bit) => {
                              const field = byBit.get(bit);
                              return (
                                <div
                                  key={bit}
                                  className={`flex flex-col items-center rounded-lg border px-2 py-1 text-[10px] leading-tight ${
                                    field
                                      ? "border-border bg-background/90 font-medium text-foreground"
                                      : "border-dashed border-border/60 bg-muted/30 text-muted-foreground/70"
                                  }`}
                                >
                                  <span className="font-mono text-[9px] text-muted-foreground">b{bit}</span>
                                  <span>{field ? (field.semantic === "none" ? formatHex(field.usage) : hidSemanticNames[field.semantic]) : messages.hid.paddingBit}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Semantic Mapping Table */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
              {messages.hid.semantics}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-border/70 bg-background/55">
              <table className="w-full border-collapse text-left text-[11px]">
                <thead>
                  <tr className="border-b border-border/60 text-muted-foreground">
                    <th className="px-2.5 py-2 font-semibold">{messages.hid.direction}</th>
                    <th className="px-2.5 py-2 font-semibold">{messages.hid.semantic}</th>
                    <th className="px-2.5 py-2 font-semibold">{messages.hid.reportBit}</th>
                    <th className="px-2.5 py-2 font-semibold">{messages.hid.usagePage}</th>
                    <th className="px-2.5 py-2 font-semibold">{messages.hid.usageId}</th>
                    <th className="px-2.5 py-2 font-semibold">{messages.hid.attributes}</th>
                  </tr>
                </thead>
                <tbody>
                  {config.fields.map((field, index) => {
                    const rep = config.reports[field.reportIdx]!;
                    return (
                      <tr key={index} className="border-b border-border/40 last:border-b-0">
                        <td className="px-2.5 py-1.5 whitespace-nowrap text-muted-foreground">
                          {rep.direction === "input" ? messages.hid.micToApp : messages.hid.appToMic}
                        </td>
                        <td className="px-2.5 py-1.5 font-medium whitespace-nowrap">
                          {messages.hid.semanticNames[field.semantic]}
                        </td>
                        <td className="px-2.5 py-1.5 font-mono whitespace-nowrap">
                          {rep.reportId === 0 ? "—" : `#${rep.reportId}`} / b{field.bitOffset}
                        </td>
                        <td className="px-2.5 py-1.5 font-mono whitespace-nowrap">
                          {formatHex(field.usagePage)} <span className="font-sans text-muted-foreground">({formatUsagePageName(field.usagePage)})</span>
                        </td>
                        <td className="px-2.5 py-1.5 font-mono whitespace-nowrap">
                          {formatHex(field.usage)} <span className="font-sans text-muted-foreground">({formatUsageName(field.usagePage, field.usage)})</span>
                        </td>
                        <td className="px-2.5 py-1.5 font-mono whitespace-nowrap text-muted-foreground">
                          {formatHidFlags(rep.direction, field.flags)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Raw Report Descriptor Hex */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                {messages.hid.descriptorHex}
              </h3>
              <button
                type="button"
                onClick={() => copyText("hex", descriptorHex)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-black/[0.06] px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-black/[0.1] hover:text-foreground dark:bg-white/[0.1] dark:hover:bg-white/[0.16]"
              >
                {copiedKey === "hex" ? <IconCheck className="size-3" /> : <IconCopy className="size-3" />}
                {copiedKey === "hex" ? messages.hid.copied : messages.hid.copy}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-border/70 bg-background/70 p-2.5 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-all">
              {descriptorHex}
            </pre>
          </div>

          {/* Reusable CLI JSON Config */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                {messages.hid.cliConfigJson}
              </h3>
              <button
                type="button"
                onClick={() => copyText("json", configJson)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-black/[0.06] px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-black/[0.1] hover:text-foreground dark:bg-white/[0.1] dark:hover:bg-white/[0.16]"
              >
                {copiedKey === "json" ? <IconCheck className="size-3" /> : <IconCopy className="size-3" />}
                {copiedKey === "json" ? messages.hid.copied : messages.hid.copy}
              </button>
            </div>
            <pre className="max-h-44 overflow-auto rounded-xl border border-border/70 bg-background/70 p-2.5 font-mono text-[11px] leading-relaxed">
              {configJson}
            </pre>
          </div>
        </div>

        <GlassDialogFooter>
          <GlassDialogClose>{messages.hid.close}</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}

export function HidPanel({ devices }: { readonly devices: readonly Device[] }) {
  const candidates = useMemo(() => devices.filter(device => device.state === "online" && device.supportsHid), [devices]);
  const [chosenKey, setChosenKey] = useState("");
  const [observed, setObserved] = useState<ReadonlyMap<string, HidObservation>>(() => new Map());
  const [configs, setConfigs] = useState<ReadonlyMap<string, HidConfig | null>>(() => new Map());
  const [definitionOpen, setDefinitionOpen] = useState(false);
  const { options, target } = hidTargets(candidates, observed, chosenKey);
  const id = target?.device.id;
  const transport = target?.transport;
  const observation = id ? observed.get(id) : undefined;
  const status = observation?.status;
  const selectedStatus = status?.routes && status.routes.active !== transport ? undefined : status;
  const rawConfig = target?.device.hidConfig ?? (id ? configs.get(id) : undefined);
  const effectiveConfig = useMemo(
    () => rawConfig ?? defaultHidConfig(selectedStatus?.absoluteMute ?? false),
    [rawConfig, selectedStatus?.absoluteMute],
  );
  const isLegacyConfig = rawConfig === null && !target?.device.hidConfig;
  const [busy, setBusy] = useState(false);
  const working = useRef(false);
  const [error, setError] = useState("");
  const [modelError, setModelError] = useState(false);
  const sound = useRef<AudioContext | undefined>(undefined);

  const refreshConfig = useCallback(async (deviceId: string) => {
    try {
      const cfg = await player.readDeviceHidConfig(deviceId);
      setConfigs(prev => {
        const next = new Map(prev);
        next.set(deviceId, cfg ?? null);
        return next;
      });
    } catch {
      // Keep previous config if a transient read fails.
    }
  }, []);

  useEffect(() => {
    if (!id) return;
    void refreshConfig(id);
  }, [id, selectedStatus?.reportId, selectedStatus?.absoluteMute, refreshConfig]);

  useEffect(() => {
    if (!candidates.length) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      const entries = await Promise.all(candidates.map(async ({ id }): Promise<[string, HidObservation]> => {
        try {
          return [id, { status: await player.readDeviceHid(id) }];
        } catch (error) {
          return [id, { error: localizedMessage(error, messages.hid.unavailable) }];
        }
      }));
      if (!active) return;
      const next = new Map(entries);
      const selected = hidTargets(candidates, next, chosenKey).target;
      if (selected?.transport && !selected.disabled) {
        const { device, transport } = selected;
        const status = next.get(device.id)?.status;
        if (status?.routes && status.routes.active !== transport) {
          try {
            next.set(device.id, { status: await player.selectDeviceHidTransport(device.id, transport) });
          } catch (error) {
            next.set(device.id, { status, error: localizedMessage(error, messages.hid.linkFailed) });
          }
        }
      }
      if (active) {
        setObserved(next);
        if (selected && !selected.disabled) setChosenKey(key => key || selected.key);
        timer = setTimeout(() => void poll(), 250);
      }
    };
    void poll();
    return () => { active = false; clearTimeout(timer); };
  }, [candidates, chosenKey]);

  useEffect(() => { setError(""); }, [target?.key]);
  useEffect(() => () => { void sound.current?.close(); }, []);

  const press = async (action: HidAction) => {
    if (!id || target?.disabled || working.current || !canPressHid(selectedStatus, action, effectiveConfig)) return;
    working.current = true;
    setBusy(true);
    setError("");
    try {
      const audio = sound.current ??= new AudioContext();
      void audio.resume().catch(error => setError(localizedMessage(error, messages.hid.soundFailed)));
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const at = audio.currentTime;
      const tones = action === "mute"
        ? (selectedStatus?.mute ? [520, 660] : [660, 420])
        : action === "answer"
          ? [440, 880]
          : [330, 165];
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(tones[0]!, at);
      oscillator.frequency.exponentialRampToValueAtTime(tones[1]!, at + 0.13);
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.12, at + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.18);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(at);
      oscillator.stop(at + 0.2);
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
    } catch (error) {
      setError(localizedMessage(error, messages.hid.soundFailed));
    }
    try {
      await player.pressDeviceHid(id, action, transport);
    } catch (error) {
      setError(localizedMessage(error, messages.hid.failed));
    } finally {
      working.current = false;
      setBusy(false);
    }
  };

  if (!target) return null;
  const message = error || observation?.error;

  return (
    <section className="mt-2 border-t border-border/75 pt-5" aria-label={messages.hid.title}>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold tracking-tight">{messages.hid.title}</h2>
        <button
          type="button"
          onClick={() => {
            if (id) void refreshConfig(id);
            setDefinitionOpen(true);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-black/[0.06] px-2.5 py-0.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-black/[0.1] hover:text-foreground dark:bg-white/[0.1] dark:hover:bg-white/[0.16]"
        >
          <IconCode className="size-3.5" aria-hidden="true" />
          {messages.hid.viewDefinition}
        </button>
      </div>
      <select aria-label={messages.hid.target} value={target.key} disabled={busy}
        onChange={event => setChosenKey(event.target.value)}
        className="mt-3 w-full rounded-lg border border-border bg-background px-2 py-1 text-xs">
        {options.map(({ key, device, transport, disabled }) => <option key={key} value={key} disabled={disabled}>
          {device.name}{transport && ` · ${transport === "usb" ? messages.hid.usbLink : messages.hid.bluetoothLink}`}
        </option>)}
      </select>
      <div className="relative mt-3">
        <HidMicrophone
          status={selectedStatus}
          config={effectiveConfig}
          busy={busy}
          onPress={action => void press(action)}
          onError={() => setModelError(true)}
        />
        {modelError && <p role="alert" className="pb-3 text-center text-xs text-destructive">{messages.hid.modelFailed}</p>}
      </div>
      {message && <p role="alert" className="mt-3 text-center text-xs text-destructive">{message}</p>}
      <HidDefinitionDialog
        open={definitionOpen}
        onOpenChange={setDefinitionOpen}
        deviceName={target.device.name}
        status={selectedStatus}
        config={effectiveConfig}
        isLegacy={isLegacyConfig}
      />
    </section>
  );
}
