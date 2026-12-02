import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export type ContainerSize = "narrow" | "default" | "wide" | "full";

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-narrow",
  default: "max-w-content",
  wide: "max-w-wide",
  full: "max-w-none",
};

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-page", sizeClasses[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}
