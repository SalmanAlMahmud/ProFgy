import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const models = [
  {
    eyebrow: "Bangladesh",
    title: "Full-Service Production",
    description: "Designed for clients who want an integrated personal-branding workflow with content shooting and production support.",
    items: ["Strategy and planning", "Monthly content shooting according to package", "Production direction", "Video editing and creative execution", "Distribution and reporting according to package"],
    tone: "light" as const,
  },
  {
    eyebrow: "International",
    title: "Remote Personal Branding",
    description: "Designed for clients working with ProfGy remotely, with production guided through a structured remote workflow.",
    items: ["Strategy and planning", "Client-provided raw footage", "Remote recording guidance", "Remote production direction", "Editing and creative execution", "Distribution and reporting according to package"],
    tone: "dark" as const,
  },
];

export function DeliveryModels() {
  return (
    <Section spacing="lg" background="default" aria-labelledby="delivery-models-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            BUILT FOR YOUR MARKET
          </p>
          <h2 id="delivery-models-heading" className="mt-5 text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
            Flexible delivery. Consistent strategic thinking.
          </h2>
          <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
            The core strategy remains consistent, while production is adapted to how each market works best.
          </p>
        </div>

        <div className="mt-10 grid gap-grid-md lg:grid-cols-2">
          {models.map((model) => (
            <article
              key={model.eyebrow}
              className={model.tone === "dark"
                ? "border border-white/10 bg-deep-amethyst p-7 text-surface-dark-foreground sm:p-8"
                : "border border-border-strong bg-pale-lavender/55 p-7 sm:p-8"}
            >
              <p className={`text-label font-semibold uppercase tracking-[0.18em] ${model.tone === "dark" ? "text-bright-purple" : "text-amethyst"}`}>
                {model.eyebrow}
              </p>
              <h3 className={`mt-4 font-heading text-h3 ${model.tone === "dark" ? "text-surface-dark-foreground" : "text-deep-amethyst"}`}>
                {model.title}
              </h3>
              <p className={`mt-4 max-w-prose text-body ${model.tone === "dark" ? "text-soft-lavender/84" : "text-muted-foreground"}`}>
                {model.description}
              </p>
              <ul className="mt-6 grid gap-3">
                {model.items.map((item) => (
                  <li key={item} className={`flex gap-3 text-body-sm ${model.tone === "dark" ? "text-soft-lavender/86" : "text-muted-foreground"}`}>
                    <span aria-hidden="true" className={`mt-2 size-1 shrink-0 rounded-full ${model.tone === "dark" ? "bg-bright-purple" : "bg-amethyst"}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
