import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const profgyHandles = [
  "Personal brand strategy",
  "Content planning",
  "Scriptwriting",
  "Creative direction",
  "Production or remote production guidance",
  "Editing and motion graphics",
  "Distribution",
  "Reporting and optimization",
] as const;

const clientProvides = [
  "Your expertise and knowledge",
  "Your brand goals and direction",
  "Your participation in discovery and feedback",
  "Raw footage for international remote packages",
  "Collaboration and timely communication",
] as const;

export function CollaborationSection() {
  return (
    <Section spacing="lg" background="default" aria-labelledby="collaboration-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            WORKING TOGETHER
          </p>
          <h2 id="collaboration-heading" className="mt-5 text-balance font-heading text-h2 text-deep-amethyst md:text-h1">
            Clear responsibilities. Connected execution.
          </h2>
          <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
            A strong personal brand is built through collaboration. The exact responsibilities depend on the selected package and market.
          </p>
        </div>

        <div className="mt-10 grid gap-grid-md lg:grid-cols-2">
          <article className="border border-border-strong bg-pale-lavender/45 p-7 sm:p-8">
            <h3 className="font-heading text-h3 text-deep-amethyst">What ProfGy Handles</h3>
            <p className="mt-3 text-body-sm text-muted-foreground">Depending on the selected package:</p>
            <ul className="mt-5 grid gap-3">
              {profgyHandles.map((item) => (
                <li key={item} className="flex gap-3 text-body-sm text-muted-foreground">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amethyst" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="border border-border-strong bg-background p-7 sm:p-8">
            <h3 className="font-heading text-h3 text-deep-amethyst">What We Need From You</h3>
            <p className="mt-3 text-body-sm text-muted-foreground">Your input helps the strategy and content stay true to your voice.</p>
            <ul className="mt-5 grid gap-3">
              {clientProvides.map((item) => (
                <li key={item} className="flex gap-3 text-body-sm text-muted-foreground">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amethyst" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </Section>
  );
}
