import { Compass, Layers, MessagesSquare } from "lucide-react";

import { TestimonialsReveal } from "@/components/sections/testimonials-reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { testimonials } from "@/config/testimonials";
import { cn } from "@/lib/cn";

const pillars = [
  {
    number: "01",
    title: "Strategy Before Content",
    description:
      "Every strong personal brand starts with clarity. We define your positioning, audience, message, and content direction before production begins.",
    signals: ["Clarity", "Positioning", "Content direction"],
    icon: Compass,
  },
  {
    number: "02",
    title: "Consistency With Purpose",
    description:
      "Consistent content matters when every piece has a reason to exist. Our process connects storytelling, creative production, and platform distribution.",
    signals: ["Storytelling", "Production", "Distribution"],
    icon: Layers,
  },
  {
    number: "03",
    title: "Transparent Collaboration",
    description:
      "From planning to publishing, we keep the process structured, communication clear, and decisions connected to your brand objectives.",
    signals: ["Planning", "Communication", "Decisions"],
    icon: MessagesSquare,
  },
] as const;

export function TestimonialsSection() {
  const approvedTestimonials = testimonials.filter(
    (testimonial) => testimonial.permissionStatus === "approved",
  );

  return (
    <Section
      id="difference"
      spacing="lg"
      background="default"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-20 overflow-hidden border-b border-border-strong/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bright-purple/60 to-transparent"
      />

      <Container className="relative">
        <div className="flex flex-col gap-grid-lg">
          <TestimonialsReveal>
            <div
              data-testimonials-header
              className="grid gap-grid-lg lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-end"
            >
              <div>
                <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-current"
                  />
                  The Prof Gy difference
                </p>

                <h2
                  id="testimonials-heading"
                  className="mt-5 max-w-4xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
                >
                  Trust is built through the work.
                </h2>
              </div>

              <div className="flex flex-col gap-5 border-t border-border-strong pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="max-w-prose text-body-lg text-muted-foreground">
                  Building a personal brand takes more than posting content. It
                  takes a clear strategy, consistent execution, and a team that
                  understands what makes your voice worth hearing.
                </p>

                <div className="border-l-2 border-bright-purple bg-pale-lavender/70 p-5 sm:p-6">
                  <p className="max-w-md font-heading text-h4 text-deep-amethyst">
                    Strategy, consistency and transparency, built into the
                    process.
                  </p>
                </div>
              </div>
            </div>
          </TestimonialsReveal>

          <div className="flex flex-col gap-3 border-t border-border-strong pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
            <p className="shrink-0 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              Working principles
            </p>
            <p className="max-w-2xl text-body-sm text-muted-foreground">
              A standard we hold ourselves to on every project, from the first
              planning conversation to the final piece of content.
            </p>
          </div>

          <div
            data-testimonials-grid
            className="grid gap-grid-md md:grid-cols-2 lg:grid-cols-3"
          >
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <TestimonialsReveal
                  key={pillar.number}
                  delay={index * 0.08}
                  className={cn(
                    "h-full",
                    index === 2 && "md:col-span-2 lg:col-span-1",
                  )}
                >
                  <article
                    data-testimonials-pillar={pillar.number}
                    className={cn(
                      "group relative flex h-full min-w-0 flex-col overflow-hidden border border-border-strong p-6 transition-ui hover:border-amethyst/50 hover:shadow-subtle sm:p-8",
                      index === 1
                        ? "bg-pale-lavender/60 hover:bg-pale-lavender/80"
                        : "bg-background hover:bg-pale-lavender/40",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 -top-6 font-heading text-[5.5rem] leading-none text-bright-purple/10 transition-colors duration-300 group-hover:text-amethyst/15 sm:text-[6.5rem]"
                    >
                      {pillar.number}
                    </span>

                    <div className="relative flex items-start justify-between gap-4">
                      <span className="inline-flex size-11 items-center justify-center border border-amethyst/30 bg-pale-lavender/70 text-amethyst transition-ui group-hover:border-amethyst/60 group-hover:bg-deep-amethyst group-hover:text-soft-lavender">
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className="size-5"
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1 h-px w-10 origin-left bg-bright-purple/60 transition-transform duration-300 group-hover:scale-x-150"
                      />
                    </div>

                    <p className="relative mt-8 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                      Principle {pillar.number}
                    </p>
                    <h3 className="relative mt-3 max-w-xs font-heading text-h3 text-deep-amethyst">
                      {pillar.title}
                    </h3>
                    <p className="relative mt-4 max-w-prose text-body-sm text-muted-foreground">
                      {pillar.description}
                    </p>

                    <div className="relative mt-auto pt-8">
                      <div className="border-t border-border-strong pt-5 transition-colors duration-300 group-hover:border-amethyst/40">
                        <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                          {pillar.signals.map((signal) => (
                            <li
                              key={signal}
                              className="flex items-center gap-2 text-body-sm text-muted-foreground"
                            >
                              <span
                                aria-hidden="true"
                                className="size-1 shrink-0 rounded-full bg-amethyst"
                              />
                              <span>{signal}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </TestimonialsReveal>
              );
            })}
          </div>

          <TestimonialsReveal delay={0.1}>
            <div
              data-testimonials-footer
              className="grid gap-grid-md border-t border-border-strong pt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end"
            >
              <div>
                <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
                  Proof over promises
                </p>
                <p className="mt-4 max-w-3xl text-balance font-heading text-h3 text-deep-amethyst sm:text-h2">
                  We would rather show verified work than polished claims.
                </p>
              </div>

              <p className="max-w-md text-body-sm text-muted-foreground lg:justify-self-end lg:text-right">
                Approved client stories, testimonials and verified results will
                appear here as projects are completed. We do not publish
                unconfirmed outcomes.
              </p>
            </div>
          </TestimonialsReveal>

          {approvedTestimonials.length > 0 ? (
            <div
              data-testimonials-approved
              className="border-t border-border-strong pt-8"
            >
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
                Client voices
              </p>
              <ul className="mt-5 grid gap-grid-md md:grid-cols-2">
                {approvedTestimonials.map((testimonial) => (
                  <li key={testimonial.id}>
                    <figure className="flex h-full flex-col border border-border-strong bg-pale-lavender/50 p-6 sm:p-8">
                      <blockquote className="font-heading text-h4 text-deep-amethyst">
                        <p>&ldquo;{testimonial.quote}&rdquo;</p>
                      </blockquote>
                      <figcaption className="mt-auto border-t border-border-strong pt-5 text-body-sm text-muted-foreground">
                        <cite className="font-semibold not-italic text-deep-amethyst">
                          {testimonial.name}
                        </cite>
                        {testimonial.role || testimonial.company ? (
                          <span>
                            {" — "}
                            {[testimonial.role, testimonial.company]
                              .filter(Boolean)
                              .join(", ")}
                          </span>
                        ) : null}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
