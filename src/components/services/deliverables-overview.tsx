import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const rows = [
  { label: "Starter", value: "8 short-form videos / month" },
  { label: "Growth", value: "12 short-form videos / month" },
  { label: "Authority", value: "16–20 short-form videos / month" },
] as const;

const notes = [
  "Pricing is monthly.",
  "Minimum commitment is three months.",
  "Bangladesh packages include shooting according to package.",
  "International packages are remote-production based and clients provide their own raw footage.",
  "Paid advertising and media buying are not included.",
] as const;

export function DeliverablesOverview() {
  return (
    <Section spacing="lg" background="muted" aria-labelledby="deliverables-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Package scope
            </p>
            <h2 id="deliverables-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
              Clear scope. Structured monthly delivery.
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
              The exact deliverables depend on the selected package and market. The quantities below reflect the core monthly video scope.
            </p>
            <Link href="/#pricing" className={buttonVariants({ variant: "primary", size: "md", className: "mt-8" })}>
              Compare Our Packages
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="border border-border-strong bg-background p-6 sm:p-8">
            <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">Monthly short-form videos</p>
            <dl className="mt-5 divide-y divide-border-strong">
              {rows.map((row) => (
                <div key={row.label} className="grid gap-2 py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-center">
                  <dt className="font-heading text-h4 text-deep-amethyst">{row.label}</dt>
                  <dd className="text-body text-muted-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 grid gap-3 border-t border-border-strong pt-5">
              {notes.map((note) => (
                <li key={note} className="flex gap-3 text-body-sm text-muted-foreground">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amethyst" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
