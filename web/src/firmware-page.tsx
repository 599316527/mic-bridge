import { IconArrowLeft, IconChevronRight, IconDeviceUsb } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Switch } from "./components/liquid-glass/controls/Switch";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { GlassCard } from "./components/liquid-glass/glass-card";
import { GlassSlideToConfirm } from "./components/liquid-glass/glass-slide-to-confirm";
import { feedback } from "./feedback";
import type { FlashProgress } from "./firmware";
import { picoBootDevice, type FirmwareVersions } from "./firmware-version";
import { messages } from "./i18n";
import { useGlassCardLook } from "./lib/glass";
import { useDarkTheme } from "./lib/theme";
import type { FlashBoard } from "./router";
import { isDeviceSelectionCancelled } from "./ui-error";

type FlashState = { readonly phase: "idle" | "selecting" | "preparing" | "success" | "error" } | FlashProgress;

const boardMeta: Record<FlashBoard, {
  readonly supportsHid: boolean;
  readonly photoSrc?: string;
  readonly guideSrc?: string;
  readonly guideAlt?: () => string;
  readonly name: () => string;
  readonly guide: () => string;
  readonly versionOf: (versions: FirmwareVersions | null | undefined) => string | undefined;
}> = {
  esp32: {
    supportsHid: true,
    photoSrc: "/illustrations/board-esp32s3.webp",
    guideSrc: "/illustrations/firmware-flash.webp",
    guideAlt: () => messages.flash.illustrationAlt,
    name: () => messages.flash.esp32BoardOption,
    guide: () => messages.flash.cable,
    versionOf: v => v?.version,
  },
  "esp32-classic": {
    supportsHid: false,
    name: () => messages.flash.esp32ClassicBoardOption,
    guide: () => messages.flash.esp32ClassicBoot,
    versionOf: v => v?.esp32?.version,
  },
  esp32s31: {
    supportsHid: false,
    photoSrc: "/illustrations/board-esp32s31.webp",
    guideSrc: "/illustrations/firmware-flash-esp32s31.webp",
    guideAlt: () => messages.flash.esp32s31IllustrationAlt,
    name: () => messages.flash.esp32s31BoardOption,
    guide: () => messages.flash.esp32s31Boot,
    versionOf: v => v?.esp32s31?.version,
  },
  sticks3: {
    supportsHid: true,
    photoSrc: "/illustrations/board-sticks3.webp",
    guideSrc: "/illustrations/firmware-flash-sticks3.webp",
    guideAlt: () => messages.flash.sticks3IllustrationAlt,
    name: () => messages.flash.sticks3BoardOption,
    guide: () => messages.flash.sticks3Boot,
    versionOf: v => v?.sticks3?.version,
  },
  pico: {
    supportsHid: false,
    photoSrc: "/illustrations/board-pico.webp",
    guideSrc: "/illustrations/firmware-flash-pico.webp",
    guideAlt: () => messages.flash.picoIllustrationAlt,
    name: () => messages.flash.picoBoardOption,
    guide: () => messages.flash.picoBootsel,
    versionOf: v => v?.pico?.version,
  },
};

const boardOrder: readonly FlashBoard[] = ["esp32", "esp32s31", "sticks3", "pico", "esp32-classic"];

export function FirmwarePage({
  disabled,
  versions,
  selectedBoard,
  onSelectBoard,
}: {
  readonly disabled: boolean;
  readonly versions: FirmwareVersions | null | undefined;
  readonly selectedBoard: FlashBoard | null;
  readonly onSelectBoard: (board: FlashBoard | null) => void;
}) {
  const dark = useDarkTheme();
  const glass = useGlassCardLook();
  const [state, setState] = useState<FlashState>({ phase: "idle" });
  const [eraseAll, setEraseAll] = useState(false);
  const pending = useRef(false);

  useEffect(() => {
    if (!pending.current) {
      setState({ phase: "idle" });
      setEraseAll(false);
    }
  }, [selectedBoard]);

  const serial = typeof window !== "undefined" && window.isSecureContext ? navigator.serial : undefined;
  const usb = typeof window !== "undefined" && window.isSecureContext ? navigator.usb : undefined;
  const busy = state.phase !== "idle" && state.phase !== "success" && state.phase !== "error";
  const versionStatus = versions === undefined ? messages.flash.versionLoading : messages.flash.versionUnavailable;
  const unifiedVersion = versions?.version;

  if (!selectedBoard) {
    return (
      <div className="flex min-w-0 flex-col gap-6 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{messages.flash.boardLabel}</h2>
          <span className="rounded-full bg-black/[0.06] px-3 py-1 text-xs font-semibold text-muted-foreground dark:bg-white/[0.1]" role="status">
            {unifiedVersion ? `v${unifiedVersion}` : versionStatus}
          </span>
        </div>

        <section aria-label={messages.flash.boardLabel} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {boardOrder.map(id => {
            const item = boardMeta[id];
            const caps = messages.flash.boardCaps[id];
            return (
              <button
                key={id}
                type="button"
                disabled={disabled}
                onClick={() => {
                  onSelectBoard(id);
                  setState({ phase: "idle" });
                  setEraseAll(false);
                }}
                className="group relative flex flex-col gap-4 rounded-[28px] border border-white/80 bg-white/65 p-5 text-left shadow-[0_6px_24px_rgba(15,23,42,0.05)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-[#007aff]/45 hover:bg-white/85 hover:shadow-[0_14px_34px_rgba(0,122,255,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff]/50 dark:border-white/[0.12] dark:bg-white/[0.05] dark:hover:border-[#38a1ff]/45 dark:hover:bg-white/[0.09]"
              >
                <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-gradient-to-b from-slate-50/90 to-slate-100/70 p-4 dark:from-white/[0.06] dark:to-white/[0.03]">
                  {item.photoSrc ? <img
                    className="max-h-full max-w-full object-contain drop-shadow-[0_10px_18px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-[1.04]"
                    src={item.photoSrc}
                    width="800"
                    height="600"
                    alt={item.name()}
                  /> : <IconDeviceUsb className="size-14 text-muted-foreground" aria-hidden="true" />}
                </div>
                <div className="flex min-h-[2.5rem] items-center justify-between gap-2 px-0.5">
                  <span className="text-sm font-bold leading-snug tracking-tight text-foreground">
                    {item.name()}
                  </span>
                  <IconChevronRight
                    className="size-4 shrink-0 text-muted-foreground/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#007aff] dark:group-hover:text-[#38a1ff]"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-col gap-1.5 border-t border-border/60 pt-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0 text-muted-foreground">{messages.flash.connectionLabel}</span>
                    <span className="truncate font-semibold text-foreground">{caps.connection}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0 text-muted-foreground">{messages.flash.micModeLabel}</span>
                    <span className="truncate font-semibold text-foreground">{caps.mic}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="shrink-0 text-muted-foreground">HID</span>
                    <span className={`font-semibold ${item.supportsHid ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"}`}>
                      {item.supportsHid ? messages.flash.hidSupported : messages.flash.hidUnsupported}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      </div>
    );
  }

  const board = selectedBoard;
  const pico = board === "pico";
  const supported = pico ? Boolean(usb) : Boolean(serial);
  const meta = boardMeta[board];
  const version = meta.versionOf(versions);

  async function start(): Promise<boolean> {
    if (disabled || !supported || !versions || !version || pending.current) return false;
    pending.current = true;
    setState({ phase: "selecting" });
    let port: SerialPort | undefined;
    let device: USBDevice | undefined;
    let firmware: typeof import("./firmware") | undefined;
    let modifyingFlash = false;
    const update = (progress: FlashProgress) => {
      if (progress.phase === "erasing" || progress.phase === "writing" || progress.phase === "verifying") modifyingFlash = true;
      setState(progress);
    };
    const preventClose = (event: BeforeUnloadEvent) => event.preventDefault();
    try {
      if (pico) device = await usb?.requestDevice({ filters: [picoBootDevice] });
      else port = await serial?.requestPort();
      window.addEventListener("beforeunload", preventClose);
      setState({ phase: "preparing" });
      const moduleUrl = new URL("./firmware.js", import.meta.url);
      const module: typeof import("./firmware") = await import(moduleUrl.href);
      firmware = module;
      if (device && versions.pico) await module.flashPicoFirmware(device, versions.pico, update, eraseAll);
      if (port && board !== "pico") await module.flashFirmware(port, board, version, update, eraseAll);
      setState({ phase: "success" });
      feedback.toast("success", messages.flash.status.success);
      return true;
    } catch (error) {
      if (!port && !device && isDeviceSelectionCancelled(error)) {
        setState({ phase: "idle" });
        feedback.toast("info", messages.errors.deviceChooserCancelled);
      } else {
        const localized = firmware && error instanceof firmware.FlashError;
        if (!localized || error.cause !== undefined) console.warn(error);
        const message = localized ? error.message :
          !port && !device ? (pico ? messages.flash.picoSelectionFailed : messages.flash.portSelectionFailed) :
          !firmware ? messages.flash.moduleLoadFailed : messages.flash.writeFailed;
        setState({ phase: "error" });
        if (modifyingFlash) {
          feedback.alert({
            title: messages.flash.failed,
            message,
            action: { label: messages.flash.retry, run: () => void start() },
          });
        } else {
          feedback.toast("error", `${messages.flash.failed} ${message}`);
        }
      }
      return false;
    } finally {
      window.removeEventListener("beforeunload", preventClose);
      pending.current = false;
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <GlassButton
            size="md"
            icon={<IconArrowLeft aria-hidden="true" />}
            iconPosition="start"
            disabled={busy}
            onClick={() => {
              onSelectBoard(null);
              setState({ phase: "idle" });
              setEraseAll(false);
            }}
          >
            {messages.flash.backToBoards}
          </GlassButton>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{meta.name()}</h2>
        </div>

        <span className="rounded-full bg-black/[0.06] px-3 py-1 text-xs font-semibold text-muted-foreground dark:bg-white/[0.1]" role="status">
          {version ? `v${version}` : versionStatus}
        </span>
      </div>

      <GlassCard tint={glass.tint} blur={glass.blur} className="mx-auto flex w-full max-w-2xl flex-col gap-5 rounded-[30px] p-5 sm:p-7">
        {meta.guideSrc && <div className="flex items-center justify-center rounded-2xl bg-white/90 p-4 dark:bg-white/[0.06]">
          <img
            className="h-auto max-h-56 w-full object-contain"
            src={meta.guideSrc}
            width="2172"
            height="724"
            alt={meta.guideAlt?.() ?? ""}
          />
        </div>}

        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="text-muted-foreground">HID</span>
          <span className={`font-semibold ${meta.supportsHid ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"}`}>
            {meta.supportsHid ? messages.flash.hidSupported : messages.flash.hidUnsupported}
          </span>
        </div>

        <p className="text-sm font-medium leading-relaxed text-foreground/90">
          {supported ? meta.guide() : pico ? `${messages.flash.picoBootsel} ${messages.flash.picoBrowser}` : messages.flash.browser}
        </p>

        {state.phase !== "idle" && (
          <div className="flex flex-col gap-2 rounded-2xl border border-[#007aff]/20 bg-[#007aff]/[0.06] px-4 py-3">
            <p className="text-sm font-semibold" role="status">
              {state.phase === "error"
                ? messages.flash.failed
                : state.phase === "success"
                  ? messages.flash.status.success
                  : state.phase === "selecting" && pico
                    ? messages.flash.picoSelecting
                    : messages.flash.status[state.phase]}
              {state.phase === "writing" && ` ${state.percent}%`}
            </p>
            {state.phase === "writing" && (
              <progress className="firmware-progress" value={state.percent} max={100} aria-label={messages.flash.progress} />
            )}
          </div>
        )}

        <div
          className={`rounded-2xl border px-4 py-3.5 text-left transition-colors ${
            eraseAll
              ? "border-destructive/30 bg-destructive/[0.06]"
              : "border-black/[0.07] bg-black/[0.025] dark:border-white/[0.1] dark:bg-white/[0.04]"
          } [&>div]:flex [&>div]:w-full [&>div]:items-center [&>div]:justify-between [&>div]:gap-4`}
        >
          <Switch
            size="sm"
            labelSide="left"
            theme={dark ? "dark" : "light"}
            color={dark ? "#ff453a" : "#ff3b30"}
            checked={eraseAll}
            disabled={busy || state.phase === "success"}
            onChange={setEraseAll}
            label={messages.flash.eraseFlash}
          />
        </div>

        <div>
          {supported && eraseAll ? (
            <GlassSlideToConfirm
              key={board}
              size="md"
              fillClassName="bg-[#ff3b30] text-white dark:bg-[#ff453a]"
              pendingLabel={messages.flash.slidePending}
              successLabel={messages.flash.status.success}
              errorLabel={messages.flash.slideRetry}
              disabled={busy || !version}
              onConfirm={async () => {
                const ok = await start();
                if (!ok) throw new Error("flash-not-completed");
              }}
            >
              {pico ? messages.flash.slideErasePico : messages.flash.slideErase}
            </GlassSlideToConfirm>
          ) : (
            supported && state.phase !== "success" && (
              <GlassButton
                size="lg"
                material="tinted"
                icon={<IconDeviceUsb aria-hidden="true" />}
                iconPosition="start"
                className="w-full bg-amber-600 text-white shadow-[0_6px_18px_rgba(217,119,6,0.25)] dark:bg-amber-500 dark:text-slate-950"
                disabled={busy || !version}
                onClick={() => void start()}
              >
                {state.phase === "error" ? messages.flash.retry : pico ? messages.flash.picoChoose : messages.flash.choose}
              </GlassButton>
            )
          )}
        </div>
      </GlassCard>
    </div>
  );
}
