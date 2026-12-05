import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { processStages } from "@/components/process/process-data";

export function ProcessOverview() {
  return (
    <Section id="methodology" spacing="lg" background="default" aria-labelledby="process-overview-heading" className="scroll-mt-24 border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              OUR SIGNATURE FRAMEWORK
            </p>
            <h2 id="process-overview-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
              Every strong personal brand has a strategy behind it.
            </h2>
          </div>
          <p className="max-w-prose text-body-lg text-muted-foreground">
            The Authority Engine connects the strategic and creative elements of personal branding into one structured workflow. Each stage builds on the previous one, creating a continuous cycle of clarity, content, distribution, and improvement.
          </p>
        </div>

        <ol className="mt-10 hidden gap-4 lg:grid lg:grid-cols-7" aria-label="The seven Authority Engine stages">
          {processStages.map((stage, index) => (
            <li key={stage.id} className="relative border border-border-strong bg-surface-muted/45 p-4">
              <p className="text-label font-semibold tracking-[0.16em] text-amethyst">{stage.number}</p>
              <p className="mt-4 font-heading text-body font-bold text-deep-amethyst">{stage.name}</p>
              {index < processStages.length - 1 ? <span aria-hidden="true" className="absolute -right-3 top-8 h-px w-3 bg-amethyst/50" /> : null}
            </li>
          ))}
        </ol>

        <ol className="mt-10 grid gap-0 border-l border-border-strong lg:hidden" aria-label="The seven Authority Engine stages">
          {processStages.map((stage) => (
            <li key={stage.id} className="relative pb-6 pl-6 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[0.3125rem] top-1.5 size-2.5 rounded-full border border-amethyst bg-pale-lavender" />
              <p className="text-label font-semibold tracking-[0.16em] text-amethyst">{stage.number}</p>
              <p className="mt-1 font-heading text-h4 text-deep-amethyst">{stage.name}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
