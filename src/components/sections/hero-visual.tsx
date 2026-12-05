import { ArrowRight } from "lucide-react";

const brandLines = [
  "Build your brand.",
  "Own your voice.",
  "Create your influence.",
] as const;

const brandSystem = [
  "Brand strategy",
  "Storytelling",
  "Content creation",
] as const;

export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      data-hero-visual
      className="relative isolate mx-auto aspect-[4/5] w-full max-w-[520px] select-none overflow-hidden lg:ml-auto"
    >
      <div className="absolute -right-20 -top-16 size-64 rounded-full border border-bright-purple/20" />
      <div className="absolute -right-8 top-8 size-44 rounded-full border border-soft-lavender/20" />
      <div className="absolute inset-x-8 bottom-0 h-2/3 rounded-full bg-bright-purple/10 blur-3xl" />
      <span className="absolute right-2 top-0 font-heading text-[9rem] font-bold leading-none text-white/[0.04]">
        01
      </span>

      <div className="absolute right-[3%] top-[2%] h-[58%] w-[58%] rounded-xl border border-white/10 bg-white/[0.04]" />

      <div
        data-hero-panel
        className="absolute left-[9%] top-[7%] flex h-[78%] w-[78%] flex-col rounded-xl border border-white/20 bg-pale-lavender p-5 text-deep-amethyst shadow-elevated sm:p-7"
      >
        <div className="flex items-center justify-between gap-4 text-label font-semibold uppercase tracking-[0.16em] text-royal-purple">
          <span>Personal branding</span>
          <span className="size-2 rounded-full bg-amethyst" />
        </div>

        <div className="mt-7 flex flex-col gap-1.5 font-heading text-h4 sm:mt-9 sm:text-h3">
          {brandLines.map((line, index) => (
            <span
              key={line}
              className={
                index === 1
                  ? "text-royal-purple"
                  : index === 2
                    ? "text-amethyst"
                    : undefined
              }
            >
              {line}
            </span>
          ))}
        </div>

        <div
          data-hero-rows
          className="mt-auto space-y-2.5 pb-2 pt-6 sm:pb-0"
        >
          {brandSystem.map((item, index) => (
            <div
              key={item}
              className="flex items-center justify-between border-t border-deep-amethyst/10 pt-2.5"
            >
              <span className="text-body-sm font-medium">{item}</span>
              <span className="font-heading text-body-sm tabular-nums text-royal-purple/60">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        data-hero-float
        className="absolute bottom-0 left-0 w-[60%] rounded-lg border border-white/15 bg-deep-amethyst p-4 shadow-elevated sm:p-5"
      >
        <p className="text-label font-semibold uppercase tracking-[0.16em] text-bright-purple">
          The throughline
        </p>
        <div className="mt-3 flex items-center gap-1.5 whitespace-nowrap font-heading text-body-sm text-white sm:gap-2">
          <span>Expertise</span>
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-white/20 text-bright-purple">
            <ArrowRight className="size-3.5" />
          </span>
          <span className="text-soft-lavender">Influence</span>
        </div>
      </div>

      <div
        data-hero-rail
        className="absolute bottom-[8%] right-[2%] flex flex-col items-center gap-2"
      >
        <span className="h-8 w-px bg-white/20" />
        <span className="text-label font-semibold uppercase tracking-[0.16em] text-soft-lavender/60 [writing-mode:vertical-rl]">
          Voice / Story / Signal
        </span>
      </div>
    </div>
  );
}
