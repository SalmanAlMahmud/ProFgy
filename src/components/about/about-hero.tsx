import { ArrowDownRight, ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroReveal } from "@/components/sections/hero-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const signals = ["Strategy", "Storytelling", "Consistency", "Influence"] as const;

export function AboutHero() {
  return (
    <Section
      spacing="none"
      background="dark"
      aria-labelledby="about-hero-heading"
      className="relative isolate overflow-hidden border-b border-white/10 bg-brand-gradient"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-full w-56 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 size-[28rem] rounded-full bg-bright-purple/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[12%] hidden h-56 w-px bg-gradient-to-b from-transparent via-soft-lavender/45 to-transparent lg:block"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-10">
          <div className="max-w-4xl">
            <HeroReveal delay={0.04}>
              <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-soft-lavender/85">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-bright-purple" />
                ABOUT PROF GY
              </p>
            </HeroReveal>

            <HeroReveal delay={0.1} className="mt-6">
              <h1
                id="about-hero-heading"
                className="max-w-[11ch] text-balance font-heading text-[clamp(2.85rem,7vw,5.35rem)] leading-[0.96] tracking-[-0.045em] text-surface-dark-foreground"
              >
                Your expertise is powerful.
                <span className="block text-soft-lavender/72">Your personal brand should reflect it.</span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.18} className="mt-7 max-w-2xl">
              <p className="text-body-lg text-soft-lavender/88">
                ProfGy helps professionals, founders, and creators transform their
                expertise, ideas, and stories into personal brands that build
                recognition, trust, and influence.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.26} className="mt-9">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#philosophy"
                  className={buttonVariants({
                    variant: "secondary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Explore Our Approach
                  <ArrowDownRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href="/#final-cta"
                  className={buttonVariants({
                    variant: "inverse",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Start a Conversation
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.2} y={24} className="lg:justify-self-end">
            <div className="relative max-w-xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-[2px] sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -top-3 left-8 h-6 w-px bg-bright-purple"
              />
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                The ProfGy perspective
              </p>
              <p className="mt-5 font-heading text-h3 leading-[1.15] text-surface-dark-foreground sm:text-h2">
                Strategy meets storytelling.
                <span className="block text-soft-lavender/72">Creativity meets consistency.</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-x-3 gap-y-2 border-t border-white/12 pt-5 text-body-sm text-soft-lavender/78">
                {signals.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {index > 0 ? (
                      <span aria-hidden="true" className="size-1 rounded-full bg-bright-purple/70" />
                    ) : null}
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </HeroReveal>
        </div>
      </Container>
    </Section>
  );
}
