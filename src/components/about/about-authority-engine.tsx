import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const stages = [
  { name: "Discover", description: "Understand the person, expertise, goals, and current brand presence." },
  { name: "Position", description: "Define the audience, differentiation, and brand message." },
  { name: "Strategize", description: "Build the content direction and communication plan." },
  { name: "Create", description: "Develop scripts and produce purposeful content." },
  { name: "Distribute", description: "Publish and distribute content across relevant platforms." },
  { name: "Engage", description: "Support meaningful audience interaction." },
  { name: "Optimize", description: "Review performance and refine the strategy." },
] as const;

export function AboutAuthorityEngine() {
  return (
    <Section
      id="authority-engine"
      spacing="lg"
      background="dark"
      aria-labelledby="authority-engine-heading"
      className="scroll-mt-24 border-b border-white/10"
    >
      <Container>
        <div className="grid gap-grid-lg xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:items-start">
          <div>
            <p className="inline-flex items-center gap-2.5 text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              OUR APPROACH
            </p>
            <h2
              id="authority-engine-heading"
              className="mt-5 max-w-3xl text-balance font-heading text-h2 text-surface-dark-foreground md:text-h1"
            >
              A structured approach to building influence.
            </h2>
            <p className="mt-6 max-w-prose text-body-lg text-soft-lavender/86">
              The ProfGy Authority Engine brings strategy, creativity, and consistency
              into one connected system.
            </p>

            <div className="mt-8 border border-white/12 bg-white/[0.04] p-6 sm:p-7">
              <p className="text-label font-semibold uppercase tracking-[0.16em] text-bright-purple">
                The ProfGy Authority Engine
              </p>
              <p className="mt-4 font-heading text-h4 leading-[1.35] text-soft-lavender">
                Discover <span className="text-bright-purple">→</span> Position{" "}
                <span className="text-bright-purple">→</span> Strategize{" "}
                <span className="text-bright-purple">→</span> Create{" "}
                <span className="text-bright-purple">→</span> Distribute{" "}
                <span className="text-bright-purple">→</span> Engage{" "}
                <span className="text-bright-purple">→</span> Optimize
              </p>
            </div>

            <Link
              href="/#process"
              className={buttonVariants({
                variant: "inverse",
                size: "md",
                className: "mt-8 w-full sm:w-auto",
              })}
            >
              See the full process
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2">
            {stages.map((stage, index) => (
              <li
                key={stage.name}
                className="border border-white/10 bg-white/[0.03] p-5"
              >
                <p className="text-label font-semibold tracking-[0.18em] text-bright-purple">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-heading text-h4 text-surface-dark-foreground">
                  {stage.name}
                </h3>
                <p className="mt-3 text-body-sm text-soft-lavender/80">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
