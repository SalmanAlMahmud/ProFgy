import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const pillars = [
  {
    number: "01",
    title: "Strategy First",
    description:
      "Every personal brand starts with clarity, positioning and a clear direction.",
  },
  {
    number: "02",
    title: "Storytelling That Connects",
    description:
      "Transform expertise, experiences and ideas into meaningful content.",
  },
  {
    number: "03",
    title: "Consistent Creative Execution",
    description:
      "Maintain a recognizable identity through thoughtful content and creative production.",
  },
  {
    number: "04",
    title: "Growth With Purpose",
    description:
      "Use performance insights and continuous optimization to improve the brand's digital presence.",
  },
] as const;

export function TrustSection() {
  return (
    <Section
      spacing="lg"
      background="lavender"
      aria-labelledby="trust-heading"
      className="relative overflow-hidden border-b border-border-strong/70"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bright-purple/70 to-transparent"
      />

      <Container className="relative">
        <div className="flex flex-col gap-grid-lg">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-stack-md text-center">
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-current"
              />
              Beyond content. Building authority.
            </p>

            <h2
              id="trust-heading"
              className="max-w-3xl text-balance font-heading text-h2 text-deep-amethyst"
            >
              Your personal brand deserves more than just content.
            </h2>

            <p className="max-w-prose text-body-lg text-muted-foreground">
              A strong personal brand isn&apos;t built by posting more. It&apos;s
              built by communicating the right message, telling meaningful stories
              and showing up consistently with purpose.
            </p>
          </div>

          <div className="mx-auto w-full max-w-4xl border-l-2 border-bright-purple bg-white/70 py-7 pl-7 pr-6 shadow-subtle sm:py-8 sm:pl-9 sm:pr-8">
            <p className="font-heading text-h3 text-deep-amethyst">
              We bring strategy, storytelling and creative execution together to
              help turn your expertise into influence.
            </p>
          </div>

          <div className="grid gap-grid-lg sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.number}
                className={
                  index > 0
                    ? "border-t border-border-strong pt-6 lg:border-l lg:pl-8"
                    : "border-t border-border-strong pt-6"
                }
              >
                <span className="text-label font-semibold tracking-[0.2em] text-bright-purple">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-heading text-h4 text-deep-amethyst">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-body-sm text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-border-strong pt-10 sm:pt-12">
            <p className="mx-auto max-w-4xl text-balance text-center font-heading text-h3 text-deep-amethyst md:text-h2">
              <span className="block">
                Your expertise is the{" "}
                <span className="text-bright-purple">foundation.</span>
              </span>{" "}
              <span className="block">
                Your story is the{" "}
                <span className="text-bright-purple">connection.</span>
              </span>{" "}
              <span className="block">
                Your personal brand is the{" "}
                <span className="text-bright-purple">result.</span>
              </span>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
