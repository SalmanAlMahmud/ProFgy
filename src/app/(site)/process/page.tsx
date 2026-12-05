import type { Metadata } from "next";

import { CollaborationSection } from "@/components/process/collaboration-section";
import { ContinuousCycle } from "@/components/process/continuous-cycle";
import { MonthlyWorkflow } from "@/components/process/monthly-workflow";
import { ProcessCta } from "@/components/process/process-cta";
import { ProcessHero } from "@/components/process/process-hero";
import { ProcessOverview } from "@/components/process/process-overview";
import { ProcessStages } from "@/components/process/process-stages";

export const metadata: Metadata = {
  title: "How We Work | The ProfGy Authority Engine",
  description:
    "Explore the ProfGy Authority Engine, a seven-stage personal branding process covering discovery, positioning, strategy, content creation, distribution, engagement, and optimization.",
};

export default function ProcessPage() {
  return (
    <main>
      <ProcessHero />
      <ProcessOverview />
      <ProcessStages />
      <ContinuousCycle />
      <CollaborationSection />
      <MonthlyWorkflow />
      <ProcessCta />
    </main>
  );
}
