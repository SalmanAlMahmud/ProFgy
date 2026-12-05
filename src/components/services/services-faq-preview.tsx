import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { FaqAccordion } from "@/components/sections/faq-accordion";
import type { FaqItem } from "@/config/faq";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const items: readonly FaqItem[] = [
  {
    id: "own-footage",
    question: "Do I need to provide my own footage?",
    answer:
      "For Bangladesh packages, shooting is included according to the selected package.\n\nFor international remote packages, clients provide their raw footage. ProfGy supports the process with recording guidance and remote production direction.",
  },
  {
    id: "shooting-included",
    question: "Are shooting and production included?",
    answer:
      "Bangladesh packages include content shooting and production support as specified in the selected package. International packages follow a remote-production model, where ProfGy provides remote recording guidance and production direction while clients provide raw footage.",
  },
  {
    id: "paid-ads",
    question: "Are paid advertisements included?",
    answer:
      "No. Paid advertising and media-buying budgets are not included in the monthly package prices. These can be discussed separately if required.",
  },
];

export function ServicesFaqPreview() {
  return (
    <Section spacing="lg" background="muted" aria-labelledby="services-faq-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Common questions
            </p>
            <h2 id="services-faq-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
              A few things worth knowing.
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
              The right scope depends on your market, your goals, and the level of support you need.
            </p>
            <Link href="/#faq" className="mt-6 inline-flex min-h-10 items-center gap-2 text-body-sm font-semibold text-primary underline-offset-4 transition-ui-fast hover:text-primary-hover hover:underline">
              See all FAQs
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="min-w-0">
            <FaqAccordion items={items} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
