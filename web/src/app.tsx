import "./lib/theme";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import {
  IconBluetooth,
  IconBroadcast,
  IconBrandGithub,
  IconDeviceUsb,
  IconDevices,
  IconInfoCircle,
  IconLoader2,
  IconPlugConnected,
  IconUsb,
} from "@tabler/icons-react";
import type { ConnectionKind } from "./api";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { GlassButtonGroup, GlassButtonGroupItem } from "./components/liquid-glass/glass-button-group";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from "./components/liquid-glass/glass-dropdown-menu";
import { GlassStyles } from "./components/liquid-glass/glass-layer";
import { GlassTabs } from "./components/liquid-glass/glass-tabs";
import { captureSweepOrigin, playConnectSweep } from "./connect-sweep";
import { showcaseDemoDownload } from "./demo-download";
import { DevicePairingHost } from "./device-pair-dialog";
import { DeviceView } from "./device-view";
import { feedback } from "./feedback";
import { FeedbackHost } from "./feedback-host";
import { FirmwarePage } from "./firmware-page";
import { readBundledFirmwareVersions, type FirmwareVersions } from "./firmware-version";
import { language, messages } from "./i18n";
import { player } from "./player";
import { isOnboarded, markOnboarded } from "./preferences";
import { parseRoute, pushRoute, resolveInitialRoute, sameRoute, type AppRoute, type NavTab } from "./router";
import { SettingsButton } from "./settings-button";
import { StreamView } from "./stream-view";
import { WelcomeView } from "./welcome-view";

function Brand({ onClick }: { readonly onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="brand-pill outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <img
        src="/logo.svg?v=5"
        width="30"
        height="30"
        alt=""
        className="shrink-0 rounded-[8px] shadow-[0_2px_10px_rgba(0,122,255,0.28)]"
      />
      <h1 className="text-[16px] font-semibold tracking-[-0.025em] leading-none">
        Mic<span className="text-[#007aff] dark:text-[#38a1ff]">Bridge</span>
      </h1>
    </button>
  );
}

function App() {
  const state = useSyncExternalStore(player.subscribe, player.snapshot);
  const [route, setRoute] = useState<AppRoute>(() => resolveInitialRoute(isOnboarded() ? "devices" : "overview"));
  const page = route.page;
  const [firmwareVersions, setFirmwareVersions] = useState<FirmwareVersions | null>();
  const bundledVersion = firmwareVersions?.version;
  const filePicker = useRef<HTMLInputElement>(null);
  const connectTriggerRef = useRef<HTMLDivElement>(null);

  const navigate = (next: AppRoute, options?: { readonly replace?: boolean }) => {
    if (next.page === "devices" || next.page === "stream") {
      markOnboarded();
    }
    pushRoute(next, options);
    if (route.page !== next.page) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    setRoute(prev => (sameRoute(prev, next) ? prev : next));
  };

  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseRoute(window.location.hash);
      if (!parsed) return;
      setRoute(prev => (sameRoute(prev, parsed) ? prev : parsed));
    };
    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);
    return () => {
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", syncFromLocation);
    };
  }, []);

  useEffect(() => {
    const section =
      page === "devices"
        ? messages.nav.devices
        : page === "stream"
          ? messages.nav.stream
          : page === "flash"
            ? messages.nav.firmware
            : null;
    document.title = section ? `${section} · MicBridge` : "MicBridge";
  }, [page]);

  useEffect(() => {
    if (page === "devices" || page === "stream") {
      player.ensurePlaylistRestored();
    }
  }, [page]);

  useEffect(() => {
    if (page === "overview") {
      showcaseDemoDownload.start();
    }
  }, [page]);

  useEffect(() => {
    const request = new AbortController();
    const signal = AbortSignal.any([request.signal, AbortSignal.timeout(10000)]);
    void readBundledFirmwareVersions(signal).then(versions => {
      if (request.signal.aborted) return;
      setFirmwareVersions(versions);
      if (versions?.version) void player.restoreUsbDevices(versions.version);
    }, () => {
      if (!request.signal.aborted) setFirmwareVersions(null);
    });
    return () => request.abort();
  }, []);

  const playing = state.phase === "playing";
  const onlineSelected = state.devices.some(
    device => device.state === "online" && state.streamDeviceIds.includes(device.id),
  );
  const underrun = playing && onlineSelected && !!state.progress?.underrun;
  useEffect(() => {
    if (underrun) feedback.toast("warning", messages.errors.underrun);
  }, [underrun]);

  const connecting = state.choosing !== undefined;

  const connectDevice = async (
    kind: ConnectionKind,
    trigger?: Element | null,
    navigateToDevices = false,
  ): Promise<void> => {
    if (!bundledVersion) return;
    const triggerEl = trigger ?? connectTriggerRef.current?.querySelector("button") ?? connectTriggerRef.current;
    const origin = captureSweepOrigin(triggerEl);
    const beforeOnline = new Set(
      player.snapshot().devices.filter(d => d.state === "online").map(d => `${d.id}:${d.kind}`),
    );
    await player.connect(kind, bundledVersion);
    const after = player.snapshot().devices;
    const connected = after.some(
      d => d.state === "online" && !beforeOnline.has(`${d.id}:${d.kind}`),
    );
    if (connected) {
      markOnboarded();
      if (navigateToDevices && page === "overview") {
        const target: AppRoute = { page: "devices" };
        pushRoute(target);
        playConnectSweep(origin, () => {
          flushSync(() => setRoute(target));
        });
      } else {
        playConnectSweep(origin);
      }
    }
  };

  const addFiles = () => filePicker.current?.click();
  const onlineCount = state.devices.filter(device => device.state === "online").length;
  const deviceLabel = state.devices.length
    ? `${messages.nav.devices} (${onlineCount}/${state.devices.length})`
    : messages.nav.devices;

  return (
    <>
      <GlassStyles />
      <div className="ambient-backdrop" aria-hidden="true" />
      <input
        ref={filePicker}
        type="file"
        accept="audio/*"
        multiple
        hidden
        onChange={event => {
          const files = event.currentTarget.files;
          if (files?.length) void player.addFiles(Array.from(files));
          event.currentTarget.value = "";
        }}
      />

      <div className="app-shell">
        <header className="app-header">
          <div className="app-header-inner">
            <div className="app-header-left">
              <Brand onClick={() => navigate({ page: "overview" })} />
            </div>

            <div className="app-header-center">
              <GlassTabs<NavTab>
                aria-label={messages.connectionScenario}
                value={page === "flash" ? null : page}
                onValueChange={next => navigate({ page: next })}
                options={[
                  {
                    value: "overview",
                    label: messages.nav.overview,
                    icon: <IconInfoCircle aria-hidden="true" />,
                  },
                  {
                    value: "devices",
                    label: deviceLabel,
                    icon: <IconDevices aria-hidden="true" />,
                  },
                  {
                    value: "stream",
                    label: (
                      <span className="inline-flex items-center gap-1.5">
                        {messages.nav.stream}
                        {playing && (
                          <span className="size-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" aria-hidden="true" />
                        )}
                      </span>
                    ),
                    icon: <IconBroadcast aria-hidden="true" />,
                  },
                ]}
              />
            </div>

            <div className="app-header-right">
              <div ref={connectTriggerRef}>
                <GlassDropdownMenu>
                  <GlassButtonGroup
                    size="md"
                    material="tinted"
                    className="bg-slate-900 text-white shadow-[0_6px_18px_rgba(15,23,42,0.2)] dark:bg-white dark:text-slate-950"
                  >
                    <GlassDropdownMenuTrigger asChild>
                      <GlassButtonGroupItem disabled={connecting || !bundledVersion}>
                        {connecting ? <IconLoader2 className="animate-spin" aria-hidden="true" /> : <IconPlugConnected aria-hidden="true" />}
                        {connecting ? messages.connecting : messages.nav.connect}
                      </GlassButtonGroupItem>
                    </GlassDropdownMenuTrigger>
                  </GlassButtonGroup>
                  <GlassDropdownMenuContent align="end">
                    <GlassDropdownMenuItem onSelect={() => void connectDevice("bluetooth", undefined, page === "overview")}>
                      <IconBluetooth className="text-[#007aff] dark:text-[#5ab0ff]" aria-hidden="true" />
                      {messages.connectBluetooth}
                    </GlassDropdownMenuItem>
                    <GlassDropdownMenuItem onSelect={() => void connectDevice("usb", undefined, page === "overview")}>
                      <IconUsb className="text-teal-600 dark:text-teal-400" aria-hidden="true" />
                      {messages.connectUsb}
                    </GlassDropdownMenuItem>
                  </GlassDropdownMenuContent>
                </GlassDropdownMenu>
              </div>

              {(page === "overview" || page === "flash") && (
                <GlassButton
                  size="md"
                  material={page === "flash" ? "tinted" : "clear"}
                  className={page === "flash" ? "bg-amber-500/16 text-amber-800 dark:bg-amber-400/22 dark:text-amber-200" : ""}
                  aria-current={page === "flash" ? "page" : undefined}
                  icon={<IconDeviceUsb aria-hidden="true" />}
                  iconPosition="start"
                  disabled={connecting}
                  onClick={() => navigate({ page: "flash" })}
                >
                  <span>{messages.nav.firmware}</span>
                  {bundledVersion && (
                    <span className="rounded-full bg-black/[0.08] px-2 py-0.5 text-[11px] font-semibold opacity-80 dark:bg-white/[0.14]">
                      v{bundledVersion}
                    </span>
                  )}
                </GlassButton>
              )}

              {page === "overview" ? (
                <GlassButton
                  asChild
                  size="md"
                  icon={<IconBrandGithub aria-hidden="true" />}
                  className="!size-10 !px-0"
                >
                  <a
                    href="https://github.com/599316527/mic-bridge"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                  />
                </GlassButton>
              ) : (
                <SettingsButton state={state} />
              )}
            </div>
          </div>
        </header>

        <main className="app-main" data-wide={page === "devices" || page === "stream" || undefined}>
          {page === "overview" ? (
            <WelcomeView onOpenFlash={() => navigate({ page: "flash" })} />
          ) : page === "flash" ? (
            <FirmwarePage
              disabled={connecting}
              versions={firmwareVersions}
              selectedBoard={route.page === "flash" ? route.board ?? null : null}
              onSelectBoard={board => navigate(board ? { page: "flash", board } : { page: "flash" })}
            />
          ) : page === "devices" ? (
            <DeviceView
              state={state}
              versions={firmwareVersions}
              onConnect={(kind, trigger) => void connectDevice(kind, trigger)}
            />
          ) : (
            <StreamView
              state={state}
              versions={firmwareVersions}
              onAddFiles={addFiles}
              onConnect={(kind, trigger) => void connectDevice(kind, trigger)}
            />
          )}
        </main>
      </div>
    </>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing application root");
document.documentElement.lang = language;
createRoot(root).render(
  <>
    <App />
    <FeedbackHost />
    <DevicePairingHost />
  </>,
);
