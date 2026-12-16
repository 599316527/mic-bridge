import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { IconKey, IconLoader2, IconX } from "@tabler/icons-react";
import { GlassButton } from "./components/liquid-glass/glass-button";
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
} from "./components/liquid-glass/glass-dialog";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./components/ui/input-group";
import { reconnectWithSweep } from "./connect-sweep";
import type { Device } from "./devices";
import { messages } from "./i18n";
import { validPairingCode } from "./pairing";
import { player } from "./player";

function DevicePairDialog({ device }: { device: Device }) {
  const [open, setOpen] = useState(true);
  const [code, setCode] = useState("");
  const submitRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const pairing = messages.devicePairing;
  const connecting = device.state === "connecting";

  useEffect(() => { setOpen(true); }, [device.pairingRequest]);

  return (
    <GlassDialog open={open} onOpenChange={next => { if (!connecting) setOpen(next); }}>
      <GlassDialogContent className="text-left">
        <GlassDialogIcon>
          <IconKey aria-hidden="true" />
        </GlassDialogIcon>
        <GlassDialogTitle>{pairing.title}</GlassDialogTitle>
        <GlassDialogDescription>{pairing.prompt}</GlassDialogDescription>
        <form
          className="flex flex-col gap-3"
          onSubmit={event => {
            event.preventDefault();
            if (!connecting && validPairingCode(code)) {
              void reconnectWithSweep(device.id, submitRef.current, code);
            }
          }}
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-xs font-semibold text-muted-foreground">{pairing.label}</label>
            <InputGroup className="h-10">
              <InputGroupInput
                id={id}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                maxLength={5}
                pattern="[0-9]{5}"
                required
                value={code}
                disabled={connecting}
                aria-describedby={`${id}-hint`}
                onChange={event => setCode(event.currentTarget.value)}
              />
              {code && (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    aria-label={messages.flash.close}
                    disabled={connecting}
                    onClick={() => setCode("")}
                  >
                    <IconX aria-hidden="true" />
                  </InputGroupButton>
                </InputGroupAddon>
              )}
            </InputGroup>
            <p id={`${id}-hint`} className="text-xs text-muted-foreground">{device.name}</p>
          </div>
          {device.error && !connecting && <p className="text-sm text-destructive" role="alert">{device.error}</p>}
          <GlassDialogFooter>
            <GlassButton
              size="md"
              disabled={connecting}
              onClick={() => setOpen(false)}
            >
              {messages.alertCancel}
            </GlassButton>
            <GlassButton
              ref={submitRef}
              type="submit"
              size="md"
              material="tinted"
              className="bg-[#007aff] text-white dark:bg-[#0a84ff]"
              disabled={connecting || !validPairingCode(code)}
            >
              {connecting && <IconLoader2 className="animate-spin" aria-hidden="true" />}
              {pairing.connect}
            </GlassButton>
          </GlassDialogFooter>
        </form>
      </GlassDialogContent>
    </GlassDialog>
  );
}

export function DevicePairingHost() {
  const state = useSyncExternalStore(player.subscribe, player.snapshot);
  return (
    <>
      {state.devices
        .filter(device => device.pairingRequest)
        .map(device => <DevicePairDialog key={device.id} device={device} />)}
    </>
  );
}
