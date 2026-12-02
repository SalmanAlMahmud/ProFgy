import { AudienceSection } from "@/components/sections/audience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TrustSection } from "@/components/sections/trust-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <TrustSection />
      <AudienceSection />
      <ServicesSection />
      <ProcessSection />
      <PortfolioSection />
      <PricingSection />
    </main>
  );
}
