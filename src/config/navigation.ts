export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services-heading" },
  { label: "Our Process", href: "#process" },
  { label: "Our Work", href: "#work" },
  { label: "Why ProfGy", href: "#difference" },
  { label: "Pricing", href: "#pricing" },
] as const;

export const primaryCta = {
  label: "Start Your Brand",
  href: "#final-cta",
} as const;

export type NavigationLink = (typeof navigationLinks)[number];
