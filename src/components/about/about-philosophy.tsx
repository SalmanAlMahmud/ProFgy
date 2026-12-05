import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const principles = [
  {
    number: "01",
    title: "Clarity Before Visibility",
    description:
      "Before building an audience, define what you want to be known for.",
  },
  {
    number: "02",
    title: "Substance Before Noise",
    description:
      "Meaningful ideas and valuable perspectives should lead your content—not trends for the sake of trends.",
  },
  {
    number: "03",
    title: "Consistency Builds Recognition",
    description:
      "Trust grows when your message, voice, and content remain coherent over time.",
  },
  {
    number: "04",
    title: "Strategy Meets Creativity",
    description:
      "Effective personal branding combines thoughtful positioning with creative execution.",
  },
] as const;

export function AboutPhilosophy() {
  return (
    <Section
      id="philosophy"
      spacing="lg"
      background="default"
      aria-labelledby="about-philosophy-heading"
      className="scroll-mt-24 border-b border-border-strong/70"
    >
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              WHAT WE BELIEVE
            </p>
            <h2
              id="about-philosophy-heading"
              className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
            >
              Personal branding is more than being visible.
            </h2>
          </div>
          <p className="max-w-prose text-body-lg text-muted-foreground lg:justify-self-end">
            The strongest personal brands are built with intention. These principles
            guide how ProfGy thinks, creates, and builds.
          </p>
        </div>

        <div className="mt-10 grid gap-grid-md md:grid-cols-2">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="border border-border-strong bg-surface-muted/70 p-6 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="text-label font-semibold tracking-[0.2em] text-amethyst">
                  {principle.number}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border-strong" />
              </div>
              <h3 className="mt-6 max-w-sm font-heading text-h4 text-deep-amethyst">
                {principle.title}
              </h3>
              <p className="mt-4 max-w-prose text-body text-muted-foreground">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
