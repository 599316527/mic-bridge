import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { IconLoader2 } from "@tabler/icons-react";
import { Button } from "./components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "./components/ui/dialog";
import { Input } from "./components/ui/input";
import type { Device } from "./devices";
import { messages } from "./i18n";
import { validPairingCode } from "./pairing";
import { player } from "./player";

function DevicePairDialog({ device }: { device: Device }) {
  const [open, setOpen] = useState(true);
  const [code, setCode] = useState("");
  const id = useId();
  const pairing = messages.devicePairing;
  const connecting = device.state === "connecting";

  useEffect(() => { setOpen(true); }, [device.pairingRequest]);

  return (
    <Dialog open={open} onOpenChange={next => { if (!connecting) setOpen(next); }}>
      <DialogContent className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2*var(--gutter))] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-popover p-6 text-popover-foreground">
        <DialogTitle className="text-xl font-semibold">{pairing.title}</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted-foreground">{pairing.prompt}</DialogDescription>
        <form className="mt-5 flex flex-col gap-4" onSubmit={event => {
          event.preventDefault();
          if (!connecting && validPairingCode(code)) void player.reconnect(device.id, code);
        }}>
          <div className="flex flex-col gap-2">
            <label htmlFor={id} className="text-sm font-medium">{pairing.label}</label>
            <Input id={id} type="text" inputMode="numeric" autoComplete="off" maxLength={5}
              pattern="[0-9]{5}" required value={code} disabled={connecting}
              aria-describedby={`${id}-hint`} onChange={event => setCode(event.currentTarget.value)} />
            <p id={`${id}-hint`} className="text-sm text-muted-foreground">{device.name}</p>
          </div>
          {device.error && !connecting && <p className="text-sm text-destructive" role="alert">{device.error}</p>}
          <div className="flex justify-end gap-2">
            <DialogClose asChild><Button type="button" variant="ghost" disabled={connecting}>{messages.alertCancel}</Button></DialogClose>
            <Button type="submit" disabled={connecting || !validPairingCode(code)}>
              {connecting && <IconLoader2 className="animate-spin" aria-hidden="true" />}{pairing.connect}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function DevicePairingHost() {
  const state = useSyncExternalStore(player.subscribe, player.snapshot);
  return <>{state.devices.filter(device => device.pairingRequest).map(device =>
    <DevicePairDialog key={device.id} device={device} />)}</>;
}
