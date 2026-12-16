import { useSyncExternalStore } from "react";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from "./components/liquid-glass/glass-dialog";
import { GlassToaster } from "./components/liquid-glass/glass-toast";
import { feedback } from "./feedback";
import { language, messages } from "./i18n";

export function FeedbackHost() {
  const { alerts } = useSyncExternalStore(feedback.subscribe, feedback.snapshot);
  const alert = alerts[0];

  return (
    <>
      <GlassToaster
        side="bottom"
        align="end"
        gather={false}
        aria-label={messages.toastNotifications}
        labels={language === "zh" ? { less: "收起", clear: "清空" } : { less: "Show less", clear: "Clear" }}
      />
      {alert && (
        <GlassDialog
          alert
          open
          onOpenChange={open => {
            if (!open) {
              const focusBack = alert.returnFocus;
              feedback.dismissAlert(alert.id);
              if (focusBack?.isConnected) {
                queueMicrotask(() => focusBack.focus());
              }
            }
          }}
        >
          <GlassDialogContent className="text-left">
            <GlassDialogTitle>{alert.title}</GlassDialogTitle>
            <GlassDialogDescription>{alert.message}</GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose variant={alert.action ? "quiet" : "solid"}>
                {alert.action ? messages.alertCancel : messages.alertAcknowledge}
              </GlassDialogClose>
              {alert.action && (
                <GlassDialogClose variant="solid" onClick={() => alert.action!.run()}>
                  {alert.action.label}
                </GlassDialogClose>
              )}
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
      )}
    </>
  );
}
