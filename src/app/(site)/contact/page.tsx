import type { Metadata } from "next";

import { ContactHero } from "@/components/contact/contact-hero";
import { ContactInformation } from "@/components/contact/contact-information";
import { NextStepsSection } from "@/components/contact/next-steps-section";
import { ProjectInquiryForm } from "@/components/contact/project-inquiry-form";
import { ContactReassurance } from "@/components/contact/contact-reassurance";
import { ContactCta } from "@/components/contact/contact-cta";

export const metadata: Metadata = {
  title: "Contact ProfGy | Start Your Personal Branding Project",
  description:
    "Tell ProfGy about your personal branding goals and explore how our strategy, content, and creative services can help build your influence.",
  openGraph: {
    title: "Contact ProfGy | Start Your Personal Branding Project",
    description:
      "Tell ProfGy about your personal branding goals and explore how our strategy, content, and creative services can help build your influence.",
  },
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <div className="border-b border-border-strong/70 bg-background">
        <div className="mx-auto grid w-full max-w-content gap-0 px-page lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          <ContactInformation />
          <ProjectInquiryForm />
        </div>
      </div>
      <NextStepsSection />
      <ContactReassurance />
      <ContactCta />
    </main>
  );
}
