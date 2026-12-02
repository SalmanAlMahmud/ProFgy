"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationLinks } from "@/config/navigation";
import { cn } from "@/lib/cn";

export type NavLinksVariant = "desktop" | "mobile";

export interface NavLinksProps {
  variant?: NavLinksVariant;
  onNavigate?: () => void;
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({
  variant = "desktop",
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  if (variant === "mobile") {
    return (
      <ul className="flex flex-col">
        {navigationLinks.map((link) => {
          const active = isActivePath(pathname, link.href);

          return (
            <li
              key={link.href}
              className="border-b border-border last:border-b-0"
            >
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-16 items-center justify-between py-4 font-heading text-h4 transition-ui-fast",
                  active
                    ? "text-primary"
                    : "text-foreground hover:text-primary",
                )}
              >
                <span>{link.label}</span>
                {active ? (
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-amethyst"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-5 xl:gap-8">
      {navigationLinks.map((link) => {
        const active = isActivePath(pathname, link.href);

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-10 items-center border-b-2 border-transparent text-body-sm transition-ui-fast hover:border-amethyst/40 hover:text-deep-amethyst",
                active
                  ? "border-amethyst font-semibold text-deep-amethyst"
                  : "font-medium text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
