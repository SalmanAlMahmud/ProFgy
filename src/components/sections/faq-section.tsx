import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { FaqAccordion } from "@/components/sections/faq-accordion";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { faqItems } from "@/config/faq";

export function FaqSection() {
  return (
    <Section
      id="faq"
      spacing="lg"
      background="muted"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-border-strong/70"
    >
      <Container>
        <div className="flex flex-col gap-grid-lg">
          <div
            data-faq-intro
            className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start"
          >
            <div className="lg:pr-4">
              <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                Got questions?
              </p>

              <h2
                id="faq-heading"
                className="mt-5 max-w-4xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
              >
                Everything you need to know.
              </h2>

              <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
                Choosing the right personal branding partner is an important
                decision. Here are answers to the questions we hear most often.
              </p>

              <div className="mt-8 border-t border-border-strong pt-6">
                <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">
                  Prefer a direct conversation?
                </p>
                <p className="mt-3 max-w-sm text-body-sm text-muted-foreground">
                  Tell us where your brand is today and what you want it to
                  become.
                </p>
                <Link
                  href="#final-cta"
                  className="mt-4 inline-flex min-h-10 items-center gap-2 text-body-sm font-semibold text-primary underline-offset-4 transition-ui-fast hover:text-primary-hover hover:underline"
                >
                  Ask us directly
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>

            <div className="min-w-0">
              <FaqAccordion items={faqItems} />
            </div>
          </div>

          <div
            data-faq-closing
            className="flex flex-col gap-6 border-t border-border-strong pt-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <p className="font-heading text-h4 text-deep-amethyst sm:text-h3">
                Still have questions?
              </p>
              <p className="mt-2 max-w-prose text-body-sm text-muted-foreground">
                Let&apos;s talk about what your personal brand needs.
              </p>
            </div>

            <Link
              href="#final-cta"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "shrink-0",
              })}
            >
              Talk to Our Team
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
