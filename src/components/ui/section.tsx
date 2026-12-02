import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export type SectionSpacing = "none" | "sm" | "md" | "lg";
export type SectionBackground = "default" | "muted" | "dark" | "lavender";

const spacingClasses: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-section-sm",
  md: "py-section-md",
  lg: "py-section-lg",
};

const backgroundClasses: Record<SectionBackground, string> = {
  default: "bg-background text-foreground",
  muted: "bg-surface-muted text-foreground",
  dark: "bg-surface-dark text-surface-dark-foreground",
  lavender: "bg-pale-lavender text-deep-amethyst",
};

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing;
  background?: SectionBackground;
}

export function Section({
  spacing = "md",
  background = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        spacingClasses[spacing],
        backgroundClasses[background],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
