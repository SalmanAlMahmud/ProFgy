import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { PricingExperience } from "@/components/sections/pricing-experience";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { pricingTerms } from "@/config/pricing";

export function PricingSection() {
  return (
    <Section
      id="pricing"
      spacing="lg"
      background="muted"
      aria-labelledby="pricing-heading"
      className="scroll-mt-20 border-b border-border-strong/70"
    >
      <Container>
        <div className="flex flex-col gap-grid-lg">
          <div
            data-pricing-intro
            className="grid gap-grid-lg lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end"
          >
            <div>
              <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                Invest in your personal brand
              </p>

              <h2
                id="pricing-heading"
                className="mt-5 max-w-4xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
              >
                The right strategy deserves the right investment.
              </h2>
            </div>

            <div className="flex flex-col gap-5 border-t border-border-strong pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="max-w-prose text-body-lg text-muted-foreground">
                Choose a personal branding package designed around your goals,
                content needs and growth journey.
              </p>
              <div
                data-pricing-statement
                className="border-l-2 border-bright-purple bg-card p-5 sm:p-6"
              >
                <p className="max-w-md font-heading text-h4 text-deep-amethyst">
                  Clear deliverables. Strategic execution. A consistent approach
                  to building your personal brand.
                </p>
              </div>
            </div>
          </div>

          <PricingExperience />

          <div
            data-pricing-terms
            className="grid gap-grid-lg border-t border-border-strong pt-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]"
          >
            <div>
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
                Package terms
              </p>
              <p className="mt-3 max-w-sm font-heading text-h4 text-deep-amethyst">
                The details that matter.
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {pricingTerms.map((term, index) => (
                <li
                  key={term}
                  data-pricing-term
                  className="flex gap-3 text-body-sm text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-heading text-label font-semibold tabular-nums text-amethyst"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-pricing-custom-cta
            className="grid gap-grid-md border-t border-border-strong pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
          >
            <p className="text-balance font-heading text-h3 text-deep-amethyst">
              Need something different?
            </p>
            <Link
              href="/contact"
              data-pricing-custom-cta-link
              className={buttonVariants({
                variant: "outline",
                size: "md",
                className: "justify-self-start lg:justify-self-end",
              })}
            >
              Let&apos;s discuss a custom solution
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
