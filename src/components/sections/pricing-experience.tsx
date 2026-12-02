"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  defaultPricingMarketId,
  pricingMarketOrder,
  pricingMarkets,
  type PricingMarketId,
  type PricingPackage,
} from "@/config/pricing";
import { cn } from "@/lib/cn";

function PackageCard({
  pricingPackage,
  index,
  marketId,
}: {
  pricingPackage: PricingPackage;
  index: number;
  marketId: PricingMarketId;
}) {
  const { popular = false } = pricingPackage;
  const titleId = `pricing-${marketId}-${pricingPackage.id}-title`;

  return (
    <article
      data-pricing-card={pricingPackage.id}
      data-pricing-popular={popular ? "true" : undefined}
      aria-labelledby={titleId}
      className={cn(
        "relative flex h-full flex-col border p-6 sm:p-8",
        popular
          ? "border-white/15 bg-surface-dark text-surface-dark-foreground shadow-elevated"
          : pricingPackage.id === "authority"
            ? "border-border-strong bg-pale-lavender/55 text-foreground"
            : "border-border-strong bg-card text-foreground",
        !popular &&
          pricingPackage.id === "authority" &&
          "md:col-span-2 lg:col-span-1",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p
            className={cn(
              "text-label font-semibold uppercase tracking-[0.18em]",
              popular ? "text-soft-lavender/80" : "text-amethyst",
            )}
          >
            Package {String(index + 1).padStart(2, "0")}
          </p>
          <h3
            id={titleId}
            className={cn(
              "mt-3 font-heading text-h3",
              popular ? "text-white" : "text-deep-amethyst",
            )}
          >
            {pricingPackage.name}
          </h3>
        </div>

        {popular ? <Badge variant="primary">Most popular</Badge> : null}
      </div>

      <p
        className={cn(
          "mt-3 max-w-prose text-body-sm",
          popular ? "text-soft-lavender" : "text-muted-foreground",
        )}
      >
        {pricingPackage.positioning}
      </p>

      <div
        className={cn(
          "mt-6 border-t pt-6",
          popular ? "border-white/15" : "border-border-strong",
        )}
      >
        <p className="flex flex-wrap items-baseline gap-2">
          <span
            data-pricing-price
            className={cn(
              "font-heading text-h3 tabular-nums xl:text-h2",
              popular ? "text-white" : "text-deep-amethyst",
            )}
          >
            {pricingPackage.price}
          </span>
          <span
            className={cn(
              "text-body-sm",
              popular ? "text-soft-lavender/80" : "text-muted-foreground",
            )}
          >
            {pricingPackage.billingPeriod}
          </span>
        </p>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <p
          className={cn(
            "text-label font-semibold uppercase tracking-[0.18em]",
            popular ? "text-soft-lavender/80" : "text-amethyst",
          )}
        >
          What&apos;s included
        </p>
        <ul data-pricing-deliverables className="mt-4 space-y-2.5">
          {pricingPackage.deliverables.map((deliverable) => (
            <li
              key={deliverable}
              className={cn(
                "flex items-start gap-2.5 text-body-sm",
                popular ? "text-soft-lavender" : "text-muted-foreground",
              )}
            >
              <Check
                aria-hidden="true"
                strokeWidth={2.25}
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  popular ? "text-bright-purple" : "text-amethyst",
                )}
              />
              <span>{deliverable}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={pricingPackage.href}
        data-pricing-cta={pricingPackage.id}
        className={buttonVariants({
          variant: popular ? "secondary" : "primary",
          size: "md",
          className: "mt-8 w-full",
        })}
      >
        {pricingPackage.ctaLabel}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </article>
  );
}

export function PricingExperience() {
  const marketFieldName = useId();
  const [activeMarketId, setActiveMarketId] =
    useState<PricingMarketId>(defaultPricingMarketId);
  const activeMarket = pricingMarkets[activeMarketId];

  return (
    <div
      data-pricing-experience
      data-active-market={activeMarket.id}
      className="flex flex-col gap-grid-lg"
    >
      <div className="flex flex-col gap-5 border-y border-border-strong py-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div
          data-pricing-market-summary
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="max-w-2xl"
        >
          <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            {activeMarket.model}
          </p>
          <p className="mt-2 text-body-sm text-muted-foreground">
            {activeMarket.description}
          </p>
          <p className="mt-2 text-label font-semibold uppercase tracking-[0.16em] text-amethyst">
            Prices shown in {activeMarket.currencyLabel}
          </p>
        </div>

        <fieldset className="min-w-0 shrink-0 lg:w-[24rem]">
          <legend className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
            Choose your market
          </legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {pricingMarketOrder.map((marketId) => {
              const market = pricingMarkets[marketId];
              const selected = marketId === activeMarketId;

              return (
                <label key={marketId} className="block cursor-pointer">
                  <input
                    type="radio"
                    name={marketFieldName}
                    value={marketId}
                    checked={selected}
                    onChange={() => setActiveMarketId(marketId)}
                    data-pricing-market-option={marketId}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      "flex w-full items-center gap-3 border px-4 py-3 transition-ui peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface-muted",
                      selected
                        ? "border-deep-amethyst bg-deep-amethyst text-white"
                        : "border-border-strong bg-card text-deep-amethyst hover:border-amethyst/60 hover:bg-pale-lavender/50",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-4 shrink-0 items-center justify-center rounded-full border",
                        selected
                          ? "border-soft-lavender"
                          : "border-border-strong",
                      )}
                    >
                      <span
                        className={cn(
                          "size-2 rounded-full",
                          selected ? "bg-bright-purple" : "bg-transparent",
                        )}
                      />
                    </span>
                    <span className="truncate text-button font-semibold">
                      {market.label}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="grid gap-grid-md md:grid-cols-2 lg:grid-cols-3">
        {activeMarket.packages.map((pricingPackage, index) => (
          <PackageCard
            key={pricingPackage.id}
            pricingPackage={pricingPackage}
            index={index}
            marketId={activeMarket.id}
          />
        ))}
      </div>

      <div
        data-pricing-comparison
        data-comparison-market={activeMarket.id}
        className="border-t border-border-strong pt-8"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-label font-semibold uppercase tracking-[0.18em] text-amethyst">
              Compare the packages
            </p>
            <h3 className="mt-2 font-heading text-h3 text-deep-amethyst">
              The details, side by side.
            </h3>
          </div>
          <p className="text-body-sm text-muted-foreground">
            {activeMarket.label} pricing
          </p>
        </div>

        <div
          data-pricing-comparison-table
          className="mt-6 hidden overflow-hidden border border-border-strong bg-card md:block"
        >
          <table className="w-full table-fixed border-collapse">
            <caption className="sr-only">
              Comparison of {activeMarket.label} personal branding packages
            </caption>
            <thead>
              <tr>
                <th
                  scope="col"
                  className="w-[26%] bg-surface-muted px-4 py-4 text-left align-top text-label font-semibold uppercase tracking-[0.16em] text-amethyst"
                >
                  Compare
                </th>
                {activeMarket.packages.map((pricingPackage) => (
                  <th
                    key={pricingPackage.id}
                    scope="col"
                    className={cn(
                      "px-4 py-4 text-left align-top",
                      pricingPackage.popular
                        ? "bg-surface-dark text-white"
                        : "bg-card text-deep-amethyst",
                    )}
                  >
                    <span className="block text-label font-semibold uppercase tracking-[0.16em]">
                      {pricingPackage.name}
                    </span>
                    <span className="mt-1 block font-heading text-h4 tabular-nums">
                      {pricingPackage.price}
                    </span>
                    <span className="mt-1 block text-body-sm font-normal opacity-70">
                      {pricingPackage.billingPeriod}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {activeMarket.comparison.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <th
                    scope="row"
                    className="bg-surface-muted px-4 py-4 text-left align-top text-body-sm font-semibold text-deep-amethyst"
                  >
                    {row.label}
                  </th>
                  {activeMarket.packages.map((pricingPackage) => (
                    <td
                      key={pricingPackage.id}
                      className={cn(
                        "px-4 py-4 align-top text-body-sm",
                        pricingPackage.popular
                          ? "bg-pale-lavender/45 text-deep-amethyst"
                          : "text-muted-foreground",
                      )}
                    >
                      {row.values[pricingPackage.id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          data-pricing-comparison-mobile
          className="mt-6 grid gap-4 md:hidden"
        >
          {activeMarket.packages.map((pricingPackage) => (
            <article
              key={pricingPackage.id}
              aria-label={`${pricingPackage.name} comparison`}
              className={cn(
                "border",
                pricingPackage.popular
                  ? "border-deep-amethyst"
                  : "border-border-strong",
              )}
            >
              <div
                className={cn(
                  "flex items-start justify-between gap-3 px-4 py-4",
                  pricingPackage.popular
                    ? "bg-surface-dark text-white"
                    : "bg-card text-deep-amethyst",
                )}
              >
                <div>
                  <p
                    className={cn(
                      "text-label font-semibold uppercase tracking-[0.16em]",
                      pricingPackage.popular
                        ? "text-soft-lavender"
                        : "text-amethyst",
                    )}
                  >
                    {pricingPackage.name}
                  </p>
                  <p className="mt-1 font-heading text-h4 tabular-nums">
                    {pricingPackage.price}{" "}
                    <span className="text-body-sm font-normal opacity-70">
                      {pricingPackage.billingPeriod}
                    </span>
                  </p>
                </div>
                {pricingPackage.popular ? (
                  <Badge variant="primary">Popular</Badge>
                ) : null}
              </div>

              <dl className="divide-y divide-border">
                {activeMarket.comparison.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-3 px-4 py-3"
                  >
                    <dt className="text-body-sm font-semibold text-deep-amethyst">
                      {row.label}
                    </dt>
                    <dd className="text-body-sm text-muted-foreground">
                      {row.values[pricingPackage.id]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
