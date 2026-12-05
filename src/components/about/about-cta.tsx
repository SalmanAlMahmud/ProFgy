import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function AboutCta() {
  return (
    <Section
      spacing="lg"
      background="lavender"
      aria-labelledby="about-cta-heading"
      className="border-b border-border-strong/60"
    >
      <Container>
        <div className="grid gap-8 border border-border-strong/60 bg-background/55 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Ready when you are
            </p>
            <h2
              id="about-cta-heading"
              className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
            >
              Your next chapter deserves a stronger brand.
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
              Let&apos;s build a personal brand that reflects your expertise and
              communicates your value.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Link
              href="/#final-cta"
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              Let&apos;s Work Together
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/#pricing"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              Explore Our Packages
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
