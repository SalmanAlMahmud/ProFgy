import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const pillars = [
  { title: "Strategy", description: "Defines the message, audience, and direction behind every decision." },
  { title: "Storytelling", description: "Turns expertise into narratives people can understand and remember." },
  { title: "Visual identity", description: "Gives the brand a consistent look, feel, and presence." },
  { title: "Distribution", description: "Places content where the right audience can actually encounter it." },
  { title: "Optimization", description: "Uses available insights to refine what comes next." },
] as const;

export function CreativeApproach() {
  return (
    <Section spacing="lg" background="default" aria-labelledby="creative-approach-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Our creative approach
            </p>
            <h2 id="creative-approach-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">Every piece of content has a purpose.</h2>
            <p className="mt-6 max-w-prose text-body-lg text-muted-foreground">
              Great personal branding is not just about producing attractive content. It is about connecting strategy, storytelling, visual identity, distribution, and optimization into one consistent system.
            </p>
            <Link href="/process" className="mt-7 inline-flex min-h-10 items-center gap-2 text-body-sm font-semibold text-primary underline-offset-4 transition-ui-fast hover:text-primary-hover hover:underline">
              See our process
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <article key={pillar.title} className={`border border-border-strong p-6 ${index === 4 ? "bg-pale-lavender/55 sm:col-span-2" : "bg-surface-muted/45"}`}>
                <p className="text-label font-semibold tracking-[0.16em] text-amethyst">0{index + 1}</p>
                <h3 className="mt-4 font-heading text-h4 text-deep-amethyst">{pillar.title}</h3>
                <p className="mt-3 text-body-sm text-muted-foreground">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
