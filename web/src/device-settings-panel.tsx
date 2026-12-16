import { useEffect, useId, useState } from "react";
import { IconChevronDown, IconDice, IconLoader2, IconRotateClockwise, IconX } from "@tabler/icons-react";
import { sampleRates } from "./api";
import type { DeviceAllFormats } from "./api";
import { Checkbox } from "./components/liquid-glass/controls/Checkbox";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from "./components/liquid-glass/glass-button-group";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from "./components/liquid-glass/glass-dropdown-menu";
import { GlassSelect } from "./components/liquid-glass/glass-select";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from "./components/ui/input-group";
import { deviceNamePrefix, deviceSuffixMax, validDeviceSuffix } from "./device-name";
import type { Device } from "./devices";
import { feedback } from "./feedback";
import { messages } from "./i18n";
import { useDarkTheme } from "./lib/theme";
import { randomPairingCode, validPairingCode } from "./pairing";
import type { AudioChannels, AudioFormat } from "./pcm";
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
  const [usbFormat, setUsbFormat] = useState<AudioFormat | undefined>(device.allFormats?.usb);
  const [bleFormat, setBleFormat] = useState<AudioFormat | undefined>(device.allFormats?.ble);
  const [micModeUsb, setMicModeUsb] = useState(device.micMode?.usb ?? true);
  const [micModeBluetooth, setMicModeBluetooth] = useState(device.micMode?.bluetooth ?? false);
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
    setUsbFormat(device.allFormats?.usb);
    setBleFormat(device.allFormats?.ble);
    setMicModeUsb(device.micMode?.usb ?? true);
    setMicModeBluetooth(device.micMode?.bluetooth ?? false);
    setComposingSuffix(undefined);
    setNameError("");
    setSaved(false);
  }, [
    device.id,
    device.suffix,
    device.pairingCode,
    device.sampleRate,
    device.channels,
    device.allFormats,
    device.micMode,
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
  const nameChanged = device.suffix !== undefined && suffix !== device.suffix;

  const hasAllFormats = device.allFormats !== undefined;
  const usbFormatChanged = hasAllFormats && !!usbFormat && !!device.allFormats?.usb &&
    (usbFormat.sampleRate !== device.allFormats.usb.sampleRate || usbFormat.channels !== device.allFormats.usb.channels);
  const bleFormatChanged = hasAllFormats && !!bleFormat && !!device.allFormats?.ble &&
    (bleFormat.sampleRate !== device.allFormats.ble.sampleRate || bleFormat.channels !== device.allFormats.ble.channels);
  const legacyRateChanged = !hasAllFormats && rate !== undefined && rate !== device.sampleRate;
  const legacyChannelsChanged = !hasAllFormats && channels !== undefined && channels !== device.channels;
  const formatChanged = usbFormatChanged || bleFormatChanged || legacyRateChanged || legacyChannelsChanged;
  const formatHint = unavailable || (rateBusy ? sampleRate.busy : !hasAllFormats && !device.supportsSampleRate ? sampleRate.unavailable : "");

  const hasChanges = nameChanged || formatChanged || pairingChanged || micModeChanged;
  const canSave = !saving && composingSuffix === undefined && hasChanges &&
    (!nameChanged || (!nameHint && !nameError && validDeviceSuffix(suffix))) &&
    (!formatChanged || !formatHint) &&
    (!pairingChanged || (!pairingHint && !pairingError)) &&
    (!micModeChanged || (!micModeHint && !micModeError));

  const canRestart = !saving && device.state === "online" && device.supportsRestart &&
    (canSave || (saved && !hasChanges && !nameError && !micModeError && composingSuffix === undefined));

  function resetAll(): void {
    setSuffix(device.suffix ?? "");
    setPairingCode(device.pairingCode ?? "");
    setRate(device.sampleRate);
    setChannels(device.channels);
    setUsbFormat(device.allFormats?.usb);
    setBleFormat(device.allFormats?.ble);
    setMicModeUsb(device.micMode?.usb ?? true);
    setMicModeBluetooth(device.micMode?.bluetooth ?? false);
    setComposingSuffix(undefined);
    setNameError("");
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

  async function save(action: "save" | "restart"): Promise<void> {
    if (action === "restart" ? !canRestart : !canSave) return;
    setSaving(action);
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
      if (formatChanged) {
        fallback = sampleRate.failed;
        if (hasAllFormats) {
          const nextAll: DeviceAllFormats = {
            ...(usbFormat ? { usb: usbFormat } : {}),
            ...(bleFormat ? { ble: bleFormat } : {}),
          };
          await player.setDeviceAllFormats(device.id, nextAll);
          const current = player.snapshot().devices.find(({ id }) => id === device.id);
          if (current?.state !== "online") {
            feedback.toast("error", current?.error || fallback);
            return;
          }
        } else if (rate !== undefined && channels !== undefined) {
          await player.setDeviceFormat(device.id, { sampleRate: rate, channels });
          const current = player.snapshot().devices.find(({ id }) => id === device.id);
          if (current?.state !== "online" || current.sampleRate !== rate || current.channels !== channels) {
            feedback.toast("error", current?.error || fallback);
            return;
          }
        }
        setSaved(true);
        confirmation ||= edit.saved;
      }
      if (action === "restart") {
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

  return (
    <form
      className="flex flex-col gap-7"
      onSubmit={event => {
        event.preventDefault();
        void save("save");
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

        {/* Unified Audio Formats — open hairline layout, no nested rounded boxes */}
        {hasAllFormats ? (
          <div className="grid gap-8 border-t border-border/60 pt-6 md:grid-cols-2">
            {usbFormat && (
              <div className="flex flex-col gap-3">
                <span className="text-sm font-bold tracking-tight">{messages.deviceView.usbFormat}</span>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <GlassSelect
                    label={messages.deviceDownload.sampleRate}
                    className="!w-full"
                    disabled={!!saving || !!formatHint}
                    value={String(usbFormat.sampleRate)}
                    onValueChange={value => {
                      if (!value) return;
                      setUsbFormat({ ...usbFormat, sampleRate: Number(value) });
                      setSaved(false);
                    }}
                    options={rateOptions}
                  />
                  <GlassSelect
                    label={messages.deviceDownload.channels}
                    className="!w-full"
                    disabled={!!saving || !!formatHint}
                    value={String(usbFormat.channels)}
                    onValueChange={value => {
                      if (!value) return;
                      setUsbFormat({ ...usbFormat, channels: value === "2" ? 2 : 1 });
                      setSaved(false);
                    }}
                    options={channelOptions}
                  />
                </div>
              </div>
            )}

            {bleFormat && (
              <div className="flex flex-col gap-3">
                <span className="text-sm font-bold tracking-tight">{messages.deviceView.bleFormat}</span>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <GlassSelect
                    label={messages.deviceDownload.sampleRate}
                    className="!w-full"
                    disabled={!!saving || !!formatHint}
                    value={String(bleFormat.sampleRate)}
                    onValueChange={value => {
                      if (!value) return;
                      setBleFormat({ ...bleFormat, sampleRate: Number(value) });
                      setSaved(false);
                    }}
                    options={rateOptions}
                  />
                  <GlassSelect
                    label={messages.deviceDownload.channels}
                    className="!w-full"
                    disabled={!!saving || !!formatHint}
                    value={String(bleFormat.channels)}
                    onValueChange={value => {
                      if (!value) return;
                      setBleFormat({ ...bleFormat, channels: value === "2" ? 2 : 1 });
                      setSaved(false);
                    }}
                    options={channelOptions}
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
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
        )}

        {formatHint && !unavailable && !saving && hasAllFormats && (
          <p className="text-xs text-muted-foreground">{formatHint}</p>
        )}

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

            <GlassDropdownMenu>
              <GlassButtonGroup size="lg" material="tinted" className="bg-[#007aff] text-white dark:bg-[#0a84ff]">
                <GlassButtonGroupItem
                  type="submit"
                  disabled={!canSave}
                  aria-busy={!!saving}
                >
                  {saving && <IconLoader2 className="animate-spin" aria-hidden="true" />}
                  {rename.save}
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassDropdownMenuTrigger asChild>
                  <GlassButtonGroupItem
                    type="button"
                    aria-label={edit.saveOptions}
                    disabled={!canSave && !canRestart}
                  >
                    <IconChevronDown aria-hidden="true" />
                  </GlassButtonGroupItem>
                </GlassDropdownMenuTrigger>
              </GlassButtonGroup>
              <GlassDropdownMenuContent align="end">
                <GlassDropdownMenuItem disabled={!canRestart} onSelect={() => void save("restart")}>
                  {edit.saveAndRestart}
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>
        </div>
      </form>
  );
}
