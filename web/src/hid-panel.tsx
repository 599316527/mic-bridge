import { useEffect, useMemo, useRef, useState } from "react";
import type { Device } from "./devices";
import { canPressHid } from "./hid";
import type { HidAction, HidStatus } from "./hid";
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

export function HidPanel({ devices }: { readonly devices: readonly Device[] }) {
  const candidates = useMemo(() => devices.filter(device => device.state === "online" && device.supportsHid), [devices]);
  const [chosenKey, setChosenKey] = useState("");
  const [observed, setObserved] = useState<ReadonlyMap<string, HidObservation>>(() => new Map());
  const { options, target } = hidTargets(candidates, observed, chosenKey);
  const id = target?.device.id;
  const transport = target?.transport;
  const observation = id ? observed.get(id) : undefined;
  const status = observation?.status;
  const selectedStatus = status?.routes && status.routes.active !== transport ? undefined : status;
  const [busy, setBusy] = useState(false);
  const working = useRef(false);
  const [error, setError] = useState("");
  const [modelError, setModelError] = useState(false);
  const sound = useRef<AudioContext | undefined>(undefined);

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
    if (!id || target?.disabled || working.current || !canPressHid(selectedStatus, action)) return;
    working.current = true;
    setBusy(true);
    setError("");
    try {
      const audio = sound.current ??= new AudioContext();
      void audio.resume().catch(error => setError(localizedMessage(error, messages.hid.soundFailed)));
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const at = audio.currentTime;
      const tones = action === "mute" ? (selectedStatus?.mute ? [520, 660] : [660, 420]) : action === "answer" ? [440, 880] : [330, 165];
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
      <h2 className="text-sm font-bold tracking-tight">{messages.hid.title}</h2>
      <select aria-label={messages.hid.target} value={target.key} disabled={busy}
        onChange={event => setChosenKey(event.target.value)}
        className="mt-3 w-full rounded-lg border border-border bg-background px-2 py-1 text-xs">
        {options.map(({ key, device, transport, disabled }) => <option key={key} value={key} disabled={disabled}>
          {device.name}{transport && ` · ${transport === "usb" ? messages.hid.usbLink : messages.hid.bluetoothLink}`}
        </option>)}
      </select>
      <div className="relative mt-3">
        <HidMicrophone status={selectedStatus} busy={busy} onPress={action => void press(action)} onError={() => setModelError(true)} />
        {modelError && <p role="alert" className="pb-3 text-center text-xs text-destructive">{messages.hid.modelFailed}</p>}
      </div>
      {message && <p role="alert" className="mt-3 text-center text-xs text-destructive">{message}</p>}
    </section>
  );
}
