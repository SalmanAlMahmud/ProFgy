import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Process", href: "/process" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
] as const;

const footerServices = [
  "Personal Brand Strategy & Positioning",
  "Content Strategy & Planning",
  "Scriptwriting & Storytelling",
  "Professional Content Production",
  "Video Editing & Motion Graphics",
  "Distribution, Engagement & Optimization",
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-deep-amethyst text-surface-dark-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bright-purple/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 size-80 rounded-full bg-amethyst/10 blur-3xl"
      />

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.75fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={`${siteConfig.name} home`}
              className="inline-flex min-h-10 items-center font-heading text-3xl font-bold tracking-tight text-surface-dark-foreground transition-ui-fast hover:text-soft-lavender"
            >
              {siteConfig.name}
            </Link>

            <p className="mt-5 max-w-sm text-body-sm leading-relaxed text-soft-lavender/80">
              Helping professionals, founders, and creators turn their expertise
              into influence through strategic personal branding.
            </p>

            <p className="mt-6 max-w-sm border-l-2 border-bright-purple/70 pl-4 font-heading text-h4 text-soft-lavender">
              {siteConfig.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
              Explore
            </h2>
            <ul className="mt-5 space-y-1">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-body-sm text-soft-lavender/80 underline-offset-4 transition-ui-fast hover:text-surface-dark-foreground hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
              Services
            </h2>
            <ul className="mt-5 space-y-2.5">
              {footerServices.map((service) => (
                <li
                  key={service}
                  className="flex gap-2.5 text-body-sm text-soft-lavender/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1 shrink-0 rounded-full bg-bright-purple/70"
                  />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="mt-5 inline-flex min-h-10 items-center gap-2 text-body-sm font-semibold text-soft-lavender underline-offset-4 transition-ui-fast hover:text-surface-dark-foreground hover:underline"
            >
              View all services
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-label font-semibold uppercase tracking-[0.18em] text-bright-purple">
              Contact
            </h2>
            <p className="mt-5 max-w-xs text-body-sm leading-relaxed text-soft-lavender/80">
              Have a project in mind? Let&apos;s talk about your brand.
            </p>
            <Link
              href="/contact#project-inquiry"
              className="mt-5 inline-flex min-h-10 items-center gap-2 text-body-sm font-semibold text-soft-lavender underline-offset-4 transition-ui-fast hover:text-surface-dark-foreground hover:underline"
            >
              Let&apos;s talk about your brand
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="text-label font-semibold uppercase tracking-[0.16em] text-bright-purple">
                Markets
              </p>
              <p className="mt-2 text-body-sm text-soft-lavender/80">
                {siteConfig.markets.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-body-sm text-soft-lavender/75 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} ProfGy. All rights reserved.</p>
          <p>{siteConfig.industry}</p>
        </div>
      </Container>
    </footer>
  );
}
