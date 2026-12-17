import { useEffect, useRef, useState } from "react";
import type { Device } from "./devices";
import { canPressHid } from "./hid";
import type { HidAction, HidStatus } from "./hid";
import { HidMicrophone } from "./hid-microphone";
import { messages } from "./i18n";
import { player } from "./player";
import { localizedMessage } from "./ui-error";

export function HidPanel({ devices, selectedIds }: { readonly devices: readonly Device[]; readonly selectedIds: readonly string[] }) {
  const candidates = devices.filter(device => device.state === "online" && device.supportsHid);
  const [chosenId, setChosenId] = useState("");
  const device = candidates.find(device => device.id === chosenId) ?? candidates.find(device => selectedIds.includes(device.id)) ?? candidates[0];
  const id = device?.id;
  const [observed, setObserved] = useState<{ id: string; status: HidStatus }>();
  const status = observed && observed.id === id ? observed.status : undefined;
  const [busy, setBusy] = useState(false);
  const pressing = useRef(false);
  const [error, setError] = useState("");
  const [pollError, setPollError] = useState("");
  const [modelError, setModelError] = useState(false);
  const sound = useRef<AudioContext | undefined>(undefined);

  useEffect(() => {
    if (!id) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    setError("");
    setPollError("");
    const poll = async () => {
      try {
        const next = await player.readDeviceHid(id);
        if (active && next) { setObserved({ id, status: next }); setPollError(""); }
      } catch (error) {
        if (active) setPollError(localizedMessage(error, messages.hid.unavailable));
      } finally {
        if (active) timer = setTimeout(() => void poll(), 250);
      }
    };
    void poll();
    return () => { active = false; clearTimeout(timer); };
  }, [id]);

  useEffect(() => () => { void sound.current?.close(); }, []);

  const press = async (action: HidAction) => {
    if (!id || pressing.current || !canPressHid(status, action)) return;
    pressing.current = true;
    setBusy(true);
    setError("");
    try {
      const audio = sound.current ??= new AudioContext();
      void audio.resume().catch(error => setError(localizedMessage(error, messages.hid.soundFailed)));
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const at = audio.currentTime;
      const tones = action === "mute" ? (status?.mute ? [520, 660] : [660, 420]) : action === "answer" ? [440, 880] : [330, 165];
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
      await player.pressDeviceHid(id, action);
    } catch (error) {
      setError(localizedMessage(error, messages.hid.failed));
    } finally {
      pressing.current = false;
      setBusy(false);
    }
  };

  if (!device) return null;

  return (
    <section className="mt-2 border-t border-border/75 pt-5" aria-label={messages.hid.title}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold tracking-tight">{messages.hid.title}</h2>
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {candidates.length > 1 && <select aria-label={messages.hid.device} value={id} onChange={event => setChosenId(event.target.value)} className="max-w-[220px] rounded-lg border border-border bg-background px-2 py-1 text-xs">
            {candidates.map(device => <option key={device.id} value={device.id}>{device.name}</option>)}
          </select>}
        </div>
      </div>
      <div className="relative mt-3">
        <HidMicrophone status={status} busy={busy} onPress={action => void press(action)} onError={() => setModelError(true)} />
        {modelError && <p role="alert" className="pb-3 text-center text-xs text-destructive">{messages.hid.modelFailed}</p>}
      </div>
      {(error || pollError) && <p role="alert" className="mt-3 text-center text-xs text-destructive">{error || pollError}</p>}
    </section>
  );
}
