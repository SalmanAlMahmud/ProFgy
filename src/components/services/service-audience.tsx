import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const audiences = [
  { title: "Professionals", description: "Build recognition around your expertise and professional perspective." },
  { title: "Founders", description: "Communicate your vision, leadership, and company story." },
  { title: "Content Creators", description: "Develop a distinctive identity and a more intentional content direction." },
  { title: "Entrepreneurs & Experts", description: "Turn your knowledge and experience into meaningful authority." },
] as const;

export function ServiceAudience() {
  return (
    <Section spacing="lg" background="default" aria-labelledby="service-audience-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            Who these services are for
          </p>
          <h2 id="service-audience-heading" className="mt-5 text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
            Built for people with something worth saying.
          </h2>
        </div>
        <div className="mt-10 grid gap-grid-md md:grid-cols-2 xl:grid-cols-4">
          {audiences.map((item, index) => (
            <article key={item.title} className="border border-border-strong bg-surface-muted/45 p-6">
              <p className="text-label font-semibold tracking-[0.18em] text-amethyst">0{index + 1}</p>
              <h3 className="mt-5 font-heading text-h4 text-deep-amethyst">{item.title}</h3>
              <p className="mt-4 text-body-sm text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
