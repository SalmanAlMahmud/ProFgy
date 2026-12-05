import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { portfolioProjects } from "@/config/portfolio";

export function CaseStudiesSection() {
  const approvedProjects = portfolioProjects.filter((project) => project.permissionStatus === "approved");

  return (
    <Section spacing="lg" background="muted" aria-labelledby="case-studies-heading" className="border-b border-border-strong/70">
      <Container>
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            Case studies
          </p>
          <h2 id="case-studies-heading" className="mt-5 text-balance font-heading text-h2 text-deep-amethyst md:text-h1">Real work. Meaningful progress.</h2>
        </div>

        {approvedProjects.length > 0 ? (
          <div className="mt-10 grid gap-grid-md md:grid-cols-2">
            {approvedProjects.map((project) => (
              <article key={project.slug} className="border border-border-strong bg-background p-6 sm:p-7">
                <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">{project.industry}</p>
                <h3 className="mt-4 font-heading text-h3 text-deep-amethyst">{project.title}</h3>
                <p className="mt-4 text-body-sm text-muted-foreground">{project.summary}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-8 border border-border-strong bg-background p-7 sm:p-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end">
            <div>
              <p className="max-w-xl font-heading text-h3 leading-[1.2] text-deep-amethyst">
                Every strong brand has a story worth telling.
              </p>
              <p className="mt-5 max-w-prose text-body-lg text-muted-foreground">
                We&apos;re currently developing our next collection of client stories. Check back soon to explore the strategy, creativity, and thinking behind our work.
              </p>
              <Link href="/#final-cta" className={buttonVariants({ variant: "primary", size: "md", className: "mt-8" })}>
                Discuss Your Project
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div aria-hidden="true" className="relative min-h-56 overflow-hidden border border-border-strong bg-pale-lavender/45">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(165,109,226,0.22),transparent_35%)]" />
              <div className="absolute left-8 top-8 border border-amethyst/20 bg-background/70 px-4 py-3">
                <p className="text-label font-semibold uppercase tracking-[0.16em] text-amethyst">In development</p>
              </div>
              <div className="absolute bottom-8 left-8 right-8 space-y-3">
                <div className="h-px w-full bg-amethyst/20" />
                <div className="h-px w-4/5 bg-amethyst/20" />
                <div className="h-px w-3/5 bg-amethyst/20" />
              </div>
              <p className="absolute bottom-8 right-8 font-heading text-5xl text-deep-amethyst/10">ProfGy</p>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
