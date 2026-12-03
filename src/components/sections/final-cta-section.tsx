import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { FinalCtaReveal } from "@/components/sections/final-cta-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function FinalCtaSection() {
  return (
    <Section
      id="final-cta"
      spacing="lg"
      background="dark"
      aria-labelledby="final-cta-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/10 bg-deep-amethyst"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_72%_58%_at_50%_38%,rgb(112_56_165_/_0.38),rgb(75_30_122_/_0.12)_48%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-bright-purple/10 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-amethyst/15 blur-3xl sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-soft-lavender/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[0.6em] select-none text-center font-heading text-[clamp(4.5rem,18vw,14rem)] leading-none tracking-[-0.06em] text-white/[0.03]"
      >
        INFLUENCE
      </div>

      <Container className="relative">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <FinalCtaReveal>
            <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-soft-lavender/90">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-bright-purple/70 sm:w-12"
              />
              YOUR NEXT CHAPTER STARTS HERE
              <span
                aria-hidden="true"
                className="h-px w-8 bg-bright-purple/70 sm:w-12"
              />
            </p>
          </FinalCtaReveal>

          <FinalCtaReveal delay={0.08} className="mt-6 sm:mt-8">
            <h2
              id="final-cta-heading"
              className="max-w-[11ch] text-balance font-heading text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.94] tracking-[-0.045em] text-surface-dark-foreground"
            >
              Your expertise deserves to be{" "}
              <span className="text-soft-lavender">seen.</span>
            </h2>
          </FinalCtaReveal>

          <FinalCtaReveal delay={0.16} className="mt-7 max-w-2xl sm:mt-8">
            <p className="text-pretty text-body-lg leading-relaxed text-soft-lavender/85 sm:text-[1.1875rem]">
              Let&apos;s turn what you know, what you do, and what makes you
              different into a personal brand people recognize, trust, and
              remember.
            </p>
          </FinalCtaReveal>

          <FinalCtaReveal delay={0.24} className="mt-10 w-full sm:mt-12">
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
              <Link
                href="/contact"
                className={buttonVariants({
                  variant: "secondary",
                  size: "lg",
                  className:
                    "w-full min-w-[15.5rem] shadow-accent sm:w-auto",
                })}
              >
                Build My Personal Brand
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>

              <Link
                href="#pricing"
                className={buttonVariants({
                  variant: "inverse",
                  size: "lg",
                  className: "w-full min-w-[15.5rem] sm:w-auto",
                })}
              >
                Explore Our Packages
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </FinalCtaReveal>

          <FinalCtaReveal delay={0.32} className="mt-8 sm:mt-10">
            <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-body-sm tracking-[0.01em] text-soft-lavender/80">
              <span>Strategic thinking.</span>
              <span
                aria-hidden="true"
                className="hidden size-1 rounded-full bg-bright-purple/70 sm:block"
              />
              <span>Consistent execution.</span>
              <span
                aria-hidden="true"
                className="hidden size-1 rounded-full bg-bright-purple/70 sm:block"
              />
              <span>Meaningful influence.</span>
            </p>
          </FinalCtaReveal>
        </div>
      </Container>
    </Section>
  );
}
