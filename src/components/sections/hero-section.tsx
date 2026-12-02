import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { HeroReveal } from "@/components/sections/hero-reveal";
import { HeroVisual } from "@/components/sections/hero-visual";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const supportingCopy =
  "We help professionals, founders and creators build distinctive personal brands through strategy, storytelling and content.";

const microcopy = ["Strategy", "Storytelling", "Content", "Influence"] as const;

export function HeroSection() {
  return (
    <Section
      spacing="none"
      background="dark"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-white/10 bg-brand-gradient lg:flex lg:min-h-[calc(100svh-5rem-1px)] lg:items-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-44 size-[34rem] rounded-full bg-bright-purple/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 size-[30rem] rounded-full bg-amethyst/20 blur-3xl"
      />

      <Container className="relative py-16 sm:py-20 lg:py-0">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12 xl:gap-20">
          <div className="flex flex-col items-start">
            <HeroReveal delay={0.05}>
              <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-bright-purple">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-bright-purple"
                />
                Personal branding, reimagined
              </p>
            </HeroReveal>

            <HeroReveal delay={0.12} className="mt-5 sm:mt-6">
              <h1
                id="hero-heading"
                className="max-w-[12ch] text-balance font-heading text-[clamp(3.25rem,8vw,5.75rem)] leading-[0.95] tracking-[-0.045em] text-surface-dark-foreground"
              >
                Turn your expertise{" "}
                <span className="text-soft-lavender/70 lg:block">into</span>{" "}
                <span className="text-soft-lavender">influence.</span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.2} className="mt-6 max-w-xl">
              <p className="text-body-lg text-soft-lavender">
                {supportingCopy}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.3} className="mt-8 w-full">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/pricing"
                  className={buttonVariants({
                    variant: "secondary",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Explore Packages
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href="/work"
                  className={buttonVariants({
                    variant: "inverse",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  See Our Work
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-2 text-body-sm text-soft-lavender/80">
                {microcopy.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {index > 0 ? (
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-bright-purple/70"
                      />
                    ) : null}
                    {item}.
                  </span>
                ))}
              </div>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.24} y={32} scale={0.98} className="w-full">
            <HeroVisual />
          </HeroReveal>
        </div>
      </Container>
    </Section>
  );
}
