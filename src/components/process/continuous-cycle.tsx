import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const cycle = ["Create", "Distribute", "Engage", "Optimize", "Strategize"] as const;

export function ContinuousCycle() {
  return (
    <Section spacing="lg" background="dark" aria-labelledby="continuous-cycle-heading" className="border-b border-white/10">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              BUILT TO EVOLVE
            </p>
            <h2 id="continuous-cycle-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-surface-dark-foreground md:text-h1">
              Your personal brand is never standing still.
            </h2>
            <p className="mt-6 max-w-prose text-body-lg text-soft-lavender/86">
              The Authority Engine is designed as an ongoing cycle. Insights from distribution and engagement inform future strategy, helping the content direction evolve as your brand develops.
            </p>
            <p className="mt-5 max-w-prose text-body-sm text-soft-lavender/75">
              This is a feedback loop within the seven-stage Authority Engine, not a separate framework.
            </p>
          </div>

          <div className="border border-white/12 bg-white/[0.04] p-6 sm:p-8">
            <p className="text-label font-semibold uppercase tracking-[0.16em] text-bright-purple">Continuous improvement loop</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Continuous improvement cycle">
              {cycle.map((step, index) => (
                <li key={step} className="relative flex items-center gap-4 border border-white/10 bg-deep-amethyst/40 px-4 py-4">
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-bright-purple/45 font-heading text-body-sm text-bright-purple">{index + 1}</span>
                  <span className="font-heading text-h4 text-surface-dark-foreground">{step}</span>
                  {index < cycle.length - 1 ? <span aria-hidden="true" className="absolute -bottom-2 left-8 hidden h-2 w-px bg-bright-purple/50 sm:block" /> : null}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-body-sm text-soft-lavender/78">
              <span className="text-bright-purple">Strategize</span> feeds the next cycle, keeping decisions connected to real communication and available performance insights.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
