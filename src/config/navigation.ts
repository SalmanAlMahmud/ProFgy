export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Process", href: "/#process" },
  { label: "Our Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/#pricing" },
] as const;

export const primaryCta = {
  label: "Start Your Brand",
  href: "/#final-cta",
} as const;

export type NavigationLink = (typeof navigationLinks)[number];
