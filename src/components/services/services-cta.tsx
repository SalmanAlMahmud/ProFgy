import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function ServicesCta() {
  return (
    <Section spacing="lg" background="dark" aria-labelledby="services-cta-heading" className="border-b border-white/10">
      <Container>
        <div className="grid gap-8 border border-white/12 bg-white/[0.04] p-7 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Next step
            </p>
            <h2 id="services-cta-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-surface-dark-foreground md:text-h1">
              Let&apos;s build a brand that reflects your value.
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-soft-lavender/86">
              Your expertise has a story worth sharing. Let&apos;s create the strategy and content to communicate it.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/#final-cta" className={buttonVariants({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
              Start a Conversation
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/#pricing" className={buttonVariants({ variant: "inverse", size: "lg", className: "w-full sm:w-auto" })}>
              Explore Packages
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
