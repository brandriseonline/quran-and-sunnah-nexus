import type { SacredText } from "@/types";
import { SacredMarquee } from "@/components/sections/sacred-marquee";

type HeroHadithProps = {
  hadith: SacredText;
  compact?: boolean;
  bare?: boolean;
};

export function HeroHadith({ hadith, compact = false, bare = false }: HeroHadithProps) {
  if (bare) {
    return <SacredMarquee hadith={hadith} size={compact ? "compact" : "default"} align="right" />;
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/15 bg-black/15 backdrop-blur-sm ${
        compact ? "px-5 py-5 sm:px-8 sm:py-6" : "px-5 py-8 sm:px-10 sm:py-10"
      }`}
    >
      <p
        dir="rtl"
        lang="ar"
        className={`text-center font-arabic text-white/75 ${
          compact ? "text-xs sm:text-sm" : "text-base sm:text-lg"
        }`}
      >
        {hadith.narration}
      </p>
      <SacredMarquee
        hadith={hadith}
        size={compact ? "compact" : "default"}
        className={compact ? "mt-3" : "mt-5"}
      />
      <p
        lang="en"
        className={`mx-auto text-center text-white/90 ${
          compact
            ? "mt-3 max-w-3xl text-sm leading-6 sm:text-base"
            : "mt-6 max-w-4xl text-base leading-8 sm:text-lg"
        }`}
      >
        {hadith.english}
      </p>
      <p
        className={`text-center font-medium tracking-wide text-brand-gold ${
          compact ? "mt-3 text-[11px]" : "mt-5 text-sm"
        }`}
      >
        {hadith.references.join(" · ")}
      </p>
    </div>
  );
}
