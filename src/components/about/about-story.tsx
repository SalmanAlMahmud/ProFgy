import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function AboutStory() {
  return (
    <Section
      spacing="lg"
      background="default"
      aria-labelledby="about-story-heading"
      className="border-b border-border-strong/70"
    >
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              WHY PROF GY EXISTS
            </p>
            <h2
              id="about-story-heading"
              className="mt-5 max-w-[10ch] text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
            >
              Being good at what you do is only part of the story.
            </h2>
          </div>

          <div className="grid gap-8 lg:pt-2">
            <p className="max-w-prose text-body-lg text-muted-foreground">
              Many talented professionals, founders, and creators have valuable
              knowledge and meaningful stories. But expertise alone does not
              always translate into visibility, recognition, or trust.
            </p>
            <div className="border-l-2 border-bright-purple bg-pale-lavender/45 p-6 sm:p-8">
              <p className="max-w-2xl font-heading text-h3 leading-[1.2] text-deep-amethyst">
                A strong personal brand helps people understand what you stand for,
                what you bring to the table, and why your perspective matters.
              </p>
            </div>
            <p className="max-w-prose text-body-lg text-muted-foreground">
              ProfGy exists to bring strategy and creative execution together—helping
              people communicate their value with clarity and consistency.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
