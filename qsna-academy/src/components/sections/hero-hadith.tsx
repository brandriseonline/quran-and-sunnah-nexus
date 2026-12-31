import type { SacredText } from "@/types";
import { SacredMarquee } from "@/components/sections/sacred-marquee";
import { getCurrentLocale } from "@/i18n/server";
import { getDictionaryByLocale } from "@/i18n/dictionaries";

type HeroHadithProps = {
  hadith: SacredText;
  compact?: boolean;
  bare?: boolean;
};

export async function HeroHadith({ hadith, compact = false, bare = false }: HeroHadithProps) {
  const locale = await getCurrentLocale();
  const dictionary = getDictionaryByLocale(locale) as Record<string, unknown>;
  const dictionaryEntry = dictionary[hadith.english];
  const translation =
    typeof dictionaryEntry === "string" ? dictionaryEntry : hadith.english;
  const translationLang = typeof dictionaryEntry === "string" ? locale : "en";
  if (bare) {
    return <SacredMarquee hadith={hadith} size={compact ? "compact" : "default"} align="right" />;
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/15 bg-black/15 backdrop-blur-sm ${
        compact ? "px-4 py-4 sm:px-6 sm:py-5" : "px-5 py-8 sm:px-10 sm:py-10"
      }`}
    >
      <p
        dir="rtl"
        lang="ar"
        className={`text-center font-arabic text-white/75 ${
          compact ? "text-[11px] sm:text-xs" : "text-base sm:text-lg"
        }`}
      >
        {hadith.narration}
      </p>
      <SacredMarquee
        hadith={hadith}
        size={compact ? "compact" : "default"}
        className={compact ? "mt-2" : "mt-5"}
      />
      <p
        lang={translationLang}
        className={`mx-auto text-center text-white/90 ${
          compact
            ? "mt-2 max-w-3xl text-xs leading-5 sm:text-sm"
            : "mt-6 max-w-4xl text-base leading-8 sm:text-lg"
        }`}
      >
        {translation}
      </p>
      <p
        className={`text-center font-medium tracking-wide text-brand-gold-light ${
          compact ? "mt-2 text-[10px] sm:text-[11px]" : "mt-5 text-sm"
        }`}
      >
        {hadith.references.join(" · ")}
      </p>
    </div>
  );
}
