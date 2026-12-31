import type { SacredText as SacredTextData } from "@/types";
import { SacredMarquee } from "@/components/sections/sacred-marquee";

type SacredTextProps = {
  hadith: SacredTextData;
  className?: string;
  animated?: boolean;
};

export function SacredText({ hadith, className, animated = true }: SacredTextProps) {
  return (
    <section
      className={`relative overflow-hidden border-y border-brand-emerald bg-brand-emerald text-white ${className ?? ""}`}
      aria-label="Sacred text"
    >
      <div className="geometric-panel absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-qsna relative py-12 sm:py-14">
        <div className="mx-auto max-w-4xl text-center">
          {hadith.bismillah && (
            <p dir="rtl" lang="ar" className="font-arabic text-xl leading-relaxed text-brand-gold-light sm:text-2xl">
              {hadith.bismillah}
            </p>
          )}
          <p dir="rtl" lang="ar" className="mt-3 font-arabic text-sm text-white/75 sm:text-base">
            {hadith.narration}
          </p>
        </div>

        {animated ? (
          <SacredMarquee hadith={hadith} className="mt-6" />
        ) : (
          <div className="mx-auto mt-6 max-w-3xl text-center">
            <p dir="rtl" lang="ar" className="font-arabic text-2xl leading-loose sm:text-3xl">
              {hadith.arabic}
            </p>
          </div>
        )}

        <p lang="en" className="mx-auto mt-5 max-w-3xl text-center text-sm leading-7 text-white/85 sm:text-base">
          {hadith.english}
        </p>

        <p className="mt-6 text-center text-xs font-medium tracking-wide text-brand-gold-light">
          {hadith.references.join(" · ")}
        </p>
      </div>
    </section>
  );
}
