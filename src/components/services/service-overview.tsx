import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const services = [
  {
    number: "01",
    title: "Personal Brand Strategy",
    description: "Build the foundation of your personal brand through positioning, audience understanding, differentiation, and communication direction.",
    deliverables: ["Personal brand positioning", "Brand messaging direction", "Audience research", "Competitor research where included in the selected package", "Strategic brand direction"],
  },
  {
    number: "02",
    title: "Content Strategy & Planning",
    description: "Turn your expertise and ideas into a structured content direction that supports your brand objectives.",
    deliverables: ["Monthly content planning", "Content pillars and topics", "Platform-specific content direction", "Content calendar", "Content planning and prioritization"],
  },
  {
    number: "03",
    title: "Scriptwriting & Storytelling",
    description: "Transform knowledge and ideas into compelling short-form narratives that capture attention and communicate value.",
    deliverables: ["Short-form video scripts", "Hook development", "Storytelling structure", "Messaging refinement", "Content narrative direction"],
  },
  {
    number: "04",
    title: "Video Production & Creative Direction",
    description: "Bring your ideas to life through purposeful production and clear creative direction.",
    deliverables: [
      "Bangladesh delivery may include monthly content shooting according to the selected package",
      "Shooting direction and production guidance (Bangladesh)",
      "Remote shooting guidance (International)",
      "Remote production direction (International)",
      "Client-provided raw footage (International)",
    ],
  },
  {
    number: "05",
    title: "Video Editing & Motion Graphics",
    description: "Turn raw footage into polished, engaging content that communicates your message with clarity and consistency.",
    deliverables: ["Short-form video editing", "Visual storytelling", "Motion graphics", "Captions and subtitles where included", "Content covers", "Platform-ready exports"],
  },
  {
    number: "06",
    title: "Content Distribution & Optimization",
    description: "Help your content reach the right platforms while using performance insights to refine future decisions.",
    deliverables: ["Platform distribution according to package scope", "Content publishing support", "Engagement and lead-generation strategy where included", "Performance reporting", "Ongoing optimization"],
  },
] as const;

export function ServiceOverview() {
  return (
    <Section id="service-overview" spacing="lg" background="default" aria-labelledby="service-overview-heading" className="scroll-mt-24 border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              OUR CAPABILITIES
            </p>
            <h2 id="service-overview-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
              Built around the complete personal branding journey.
            </h2>
          </div>
          <p className="max-w-prose text-body-lg text-muted-foreground">
            A strong personal brand is not created through disconnected activities. Each part of the process should support the same positioning, message, and long-term direction.
          </p>
        </div>

        <div className="mt-10 grid gap-grid-md md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.number} className="flex h-full flex-col border border-border-strong bg-surface-muted/45 p-6 sm:p-7">
              <span className="text-label font-semibold tracking-[0.2em] text-amethyst">{service.number}</span>
              <h3 className="mt-5 font-heading text-h4 text-deep-amethyst">{service.title}</h3>
              <p className="mt-4 text-body-sm text-muted-foreground">{service.description}</p>
              <div className="mt-6 border-t border-border-strong pt-5">
                <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">Deliverables</p>
                <ul className="mt-4 grid gap-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-2.5 text-body-sm text-muted-foreground">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amethyst" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
