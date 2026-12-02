import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { portfolioProjects } from "@/config/portfolio";
import { cn } from "@/lib/cn";

const capabilities = [
  {
    number: "01",
    title: "Content Production",
    description:
      "Professionally crafted video content designed to communicate expertise, personality and ideas.",
    focus: [
      "Short-form video content",
      "Creative content concepts",
      "Professional video production",
      "Motion graphics and visual storytelling",
      "Platform-specific content formats",
    ],
    visual: "production",
  },
  {
    number: "02",
    title: "Brand Storytelling",
    description:
      "Transforming personal experiences, expertise and ideas into meaningful brand narratives.",
    focus: [
      "Personal brand narratives",
      "Content storytelling",
      "Messaging and voice",
      "Story structure and hooks",
      "Audience connection",
    ],
    visual: "storytelling",
  },
  {
    number: "03",
    title: "Creative Direction",
    description:
      "Developing a consistent creative identity that makes a personal brand recognizable.",
    focus: [
      "Visual identity direction",
      "Content aesthetics",
      "Typography and layout direction",
      "Creative concept development",
      "Brand consistency",
    ],
    visual: "direction",
  },
] as const;

type Capability = (typeof capabilities)[number];
type CapabilityVisualVariant = Capability["visual"];

function ContentProductionComposition() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
      <div className="absolute left-[7%] top-[18%] h-[52%] w-[46%] border border-bright-purple/40 bg-white/[0.03] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
      <div className="absolute left-[23%] top-[28%] h-[52%] w-[46%] border border-soft-lavender/30 bg-white/[0.04] transition-transform duration-500 group-hover:-translate-y-2" />
      <div className="absolute left-[39%] top-[38%] h-[48%] w-[46%] border border-white/20 bg-white/[0.05] transition-transform duration-500 group-hover:-translate-y-3 group-hover:translate-x-1" />

      <p className="absolute right-[7%] top-[8%] flex items-center gap-2 text-label font-semibold uppercase tracking-[0.18em] text-soft-lavender/70">
        <span className="size-1.5 rounded-full bg-bright-purple" />
        Frame sequence
      </p>

      <div className="absolute bottom-[8%] left-[7%] flex flex-col gap-1.5 font-heading text-h4 text-white/15">
        <span>Motion</span>
        <span>Edit</span>
        <span>Story</span>
      </div>

      <div className="absolute bottom-[9%] right-[8%] flex size-14 items-center justify-center rounded-full border border-soft-lavender/40 bg-deep-amethyst/70 transition-transform duration-500 group-hover:scale-105 sm:size-16">
        <span className="ml-1 h-0 w-0 border-y-[7px] border-l-[10px] border-transparent border-l-soft-lavender" />
      </div>

      <span className="absolute left-[7%] top-[6%] font-heading text-[3.5rem] leading-none text-white/[0.07] sm:text-[5rem]">
        01
      </span>
    </div>
  );
}

function BrandStorytellingComposition() {
  return (
    <div className="absolute inset-0 p-5 sm:p-7">
      <span className="absolute -top-7 right-3 font-heading text-[10rem] leading-none text-amethyst/10 sm:text-[13rem]">
        &ldquo;
      </span>

      <div className="relative flex h-full flex-col justify-between border-t border-amethyst/25 pt-4">
        <div className="flex items-start justify-between gap-4 text-label font-semibold uppercase tracking-[0.18em] text-amethyst/80">
          <span>Narrative</span>
          <span>02</span>
        </div>

        <div className="space-y-3">
          <span className="block h-px w-full bg-amethyst/20" />
          <span className="block h-px w-4/5 bg-amethyst/20" />
          <span className="block h-px w-3/5 bg-amethyst/20" />
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst/75">
            <span>Voice</span>
            <span>Arc</span>
            <span>Meaning</span>
          </div>
          <span className="font-heading text-h1 leading-none text-deep-amethyst/15">
            Story
          </span>
        </div>
      </div>
    </div>
  );
}

function CreativeDirectionComposition() {
  return (
    <div className="absolute inset-0 p-5 sm:p-7">
      <div className="grid h-full grid-cols-4 grid-rows-3 border border-white/15">
        <div className="col-span-2 row-span-2 flex flex-col justify-between border-b border-r border-white/15 p-4">
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-soft-lavender/60 sm:text-label sm:tracking-[0.18em]">
            Type
          </span>
          <span className="font-heading text-4xl leading-none text-surface-dark-foreground sm:text-6xl">
            Aa
          </span>
        </div>

        <div className="col-span-2 flex gap-2 border-b border-white/15 p-3">
          <span className="flex-1 bg-bright-purple" />
          <span className="flex-1 bg-amethyst" />
          <span className="flex-1 bg-soft-lavender" />
          <span className="flex-1 bg-pale-lavender" />
        </div>

        <div className="col-span-2 flex items-center justify-between gap-3 border-b border-white/15 p-3">
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-soft-lavender/60 sm:text-label sm:tracking-[0.18em]">
            Contrast
          </span>
          <span className="h-px flex-1 bg-white/20" />
          <span className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-soft-lavender/60 sm:text-label sm:tracking-[0.18em]">
            Rhythm
          </span>
        </div>

        <div className="col-span-4 flex items-end justify-between gap-4 p-4">
          <div className="relative h-12 flex-1">
            <span className="absolute left-0 top-0 size-8 border border-white/40 transition-transform duration-500 group-hover:translate-x-2" />
            <span className="absolute left-6 top-4 size-8 rounded-full border border-soft-lavender/60 transition-transform duration-500 group-hover:-translate-y-1" />
            <span className="absolute inset-x-0 top-1/2 h-px bg-white/20" />
          </div>

          <div className="flex flex-col gap-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-soft-lavender/60 sm:text-label sm:tracking-[0.18em]">
            <span>Form</span>
            <span>Motion</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CapabilityVisual({ variant }: { variant: CapabilityVisualVariant }) {
  return (
    <div
      aria-hidden="true"
      data-portfolio-visual={variant}
      className={cn(
        "relative overflow-hidden border border-border-strong",
        variant === "production" && "aspect-[4/3] bg-deep-amethyst",
        variant === "storytelling" && "aspect-[4/5] bg-pale-lavender",
        variant === "direction" &&
          "aspect-[4/3] bg-royal-purple lg:aspect-[16/7]",
      )}
    >
      {variant === "production" ? <ContentProductionComposition /> : null}
      {variant === "storytelling" ? <BrandStorytellingComposition /> : null}
      {variant === "direction" ? <CreativeDirectionComposition /> : null}
    </div>
  );
}

function CapabilityCopy({
  capability,
  wide = false,
}: {
  capability: Capability;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col pt-6",
        wide &&
          "lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-x-10",
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
            Capability {capability.number}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-10 origin-left bg-bright-purple/60 transition-transform duration-300 group-hover:scale-x-150"
          />
        </div>

        <h3 className="mt-4 font-heading text-h3 text-deep-amethyst">
          {capability.title}
        </h3>
        <p className="mt-3 max-w-prose text-body-sm text-muted-foreground sm:text-body">
          {capability.description}
        </p>
      </div>

      <div className={cn("pt-6", !wide && "mt-auto")}>
        <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">
          Creative focus
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
          {capability.focus.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-body-sm text-muted-foreground"
            >
              <span
                aria-hidden="true"
                className="size-1 shrink-0 rounded-full bg-amethyst"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const approvedProjects = portfolioProjects.filter(
    (project) => project.permissionStatus === "approved",
  );

  return (
    <Section
      id="work"
      spacing="lg"
      background="default"
      aria-labelledby="portfolio-heading"
      className="scroll-mt-20 border-b border-border-strong/70"
    >
      <Container>
        <div className="flex flex-col gap-grid-lg">
          <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                Selected work &amp; creative thinking
              </p>

              <h2
                id="portfolio-heading"
                className="mt-5 max-w-4xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
              >
                Ideas deserve to be seen.
              </h2>
            </div>

            <div className="flex flex-col gap-5 border-t border-border-strong pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="max-w-prose text-body-lg text-muted-foreground">
                Every personal brand has a story worth telling. We bring together
                strategic thinking, creative direction and visual storytelling to
                make that story recognizable.
              </p>
              <div className="border-l-2 border-bright-purple bg-pale-lavender/70 p-5 sm:p-6">
                <p className="max-w-md font-heading text-h4 text-deep-amethyst">
                  A closer look at how we think, create and build personal brands.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border-strong pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
            <p className="shrink-0 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              Creative capabilities
            </p>
            <p className="max-w-2xl text-body-sm text-muted-foreground">
              Client work is currently in progress. The panels below represent
              our creative capabilities, not completed case studies.
            </p>
          </div>

          <div className="grid items-start gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-20">
            {capabilities.map((capability, index) => (
              <article
                key={capability.number}
                data-portfolio-capability={capability.title}
                className={cn(
                  "group flex min-w-0 flex-col",
                  index === 0 && "lg:col-span-7",
                  index === 1 && "lg:col-span-5 lg:mt-20",
                  index === 2 &&
                    "md:col-span-2 lg:col-span-10 lg:col-start-3",
                )}
              >
                <CapabilityVisual variant={capability.visual} />
                <CapabilityCopy capability={capability} wide={index === 2} />
              </article>
            ))}
          </div>

          {approvedProjects.length > 0 ? (
            <div
              data-portfolio-projects
              className="border-t border-border-strong pt-8"
            >
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
                Approved client work
              </p>
              <ul className="mt-5 grid gap-grid-md md:grid-cols-2">
                {approvedProjects.map((project) => (
                  <li
                    key={project.slug}
                    className="border border-border-strong p-6"
                  >
                    <p className="text-label font-semibold uppercase tracking-[0.16em] text-bright-purple">
                      {project.industry}
                    </p>
                    <h3 className="mt-3 font-heading text-h4 text-deep-amethyst">
                      {project.title}
                    </h3>
                    {project.clientName ? (
                      <p className="mt-1 text-body-sm text-muted-foreground">
                        {project.clientName}
                      </p>
                    ) : null}
                    <p className="mt-3 text-body-sm text-muted-foreground">
                      {project.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="border-t border-border-strong pt-8">
            <div className="grid gap-grid-md lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
              <div>
                <p className="max-w-3xl text-balance font-heading text-h3 text-deep-amethyst sm:text-h2">
                  Good work starts with a good story.
                </p>
                <p className="mt-4 max-w-prose text-body-lg text-muted-foreground">
                  Have a story, expertise or vision worth sharing? Let&apos;s turn
                  it into a distinctive personal brand.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:justify-end">
                <Link
                  href="/contact"
                  className={buttonVariants({
                    variant: "primary",
                    size: "md",
                    className: "shrink-0",
                  })}
                >
                  Let&apos;s Work Together
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href="/services"
                  className={buttonVariants({
                    variant: "outline",
                    size: "md",
                    className: "shrink-0",
                  })}
                >
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
