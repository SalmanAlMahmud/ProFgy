import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const steps = [
  { number: "01", title: "We Review", description: "We review your goals, requirements, and current brand presence." },
  { number: "02", title: "We Connect", description: "We discuss your priorities, expectations, and the right direction for your brand." },
  { number: "03", title: "We Plan", description: "We outline the next steps and discuss a suitable service scope." },
] as const;

export function NextStepsSection() {
  return (
    <Section spacing="lg" background="muted" aria-labelledby="next-steps-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            What happens next
          </p>
          <h2 id="next-steps-heading" className="mt-5 text-balance font-heading text-h2 text-deep-amethyst md:text-h1">What happens after you reach out?</h2>
        </div>
        <div className="mt-10 grid gap-grid-md md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="border border-border-strong bg-background p-6 sm:p-7">
              <p className="text-label font-semibold tracking-[0.2em] text-amethyst">{step.number}</p>
              <h3 className="mt-5 font-heading text-h4 text-deep-amethyst">{step.title}</h3>
              <p className="mt-3 text-body-sm text-muted-foreground">{step.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
