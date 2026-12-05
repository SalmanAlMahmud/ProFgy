import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function MissionVision() {
  return (
    <Section
      spacing="lg"
      background="muted"
      aria-labelledby="mission-vision-heading"
      className="border-b border-border-strong/70"
    >
      <Container>
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            Purpose and direction
          </p>
          <h2
            id="mission-vision-heading"
            className="mt-5 text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
          >
            Built with intention.
          </h2>
        </div>

        <div className="mt-10 grid gap-grid-md lg:grid-cols-2">
          <article className="border border-border-strong bg-pale-lavender p-7 sm:p-9">
            <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">Our Mission</p>
            <p className="mt-6 max-w-xl font-heading text-h3 leading-[1.25] text-deep-amethyst">
              To help professionals, founders, and creators build meaningful personal
              brands through strategic thinking, purposeful storytelling, and consistent
              creative execution.
            </p>
          </article>

          <article className="border border-white/10 bg-deep-amethyst p-7 text-surface-dark-foreground sm:p-9">
            <p className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">Our Vision</p>
            <p className="mt-6 max-w-xl font-heading text-h3 leading-[1.25] text-soft-lavender">
              To make personal branding a powerful way for people to communicate their
              expertise, build trust, and create lasting influence.
            </p>
          </article>
        </div>
      </Container>
    </Section>
  );
}
