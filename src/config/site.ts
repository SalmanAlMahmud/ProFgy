export const siteConfig = {
  name: "ProfGy",
  title: "ProfGy — Build Your Personal Brand. Own Your Influence.",
  industry: "Personal Branding Agency",
  tagline: "Build your brand. Own your voice. Create your influence.",
  message: "Turn your expertise into influence.",
  description:
    "ProfGy helps professionals, founders, and creators build authority through personal brand strategy, content creation, video production, and distribution.",
  audience: [
    "Professionals",
    "Founders and entrepreneurs",
    "Content creators",
    "Influencers",
  ],
  markets: ["Bangladesh", "International clients"],
} as const;

export type SiteConfig = typeof siteConfig;
