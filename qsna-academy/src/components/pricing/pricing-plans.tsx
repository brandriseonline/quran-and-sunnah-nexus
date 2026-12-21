"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { Check, Sparkles, Users } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { pricingRegions } from "@/data/pricing";
import { whatsappUrl } from "@/lib/whatsapp";

export function PricingPlans() {
  const [activeRegionId, setActiveRegionId] = useState(pricingRegions[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeRegion =
    pricingRegions.find((region) => region.id === activeRegionId) ?? pricingRegions[0];

  function selectRegion(id: string) {
    setActiveRegionId(id);
    tabRefs.current[id]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (index + direction + pricingRegions.length) % pricingRegions.length;
    selectRegion(pricingRegions[nextIndex].id);
  }

  return (
    <div>
      <div
        className="flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label="Pricing regions"
      >
        {pricingRegions.map((region, index) => {
          const isActive = region.id === activeRegion.id;

          return (
            <button
              key={region.id}
              ref={(node) => {
                tabRefs.current[region.id] = node;
              }}
              id={`region-tab-${region.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`region-panel-${region.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveRegionId(region.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                isActive
                  ? "border-brand-emerald bg-brand-emerald text-white shadow-sm"
                  : "border-border bg-card text-foreground hover:border-brand-emerald/40 hover:bg-brand-emerald/5"
              )}
            >
              {region.label} · {region.currency}
            </button>
          );
        })}
      </div>

      <div
        id={`region-panel-${activeRegion.id}`}
        role="tabpanel"
        aria-labelledby={`region-tab-${activeRegion.id}`}
        className="mt-10"
      >
        <p className="text-center text-xs font-medium text-muted-foreground">
          Monthly tuition for {activeRegion.label} in {activeRegion.currency}. Every plan
          begins with a complimentary 3-day free trial.
        </p>

        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-3">
          {activeRegion.tiers.map((tier, index) => {
            const isFeatured = index === 0;

            return (
              <article
                key={tier.name}
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-[0_18px_50px_-42px_rgba(23,76,58,0.65)]",
                  isFeatured
                    ? "border-brand-gold ring-1 ring-brand-gold/30"
                    : "border-border"
                )}
              >
                {isFeatured && (
                  <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-brand-gold px-3 py-1 text-[0.68rem] font-bold tracking-[0.08em] text-brand-charcoal uppercase">
                    <Sparkles className="size-3" aria-hidden="true" />
                    Most popular
                  </span>
                )}

                <p className="text-[0.7rem] font-bold tracking-[0.16em] text-brand-emerald-soft uppercase">
                  {tier.tier}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {tier.description}
                </p>

                <div className="mt-5">
                  {tier.plans.map((plan) => (
                    <div
                      key={plan.label}
                      className="flex items-baseline justify-between gap-3 border-t border-dashed border-border py-3"
                    >
                      <span
                        className={cn(
                          "text-sm text-foreground",
                          plan.highlighted && "font-semibold text-brand-emerald"
                        )}
                      >
                        {plan.label}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 text-lg font-bold tabular-nums",
                          plan.highlighted ? "text-brand-emerald" : "text-foreground"
                        )}
                      >
                        {plan.price}
                        <span className="text-xs font-medium text-muted-foreground">
                          {plan.unit}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-xl border border-brand-emerald/20 bg-brand-emerald/5 p-3 text-xs leading-5 font-medium text-brand-emerald">
                  <Users className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{tier.siblingNote}</span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-5 text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-brand-emerald-soft"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href={whatsappUrl(tier.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: "lg" }), "w-full")}
                  >
                    <WhatsAppIcon className="size-4" aria-hidden="true" />
                    Inquire on WhatsApp
                  </a>
                  <Link
                    href="/free-trial"
                    className="mt-3 inline-flex w-full justify-center text-xs font-semibold text-brand-emerald underline-offset-4 hover:underline"
                  >
                    Or book a free trial first
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
