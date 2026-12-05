export type PricingMarketId = "bangladesh" | "international";
export type PricingPackageId = "starter" | "growth" | "authority";

export interface PricingPackage {
  id: PricingPackageId;
  name: string;
  price: string;
  billingPeriod: string;
  positioning: string;
  ctaLabel: string;
  href: string;
  popular?: boolean;
  deliverables: readonly string[];
}

export interface PricingComparisonRow {
  label: string;
  values: Record<PricingPackageId, string>;
}

export interface PricingMarket {
  id: PricingMarketId;
  label: string;
  model: string;
  description: string;
  currencyLabel: string;
  packages: readonly PricingPackage[];
  comparison: readonly PricingComparisonRow[];
}

export const pricingPackageIds = [
  "starter",
  "growth",
  "authority",
] as const satisfies readonly PricingPackageId[];

export const pricingMarketOrder = [
  "bangladesh",
  "international",
] as const satisfies readonly PricingMarketId[];

export const defaultPricingMarketId: PricingMarketId = "bangladesh";

export const pricingTerms = [
  "Minimum commitment: 3 months.",
  "Pricing is monthly.",
  "Bangladesh packages include shooting according to the selected package.",
  "International packages are remote-production based.",
  "International clients must provide raw footage.",
  "Paid advertising and media buying are not included.",
  "Additional production, travel and special requirements may be quoted separately.",
  "Results, views, followers, leads and revenue are not guaranteed.",
  "Strategy is continuously optimized based on available performance insights.",
] as const;

export const pricingMarkets = {
  bangladesh: {
    id: "bangladesh",
    label: "Bangladesh",
    model: "Full-Service Personal Branding",
    description:
      "Physical content shooting is included according to your selected package.",
    currencyLabel: "BDT",
    packages: [
      {
        id: "starter",
        name: "Starter",
        price: "à§³30,000",
        billingPeriod: "/ month",
        positioning:
          "A structured starting point for building your personal brand.",
        ctaLabel: "Get Started",
        href: "/contact?market=bangladesh&package=starter#project-inquiry",
        deliverables: [
          "Personal brand strategy",
          "Content planning",
          "8 short-form videos per month",
          "Scriptwriting",
          "Monthly content shoot",
          "Video editing",
          "Covers and captions",
          "Distribution across 3 platforms",
        ],
      },
      {
        id: "growth",
        name: "Growth",
        price: "à§³50,000",
        billingPeriod: "/ month",
        positioning:
          "A more strategic and consistent approach to building your personal brand.",
        ctaLabel: "Choose Growth",
        href: "/contact?market=bangladesh&package=starter#project-inquiry",
        popular: true,
        deliverables: [
          "Personal brand positioning and strategy",
          "Audience and competitor research",
          "Monthly content strategy",
          "12 short-form videos per month",
          "Scriptwriting and hook development",
          "Professional monthly shooting session",
          "Shooting direction and production",
          "Video editing and motion graphics",
          "Covers and captions",
          "Distribution across 5 platforms",
          "Engagement and lead-generation strategy",
          "Monthly performance report and optimization",
        ],
      },
      {
        id: "authority",
        name: "Authority",
        price: "à§³80,000",
        billingPeriod: "/ month",
        positioning:
          "A comprehensive personal branding partnership for people ready to build a stronger digital presence.",
        ctaLabel: "Choose Authority",
        href: "/contact?market=bangladesh&package=starter#project-inquiry",
        deliverables: [
          "Complete personal brand strategy",
          "Advanced audience research",
          "16â€“20 short-form videos per month",
          "Professional content shooting",
          "Advanced production and creative direction",
          "Premium editing and motion graphics",
          "Multi-platform distribution",
          "Engagement and lead-generation strategy",
          "Monthly performance analysis",
          "Strategy consultation and optimization",
        ],
      },
    ],
    comparison: [
      {
        label: "Short-form videos",
        values: {
          starter: "8 per month",
          growth: "12 per month",
          authority: "16â€“20 per month",
        },
      },
      {
        label: "Strategy depth",
        values: {
          starter: "Brand strategy foundation",
          growth: "Positioning + content strategy",
          authority: "Complete strategy + consultation",
        },
      },
      {
        label: "Research",
        values: {
          starter: "Not included",
          growth: "Audience & competitor research",
          authority: "Advanced audience research",
        },
      },
      {
        label: "Production involvement",
        values: {
          starter: "Monthly content shoot",
          growth: "Shoot + shooting direction",
          authority: "Shoot + advanced production",
        },
      },
      {
        label: "Distribution",
        values: {
          starter: "3 platforms",
          growth: "5 platforms",
          authority: "Multi-platform",
        },
      },
      {
        label: "Reporting & optimization",
        values: {
          starter: "Not included",
          growth: "Monthly report + optimization",
          authority: "Performance analysis + optimization",
        },
      },
    ],
  },
  international: {
    id: "international",
    label: "International",
    model: "Remote Personal Branding",
    description:
      "Clients provide raw footage; ProfGy provides remote recording guidance and production direction.",
    currencyLabel: "USD",
    packages: [
      {
        id: "starter",
        name: "Starter",
        price: "$750",
        billingPeriod: "/ month",
        positioning:
          "A strategic starting point for developing a recognizable personal brand remotely.",
        ctaLabel: "Get Started",
        href: "/contact?market=bangladesh&package=starter#project-inquiry",
        deliverables: [
          "Personal brand strategy",
          "Content planning",
          "8 short-form videos per month",
          "Scriptwriting and hook development",
          "Video editing and motion graphics",
          "Content covers",
          "Distribution across 3 platforms",
          "Monthly performance report",
        ],
      },
      {
        id: "growth",
        name: "Growth",
        price: "$1,500",
        billingPeriod: "/ month",
        positioning:
          "A complete remote content system for consistent personal brand development.",
        ctaLabel: "Choose Growth",
        href: "/contact?market=bangladesh&package=starter#project-inquiry",
        popular: true,
        deliverables: [
          "Personal brand positioning and strategy",
          "Audience and competitor research",
          "Monthly content strategy",
          "12 short-form videos per month",
          "Scriptwriting and hook engineering",
          "Remote shooting guidance",
          "Professional editing and motion graphics",
          "Content covers and captions",
          "Distribution across 5 platforms",
          "Engagement and lead-generation strategy",
          "Monthly analytics and optimization",
        ],
      },
      {
        id: "authority",
        name: "Authority",
        price: "$2,500",
        billingPeriod: "/ month",
        positioning:
          "A premium remote personal branding partnership with deeper strategic and creative involvement.",
        ctaLabel: "Choose Authority",
        href: "/contact?market=bangladesh&package=starter#project-inquiry",
        deliverables: [
          "Complete personal brand strategy",
          "Advanced audience and competitor research",
          "16â€“20 short-form videos per month",
          "Premium scriptwriting and storytelling",
          "Remote production direction",
          "Advanced video editing and motion graphics",
          "Multi-platform content distribution",
          "Engagement and lead-generation strategy",
          "Performance testing and optimization",
          "Monthly strategy consultation",
        ],
      },
    ],
    comparison: [
      {
        label: "Short-form videos",
        values: {
          starter: "8 per month",
          growth: "12 per month",
          authority: "16â€“20 per month",
        },
      },
      {
        label: "Strategy depth",
        values: {
          starter: "Brand strategy foundation",
          growth: "Positioning + content strategy",
          authority: "Complete strategy + consultation",
        },
      },
      {
        label: "Research",
        values: {
          starter: "Not included",
          growth: "Audience & competitor research",
          authority: "Advanced audience & competitor research",
        },
      },
      {
        label: "Production involvement",
        values: {
          starter: "Editing + covers",
          growth: "Remote shooting guidance",
          authority: "Remote production direction",
        },
      },
      {
        label: "Distribution",
        values: {
          starter: "3 platforms",
          growth: "5 platforms",
          authority: "Multi-platform",
        },
      },
      {
        label: "Reporting & optimization",
        values: {
          starter: "Monthly performance report",
          growth: "Monthly analytics + optimization",
          authority: "Performance testing + optimization",
        },
      },
    ],
  },
} satisfies Record<PricingMarketId, PricingMarket>;

