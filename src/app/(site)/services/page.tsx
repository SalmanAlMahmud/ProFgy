import type { Metadata } from "next";

import { DeliverablesOverview } from "@/components/services/deliverables-overview";
import { DeliveryModels } from "@/components/services/delivery-models";
import { ServiceAudience } from "@/components/services/service-audience";
import { ServiceJourney } from "@/components/services/service-journey";
import { ServiceOverview } from "@/components/services/service-overview";
import { ServicesCta } from "@/components/services/services-cta";
import { ServicesFaqPreview } from "@/components/services/services-faq-preview";
import { ServicesHero } from "@/components/services/services-hero";

export const metadata: Metadata = {
  title: "Personal Branding Services | ProfGy",
  description:
    "Explore ProfGy's personal branding services, including brand strategy, content planning, scriptwriting, video production, editing, distribution, and optimization.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServiceOverview />
      <ServiceJourney />
      <DeliveryModels />
      <DeliverablesOverview />
      <ServiceAudience />
      <ServicesFaqPreview />
      <ServicesCta />
    </main>
  );
}
