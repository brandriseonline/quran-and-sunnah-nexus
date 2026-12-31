import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { Check, CircleDollarSign, MessageCircle, Sparkles, Users } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { pricingOptions } from "@/data/pricing";
import { whatsappUrl } from "@/lib/whatsapp";

export function PricingPlans() {
  return (
    <div>
      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3" role="group" aria-label="Pricing highlights">
        {["Personalized", "Flexible", "Consultation-based"].map((label) => (
          <span
            key={label}
            className="inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/8 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-brand-charcoal uppercase"
          >
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand-gold/20 text-brand-emerald" aria-hidden="true">
              $
            </span>
            {label}
          </span>
        ))}
      </div>

      <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
        {pricingOptions.map((option, index) => {
          const isFeatured = index === 0;

          return (
            <article
              key={option.name}
              className={cn(
                "relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-[0_18px_50px_-42px_rgba(23,76,58,0.65)]",
                isFeatured
                  ? "border-brand-gold ring-1 ring-brand-gold/30"
                  : "border-border"
              )}
            >
              {isFeatured && (
                <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-brand-gold px-3 py-1 text-[0.68rem] font-bold tracking-[0.08em] text-brand-ivory uppercase">
                  <Sparkles className="size-3" aria-hidden="true" />
                  Popular choice
                </span>
              )}

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.7rem] font-bold tracking-[0.16em] text-brand-emerald-soft uppercase">
                    {option.tier}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
                    {option.name}
                  </h3>
                </div>
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-brand-gold/30 bg-brand-emerald/5 text-brand-emerald"
                  aria-hidden="true"
                >
                  <CircleDollarSign className="size-6" />
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {option.description}
              </p>

              <div className="mt-5 rounded-2xl border border-brand-emerald/12 bg-brand-emerald/[0.04] p-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-brand-emerald uppercase">
                  Flexible fee discussion
                </p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Fee discussed after consultation based on your selected plan and schedule.
                </p>
              </div>

              <ul className="mt-5 space-y-3">
                {option.formats.map((format) => (
                  <li
                    key={format}
                    className="flex items-start gap-3 border-t border-dashed border-border pt-3 text-sm text-foreground first:border-t-0 first:pt-0"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-gold/15 text-[11px] font-bold text-brand-emerald" aria-hidden="true">
                      $
                    </span>
                    <span>{format}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-brand-emerald/20 bg-brand-emerald/5 p-3 text-xs leading-5 font-medium text-brand-emerald">
                <Users className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{option.note}</span>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-5 text-muted-foreground">
                {option.features.map((feature) => (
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
                <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "w-full")}>
                  Discuss Your Pricing
                </Link>
                <a
                  href={whatsappUrl(option.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 text-xs font-semibold text-brand-emerald underline-offset-4 hover:underline"
                >
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  Or discuss on WhatsApp
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
