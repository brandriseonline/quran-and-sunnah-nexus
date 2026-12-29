import { locale } from "next/root-params";
import { dictionaries } from "@/i18n/dictionaries";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { createTranslator, getValue, type Dictionary, type TranslateFn } from "@/i18n/translate";

export async function getCurrentLocale(): Promise<Locale> {
  const current = await locale();
  return isLocale(current) ? current : defaultLocale;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getCurrentLocale()];
}

export async function getT(): Promise<TranslateFn> {
  return createTranslator(await getDictionary());
}

export async function getLocalizedValue<T = unknown>(key: string): Promise<T | undefined> {
  return getValue<T>(await getDictionary(), key);
}
