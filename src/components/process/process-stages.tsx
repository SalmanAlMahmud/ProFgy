import { Compass, Target, Map, PenTool, Share2, MessagesSquare, LineChart } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { processStages } from "@/components/process/process-data";

const icons = [Compass, Target, Map, PenTool, Share2, MessagesSquare, LineChart] as const;

export function ProcessStages() {
  return (
    <Section spacing="lg" background="muted" aria-labelledby="process-stages-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            The seven stages
          </p>
          <h2 id="process-stages-heading" className="mt-5 text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
            A closer look at the Authority Engine.
          </h2>
        </div>

        <div className="mt-10 grid gap-grid-md">
          {processStages.map((stage, index) => {
            const Icon = icons[index];
            return (
              <article key={stage.id} className="grid gap-6 border border-border-strong bg-background p-6 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-12 items-center justify-center border border-amethyst/30 bg-pale-lavender text-amethyst">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">Stage {stage.number} — {stage.name}</p>
                  </div>
                  <h3 className="mt-6 max-w-xl font-heading text-h3 text-deep-amethyst">{stage.headline}</h3>
                  <p className="mt-4 max-w-prose text-body text-muted-foreground">{stage.explanation}</p>
                  <div className="mt-6 border-l-2 border-bright-purple/60 pl-5">
                    <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">Strategic output</p>
                    <p className="mt-2 text-body-sm text-muted-foreground">{stage.output}</p>
                  </div>
                </div>
                <div className="border border-border-strong/70 bg-surface-muted/45 p-5 sm:p-6">
                  <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">Key activities</p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {stage.activities.map((activity) => (
                      <li key={activity} className="flex gap-3 text-body-sm text-muted-foreground">
                        <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amethyst" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                  {stage.note ? <p className="mt-6 border-t border-border-strong pt-4 text-body-sm text-muted-foreground">{stage.note}</p> : null}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
