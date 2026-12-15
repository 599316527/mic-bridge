import { useEffect, useId, useState } from "react";
import { IconChevronDown, IconDice, IconLoader2, IconPencil } from "@tabler/icons-react";
import { sampleRates } from "./api";
import { Button } from "./components/ui/button";
import { ButtonGroup } from "./components/ui/button-group";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "./components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "./components/ui/dropdown-menu";
import { Input } from "./components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./components/ui/input-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "./components/ui/tooltip";
import { deviceNamePrefix, deviceSuffixMax, validDeviceSuffix } from "./device-name";
import type { Device } from "./devices";
import { feedback } from "./feedback";
import { messages } from "./i18n";
import type { AudioChannels } from "./pcm";
import { player } from "./player";
import { randomPairingCode, validPairingCode } from "./pairing";
import { localizedMessage } from "./ui-error";

const formatSelectClass = "min-h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-50";

export function DeviceEditDialog({ device, busy, rateBusy }: { device: Device; busy: boolean; rateBusy: boolean }) {
  const [open, setOpen] = useState(false);
  const [pairingCode, setPairingCode] = useState("");
  const [suffix, setSuffix] = useState("");
  const [composingSuffix, setComposingSuffix] = useState<string>();
  const [rate, setRate] = useState<number>();
  const [channels, setChannels] = useState<AudioChannels>();
  const [micModeUsb, setMicModeUsb] = useState(true);
  const [micModeBluetooth, setMicModeBluetooth] = useState(false);
  const [saving, setSaving] = useState<"save" | "restart">();
  const [saved, setSaved] = useState(false);
  const [nameError, setNameError] = useState("");
  const pairingId = useId();
  const micModeId = useId();
  const nameId = useId();
  const rateId = useId();
  const channelsId = useId();
  const edit = messages.deviceEdit;
  const rename = messages.deviceRename;
  const sampleRate = messages.deviceSampleRate;
  const channelLabels = messages.deviceChannels;
  const pairing = messages.devicePairing;
  const micModeLabels = messages.deviceMicMode;
  const unavailable = device.state === "offline" ? edit.offline : device.state === "connecting" ? messages.reconnecting :
    device.state === "restarting" ? messages.deviceRestart.restarting : "";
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
  const disabledReason = nameHint && rateHint && channelsHint && pairingHint && micModeHint
    ? unavailable || (device.supportsSampleRate ? rateHint : device.suffix !== undefined ? nameHint : edit.unavailable)
    : "";
  const nameChanged = device.suffix !== undefined && suffix !== device.suffix;
  const rateChanged = rate !== undefined && rate !== device.sampleRate;
  const channelsChanged = channels !== undefined && channels !== device.channels;
  const formatChanged = rateChanged || channelsChanged;
  const canSave = !saving && composingSuffix === undefined && (nameChanged || formatChanged || pairingChanged || micModeChanged) &&
    (!nameChanged || !nameHint && !nameError && validDeviceSuffix(suffix)) && (!rateChanged || !rateHint) &&
    (!channelsChanged || !channelsHint) && (!pairingChanged || !pairingHint && !pairingError) &&
    (!micModeChanged || !micModeHint && !micModeError);
  const canRestart = !saving && device.state === "online" && device.supportsRestart &&
    (canSave || saved && !nameChanged && !formatChanged && !pairingChanged && !micModeChanged && !nameError && !micModeError && composingSuffix === undefined);
  const action = edit.action(device.name);
  const button = (
    <Button type="button" size="icon" variant="ghost" aria-label={action} disabled={!!disabledReason}>
      <IconPencil aria-hidden="true" />
    </Button>
  );

  useEffect(() => {
    if (open && !saving && device.state === "offline") feedback.toast("warning", edit.offline);
  }, [open, saving, device.state, edit.offline]);

  function changeOpen(next: boolean): void {
    if (saving) return;
    if (next) {
      setSuffix(device.suffix ?? "");
      setPairingCode(device.pairingCode ?? "");
      setRate(device.sampleRate);
      setChannels(device.channels);
      setMicModeUsb(device.micMode?.usb ?? true);
      setMicModeBluetooth(device.micMode?.bluetooth ?? false);
      setComposingSuffix(undefined);
      setNameError("");
      setSaved(false);
    }
    setOpen(next);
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
      if (action === "restart") {
        fallback = messages.deviceRestart.failed;
        if (await player.restartDevice(device.id)) {
          setOpen(false);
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

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <Tooltip>
        {disabledReason ? (
          <TooltipTrigger asChild>
            <span tabIndex={0} role="group" aria-label={action}
              className="inline-flex shrink-0 cursor-not-allowed rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
              {button}
            </span>
          </TooltipTrigger>
        ) : (
          <TooltipTrigger asChild><DialogTrigger asChild>{button}</DialogTrigger></TooltipTrigger>
        )}
        <TooltipContent>{(disabledReason || action).replace(/[.。]$/, "")}</TooltipContent>
      </Tooltip>
      <DialogContent aria-describedby={undefined}
        className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2*var(--gutter))] w-[calc(100%-2*var(--gutter))] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-popover p-6 text-popover-foreground sm:p-8">
        <DialogTitle className="text-xl font-semibold">{edit.title}</DialogTitle>
        <form className="mt-5 flex flex-col gap-5" onSubmit={event => {
          event.preventDefault();
          void save("save");
        }}>
          <div className="flex flex-col gap-2">
            <label htmlFor={nameId} className="text-sm font-medium">{rename.suffix}</label>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span aria-hidden="true">{deviceNamePrefix}</span>
              <Input id={nameId} type="text" aria-invalid={!!nameError}
                aria-describedby={nameError || nameHint && !unavailable && !saving ? `${nameId}-hint` : undefined}
                autoCapitalize="none" autoComplete="off" spellCheck={false} maxLength={deviceSuffixMax}
                value={composingSuffix ?? suffix} disabled={!!saving || !!nameHint}
                onCompositionStart={event => setComposingSuffix(event.currentTarget.value)}
                onCompositionEnd={event => {
                  setComposingSuffix(undefined);
                  updateSuffix(event.currentTarget.value);
                }}
                onChange={event => {
                  if (composingSuffix !== undefined) setComposingSuffix(event.currentTarget.value);
                  else updateSuffix(event.currentTarget.value);
                }} />
            </div>
            {nameError ? <p id={`${nameId}-hint`} className="text-sm text-destructive" role="alert">{nameError}</p> :
              nameHint && !unavailable && !saving && <p id={`${nameId}-hint`} className="text-sm text-muted-foreground">{nameHint}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={rateId} className="text-sm font-medium">{sampleRate.label}</label>
            <select id={rateId} value={rate ?? ""} disabled={!!saving || !!rateHint}
              aria-describedby={rateHint && !unavailable && !saving ? `${rateId}-hint` : undefined}
              className={formatSelectClass}
              onChange={event => {
                setRate(Number(event.currentTarget.value));
                setSaved(false);
              }}>
              {rate === undefined && <option value="">—</option>}
              {sampleRates.map(value => <option key={value} value={value}>{value / 1000} kHz</option>)}
            </select>
            {rateHint && !unavailable && !saving && <p id={`${rateId}-hint`} className="text-sm text-muted-foreground">{rateHint}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={channelsId} className="text-sm font-medium">{channelLabels.label}</label>
            <select id={channelsId} value={channels ?? ""} disabled={!!saving || !!channelsHint}
              aria-describedby={channelsHint && !unavailable && !saving ? `${channelsId}-hint` : undefined}
              className={formatSelectClass}
              onChange={event => {
                setChannels(event.currentTarget.value === "2" ? 2 : 1);
                setSaved(false);
              }}>
              {channels === undefined && <option value="">—</option>}
              <option value="1">{channelLabels.mono}</option>
              <option value="2">{channelLabels.stereo}</option>
            </select>
            {channelsHint && !unavailable && !saving &&
              <p id={`${channelsId}-hint`} className="text-sm text-muted-foreground">{channelsHint}</p>}
          </div>
          {supportsPairing && <div className="flex flex-col gap-2">
            <label htmlFor={pairingId} className="text-sm font-medium">{pairing.label}</label>
            <InputGroup>
              <InputGroupInput id={pairingId} type="text" inputMode="numeric" autoComplete="off" maxLength={5}
                pattern="[0-9]{5}" value={pairingCode} disabled={!!saving || !!pairingHint}
                aria-invalid={!!pairingError} aria-describedby={`${pairingId}-hint`}
                onChange={event => { setPairingCode(event.currentTarget.value); setSaved(false); }} />
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label={pairing.random} title={pairing.random}
                  disabled={!!saving || !!pairingHint}
                  onClick={() => { setPairingCode(randomPairingCode()); setSaved(false); }}>
                  <IconDice aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <p id={`${pairingId}-hint`} className="text-xs text-muted-foreground/80">{pairing.description}</p>
            {pairingError && <p className="text-sm text-destructive" role="alert">{pairingError}</p>}
          </div>}
          {supportsMicMode && <fieldset className="flex flex-col gap-2" aria-describedby={`${micModeId}-hint`}>
            <legend className="text-sm font-medium">{micModeLabels.label}</legend>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-0.5">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" className="size-4 accent-[var(--action)]" checked={micModeUsb}
                  disabled={!!saving || !!micModeHint}
                  onChange={event => { setMicModeUsb(event.currentTarget.checked); setSaved(false); }} />
                {micModeLabels.usb}
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" className="size-4 accent-[var(--action)]" checked={micModeBluetooth}
                  disabled={!!saving || !!micModeHint}
                  onChange={event => { setMicModeBluetooth(event.currentTarget.checked); setSaved(false); }} />
                {micModeLabels.bluetooth}
              </label>
            </div>
            <p id={`${micModeId}-hint`} className="text-xs text-muted-foreground/80">{micModeLabels.description}</p>
            {micModeError && <p className="text-sm text-destructive" role="alert">{micModeError}</p>}
          </fieldset>}
          <div className="flex justify-end gap-2">
              <DialogClose asChild>
                <Button type="button" variant="ghost" className="px-2 sm:px-4"
                  disabled={!!saving}>{saved && !nameChanged && !formatChanged && !pairingChanged && !micModeChanged ? messages.flash.close : rename.cancel}</Button>
              </DialogClose>
            <ButtonGroup>
              <Button type="submit" disabled={!canSave} aria-busy={!!saving}>
                {saving && <IconLoader2 className="animate-spin" aria-hidden="true" />}
                {rename.save}
              </Button>
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button type="button" size="icon" className="w-8 split-trigger"
                    disabled={!canSave && !canRestart} aria-label={edit.saveOptions}>
                    <IconChevronDown aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuGroup>
                    <DropdownMenuItem disabled={!canRestart} onSelect={() => void save("restart")}>
                      {edit.saveAndRestart}
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </ButtonGroup>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
