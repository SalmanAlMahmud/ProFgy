import { ArrowDownRight, ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroReveal } from "@/components/sections/hero-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const pillars = ["Strategy", "Content", "Production", "Distribution"] as const;

export function ServicesHero() {
  return (
    <Section
      spacing="none"
      background="dark"
      aria-labelledby="services-page-heading"
      className="relative isolate overflow-hidden border-b border-white/10 bg-brand-gradient"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,182,245,0.22),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(165,109,226,0.18),transparent_30%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-16 hidden h-64 w-64 border border-white/10 lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[10%] top-24 hidden h-48 w-48 border border-bright-purple/25 lg:block" />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end">
          <div>
            <HeroReveal delay={0.04}>
              <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-soft-lavender/85">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-bright-purple" />
                WHAT WE DO
              </p>
            </HeroReveal>
            <HeroReveal delay={0.1} className="mt-6">
              <h1 id="services-page-heading" className="max-w-[11ch] text-balance font-heading text-[clamp(2.85rem,7vw,5.35rem)] leading-[0.96] tracking-[-0.045em] text-surface-dark-foreground">
                Everything your personal brand needs
                <span className="block text-soft-lavender/72">to stand out.</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.18} className="mt-7 max-w-2xl">
              <p className="text-body-lg text-soft-lavender/88">
                From strategic positioning to creative production and distribution,
                ProfGy brings the essential elements of personal branding together in
                one connected process.
              </p>
            </HeroReveal>
            <HeroReveal delay={0.26} className="mt-9">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="#service-overview" className={buttonVariants({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
                  Explore Our Services
                  <ArrowDownRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/#pricing" className={buttonVariants({ variant: "inverse", size: "lg", className: "w-full sm:w-auto" })}>
                  View Packages
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.2} y={24} className="lg:justify-self-end">
            <div className="max-w-xl border border-white/12 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">A connected service model</p>
              <p className="mt-5 font-heading text-h3 leading-[1.2] text-surface-dark-foreground sm:text-h2">
                One strategy. One creative direction.
                <span className="block text-soft-lavender/72">A consistent brand presence.</span>
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/12 pt-5 sm:grid-cols-4">
                {pillars.map((pillar) => (
                  <div key={pillar} className="text-body-sm text-soft-lavender/82">
                    <span aria-hidden="true" className="mb-2 block h-px w-8 bg-bright-purple/70" />
                    {pillar}
                  </div>
                ))}
              </div>
            </div>
          </HeroReveal>
        </div>
      </Container>
    </Section>
  );
}
