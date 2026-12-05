import { ArrowDownRight, ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroReveal } from "@/components/sections/hero-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const labels = ["Strategy", "Storytelling", "Production", "Distribution"] as const;

export function WorkHero() {
  return (
    <Section spacing="none" background="dark" aria-labelledby="work-page-heading" className="relative isolate overflow-hidden border-b border-white/10 bg-brand-gradient">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(214,182,245,0.2),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(165,109,226,0.22),transparent_30%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[10%] top-16 hidden h-72 w-72 border border-white/10 lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[12%] top-24 hidden h-56 w-56 rotate-6 border border-bright-purple/25 lg:block" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
          <div>
            <HeroReveal delay={0.04}>
              <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-soft-lavender/85">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-bright-purple" />
                OUR WORK
              </p>
            </HeroReveal>
            <HeroReveal delay={0.1} className="mt-6">
              <h1 id="work-page-heading" className="max-w-[10ch] text-balance font-heading text-[clamp(2.85rem,7vw,5.35rem)] leading-[0.96] tracking-[-0.045em] text-surface-dark-foreground">
                Work That Builds
                <span className="block text-soft-lavender/72">Personal Brands.</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.18} className="mt-7 max-w-2xl">
              <p className="text-body-lg text-soft-lavender/88">
                From strategic positioning to compelling content, explore the creative disciplines that help professionals turn their expertise into influence.
              </p>
            </HeroReveal>
            <HeroReveal delay={0.26} className="mt-9">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="#capabilities" className={buttonVariants({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
                  Explore Our Capabilities
                  <ArrowDownRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/#final-cta" className={buttonVariants({ variant: "inverse", size: "lg", className: "w-full sm:w-auto" })}>
                  Start a Project
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </HeroReveal>
          </div>
          <HeroReveal delay={0.2} y={24} className="lg:justify-self-end">
            <div className="max-w-xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">Creative capability, by design</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {labels.map((label, i) => (
                  <div key={label} className="border border-white/10 bg-deep-amethyst/35 p-4">
                    <p className="text-label font-semibold tracking-[0.16em] text-bright-purple/80">0{i + 1}</p>
                    <p className="mt-3 font-heading text-h4 text-surface-dark-foreground">{label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 border-t border-white/12 pt-5 text-body-sm text-soft-lavender/76">
                A premium, strategy-led view of the work ProfGy is built to create.
              </p>
            </div>
          </HeroReveal>
        </div>
      </Container>
    </Section>
  );
}
