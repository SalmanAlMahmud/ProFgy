import { ArrowDownRight } from "lucide-react";
import Link from "next/link";

import { HeroReveal } from "@/components/sections/hero-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function ContactHero() {
  return (
    <Section spacing="none" background="dark" aria-labelledby="contact-page-heading" className="relative isolate overflow-hidden border-b border-white/10 bg-brand-gradient">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(214,182,245,0.2),transparent_28%),radial-gradient(circle_at_82%_28%,rgba(165,109,226,0.24),transparent_34%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-14 hidden h-72 w-72 border border-white/10 lg:block" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-4xl">
          <HeroReveal delay={0.04}>
            <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-soft-lavender/85">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-bright-purple" />
              LET&apos;S WORK TOGETHER
            </p>
          </HeroReveal>
          <HeroReveal delay={0.1} className="mt-6">
            <h1 id="contact-page-heading" className="max-w-[11ch] text-balance font-heading text-[clamp(2.85rem,7vw,5.35rem)] leading-[0.96] tracking-[-0.045em] text-surface-dark-foreground">
              Let&apos;s Build Something That Moves
              <span className="block text-soft-lavender/72">Your Brand Forward.</span>
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.18} className="mt-7 max-w-2xl">
            <p className="text-body-lg text-soft-lavender/88">
              Tell us about your expertise, your ambitions, and the personal brand you want to build. We&apos;ll explore how ProfGy can help turn your vision into a clear strategy.
            </p>
          </HeroReveal>
          <HeroReveal delay={0.24} className="mt-8 border-l-2 border-bright-purple/70 pl-5">
            <p className="font-heading text-h4 text-soft-lavender">Have a project in mind? Let&apos;s start with a conversation.</p>
          </HeroReveal>
          <HeroReveal delay={0.3} className="mt-9">
            <Link href="#project-inquiry" className={buttonVariants({ variant: "secondary", size: "lg", className: "w-full sm:w-auto" })}>
              Start Your Inquiry
              <ArrowDownRight aria-hidden="true" className="size-4" />
            </Link>
          </HeroReveal>
        </div>
      </Container>
    </Section>
  );
}
