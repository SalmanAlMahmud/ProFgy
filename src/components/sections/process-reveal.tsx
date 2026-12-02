"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export interface ProcessRevealProps {
  children: ReactNode;
}

export function ProcessReveal({ children }: ProcessRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (
      !root ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const stages = Array.from(
      root.querySelectorAll<HTMLElement>("[data-process-stage]"),
    );

    for (const stage of stages) {
      if (stage.getBoundingClientRect().top > window.innerHeight * 0.9) {
        stage.dataset.revealState = "hidden";
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const stage = entry.target as HTMLElement;
          stage.dataset.revealState = "visible";
          observer.unobserve(stage);
        }
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.08,
      },
    );

    for (const stage of stages) {
      if (stage.dataset.revealState === "hidden") {
        observer.observe(stage);
      }
    }

    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
