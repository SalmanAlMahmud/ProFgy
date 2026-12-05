import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function ProcessCta() {
  return (
    <Section spacing="lg" background="lavender" aria-labelledby="process-cta-heading" className="border-b border-border-strong/60">
      <Container>
        <div className="grid gap-8 border border-border-strong/60 bg-background/55 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Ready to begin
            </p>
            <h2 id="process-cta-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
              Ready to put your expertise in motion?
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
              Let&apos;s build a personal branding strategy that connects who you are with what the world needs to hear from you.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/#final-cta" className={buttonVariants({ variant: "primary", size: "lg", className: "w-full sm:w-auto" })}>
              Start Your Brand Journey
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto" })}>
              Explore Our Services
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
