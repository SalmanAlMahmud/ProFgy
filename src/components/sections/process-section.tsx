import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { ProcessReveal } from "@/components/sections/process-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/cn";

const stages = [
  {
    number: "01",
    name: "Discover",
    headline: "Understand what makes you valuable.",
    description:
      "We explore your expertise, experiences, personality, values and long-term goals to understand the foundation of your personal brand.",
    activities: [
      "Brand discovery",
      "Expertise and identity exploration",
      "Goal identification",
      "Initial brand assessment",
    ],
  },
  {
    number: "02",
    name: "Position",
    headline: "Define what makes you different.",
    description:
      "We identify your unique value, target audience and positioning to establish a recognizable brand identity.",
    activities: [
      "Personal brand positioning",
      "Audience research",
      "Competitor analysis",
      "Brand messaging",
    ],
  },
  {
    number: "03",
    name: "Strategize",
    headline: "Give your brand a clear direction.",
    description:
      "We translate your positioning into a structured content and communication strategy.",
    activities: [
      "Content pillars",
      "Content strategy",
      "Platform planning",
      "Monthly content calendar",
    ],
  },
  {
    number: "04",
    name: "Create",
    headline: "Turn your ideas into meaningful content.",
    description:
      "We transform your expertise and stories into engaging scripts, visual concepts and professionally produced content.",
    activities: [
      "Scriptwriting",
      "Hook development",
      "Content production",
      "Video editing and motion graphics",
    ],
  },
  {
    number: "05",
    name: "Distribute",
    headline: "Put your content where your audience is.",
    description:
      "We prepare and distribute content across relevant platforms while maintaining consistency in your brand communication.",
    activities: [
      "Multi-platform distribution",
      "Platform-specific adaptation",
      "Captions and covers",
      "Publishing coordination",
    ],
  },
  {
    number: "06",
    name: "Engage",
    headline: "Build meaningful audience relationships.",
    description:
      "We develop an engagement approach that helps your brand communicate with its audience and support relevant business opportunities.",
    activities: [
      "Engagement strategy",
      "Community interaction planning",
      "Lead-generation strategy",
      "Audience relationship development",
    ],
  },
  {
    number: "07",
    name: "Optimize",
    headline: "Learn, improve and move forward.",
    description:
      "We review content performance, identify opportunities and refine the strategy based on available insights.",
    activities: [
      "Performance reporting",
      "Content analysis",
      "Strategy refinement",
      "Continuous optimization",
    ],
  },
] as const;

export function ProcessSection() {
  return (
    <Section
      id="process"
      spacing="lg"
      background="dark"
      aria-labelledby="process-heading"
      className="scroll-mt-20"
    >
      <Container>
        <div className="flex flex-col gap-grid-lg">
          <div className="grid gap-grid-lg xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:items-end">
            <SectionHeading
              eyebrow="THE PROFGY AUTHORITY ENGINE"
              heading="A clear process. A stronger personal brand."
              description="From understanding your identity to refining your digital presence, every stage works together to build a personal brand with direction and purpose."
              tone="dark"
              headingId="process-heading"
            />

            <div className="border-l-2 border-bright-purple bg-white/[0.04] p-6 sm:p-7">
              <p className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                From expertise to influence.
              </p>
              <p className="mt-4 max-w-prose text-body-sm text-soft-lavender">
                Building a recognizable personal brand takes more than creating
                content. It requires a clear direction, meaningful storytelling,
                consistent execution and continuous improvement.
              </p>
              <p className="mt-6 border-t border-white/15 pt-5 font-heading text-h4 text-surface-dark-foreground">
                Discover. Position. Strategize. Create. Distribute. Engage.
                Optimize.
              </p>
            </div>
          </div>

          <ProcessReveal>
            <ol className="relative">
              <div
                aria-hidden="true"
                data-process-rail
                className="pointer-events-none absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-transparent via-bright-purple/45 to-transparent sm:left-8 xl:left-1/2"
              />

              {stages.map((stage, index) => {
                const isLeft = index % 2 === 0;
                const isFinal = index === stages.length - 1;

                return (
                  <li
                    key={stage.number}
                    data-process-stage
                    data-process-side={isLeft ? "left" : "right"}
                    data-stage-number={stage.number}
                    data-stage-name={stage.name}
                    className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 py-7 first:pt-0 last:pb-0 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-x-6 xl:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] xl:gap-x-0 xl:py-10 xl:first:pt-0 xl:last:pb-0"
                  >
                    <div className="relative z-10 row-start-1 flex items-start justify-center xl:col-start-2 xl:row-start-1 xl:pt-8">
                      <span
                        aria-hidden="true"
                        data-process-node
                        className={cn(
                          "inline-flex size-12 items-center justify-center border font-heading text-body-sm transition-ui sm:size-14",
                          isFinal
                            ? "border-amethyst bg-pale-lavender text-deep-amethyst"
                            : "border-bright-purple/50 bg-deep-amethyst text-bright-purple group-hover:border-bright-purple",
                        )}
                      >
                        {stage.number}
                      </span>

                      <span
                        aria-hidden="true"
                        className="absolute left-full top-6 h-px w-5 bg-bright-purple/40 sm:w-6 xl:hidden"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-[3.75rem] hidden h-px w-10 bg-bright-purple/40 xl:block",
                          isLeft ? "right-full" : "left-full",
                        )}
                      />
                    </div>

                    <article
                      className={cn(
                        "row-start-1 flex h-full flex-col border p-6 transition-ui sm:p-7 xl:row-start-1 xl:p-8",
                        isLeft
                          ? "xl:col-start-1 xl:mr-10"
                          : "xl:col-start-3 xl:ml-10",
                        isFinal
                          ? "border-pale-lavender bg-pale-lavender text-deep-amethyst hover:border-bright-purple"
                          : index % 2 === 0
                            ? "border-white/15 bg-white/[0.04] text-surface-dark-foreground hover:border-bright-purple/60 hover:bg-white/[0.06]"
                            : "border-bright-purple/25 bg-bright-purple/[0.08] text-surface-dark-foreground hover:border-bright-purple/70 hover:bg-bright-purple/[0.12]",
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span
                          className={cn(
                            "text-label font-semibold uppercase tracking-[0.2em]",
                            isFinal ? "text-amethyst" : "text-bright-purple",
                          )}
                        >
                          Stage {stage.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-px w-6",
                            isFinal ? "bg-amethyst/50" : "bg-bright-purple/60",
                          )}
                        />
                        <span
                          className={cn(
                            "text-label font-semibold uppercase tracking-[0.2em]",
                            isFinal
                              ? "text-deep-amethyst"
                              : "text-surface-dark-foreground",
                          )}
                        >
                          {stage.name}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "mt-5 max-w-xl font-heading text-h4 sm:text-h3",
                          isFinal
                            ? "text-deep-amethyst"
                            : "text-surface-dark-foreground",
                        )}
                      >
                        {stage.headline}
                      </h3>

                      <p
                        className={cn(
                          "mt-4 max-w-prose text-body-sm sm:text-body",
                          isFinal
                            ? "text-deep-amethyst/75"
                            : "text-soft-lavender",
                        )}
                      >
                        {stage.description}
                      </p>

                      <div className="mt-auto pt-6">
                        <div
                          className={cn(
                            "border-t pt-5",
                            isFinal
                              ? "border-deep-amethyst/15"
                              : "border-white/15",
                          )}
                        >
                          <p
                            className={cn(
                              "text-label font-semibold uppercase tracking-[0.16em]",
                              isFinal ? "text-amethyst" : "text-bright-purple",
                            )}
                          >
                            Key activities
                          </p>
                          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                            {stage.activities.map((activity) => (
                              <li
                                key={activity}
                                className={cn(
                                  "flex gap-2.5 text-body-sm",
                                  isFinal
                                    ? "text-deep-amethyst/80"
                                    : "text-soft-lavender",
                                )}
                              >
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "mt-2 size-1 shrink-0 rounded-full",
                                    isFinal ? "bg-amethyst" : "bg-bright-purple",
                                  )}
                                />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
          </ProcessReveal>

          <div className="border-t border-white/15 pt-10">
            <div className="grid gap-grid-md xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] xl:items-end">
              <div>
                <p className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                  The result
                </p>
                <p className="mt-4 max-w-3xl text-balance font-heading text-h3 text-surface-dark-foreground sm:text-h2">
                  Every strong personal brand starts with a clear direction.
                </p>
                <p className="mt-5 max-w-prose text-body-lg text-soft-lavender">
                  Let&apos;s build yours with a process designed around your
                  identity, expertise and goals.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center xl:justify-end">
                <Link
                  href="/pricing"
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
                  href="/contact"
                  className={buttonVariants({
                    variant: "inverse",
                    size: "md",
                    className: "shrink-0",
                  })}
                >
                  Start a Conversation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
