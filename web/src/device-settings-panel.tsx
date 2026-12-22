import { useEffect, useId, useMemo, useRef, useState } from "react";
import { IconDice, IconEdit, IconLoader2, IconRotateClockwise, IconX } from "@tabler/icons-react";
import { sampleRates } from "./api";
import { Checkbox } from "./components/liquid-glass/controls/Checkbox";
import { GlassButton } from "./components/liquid-glass/glass-button";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "./components/liquid-glass/glass-dialog";
import { GlassSelect } from "./components/liquid-glass/glass-select";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "./components/ui/input-group";
import { deviceNamePrefix, deviceSuffixMax, validDeviceSuffix } from "./device-name";
import type { Device } from "./devices";
import { feedback } from "./feedback";
import {
  buildHidReportDescriptor,
  defaultHidConfig,
  getHidPreset,
  hidConfigToJson,
  hidConfigsEqual,
  hidPresetKeys,
  matchHidPreset,
  parseHidConfigJson,
} from "./hid-config";
import type { HidConfig } from "./hid-config";
import { messages } from "./i18n";
import { useDarkTheme } from "./lib/theme";
import { randomPairingCode, validPairingCode } from "./pairing";
import type { AudioChannels } from "./pcm";
import { player } from "./player";
import { localizedMessage } from "./ui-error";

export function DeviceSettingsPanel({
  device,
  busy,
  rateBusy,
}: {
  readonly device: Device;
  readonly busy: boolean;
  readonly rateBusy: boolean;
}) {
  const dark = useDarkTheme();
  const [pairingCode, setPairingCode] = useState(device.pairingCode ?? "");
  const [suffix, setSuffix] = useState(device.suffix ?? "");
  const [composingSuffix, setComposingSuffix] = useState<string>();
  const [rate, setRate] = useState<number | undefined>(device.sampleRate);
  const [channels, setChannels] = useState<AudioChannels | undefined>(device.channels);
  const [micModeUsb, setMicModeUsb] = useState(device.micMode?.usb ?? true);
  const [micModeBluetooth, setMicModeBluetooth] = useState(device.micMode?.bluetooth ?? false);
  const [hidDraftConfig, setHidDraftConfig] = useState<HidConfig | undefined>(device.hidConfig);
  const [hidSelection, setHidSelection] = useState<string>(() => matchHidPreset(device.hidConfig));
  const [hidEditorOpen, setHidEditorOpen] = useState(false);
  const [hidJsonText, setHidJsonText] = useState(() => hidConfigToJson(device.hidConfig ?? defaultHidConfig(false)));
  const hidRevertSelection = useRef<string | undefined>(undefined);
  const [saving, setSaving] = useState<"save" | "restart">();
  const [saved, setSaved] = useState(false);
  const [nameError, setNameError] = useState("");

  const pairingId = useId();
  const micModeId = useId();
  const nameId = useId();

  useEffect(() => {
    setSuffix(device.suffix ?? "");
    setPairingCode(device.pairingCode ?? "");
    setRate(device.sampleRate);
    setChannels(device.channels);
    setMicModeUsb(device.micMode?.usb ?? true);
    setMicModeBluetooth(device.micMode?.bluetooth ?? false);
    setHidDraftConfig(device.hidConfig);
    setHidSelection(matchHidPreset(device.hidConfig));
    setHidJsonText(hidConfigToJson(device.hidConfig ?? defaultHidConfig(false)));
    setHidEditorOpen(false);
    hidRevertSelection.current = undefined;
    setComposingSuffix(undefined);
    setNameError("");
    setSaved(false);
  }, [
    device.id,
    device.suffix,
    device.pairingCode,
    device.sampleRate,
    device.channels,
    device.micMode,
    device.hidConfig,
  ]);

  const edit = messages.deviceEdit;
  const rename = messages.deviceRename;
  const sampleRate = messages.deviceSampleRate;
  const channelLabels = messages.deviceChannels;
  const pairing = messages.devicePairing;
  const micModeLabels = messages.deviceMicMode;

  const unavailable = device.state === "offline"
    ? edit.offline
    : device.state === "connecting"
      ? messages.reconnecting
      : device.state === "restarting"
        ? messages.deviceRestart.restarting
        : "";

  const nameHint = unavailable || (device.suffix === undefined ? rename.unavailable : busy ? rename.busy : "");
  const rateHint = unavailable || (!device.supportsSampleRate ? sampleRate.unavailable : rateBusy ? sampleRate.busy : "");
  const channelsHint = unavailable || (!device.supportsChannels ? channelLabels.unavailable : rateBusy ? channelLabels.busy : "");
  const supportsPairing = device.board !== "pico" && device.pairingCode !== undefined;
  const pairingHint = unavailable || (!supportsPairing ? pairing.unavailable : "");
  const pairingChanged = supportsPairing && pairingCode !== device.pairingCode;
  const pairingError = pairingCode && !validPairingCode(pairingCode) ? pairing.invalid : "";
  const supportsMicMode = device.micMode !== undefined;
  const micModeHint = unavailable || (!supportsMicMode ? micModeLabels.unavailable : "");
  const micModeChanged = supportsMicMode && (micModeUsb !== device.micMode!.usb || micModeBluetooth !== device.micMode!.bluetooth);
  const micModeError = supportsMicMode && !micModeUsb && !micModeBluetooth ? micModeLabels.required : "";
  const supportsHidConfig = !!device.supportsHidConfig;
  const hidHint = unavailable || (!supportsHidConfig ? messages.hid.configUnavailable : rateBusy ? messages.hid.configBusy : "");
  const hidChanged = supportsHidConfig && !!hidDraftConfig && !hidConfigsEqual(hidDraftConfig, device.hidConfig);
  const nameChanged = device.suffix !== undefined && suffix !== device.suffix;

  const hidParseResult = useMemo(() => {
    try {
      const parsed = parseHidConfigJson(hidJsonText);
      const descriptor = buildHidReportDescriptor(parsed);
      return { config: parsed, descriptorBytes: descriptor.length, error: "" };
    } catch (error) {
      return { config: undefined, descriptorBytes: 0, error: error instanceof Error ? error.message : String(error) };
    }
  }, [hidJsonText]);

  const rateChanged = rate !== undefined && rate !== device.sampleRate;
  const channelsChanged = channels !== undefined && channels !== device.channels;
  const formatChanged = rateChanged || channelsChanged;

  const hasChanges = nameChanged || formatChanged || pairingChanged || micModeChanged || hidChanged;
  const canSave = !saving && composingSuffix === undefined && hasChanges &&
    (!nameChanged || (!nameHint && !nameError && validDeviceSuffix(suffix))) &&
    (!rateChanged || !rateHint) &&
    (!channelsChanged || !channelsHint) &&
    (!pairingChanged || (!pairingHint && !pairingError)) &&
    (!micModeChanged || (!micModeHint && !micModeError)) &&
    (!hidChanged || !hidHint);

  const canSaveAndRestart = !saving && device.state === "online" &&
    (canSave || (saved && !hasChanges && device.supportsRestart && !nameError && !micModeError && composingSuffix === undefined));

  function resetAll(): void {
    setSuffix(device.suffix ?? "");
    setPairingCode(device.pairingCode ?? "");
    setRate(device.sampleRate);
    setChannels(device.channels);
    setMicModeUsb(device.micMode?.usb ?? true);
    setMicModeBluetooth(device.micMode?.bluetooth ?? false);
    setHidDraftConfig(device.hidConfig);
    setHidSelection(matchHidPreset(device.hidConfig));
    setHidJsonText(hidConfigToJson(device.hidConfig ?? defaultHidConfig(false)));
    setHidEditorOpen(false);
    hidRevertSelection.current = undefined;
    setComposingSuffix(undefined);
    setNameError("");
  }

  function openHidEditor(revertTo?: string): void {
    setHidJsonText(hidConfigToJson(hidDraftConfig ?? device.hidConfig ?? defaultHidConfig(false)));
    hidRevertSelection.current = revertTo;
    setHidEditorOpen(true);
  }

  function handleHidSelectionChange(value: string | null): void {
    if (!value) return;
    if (value === "custom") {
      const previous = hidSelection;
      setHidSelection("custom");
      if (previous !== "custom") {
        openHidEditor(previous);
      }
      return;
    }
    const preset = getHidPreset(value);
    if (!preset) return;
    setHidSelection(value);
    setHidDraftConfig(preset);
    setHidJsonText(hidConfigToJson(preset));
    setSaved(false);
  }

  function handleHidDialogOpenChange(open: boolean): void {
    setHidEditorOpen(open);
    if (!open && hidRevertSelection.current !== undefined) {
      setHidSelection(hidRevertSelection.current);
      hidRevertSelection.current = undefined;
    }
  }

  function applyHidJson(): void {
    if (!hidParseResult.config) return;
    const next = hidParseResult.config;
    hidRevertSelection.current = undefined;
    setHidDraftConfig(next);
    setHidSelection(matchHidPreset(next));
    setHidEditorOpen(false);
    setSaved(false);
  }

  function updateSuffix(value: string): void {
    if (value !== "" && !validDeviceSuffix(value)) {
      setNameError(rename.invalid);
      return;
    }
    setSuffix(value);
    setNameError("");
    setSaved(false);
  }

  async function save(): Promise<void> {
    if (!canSaveAndRestart) return;
    setSaving("restart");
    let fallback = rename.failed;
    let confirmation = "";
    try {
      if (nameChanged) {
        await player.renameDevice(device.id, suffix);
        setSaved(true);
        confirmation = device.board === "esp32s3" ? rename.savedBluetooth : rename.saved;
      }
      if (pairingChanged) {
        fallback = pairing.failed;
        await player.setDevicePairingCode(device.id, pairingCode);
        setSaved(true);
        confirmation ||= pairing.saved;
      }
      if (micModeChanged) {
        fallback = micModeLabels.failed;
        await player.setDeviceMicMode(device.id, { usb: micModeUsb, bluetooth: micModeBluetooth });
        setSaved(true);
        confirmation ||= micModeLabels.saved;
      }
      if (formatChanged && rate !== undefined && channels !== undefined) {
        fallback = rateChanged ? sampleRate.failed : channelLabels.failed;
        await player.setDeviceFormat(device.id, { sampleRate: rate, channels });
        const current = player.snapshot().devices.find(({ id }) => id === device.id);
        if (current?.state !== "online" || current.sampleRate !== rate || current.channels !== channels) {
          feedback.toast("error", current?.error || fallback);
          return;
        }
        setSaved(true);
        confirmation ||= edit.saved;
      }
      if (hidChanged && hidDraftConfig) {
        fallback = messages.hid.configFailed;
        await player.setDeviceHidConfig(device.id, hidDraftConfig);
        setSaved(true);
        confirmation = device.kind === "bluetooth"
          ? messages.hid.configSavedBluetooth
          : (confirmation || messages.hid.configSaved);
      }
      if (device.supportsRestart) {
        fallback = messages.deviceRestart.failed;
        if (await player.restartDevice(device.id)) {
          feedback.toast("success", edit.saved);
        }
      } else if (confirmation) {
        feedback.toast("success", confirmation);
      }
    } catch (error) {
      feedback.toast("error", localizedMessage(error, fallback));
    } finally {
      setSaving(undefined);
    }
  }

  const rateOptions = sampleRates.map(value => ({ value: String(value), label: `${value / 1000} kHz` }));
  const channelOptions = [
    { value: "1", label: channelLabels.mono },
    { value: "2", label: channelLabels.stereo },
  ];
  const hidOptions = [
    ...hidPresetKeys.map(key => ({ value: key, label: messages.hid.configPresets[key] })),
    { value: "custom", label: messages.hid.configCustomOption },
  ];

  return (
    <>
    <form
      className="flex flex-col gap-7"
      onSubmit={event => {
        event.preventDefault();
        void save();
      }}
    >
      {unavailable && (
        <div className="border-l-2 border-amber-500 pl-3.5 text-sm font-medium text-amber-800 dark:text-amber-200">
          {unavailable}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
          {/* Name Suffix with InputGroup */}
          <div className="flex flex-col gap-2">
            <label htmlFor={nameId} className="text-sm font-semibold">{rename.suffix}</label>
            <InputGroup className="h-10" data-disabled={!!saving || !!nameHint ? "true" : undefined}>
              <InputGroupAddon align="inline-start">
                <InputGroupText className="font-mono text-xs">{deviceNamePrefix}</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                id={nameId}
                type="text"
                aria-invalid={!!nameError}
                aria-describedby={nameError || (nameHint && !unavailable && !saving) ? `${nameId}-hint` : undefined}
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
                maxLength={deviceSuffixMax}
                value={composingSuffix ?? suffix}
                disabled={!!saving || !!nameHint}
                onCompositionStart={event => setComposingSuffix(event.currentTarget.value)}
                onCompositionEnd={event => {
                  setComposingSuffix(undefined);
                  updateSuffix(event.currentTarget.value);
                }}
                onChange={event => {
                  if (composingSuffix !== undefined) setComposingSuffix(event.currentTarget.value);
                  else updateSuffix(event.currentTarget.value);
                }}
              />
              {nameChanged && (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    aria-label={messages.deviceView.resetChanges}
                    title={messages.deviceView.resetChanges}
                    disabled={!!saving}
                    onClick={() => { setSuffix(device.suffix ?? ""); setNameError(""); }}
                  >
                    <IconRotateClockwise aria-hidden="true" />
                  </InputGroupButton>
                </InputGroupAddon>
              )}
            </InputGroup>
            {nameError ? (
              <p id={`${nameId}-hint`} className="text-xs text-destructive" role="alert">{nameError}</p>
            ) : nameHint && !unavailable && !saving ? (
              <p id={`${nameId}-hint`} className="text-xs text-muted-foreground">{nameHint}</p>
            ) : null}
          </div>

          {/* Pairing Code with InputGroup */}
          {supportsPairing && (
            <div className="flex flex-col gap-2">
              <label htmlFor={pairingId} className="text-sm font-semibold">{pairing.label}</label>
              <InputGroup className="h-10" data-disabled={!!saving || !!pairingHint ? "true" : undefined}>
                <InputGroupInput
                  id={pairingId}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={5}
                  pattern="[0-9]{5}"
                  value={pairingCode}
                  disabled={!!saving || !!pairingHint}
                  aria-invalid={!!pairingError}
                  aria-describedby={`${pairingId}-hint`}
                  onChange={event => { setPairingCode(event.currentTarget.value); setSaved(false); }}
                />
                <InputGroupAddon align="inline-end">
                  {pairingCode && (
                    <InputGroupButton
                      size="icon-xs"
                      aria-label={messages.flash.close}
                      disabled={!!saving || !!pairingHint}
                      onClick={() => { setPairingCode(""); setSaved(false); }}
                    >
                      <IconX aria-hidden="true" />
                    </InputGroupButton>
                  )}
                  <InputGroupButton
                    size="icon-xs"
                    aria-label={pairing.random}
                    title={pairing.random}
                    disabled={!!saving || !!pairingHint}
                    onClick={() => { setPairingCode(randomPairingCode()); setSaved(false); }}
                  >
                    <IconDice aria-hidden="true" />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              <p id={`${pairingId}-hint`} className="text-xs text-muted-foreground">{pairing.description}</p>
              {pairingError && <p className="text-xs text-destructive" role="alert">{pairingError}</p>}
            </div>
          )}
        </div>

        {/* Unified Microphone Format (shared across USB and Bluetooth streaming) */}
        <div className="grid gap-6 border-t border-border/60 pt-6 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <GlassSelect
              label={sampleRate.label}
              className="!w-full"
              disabled={!!saving || !!rateHint}
              value={rate !== undefined ? String(rate) : null}
              placeholder="—"
              onValueChange={value => {
                if (!value) return;
                setRate(Number(value));
                setSaved(false);
              }}
              options={rateOptions}
            />
            {rateHint && !unavailable && !saving && <p className="text-xs text-muted-foreground">{rateHint}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <GlassSelect
              label={channelLabels.label}
              className="!w-full"
              disabled={!!saving || !!channelsHint}
              value={channels !== undefined ? String(channels) : null}
              placeholder="—"
              onValueChange={value => {
                if (!value) return;
                setChannels(value === "2" ? 2 : 1);
                setSaved(false);
              }}
              options={channelOptions}
            />
            {channelsHint && !unavailable && !saving && <p className="text-xs text-muted-foreground">{channelsHint}</p>}
          </div>
        </div>

        {/* ESP32-S31 Microphone Mode */}
        {supportsMicMode && (
          <fieldset className="flex flex-col gap-3 border-t border-border/60 pt-5" aria-describedby={`${micModeId}-hint`}>
            <legend className="text-sm font-semibold">{micModeLabels.label}</legend>
            <div className="flex flex-wrap gap-6">
              <Checkbox
                theme={dark ? "dark" : "light"}
                color={dark ? "#38a1ff" : "#007aff"}
                checked={micModeUsb}
                disabled={!!saving || !!micModeHint}
                onChange={checked => { setMicModeUsb(checked); setSaved(false); }}
                label={micModeLabels.usb}
              />
              <Checkbox
                theme={dark ? "dark" : "light"}
                color={dark ? "#818cf8" : "#6366f1"}
                checked={micModeBluetooth}
                disabled={!!saving || !!micModeHint}
                onChange={checked => { setMicModeBluetooth(checked); setSaved(false); }}
                label={micModeLabels.bluetooth}
              />
            </div>
            <p id={`${micModeId}-hint`} className="text-xs text-muted-foreground">
              {micModeLabels.description} {messages.deviceView.btHfpNote}
            </p>
            {micModeError && <p className="text-xs text-destructive" role="alert">{micModeError}</p>}
          </fieldset>
        )}

        {/* HID Definition Preset / Custom JSON */}
        {device.supportsHid && (
          <div className="flex flex-col gap-1.5 border-t border-border/60 pt-5">
            <div className="flex flex-wrap items-end gap-2.5">
              <div className="min-w-[220px] flex-1">
                <GlassSelect
                  label={messages.hid.configLabel}
                  className="!w-full"
                  disabled={!!saving || !!hidHint}
                  value={hidSelection}
                  onValueChange={handleHidSelectionChange}
                  options={hidOptions}
                />
              </div>
              {hidSelection === "custom" && (
                <GlassButton
                  type="button"
                  size="lg"
                  icon={<IconEdit aria-hidden="true" />}
                  iconPosition="start"
                  disabled={!!saving || !!hidHint}
                  onClick={() => openHidEditor(undefined)}
                >
                  {messages.hid.configEdit}
                </GlassButton>
              )}
            </div>
            {hidHint && !unavailable && !saving && <p className="text-xs text-muted-foreground">{hidHint}</p>}
          </div>
        )}

        {/* Footer Save Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
          <span className="text-xs text-muted-foreground">
            {!hasChanges && !unavailable ? messages.deviceView.noChanges : ""}
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            {hasChanges && (
              <GlassButton size="md" disabled={!!saving} onClick={resetAll}>
                {messages.deviceView.resetChanges}
              </GlassButton>
            )}

            <GlassButton
              type="submit"
              size="lg"
              material="tinted"
              className="bg-[#007aff] text-white dark:bg-[#0a84ff]"
              disabled={!canSaveAndRestart}
              aria-busy={!!saving}
            >
              {saving && <IconLoader2 className="animate-spin" aria-hidden="true" />}
              {edit.saveAndRestart}
            </GlassButton>
          </div>
        </div>
      </form>

      <GlassDialog open={hidEditorOpen} onOpenChange={handleHidDialogOpenChange}>
        <GlassDialogContent className="w-[min(40rem,calc(100%-2rem))] text-left">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <GlassDialogTitle>{messages.hid.configEditorTitle}</GlassDialogTitle>
            {!hidParseResult.error && (
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                {messages.hid.configDescriptorSize(hidParseResult.descriptorBytes)}
              </span>
            )}
          </div>
          <GlassDialogDescription>{messages.hid.configEditorDescription}</GlassDialogDescription>
          <div className="flex min-h-0 flex-col gap-2">
            <textarea
              aria-label={messages.hid.configEditorTitle}
              spellCheck={false}
              value={hidJsonText}
              onChange={event => setHidJsonText(event.currentTarget.value)}
              className="h-72 w-full resize-y rounded-2xl border border-border/80 bg-background/80 p-3 font-mono text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF]"
            />
            {hidParseResult.error && (
              <p className="text-xs text-destructive" role="alert">{hidParseResult.error}</p>
            )}
          </div>
          <GlassDialogFooter>
            <GlassDialogClose>{messages.hid.configCancel}</GlassDialogClose>
            <GlassButton
              type="button"
              size="lg"
              material="tinted"
              className="bg-[#007aff] text-white dark:bg-[#0a84ff]"
              disabled={!hidParseResult.config}
              onClick={applyHidJson}
            >
              {messages.hid.configApply}
            </GlassButton>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </>
  );
}
