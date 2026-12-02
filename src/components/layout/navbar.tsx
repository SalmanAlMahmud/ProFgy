import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { primaryCta } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container>
        <div className="flex h-20 items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="inline-flex items-center font-heading text-2xl font-bold tracking-tight text-deep-amethyst transition-ui-fast hover:text-primary lg:justify-self-start"
          >
            {siteConfig.name}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden justify-self-center lg:block"
          >
            <NavLinks />
          </nav>

          <div className="hidden justify-self-end lg:block">
            <Link
              href={primaryCta.href}
              className={buttonVariants({ variant: "primary", size: "sm" })}
            >
              {primaryCta.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
