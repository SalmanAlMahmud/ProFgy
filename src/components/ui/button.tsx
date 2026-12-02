import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-subtle hover:bg-primary-hover active:bg-primary-active",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
  outline:
    "border border-border-strong bg-transparent text-foreground hover:border-primary hover:bg-secondary",
  ghost: "bg-transparent text-foreground hover:bg-muted",
  inverse:
    "border border-white/30 bg-transparent text-white hover:border-soft-lavender hover:bg-white/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-body-sm",
  md: "h-12 px-6 text-button",
  lg: "h-14 px-8 text-body",
};

export interface ButtonVariantOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: ButtonVariantOptions = {}) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-pill font-semibold transition-ui-fast active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      {leftIcon ? (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 [&_svg]:size-4"
        >
          {leftIcon}
        </span>
      ) : null}
      {children}
      {rightIcon ? (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 [&_svg]:size-4"
        >
          {rightIcon}
        </span>
      ) : null}
    </button>
  );
}
