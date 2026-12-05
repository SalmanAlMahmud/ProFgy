import { Compass, PenLine, Clapperboard, BarChart3, CalendarRange } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const capabilities = [
  { number: "01", title: "Brand Strategy", icon: Compass, description: "Build a clear foundation for how a personal brand should be seen, heard, and remembered.", highlights: ["Personal brand positioning", "Audience research", "Competitor analysis", "Brand messaging", "Content direction"] },
  { number: "02", title: "Content Strategy", icon: CalendarRange, description: "Turn ideas and expertise into a structured plan for meaningful, consistent content.", highlights: ["Content pillars", "Content calendars", "Platform-specific planning", "Storytelling direction", "Content ideation"] },
  { number: "03", title: "Scriptwriting", icon: PenLine, description: "Shape knowledge into narratives that capture attention and communicate value clearly.", highlights: ["Short-form video scripts", "Hook development", "Storytelling frameworks", "Educational content structures", "Authority-building narratives"] },
  { number: "04", title: "Video Production & Editing", icon: Clapperboard, description: "Bring stories to life with polished visuals and purposeful creative execution.", highlights: ["Short-form video editing", "Motion graphics", "Visual storytelling", "Captions and content covers", "Creative direction"] },
  { number: "05", title: "Distribution & Growth", icon: BarChart3, description: "Support visibility through thoughtful publishing, optimization, and ongoing improvement.", highlights: ["Multi-platform publishing", "Content optimization", "Engagement strategy", "Performance analysis", "Continuous improvement"] },
] as const;

export function CapabilitiesSection() {
  return (
    <Section id="capabilities" spacing="lg" background="default" aria-labelledby="capabilities-heading" className="scroll-mt-24 border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Featured capabilities
            </p>
            <h2 id="capabilities-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">The craft behind a recognizable personal brand.</h2>
          </div>
          <p className="max-w-prose text-body-lg text-muted-foreground">Every capability is designed to work together—so strategy, storytelling, and creative execution feel like one clear brand.</p>
        </div>

        <div className="mt-10 grid gap-grid-md md:grid-cols-2 xl:grid-cols-6">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            const wide = index >= 3;
            return (
              <article key={item.number} className={`flex h-full flex-col border border-border-strong bg-surface-muted/45 p-6 sm:p-7 ${wide ? "xl:col-span-3" : "xl:col-span-2"}`}>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-label font-semibold tracking-[0.2em] text-amethyst">{item.number}</span>
                  <span className="inline-flex size-10 items-center justify-center border border-amethyst/20 bg-pale-lavender text-amethyst">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-h4 text-deep-amethyst">{item.title}</h3>
                <p className="mt-3 text-body-sm text-muted-foreground">{item.description}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-border-strong pt-5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2.5 text-body-sm text-muted-foreground">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amethyst" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
