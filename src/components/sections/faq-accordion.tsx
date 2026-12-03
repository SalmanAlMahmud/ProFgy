"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import type { FaqItem } from "@/config/faq";
import { cn } from "@/lib/cn";

export interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <ul
      data-faq-list
      className="border border-border-strong bg-card shadow-subtle"
    >
      {items.map((item) => {
        const isOpen = item.id === openId;
        const buttonId = `faq-${item.id}-button`;
        const panelId = `faq-${item.id}-panel`;
        const paragraphs = item.answer.split(/\n{2,}/);

        return (
          <li
            key={item.id}
            data-faq-item={item.id}
            className="border-b border-border-strong last:border-b-0"
          >
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                data-faq-trigger={item.id}
                onClick={() =>
                  setOpenId((current) =>
                    current === item.id ? null : item.id,
                  )
                }
                className={cn(
                  "group flex w-full items-start justify-between gap-5 px-5 py-5 text-left transition-ui-fast hover:bg-pale-lavender/35 sm:px-7 sm:py-6",
                  isOpen && "bg-pale-lavender/35",
                )}
              >
                <span className="min-w-0 max-w-[52ch] font-heading text-h4 leading-snug text-deep-amethyst">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 inline-flex size-9 shrink-0 items-center justify-center border transition-ui",
                    isOpen
                      ? "border-amethyst bg-deep-amethyst text-soft-lavender"
                      : "border-border-strong bg-background text-amethyst group-hover:border-amethyst/60 group-hover:bg-pale-lavender",
                  )}
                >
                  {isOpen ? (
                    <Minus className="size-4" strokeWidth={2} />
                  ) : (
                    <Plus className="size-4" strokeWidth={2} />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              data-faq-panel={item.id}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="max-w-prose space-y-3 px-5 pb-6 text-body-sm text-muted-foreground sm:px-7 sm:pb-7 sm:text-body">
                  {paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
