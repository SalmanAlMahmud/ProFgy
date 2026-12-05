import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { FinalCtaReveal } from "@/components/sections/final-cta-reveal";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function ContactCta() {
  return (
    <Section spacing="lg" background="dark" aria-labelledby="contact-cta-heading" className="relative isolate overflow-hidden border-b border-white/10 bg-brand-gradient">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(214,182,245,0.22),transparent_24%),radial-gradient(circle_at_78%_28%,rgba(165,109,226,0.28),transparent_34%),linear-gradient(180deg,rgba(36,16,61,0.08)_0%,rgba(36,16,61,0.42)_100%)]" />
      <Container className="relative">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <FinalCtaReveal>
            <p className="inline-flex items-center gap-3 text-label font-semibold uppercase tracking-[0.2em] text-soft-lavender/84">
              <span aria-hidden="true" className="h-px w-8 bg-bright-purple/80 sm:w-10" />
              Start the conversation
              <span aria-hidden="true" className="h-px w-8 bg-bright-purple/80 sm:w-10" />
            </p>
          </FinalCtaReveal>
          <FinalCtaReveal delay={0.08} className="mt-6 sm:mt-7">
            <h2 id="contact-cta-heading" className="max-w-[10ch] text-balance font-heading text-[clamp(2.6rem,8vw,5.6rem)] leading-[0.94] tracking-[-0.045em] text-surface-dark-foreground">
              Your Next Chapter Starts
              <span className="block text-soft-lavender/74">With a Conversation.</span>
            </h2>
          </FinalCtaReveal>
          <FinalCtaReveal delay={0.16} className="mt-7 max-w-2xl sm:mt-8">
            <p className="text-balance text-body-lg text-soft-lavender/86 sm:text-[1.1875rem] sm:leading-[1.8]">
              Let&apos;s turn your expertise into a personal brand with direction, consistency, and influence.
            </p>
          </FinalCtaReveal>
          <FinalCtaReveal delay={0.24} className="mt-10 w-full sm:mt-12">
            <Link href="#project-inquiry" className={buttonVariants({ variant: "secondary", size: "lg", className: "w-full min-w-[15.5rem] shadow-accent sm:w-auto" })}>
              Go to Inquiry Form
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </FinalCtaReveal>
        </div>
      </Container>
    </Section>
  );
}
