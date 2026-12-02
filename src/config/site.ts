export const siteConfig = {
  name: "ProfGy",
  title: "ProfGy — Personal Branding Agency",
  industry: "Personal Branding Agency",
  tagline: "Build your brand. Own your voice. Create your influence.",
  message: "Turn your expertise into influence.",
  description: "Build your brand. Own your voice. Create your influence.",
  audience: [
    "Professionals",
    "Founders and entrepreneurs",
    "Content creators",
    "Influencers",
  ],
  markets: ["Bangladesh", "International clients"],
} as const;

export type SiteConfig = typeof siteConfig;
