import type { Dictionary } from "@/i18n/translate";
import type { Locale } from "@/i18n/config";
import { ar } from "@/i18n/dictionaries/ar";
import { en } from "@/i18n/dictionaries/en";
import { ur } from "@/i18n/dictionaries/ur";

export const dictionaries: Record<Locale, Dictionary> = { en, ur, ar };

export function getDictionaryByLocale(locale: Locale): Dictionary {
  return dictionaries[locale];
}
