import { useState } from "react";
import { IconSettings } from "@tabler/icons-react";
import { Switch } from "./components/liquid-glass/controls/Switch";
import { GlassButton } from "./components/liquid-glass/glass-button";
import {
  GlassPopover,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "./components/liquid-glass/glass-popover";
import { feedback } from "./feedback";
import { messages } from "./i18n";
import { useDarkTheme } from "./lib/theme";
import { notificationPermission } from "./notifications";
import { player } from "./player";

export function SettingsButton({ state }: { state: ReturnType<typeof player.snapshot> }) {
  const dark = useDarkTheme();
  const [permission, setPermission] = useState(notificationPermission);
  const [requesting, setRequesting] = useState(false);

  const requestPermission = async (): Promise<void> => {
    if (requesting || notificationPermission() !== "default") return;
    setRequesting(true);
    try {
      setPermission(await Notification.requestPermission());
    } catch (error) {
      console.warn(messages.notificationFailed, error);
      feedback.toast("error", messages.notificationFailed);
    } finally {
      setRequesting(false);
    }
  };

  return (
    <GlassPopover
      onOpenChange={open => {
        if (open) setPermission(notificationPermission());
      }}
    >
      <GlassPopoverTrigger
        aria-label={messages.settings}
        title={messages.settings}
        className="!size-10 !px-0"
      >
        <IconSettings aria-hidden="true" />
      </GlassPopoverTrigger>
      <GlassPopoverContent over="edge" side="bottom" align="end" className="!w-72 text-left">
        <GlassPopoverTitle>{messages.settings}</GlassPopoverTitle>
        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="text-sm font-medium">{messages.autoReconnect}</span>
          <Switch
            size="sm"
            theme={dark ? "dark" : "light"}
            color={dark ? "#38a1ff" : "#007aff"}
            label=""
            checked={state.autoReconnect}
            onChange={player.setAutoReconnect}
          />
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-current/10 pt-3">
          <div>
            <p className="text-sm font-medium">{messages.notificationPermission}</p>
            <p className="text-xs opacity-70" role="status">{messages.notificationPermissionStatus[permission]}</p>
          </div>
          {permission === "default" && (
            <GlassButton size="sm" disabled={requesting} onClick={() => void requestPermission()}>
              {messages.allowNotifications}
            </GlassButton>
          )}
        </div>
      </GlassPopoverContent>
    </GlassPopover>
  );
}
