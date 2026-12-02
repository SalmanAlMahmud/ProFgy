import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export type CardVariant = "default" | "elevated" | "outline" | "dark";
export type CardPadding = "none" | "sm" | "md" | "lg";

const variantClasses: Record<CardVariant, string> = {
  default:
    "border border-border bg-card text-card-foreground shadow-subtle",
  elevated:
    "border border-border bg-card text-card-foreground shadow-elevated",
  outline: "border border-border bg-transparent text-foreground",
  dark: "border border-white/10 bg-surface-dark text-surface-dark-foreground shadow-elevated",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-card-sm",
  md: "p-card-md",
  lg: "p-card-lg",
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
}

export function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl",
        variantClasses[variant],
        paddingClasses[padding],
        interactive
          ? variant === "dark"
            ? "transition-ui hover:-translate-y-1 hover:shadow-glow"
            : "transition-ui hover:-translate-y-1 hover:shadow-elevated"
          : "",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
