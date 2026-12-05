import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function CollaborationSection() {
  return (
    <Section spacing="lg" background="default" aria-labelledby="work-collaboration-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-8 border border-border-strong bg-surface-muted/45 p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Collaboration
            </p>
            <h2 id="work-collaboration-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">Have something worth building?</h2>
            <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
              Whether you&apos;re a founder, professional, or creator, let&apos;s build a personal brand that reflects your expertise and communicates your value.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/services" className={buttonVariants({ variant: "primary", size: "lg", className: "w-full sm:w-auto" })}>
              Explore Our Services
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/#final-cta" className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto" })}>
              Get Started
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
