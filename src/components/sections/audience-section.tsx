import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const audiences = [
  {
    number: "01",
    name: "Professionals",
    headline: "Your expertise should speak before you do.",
    problem:
      "You have valuable experience and professional knowledge, but your online presence may not reflect the authority you've built.",
    solution:
      "Build a professional identity through clear positioning, strategic storytelling and consistent content.",
  },
  {
    number: "02",
    name: "Founders & Entrepreneurs",
    headline: "People should know the person behind the business.",
    problem:
      "Your business has a story, vision and mission, but your personal voice may be missing from its digital presence.",
    solution:
      "Develop your founder identity, communicate your vision and create content that builds meaningful connections.",
  },
  {
    number: "03",
    name: "Content Creators",
    headline: "Don't just create content. Build a recognizable identity.",
    problem:
      "You consistently create content, but your message, positioning or visual identity may lack a clear direction.",
    solution:
      "Develop a distinct creator identity through content strategy, storytelling and creative consistency.",
  },
  {
    number: "04",
    name: "Influencers",
    headline: "Attention is valuable. A recognizable brand is more meaningful.",
    problem:
      "Your audience knows your content, but your identity, positioning or long-term brand direction may need more clarity.",
    solution:
      "Create a consistent personal brand that reflects your voice, values and long-term direction.",
  },
] as const;

export function AudienceSection() {
  return (
    <Section
      spacing="lg"
      background="default"
      aria-labelledby="audience-heading"
      className="border-b border-border-strong/70"
    >
      <Container>
        <div className="flex flex-col gap-grid-lg">
          <div className="grid gap-grid-lg lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-current"
                />
                Who we work with
              </p>

              <h2
                id="audience-heading"
                className="mt-5 max-w-4xl text-balance font-heading text-h2 text-deep-amethyst md:text-h1"
              >
                Your expertise deserves{" "}
                <span className="lg:block">to be recognized.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-5 border-t border-border-strong pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="max-w-prose text-body-lg text-muted-foreground">
                You have knowledge, experience, ideas or a story worth sharing.
                But without a clear personal brand, the right people may never
                understand what makes you different.
              </p>
              <p className="max-w-prose font-heading text-h4 text-deep-amethyst">
                ProfGy helps turn what makes you valuable into a recognizable and
                consistent personal brand.
              </p>
            </div>
          </div>

          <div className="grid gap-grid-md md:grid-cols-2">
            {audiences.map((audience) => (
              <article
                key={audience.number}
                className="group flex h-full flex-col border border-border-strong bg-surface-muted/80 p-6 transition-ui hover:border-amethyst/50 hover:bg-background hover:shadow-subtle sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-label font-semibold tracking-[0.2em] text-bright-purple">
                    {audience.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-10 origin-left bg-bright-purple/60 transition-transform duration-300 group-hover:scale-x-150"
                  />
                </div>

                <p className="mt-7 text-label font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {audience.name}
                </p>
                <h3 className="mt-3 max-w-md font-heading text-h3 text-deep-amethyst">
                  {audience.headline}
                </h3>
                <p className="mt-4 max-w-prose text-body-sm text-muted-foreground">
                  {audience.problem}
                </p>

                <div className="mt-auto pt-8">
                  <div className="-mx-6 -mb-6 bg-deep-amethyst p-6 text-soft-lavender sm:-mx-8 sm:-mb-8 sm:p-8">
                    <p className="text-label font-semibold uppercase tracking-[0.16em] text-bright-purple">
                      How ProfGy helps
                    </p>
                    <p className="mt-3 max-w-prose text-body-sm text-soft-lavender/90">
                      {audience.solution}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-6 border-t border-border-strong pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl font-heading text-h4 text-deep-amethyst sm:text-h3">
              Wherever you are in your journey, your personal brand deserves a
              clear direction.
            </p>
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "outline",
                size: "md",
                className: "shrink-0",
              })}
            >
              Let&apos;s Build Your Brand
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
