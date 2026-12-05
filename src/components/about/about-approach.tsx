import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const highlights = [
  {
    title: "Strategy-led content",
    description: "Every piece of content starts with a clear position and purpose.",
  },
  {
    title: "Consistent creative direction",
    description: "Your message, visuals, and voice stay aligned as your brand grows.",
  },
  {
    title: "Storytelling with purpose",
    description: "Your experience and ideas are shaped into stories people can connect with.",
  },
  {
    title: "Integrated production and distribution",
    description: "Creation and publishing work together as one connected process.",
  },
  {
    title: "Performance-informed optimization",
    description: "Available insights help refine what to keep, improve, and do next.",
  },
  {
    title: "Transparent collaboration",
    description: "You stay close to the direction, decisions, and progress of your brand.",
  },
] as const;

export function AboutApproach() {
  return (
    <Section
      spacing="lg"
      background="default"
      aria-labelledby="about-approach-heading"
      className="border-b border-border-strong/70"
    >
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              What makes it different
            </p>
            <h2
              id="about-approach-heading"
              className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
            >
              One connected process. A stronger personal brand.
            </h2>
          </div>
          <p className="max-w-prose text-body-lg text-muted-foreground">
            ProfGy brings the key parts of personal branding into one thoughtful
            system, so your brand feels clear, consistent, and intentional.
          </p>
        </div>

        <div className="mt-10 grid gap-grid-md md:grid-cols-2 xl:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="border-t border-border-strong pt-5">
              <h3 className="font-heading text-h4 text-deep-amethyst">{item.title}</h3>
              <p className="mt-3 max-w-prose text-body-sm text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-3xl border-l-2 border-bright-purple/60 pl-5 text-body-sm text-muted-foreground">
          The exact delivery scope depends on the selected package and market.
        </p>
      </Container>
    </Section>
  );
}
