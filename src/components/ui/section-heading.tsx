import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type SectionHeadingAlign = "left" | "center";
export type SectionHeadingTone = "light" | "dark";
export type SectionHeadingLevel = "h1" | "h2" | "h3";

const levelClasses: Record<SectionHeadingLevel, string> = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
};

const toneClasses: Record<
  SectionHeadingTone,
  { eyebrow: string; title: string; description: string }
> = {
  light: {
    eyebrow: "text-primary",
    title: "text-foreground",
    description: "text-muted-foreground",
  },
  dark: {
    eyebrow: "text-bright-purple",
    title: "text-surface-dark-foreground",
    description: "text-soft-lavender",
  },
};

export interface SectionHeadingProps
  extends HTMLAttributes<HTMLDivElement> {
  eyebrow?: ReactNode;
  heading: ReactNode;
  description?: ReactNode;
  align?: SectionHeadingAlign;
  tone?: SectionHeadingTone;
  as?: SectionHeadingLevel;
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  headingId,
  className,
  ...props
}: SectionHeadingProps) {
  const colors = toneClasses[tone];

  return (
    <div
      className={cn(
        "flex flex-col gap-stack-md",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
      {...props}
    >
      {eyebrow ? (
        <p
          className={cn(
            "inline-flex items-center gap-2.5 text-label font-semibold uppercase",
            colors.eyebrow,
          )}
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-current"
          />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={headingId}
        className={cn("max-w-4xl font-heading", levelClasses[Heading], colors.title)}
      >
        {heading}
      </Heading>
      {description ? (
        <p
          className={cn(
            "max-w-prose text-body-lg",
            align === "center" ? "mx-auto" : "",
            colors.description,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
