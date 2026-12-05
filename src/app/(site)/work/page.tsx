import type { Metadata } from "next";

import { CapabilitiesSection } from "@/components/work/capabilities-section";
import { CaseStudiesSection } from "@/components/work/case-studies-section";
import { CollaborationSection } from "@/components/work/collaboration-section";
import { CreativeApproach } from "@/components/work/creative-approach";
import { CreativeShowcase } from "@/components/work/creative-showcase";
import { WorkFinalCta } from "@/components/work/work-final-cta";
import { WorkHero } from "@/components/work/work-hero";

export const metadata: Metadata = {
  title: "Our Work & Creative Capabilities | ProfGy",
  description:
    "Explore ProfGy's personal branding capabilities, including brand strategy, content planning, storytelling, video editing, and multi-platform distribution.",
  openGraph: {
    title: "Our Work & Creative Capabilities | ProfGy",
    description:
      "Explore ProfGy's personal branding capabilities, including brand strategy, content planning, storytelling, video editing, and multi-platform distribution.",
  },
};

export default function WorkPage() {
  return (
    <main>
      <WorkHero />
      <CapabilitiesSection />
      <CreativeShowcase />
      <CreativeApproach />
      <CaseStudiesSection />
      <CollaborationSection />
      <WorkFinalCta />
    </main>
  );
}
