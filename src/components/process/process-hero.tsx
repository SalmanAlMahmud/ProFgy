import { ArrowDownRight, ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroReveal } from "@/components/sections/hero-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const stages = ["Discover", "Position", "Strategize", "Create", "Distribute", "Engage", "Optimize"] as const;

export function ProcessHero() {
  return (
    <Section spacing="none" background="dark" aria-labelledby="process-page-heading" className="relative isolate overflow-hidden border-b border-white/10 bg-brand-gradient">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-10 size-[26rem] rounded-full bg-bright-purple/18 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[8%] top-20 hidden h-72 w-px bg-gradient-to-b from-transparent via-soft-lavender/35 to-transparent lg:block" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
          <div>
            <HeroReveal delay={0.04}>
              <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-soft-lavender/85">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-bright-purple" />
                THE PROF GY AUTHORITY ENGINE
              </p>
            </HeroReveal>
            <HeroReveal delay={0.1} className="mt-6">
              <h1 id="process-page-heading" className="max-w-[11ch] text-balance font-heading text-[clamp(2.85rem,7vw,5.35rem)] leading-[0.96] tracking-[-0.045em] text-surface-dark-foreground">
                From expertise to influence.
                <span className="block text-soft-lavender/72">Built through a system.</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.18} className="mt-7 max-w-2xl">
              <p className="text-body-lg text-soft-lavender/88">
                Building a recognizable personal brand requires more than creating content. It takes a connected strategy that turns your expertise into a clear message, meaningful content, and consistent audience engagement.
              </p>
            </HeroReveal>
            <HeroReveal delay={0.26} className="mt-9">
              <p className="mb-6 font-heading text-h4 text-soft-lavender">Seven stages. One connected process. A stronger personal brand.</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="#methodology" className={buttonVariants({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
                  Explore the Seven Stages
                  <ArrowDownRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/services" className={buttonVariants({ variant: "inverse", size: "lg", className: "w-full sm:w-auto" })}>
                  View Our Services
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.2} y={24} className="lg:justify-self-end">
            <div className="max-w-xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">A connected workflow</p>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Authority Engine stages">
                {stages.map((stage, index) => (
                  <li key={stage} className="flex items-center gap-3 border border-white/10 bg-white/[0.02] px-4 py-3">
                    <span className="inline-flex size-7 items-center justify-center rounded-full border border-bright-purple/50 text-label font-semibold text-bright-purple">0{index + 1}</span>
                    <span className="text-body-sm text-soft-lavender/88">{stage}</span>
                  </li>
                ))}
              </ol>
            </div>
          </HeroReveal>
        </div>
      </Container>
    </Section>
  );
}
