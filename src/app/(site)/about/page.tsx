import type { Metadata } from "next";

import { AboutApproach } from "@/components/about/about-approach";
import { AboutAuthorityEngine } from "@/components/about/about-authority-engine";
import { AboutCta } from "@/components/about/about-cta";
import { AboutHero } from "@/components/about/about-hero";
import { AboutPhilosophy } from "@/components/about/about-philosophy";
import { AboutStory } from "@/components/about/about-story";
import { AboutAudience } from "@/components/about/about-audience";
import { MissionVision } from "@/components/about/mission-vision";

export const metadata: Metadata = {
  title: "About ProfGy | Personal Branding Agency",
  description:
    "Discover ProfGy's philosophy, mission, and strategic approach to building personal brands through positioning, storytelling, content creation, and distribution.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <MissionVision />
      <AboutPhilosophy />
      <AboutAuthorityEngine />
      <AboutAudience />
      <AboutApproach />
      <AboutCta />
    </main>
  );
}
