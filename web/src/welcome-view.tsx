import { useState } from "react";
import {
  IconCheck,
  IconChevronRight,
  IconCopy,
  IconCpu,
  IconDownload,
  IconRobot,
  IconTerminal2,
} from "@tabler/icons-react";
import { GlassButton } from "./components/liquid-glass/glass-button";
import { GlassCard } from "./components/liquid-glass/glass-card";
import { DemoShowcase } from "./demo-showcase";
import { messages } from "./i18n";
import { useGlassCardLook } from "./lib/glass";

export function WelcomeView({
  onOpenFlash,
}: {
  readonly onOpenFlash: () => void;
}) {
  const glass = useGlassCardLook();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const copyAgentPrompt = async () => {
    try {
      await navigator.clipboard.writeText(messages.welcome.agentSetupPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-HTTPS previews
    }
  };

  return (
    <div className="flex min-w-0 flex-col gap-6 pb-8">
      {/* 1. Full-Width Dedicated Hero Title Band Above the 3D Showcase */}
      <section className="mt-6 flex flex-col items-center gap-3 text-center sm:mt-9">
        <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
          {messages.welcome.headline}
        </h2>
        <p className="max-w-3xl text-sm text-muted-foreground sm:text-base">
          {messages.welcome.subtitle}
        </p>
        <div className="pt-1">
          <GlassButton
            size="md"
            icon={<IconChevronRight aria-hidden="true" />}
            iconPosition="end"
            onClick={onOpenFlash}
          >
            <span className="inline-flex items-center gap-1.5">
              <IconCpu className="size-4 text-[#007aff] dark:text-[#38a1ff]" aria-hidden="true" />
              {messages.welcome.viewHardware}
            </span>
          </GlassButton>
        </div>
      </section>

      {/* 2. 70% Left 3D Stage + 30% Right Clean 6-Scene Selector */}
      <section className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] lg:items-stretch">
        <GlassCard
          tint={glass.tint}
          blur={glass.blur}
          className="flex min-w-0 flex-col rounded-[30px] p-3 sm:p-4"
        >
          <DemoShowcase
            sceneIndex={sceneIndex}
            onSceneChange={setSceneIndex}
            onProgressChange={setSceneProgress}
          />
        </GlassCard>

        <GlassCard
          tint={glass.tint}
          blur={glass.blur}
          className="flex min-w-0 flex-col justify-between gap-3 rounded-[30px] p-4 sm:p-5"
        >
          <h3 className="px-1 text-sm font-bold tracking-tight text-muted-foreground">
            {messages.welcome.scenariosTitle}
          </h3>

          <div className="flex flex-1 flex-col justify-between gap-2" role="tablist" aria-label={messages.welcome.scenariosTitle}>
            {messages.welcome.scenarios.map((item, idx) => {
              const active = idx === sceneIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSceneIndex(idx);
                    setSceneProgress(0);
                  }}
                  className={`relative flex flex-1 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-2.5 text-left transition-all ${
                    active
                      ? "border-[#007aff]/45 bg-[#007aff]/[0.10] shadow-[0_6px_18px_rgba(0,122,255,0.12)] dark:border-[#38a1ff]/45 dark:bg-[#38a1ff]/[0.15]"
                      : "border-black/[0.06] bg-white/45 hover:border-[#007aff]/25 hover:bg-white/65 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold ${
                      active ? "text-[#007aff] dark:text-[#38a1ff]" : "text-muted-foreground"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="text-sm font-semibold tracking-tight">{item.title}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-black/[0.05] dark:bg-white/[0.08]"
                    >
                      <span
                        className="block h-full bg-gradient-to-r from-[#007aff] to-[#06b6d4] transition-[width] duration-150"
                        style={{ width: `${Math.round(sceneProgress * 100)}%` }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </GlassCard>
      </section>

      {/* 3. USB recording FAQ and AI agent prompt */}
      <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-y-4">
        <GlassCard
          role="region"
          aria-labelledby="home-faq-title"
          tint={glass.tint}
          blur={glass.blur}
          className="flex min-w-0 flex-col gap-4 rounded-[28px] p-5 sm:p-6 lg:row-span-2 lg:grid lg:grid-rows-subgrid"
        >
          <h3 id="home-faq-title" className="text-lg font-bold tracking-tight">
            {messages.welcome.faqQuestion}
          </h3>
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {messages.welcome.faqAnswer}
            </p>
            {/* Keep the image out of the desktop row's height calculation. */}
            <div className="lg:relative lg:flex-1">
              <img
                className="h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:object-contain"
                src="/illustrations/usb-hub-routing.webp"
                width={2783}
                height={1177}
                loading="lazy"
                alt={messages.welcome.faqDiagramAlt}
              />
            </div>
          </div>
        </GlassCard>

        {/* Right Card: Concise AI Agent Prompt + Copy Prompt + Download CLI */}
        <GlassCard
          tint={glass.tint}
          blur={glass.blur}
          className="flex min-w-0 flex-col gap-4 rounded-[28px] p-5 sm:p-6 lg:row-span-2 lg:grid lg:grid-rows-subgrid"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold tracking-tight">{messages.welcome.cliAgentTitle}</h3>
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-400/18 dark:text-indigo-300">
                <IconRobot className="size-3" aria-hidden="true" />
                {messages.welcome.agentBadge}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#007aff]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#005ecb] dark:bg-[#38a1ff]/18 dark:text-[#7ac0ff]">
                <IconTerminal2 className="size-3" aria-hidden="true" />
                {messages.welcome.cliBadge}
              </span>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {messages.welcome.cliAgentDesc}
            </p>
            <div className="flex items-center rounded-2xl border border-indigo-500/20 bg-[#0f1320] p-4 text-[13.5px] leading-relaxed whitespace-pre-line text-slate-100 shadow-inner sm:p-5">
              {messages.welcome.agentSetupPrompt}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <GlassButton
                size="md"
                material="tinted"
                className={
                  copied
                    ? "bg-emerald-600 text-white shadow-[0_6px_16px_rgba(16,185,129,0.25)] dark:bg-emerald-500"
                    : "bg-indigo-600 text-white shadow-[0_6px_16px_rgba(79,70,229,0.26)] dark:bg-indigo-500"
                }
                icon={copied ? <IconCheck aria-hidden="true" /> : <IconCopy aria-hidden="true" />}
                iconPosition="start"
                onClick={() => void copyAgentPrompt()}
              >
                {copied ? messages.welcome.copiedPrompt : messages.welcome.copyPrompt}
              </GlassButton>
              <GlassButton
                asChild
                size="md"
                icon={<IconDownload aria-hidden="true" />}
                iconPosition="start"
              >
                <a
                  href="https://github.com/599316527/mic-bridge/releases"
                  target="_blank"
                  rel="noreferrer"
                >
                  {messages.welcome.downloadCli}
                </a>
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 4. Speaker replay and hardware bridge comparison */}
      <section aria-labelledby="home-comparison-title">
        <GlassCard
          tint={glass.tint}
          blur={glass.blur}
          className="flex min-w-0 flex-col gap-4 rounded-[28px] p-5 sm:p-6"
        >
          <h3 id="home-comparison-title" className="text-lg font-bold tracking-tight">
            {messages.welcome.compareTitle}
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              {
                src: "/illustrations/speaker-phone-loss.webp",
                alt: messages.speakerRecordingAlt,
                caption: messages.welcome.compareBeforeLine,
              },
              {
                src: "/illustrations/speaker-phone-clean.webp",
                alt: messages.home.aboutIllustrationAlt,
                caption: messages.welcome.compareAfterLine,
              },
            ].map(({ src, alt, caption }) => (
              <figure key={src} className="flex min-w-0 flex-col gap-2">
                <img
                  className="h-auto w-full rounded-xl bg-white/85 p-1 dark:bg-black/25 sm:p-2"
                  src={src}
                  width={2172}
                  height={724}
                  loading="lazy"
                  alt={alt}
                />
                <figcaption className="px-1 text-xs font-semibold leading-snug text-foreground sm:text-sm">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
