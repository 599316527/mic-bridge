import {
  IconMaximize,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconX,
} from "@tabler/icons-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { RangeSlider } from "./components/liquid-glass/controls/RangeSlider";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from "./components/liquid-glass/glass-dialog";
import { showcaseDemoDownload } from "./demo-download";
import { formatDuration } from "./format";
import { language, messages } from "./i18n";
import { useDarkTheme } from "./lib/theme";

interface ShowcaseRuntimeState {
  readonly sceneIndex: number;
  readonly elapsed: number;
  readonly duration: number;
  readonly running: boolean;
}

const DEFAULT_DURATIONS = [11.2, 11.2, 11.2, 11.5, 15.6, 18.5, 11.2];

function DemoProgress({ percent }: { readonly percent: number }) {
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-sm">
      <svg className="size-10" viewBox="0 0 36 36" aria-hidden="true">
        <circle className="fill-none stroke-current/15" cx="18" cy="18" r={radius} strokeWidth="2.5" />
        <circle
          className="fill-none stroke-[#007aff] transition-[stroke-dashoffset] duration-150 dark:stroke-[#38a1ff]"
          cx="18"
          cy="18"
          r={radius}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - percent / 100)}
          transform="rotate(-90 18 18)"
        />
      </svg>
      <span className="font-medium text-muted-foreground">
        {percent < 100 ? `${messages.bluetoothDemoLoading} ${percent}%` : messages.bluetoothDemoPreparing}
      </span>
    </div>
  );
}

function ShowcaseStage({
  sceneIndex,
  onSceneChange,
  onProgressChange,
  onExpand,
  expanded,
}: {
  readonly sceneIndex: number;
  readonly onSceneChange: (next: number) => void;
  readonly onProgressChange?: (ratio: number) => void;
  readonly onExpand?: () => void;
  readonly expanded?: boolean;
}) {
  const dark = useDarkTheme();
  const download = useSyncExternalStore(showcaseDemoDownload.subscribe, showcaseDemoDownload.snapshot);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [phase, setPhase] = useState<"loading" | "ready" | "failed">("loading");
  const [runtime, setRuntime] = useState<ShowcaseRuntimeState>({
    sceneIndex,
    elapsed: 0,
    duration: DEFAULT_DURATIONS[sceneIndex] ?? 11.0,
    running: true,
  });
  const lastRequestedScene = useRef(sceneIndex);
  const initialScene = useRef(sceneIndex);

  useEffect(() => {
    showcaseDemoDownload.start();
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== frameRef.current?.contentWindow) return;
      if (event.data === "showcase-demo-ready") {
        setPhase("ready");
      } else if (event.data === "showcase-demo-failed") {
        setPhase("failed");
      } else if (event.data && typeof event.data === "object" && event.data.type === "showcase-demo-state") {
        const nextScene = Number(event.data.sceneIndex) || 0;
        const nextElapsed = Number(event.data.elapsed) || 0;
        const nextDuration = Math.max(1, Number(event.data.duration) || DEFAULT_DURATIONS[nextScene] || 11);
        const nextRunning = Boolean(event.data.running);
        setRuntime({ sceneIndex: nextScene, elapsed: nextElapsed, duration: nextDuration, running: nextRunning });
        onProgressChange?.(Math.min(1, nextElapsed / nextDuration));
        if (nextScene !== lastRequestedScene.current) {
          lastRequestedScene.current = nextScene;
          onSceneChange(nextScene);
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onSceneChange, onProgressChange]);

  useEffect(() => {
    if (!frameLoaded || download.phase !== "ready") return;
    const frameWindow = frameRef.current?.contentWindow;
    if (!frameWindow) return;
    const blobUrl = URL.createObjectURL(download.script);
    frameWindow.postMessage({ type: "showcase-demo-start", source: blobUrl }, location.origin);
    return () => URL.revokeObjectURL(blobUrl);
  }, [frameLoaded, download]);

  // Sync external scene click from right 30% cards into iframe
  useEffect(() => {
    if (phase !== "ready") return;
    if (sceneIndex === lastRequestedScene.current) return;
    lastRequestedScene.current = sceneIndex;
    frameRef.current?.contentWindow?.postMessage(
      { type: "setScene", sceneIndex, autoplay: true },
      location.origin,
    );
  }, [sceneIndex, phase]);

  const send = (payload: Record<string, unknown>) => {
    frameRef.current?.contentWindow?.postMessage(payload, location.origin);
  };

  const togglePlay = () => {
    send({ type: runtime.running ? "pause" : "play" });
  };

  const handleSeek = (value: number) => {
    setRuntime(prev => ({ ...prev, elapsed: value }));
    onProgressChange?.(Math.min(1, value / Math.max(1, runtime.duration)));
    send({ type: "seek", time: value });
  };

  const playLabel = runtime.running ? messages.welcome.demoPause : messages.welcome.demoPlay;

  return (
    <div className="flex h-full flex-col gap-3">
      <div className={`demo-stage relative flex-1 ${expanded ? "min-h-[420px]" : "min-h-[300px] sm:min-h-[380px]"}`}>
        {download.phase !== "failed" && (
          <iframe
            ref={frameRef}
            src={`/demo/showcase/index.html?preloaded&lang=${language}&scene=${initialScene.current}`}
            title={messages.welcome.demoTitle}
            className={phase === "ready" ? "opacity-100 transition-opacity duration-300" : "opacity-0"}
            onLoad={() => setFrameLoaded(true)}
            onError={() => setPhase("failed")}
          />
        )}
        {download.phase === "failed" || phase === "failed" ? (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm text-muted-foreground" role="alert">
            {messages.bluetoothDemoFailed}
          </div>
        ) : phase !== "ready" ? (
          <DemoProgress percent={download.phase === "loading" ? download.percent : 100} />
        ) : null}
      </div>

      {/* Minimal Liquid Glass transport bar (no duplicate scene indicator) */}
      <div className="flex items-center gap-3 rounded-full border border-white/60 bg-white/55 px-2.5 py-1.5 shadow-[0_6px_20px_rgba(15,23,42,0.06)] backdrop-blur-xl dark:border-white/15 dark:bg-white/[0.06]">
        <GlassButton
          size="md"
          material="tinted"
          className="!size-9 !px-0 shrink-0 bg-[#007aff] text-white dark:bg-[#0a84ff]"
          aria-label={playLabel}
          title={playLabel}
          disabled={phase !== "ready"}
          onClick={togglePlay}
        >
          {runtime.running ? (
            <IconPlayerPauseFilled className="size-4" aria-hidden="true" />
          ) : (
            <IconPlayerPlayFilled className="size-4" aria-hidden="true" />
          )}
        </GlassButton>

        <div className="min-w-0 flex-1 [&>[data-slot=field]]:max-w-none">
          <RangeSlider
            min={0}
            max={runtime.duration}
            step={0.05}
            value={runtime.elapsed}
            onChange={handleSeek}
            label=""
            showValue={false}
            size="sm"
            theme={dark ? "dark" : "light"}
            color={dark ? "#38a1ff" : "#007aff"}
          />
        </div>

        <span className="shrink-0 text-xs font-medium tabular-nums text-muted-foreground">
          {formatDuration(runtime.elapsed)} / {formatDuration(runtime.duration)}
        </span>

        {onExpand && (
          <GlassButton
            size="sm"
            className="!size-8 !px-0 shrink-0"
            aria-label={messages.welcome.expandDemo}
            title={messages.welcome.expandDemo}
            onClick={onExpand}
          >
            <IconMaximize className="size-3.5" aria-hidden="true" />
          </GlassButton>
        )}
      </div>
    </div>
  );
}

export function DemoShowcase({
  sceneIndex,
  onSceneChange,
  onProgressChange,
}: {
  readonly sceneIndex: number;
  readonly onSceneChange: (next: number) => void;
  readonly onProgressChange?: (ratio: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      {!expanded && (
        <ShowcaseStage
          sceneIndex={sceneIndex}
          onSceneChange={onSceneChange}
          onProgressChange={onProgressChange}
          onExpand={() => setExpanded(true)}
        />
      )}

      <GlassDialog open={expanded} onOpenChange={setExpanded}>
        <GlassDialogContent className="!w-[min(1200px,calc(100vw-2rem))] !max-w-none !rounded-[32px] !p-4 text-left sm:!p-6">
          <div className="flex items-center justify-between gap-3 px-1">
            <GlassDialogTitle className="!text-base">
              {messages.welcome.scenarios[sceneIndex]?.title ?? messages.welcome.demoTitle}
            </GlassDialogTitle>
            <GlassDialogClose className="!size-9 !p-0" aria-label={messages.flash.close}>
              <IconX className="size-4" aria-hidden="true" />
            </GlassDialogClose>
          </div>
          {expanded && (
            <ShowcaseStage
              expanded
              sceneIndex={sceneIndex}
              onSceneChange={onSceneChange}
              onProgressChange={onProgressChange}
            />
          )}
        </GlassDialogContent>
      </GlassDialog>
    </>
  );
}
