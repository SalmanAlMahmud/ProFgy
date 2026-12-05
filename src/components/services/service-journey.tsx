import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const stages = [
  { name: "Discover", description: "Understand the person, expertise, goals, and current brand presence." },
  { name: "Position", description: "Define the audience, differentiation, and brand message." },
  { name: "Strategize", description: "Build the content direction and communication plan." },
  { name: "Create", description: "Develop scripts and produce purposeful content." },
  { name: "Distribute", description: "Publish and distribute content across relevant platforms." },
  { name: "Engage", description: "Support meaningful audience interaction." },
  { name: "Optimize", description: "Review performance and refine the strategy." },
] as const;

export function ServiceJourney() {
  return (
    <Section spacing="lg" background="muted" aria-labelledby="service-journey-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              THE BIGGER PICTURE
            </p>
            <h2 id="service-journey-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
              Different capabilities. One connected system.
            </h2>
          </div>
          <div>
            <p className="max-w-prose text-body-lg text-muted-foreground">
              Strategy, content, production, distribution, and optimization should not operate as disconnected tasks. At ProfGy, each stage supports the same positioning, message, and long-term direction.
            </p>
            <Link href="/#process" className="mt-5 inline-flex min-h-10 items-center gap-2 text-body-sm font-semibold text-primary underline-offset-4 transition-ui-fast hover:text-primary-hover hover:underline">
              See the ProfGy Authority Engine
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 overflow-x-auto">
          <ol className="grid min-w-[56rem] grid-cols-7 gap-3 lg:min-w-0">
            {stages.map((stage, index) => (
              <li key={stage.name} className="relative border border-border-strong bg-background p-4">
                <p className="text-label font-semibold tracking-[0.16em] text-amethyst">0{index + 1}</p>
                <h3 className="mt-4 font-heading text-body font-bold text-deep-amethyst">{stage.name}</h3>
                <p className="mt-3 text-body-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                {index < stages.length - 1 ? (
                  <span aria-hidden="true" className="absolute -right-2 top-8 hidden h-px w-2 bg-amethyst/50 lg:block" />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-4 text-body-sm text-muted-foreground lg:hidden">Scroll horizontally to view the full workflow.</p>
      </Container>
    </Section>
  );
}
