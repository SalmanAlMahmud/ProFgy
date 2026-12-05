import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function ContactReassurance() {
  return (
    <Section spacing="lg" background="default" aria-labelledby="contact-reassurance-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              A clear starting point
            </p>
            <h2 id="contact-reassurance-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">Not sure where to start?</h2>
            <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
              You don&apos;t need a complete strategy before contacting us. Tell us what you&apos;re trying to achieve, and we&apos;ll help you understand the next step.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/process" className={buttonVariants({ variant: "primary", size: "md", className: "w-full sm:w-auto" })}>
              Explore Our Process
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/services" className={buttonVariants({ variant: "outline", size: "md", className: "w-full sm:w-auto" })}>
              View Services
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
