import { useEffect, useState } from "react";
import { IconRepeat, IconRepeatOff, IconRepeatOnce } from "@tabler/icons-react";
import { CodecOpusIcon, CodecPcmIcon } from "./codec-icons";
import { GlassTabs } from "./components/liquid-glass/glass-tabs";
import { feedback } from "./feedback";
import { messages } from "./i18n";
import { streamOpusFirmwareVersion, supportsOfflineOpus, supportsStreamOpus } from "./offline-opus";
import { player } from "./player";
import type { PlaybackMode } from "./preferences";

type CodecMode = "pcm" | "opus";

export function StreamOptions({ state }: { state: ReturnType<typeof player.snapshot> }) {
  const [opus, setOpus] = useState<{ 1: boolean; 2: boolean }>();
  useEffect(() => {
    let current = true;
    void Promise.all([supportsOfflineOpus(1), supportsOfflineOpus(2)]).then(([mono, stereo]) => {
      if (current) setOpus({ 1: mono, 2: stereo });
    });
    return () => { current = false; };
  }, []);

  const selectedSet = new Set(state.streamDeviceIds);
  const connected = state.devices.filter(device => device.state === "online" && selectedSet.has(device.id));
  const compressionHint = connected.some(device => !supportsStreamOpus(device.firmwareVersion))
    ? messages.deviceDownload.compressionFirmware(streamOpusFirmwareVersion)
    : opus && connected.some(device => !opus[device.channels ?? 1])
      ? messages.deviceDownload.compressionBrowser
      : undefined;
  const canChange = player.canChangeCompression();
  const opusUnavailable = !opus || Boolean(compressionHint);

  return (
    <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label={messages.playbackSettings}>
      <span className={`inline-flex ${!canChange ? "opacity-50 pointer-events-none" : ""}`}>
        <GlassTabs<CodecMode>
          aria-label={messages.deviceDownload.compression}
          size="sm"
          value={state.compress ? "opus" : "pcm"}
          onValueChange={mode => {
            if (!canChange) return;
            if (mode === "opus" && opusUnavailable) {
              if (compressionHint) feedback.toast("warning", compressionHint);
              return;
            }
            void player.setCompression(mode === "opus");
          }}
          options={[
            { value: "pcm", label: "PCM", icon: <CodecPcmIcon /> },
            { value: "opus", label: "Opus", icon: <CodecOpusIcon /> },
          ]}
        />
      </span>

      <GlassTabs<PlaybackMode>
        aria-label={messages.playbackMode}
        size="sm"
        value={state.playbackMode}
        onValueChange={mode => {
          if (!state.controlling) player.setPlaybackMode(mode);
        }}
        options={[
          { value: "none", label: "", "aria-label": messages.playbackModes.none, icon: <IconRepeatOff aria-hidden="true" /> },
          { value: "all", label: "", "aria-label": messages.playbackModes.all, icon: <IconRepeat aria-hidden="true" /> },
          { value: "single", label: "", "aria-label": messages.playbackModes.single, icon: <IconRepeatOnce aria-hidden="true" /> },
        ]}
      />
    </div>
  );
}
