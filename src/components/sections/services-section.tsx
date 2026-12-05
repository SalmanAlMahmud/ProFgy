import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { cn } from "@/lib/cn";

const services = [
  {
    number: "01",
    title: "Personal Brand Strategy & Positioning",
    description:
      "Build a clear identity around your expertise, personality, values and long-term goals.",
    includes: [
      "Personal brand discovery",
      "Brand positioning",
      "Audience research",
      "Competitor research",
      "Brand messaging and direction",
    ],
  },
  {
    number: "02",
    title: "Content Strategy & Planning",
    description:
      "Turn your brand positioning into a structured content direction that communicates consistently.",
    includes: [
      "Content pillars",
      "Monthly content planning",
      "Platform strategy",
      "Creative direction",
      "Content calendar",
    ],
  },
  {
    number: "03",
    title: "Scriptwriting & Storytelling",
    description:
      "Transform your knowledge, ideas and experiences into engaging stories people can understand and connect with.",
    includes: [
      "Content concepts",
      "Hook development",
      "Short-form video scripts",
      "Storytelling frameworks",
      "Creative narratives",
    ],
  },
  {
    number: "04",
    title: "Professional Content Production",
    description:
      "Bring your brand to life through intentional recording, visual direction and professional production.",
    includes: [
      "Monthly content shooting sessions for Bangladesh packages",
      "Production planning",
      "Shooting direction",
      "Remote recording guidance for international clients",
      "Production coordination",
    ],
  },
  {
    number: "05",
    title: "Video Editing & Motion Graphics",
    description:
      "Turn raw footage into polished content that communicates your brand with clarity and visual consistency.",
    includes: [
      "Professional video editing",
      "Motion graphics",
      "Text animation",
      "Visual storytelling",
      "Content covers",
      "Captions",
    ],
  },
  {
    number: "06",
    title: "Distribution, Engagement & Optimization",
    description:
      "Support your digital presence through structured distribution, engagement planning and continuous performance analysis.",
    includes: [
      "Multi-platform content distribution",
      "Platform-specific content adaptation",
      "Engagement strategy",
      "Lead-generation strategy",
      "Performance reporting",
      "Content optimization",
    ],
  },
] as const;

const notes = [
  {
    label: "Production model",
    description:
      "Bangladesh packages include shooting according to the selected package. International packages are remote-production based; international clients provide their own raw footage.",
  },
  {
    label: "Scope note",
    description:
      "Paid advertising and media buying are not included in the standard personal branding packages. We do not guarantee views, leads, followers or revenue.",
  },
] as const;

export function ServicesSection() {
  return (
    <Section
      spacing="lg"
      background="muted"
      aria-labelledby="services-heading"
      className="border-b border-border-strong/70"
    >
      <Container>
        <div className="flex flex-col gap-grid-lg">
          <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                What we do
              </p>

              <h2
                id="services-heading"
                className="mt-5 max-w-4xl scroll-mt-20 text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
              >
                Everything your personal brand needs to stand out.
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              <p className="max-w-prose text-body-lg text-muted-foreground">
                From defining your identity to producing and distributing
                meaningful content, we bring the essential elements of personal
                branding together under one strategic approach.
              </p>

              <div className="border-l-2 border-bright-purple bg-deep-amethyst p-6 text-surface-dark-foreground sm:p-7">
                <p className="font-heading text-h3">
                  <span className="block">One brand.</span>{" "}
                  <span className="block">One clear direction.</span>{" "}
                  <span className="block text-soft-lavender">
                    A complete creative system.
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-grid-md md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.number}
                className={cn(
                  "group flex h-full flex-col border border-border-strong p-6 transition-ui hover:border-amethyst/50 hover:shadow-subtle sm:p-7",
                  index % 2 === 0
                    ? "bg-background hover:bg-pale-lavender/40"
                    : "bg-pale-lavender/60 hover:bg-background",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-label font-semibold tracking-[0.2em] text-amethyst">
                    {service.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-px w-10 origin-left bg-bright-purple/60 transition-transform duration-300 group-hover:scale-x-150"
                  />
                </div>

                <h3 className="mt-6 max-w-xs font-heading text-h4 text-deep-amethyst">
                  {service.title}
                </h3>
                <p className="mt-4 text-body-sm text-muted-foreground">
                  {service.description}
                </p>

                <div className="mt-auto pt-6">
                  <div className="border-t border-border-strong pt-5">
                    <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">
                      Included
                    </p>
                    <ul className="mt-4 grid gap-2.5">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-body-sm text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1 shrink-0 rounded-full bg-amethyst"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="grid gap-grid-md border-t border-border-strong pt-8 md:grid-cols-2">
            {notes.map((note) => (
              <div key={note.label}>
                <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">
                  {note.label}
                </p>
                <p className="mt-3 max-w-prose text-body-sm text-muted-foreground">
                  {note.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6 border-t border-border-strong pt-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl font-heading text-h4 text-deep-amethyst sm:text-h3">
              Your personal brand is built through every detail. Let&apos;s bring
              them together.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="#pricing"
                className={buttonVariants({
                  variant: "primary",
                  size: "md",
                  className: "shrink-0",
                })}
              >
                Explore Our Packages
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="#final-cta"
                className="inline-flex min-h-10 items-center text-body-sm font-semibold text-primary underline-offset-4 transition-ui-fast hover:text-primary-hover hover:underline"
              >
                Have a specific vision? Let&apos;s talk.
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
