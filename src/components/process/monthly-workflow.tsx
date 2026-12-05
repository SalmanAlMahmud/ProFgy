import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const steps = [
  { title: "Strategy & Planning", description: "Review priorities, refine direction, and set the content focus for the month." },
  { title: "Scripting & Preparation", description: "Shape ideas into scripts, hooks, and clear preparation for content production." },
  { title: "Production & Editing", description: "Capture or receive footage, then craft polished content aligned with the strategy." },
  { title: "Distribution", description: "Prepare content for the relevant platforms and support consistent publishing." },
  { title: "Performance Review & Optimization", description: "Review available insights and use them to refine the next decisions." },
] as const;

export function MonthlyWorkflow() {
  return (
    <Section spacing="lg" background="muted" aria-labelledby="monthly-workflow-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Monthly rhythm
            </p>
            <h2 id="monthly-workflow-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
              A structured rhythm for consistent execution.
            </h2>
          </div>
          <p className="max-w-prose text-body-lg text-muted-foreground">
            Activities may overlap, and the exact schedule depends on the selected package and production requirements.
          </p>
        </div>

        <ol className="mt-10 grid gap-grid-md md:grid-cols-2 xl:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="border border-border-strong bg-background p-6">
              <p className="text-label font-semibold tracking-[0.18em] text-amethyst">0{index + 1}</p>
              <h3 className="mt-4 font-heading text-h4 text-deep-amethyst">{step.title}</h3>
              <p className="mt-3 text-body-sm text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
