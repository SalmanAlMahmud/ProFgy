import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const items = [
  { label: "Creative Direction", title: "Personal brand identity direction", description: "A system of tone, typography, color, and visual cues designed to make expertise feel distinct.", visual: "identity" },
  { label: "Content Format", title: "Short-form video storytelling", description: "Structured hooks, narrative pacing, and visual rhythm built for attention and clarity.", visual: "video" },
  { label: "Design Exploration", title: "Typography and motion design", description: "Expressive type, movement, and layout choices that give ideas a recognizable visual voice.", visual: "motion" },
  { label: "Visual Storytelling", title: "Content cover design", description: "High-contrast cover compositions that signal value before a viewer presses play.", visual: "cover" },
  { label: "Content Format", title: "Social media content systems", description: "Repeatable content frameworks that keep messaging consistent across platforms.", visual: "system" },
] as const;

function Visual({ kind }: { kind: (typeof items)[number]["visual"] }) {
  const base = "relative min-h-56 overflow-hidden border border-border-strong";
  if (kind === "identity") return <div aria-hidden="true" className={`${base} bg-pale-lavender`}><div className="absolute inset-6 border border-amethyst/20" /><div className="absolute left-8 top-10 font-heading text-6xl text-deep-amethyst/15">Aa</div><div className="absolute bottom-8 left-8 flex gap-2"><span className="size-8 bg-deep-amethyst" /><span className="size-8 bg-amethyst" /><span className="size-8 bg-bright-purple" /><span className="size-8 bg-soft-lavender border border-amethyst/20" /></div><p className="absolute right-8 top-8 text-label font-semibold uppercase tracking-[0.18em] text-amethyst/70">Identity</p></div>;
  if (kind === "video") return <div aria-hidden="true" className={`${base} bg-deep-amethyst`}><div className="absolute left-[10%] top-[18%] h-[55%] w-[45%] border border-bright-purple/45 bg-white/[0.03]" /><div className="absolute left-[28%] top-[28%] h-[50%] w-[45%] border border-soft-lavender/35 bg-white/[0.05]" /><div className="absolute bottom-8 right-8 flex size-14 items-center justify-center rounded-full border border-soft-lavender/40"><span className="ml-1 border-y-[7px] border-l-[10px] border-transparent border-l-soft-lavender" /></div><p className="absolute left-8 bottom-8 font-heading text-h3 text-white/12">Hook → Story → Value</p></div>;
  if (kind === "motion") return <div aria-hidden="true" className={`${base} bg-background`}><p className="absolute left-6 top-8 font-heading text-5xl leading-none text-deep-amethyst sm:text-6xl">Make<br />it <span className="text-amethyst">move.</span></p><div className="absolute bottom-10 left-6 right-6 h-px bg-border-strong" /><div className="absolute bottom-[2.35rem] left-10 size-4 rounded-full bg-bright-purple" /><div className="absolute bottom-8 right-8 border border-border-strong px-3 py-2 text-label font-semibold uppercase tracking-[0.16em] text-amethyst">Motion</div></div>;
  if (kind === "cover") return <div aria-hidden="true" className={`${base} bg-royal-purple`}><div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(36,16,61,0.2),transparent_60%)]" /><p className="absolute left-6 top-7 text-label font-semibold uppercase tracking-[0.18em] text-soft-lavender/75">Content cover</p><p className="absolute bottom-7 left-6 max-w-[9ch] font-heading text-4xl leading-[0.95] text-surface-dark-foreground">Your idea, clearly framed.</p><div className="absolute right-6 top-6 h-20 w-20 border border-white/20" /></div>;
  return <div aria-hidden="true" className={`${base} bg-surface-muted`}><div className="absolute inset-6 grid grid-cols-3 gap-3">{Array.from({ length: 6 }).map((_, i) => <div key={i} className={`border border-border-strong ${i === 1 ? "bg-pale-lavender" : "bg-background"}`} />)}</div><p className="absolute bottom-8 left-8 text-label font-semibold uppercase tracking-[0.18em] text-amethyst/70">Content system</p></div>;
}

export function CreativeShowcase() {
  return (
    <Section spacing="lg" background="muted" aria-labelledby="creative-showcase-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              Creative showcase
            </p>
            <h2 id="creative-showcase-heading" className="mt-5 max-w-3xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1">A glimpse of the creative directions we build.</h2>
          </div>
          <p className="max-w-prose text-body-lg text-muted-foreground">
            These are illustrative capability demonstrations and creative directions, not completed client projects or published case studies.
          </p>
        </div>

        <div className="mt-10 grid gap-grid-md md:grid-cols-2 xl:grid-cols-6">
          {items.map((item, index) => (
            <article key={item.title} className={`group flex flex-col ${index < 2 ? "xl:col-span-3" : "xl:col-span-2"}`}>
              <Visual kind={item.visual} />
              <div className="pt-5">
                <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">{item.label}</p>
                <h3 className="mt-3 font-heading text-h4 text-deep-amethyst">{item.title}</h3>
                <p className="mt-3 max-w-prose text-body-sm text-muted-foreground">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
