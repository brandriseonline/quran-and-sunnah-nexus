import type { GlobalRegion } from "@/types";
import type { Locale } from "@/i18n/config";

const regionMeta: Record<string, { slug: string; isDemo: boolean }> = {
  usa: { slug: "usa", isDemo: true },
  uk: { slug: "uk", isDemo: true },
  canada: { slug: "canada", isDemo: true },
  australia: { slug: "australia", isDemo: true },
  europe: { slug: "europe", isDemo: true },
  gulf: { slug: "gulf", isDemo: true },
  ireland: { slug: "ireland", isDemo: true },
  "new-zealand": { slug: "new-zealand", isDemo: true },
  singapore: { slug: "singapore", isDemo: true },
  "south-africa": { slug: "south-africa", isDemo: true },
};

const names: Record<Locale, Record<string, string>> = {
  en: { usa: "USA", uk: "UK", canada: "Canada", australia: "Australia", europe: "Europe", gulf: "Gulf", ireland: "Ireland", "new-zealand": "New Zealand", singapore: "Singapore", "south-africa": "South Africa" },
  ur: { usa: "امریکہ", uk: "برطانیہ", canada: "کینیڈا", australia: "آسٹریلیا", europe: "یورپ", gulf: "خلیجی ممالک", ireland: "آئرلینڈ", "new-zealand": "نیوزی لینڈ", singapore: "سنگاپور", "south-africa": "جنوبی افریقہ" },
  ar: { usa: "الولايات المتحدة", uk: "المملكة المتحدة", canada: "كندا", australia: "أستراليا", europe: "أوروبا", gulf: "الخليج", ireland: "أيرلندا", "new-zealand": "نيوزيلندا", singapore: "سنغافورة", "south-africa": "جنوب أفريقيا" },
};

const summaries: Record<Locale, Record<string, string>> = {
  en: {
    usa: "Online learning for learners based in the United States.",
    uk: "Online learning for learners based in the United Kingdom.",
    canada: "Online learning for learners across Canadian provinces.",
    australia: "Online learning for learners across Australia.",
    europe: "Online learning for learners across European countries and regions.",
    gulf: "Online learning for learners across the Arabian Gulf region.",
    ireland: "Online learning for learners based in Ireland.",
    "new-zealand": "Online learning for learners based in New Zealand.",
    singapore: "Online learning for learners based in Singapore.",
    "south-africa": "Online learning for learners based in South Africa.",
  },
  ur: {
    usa: "ریاستہائے متحدہ میں مقیم طلبہ کے لیے آن لائن تعلیم۔",
    uk: "برطانیہ میں مقیم طلبہ کے لیے آن لائن تعلیم۔",
    canada: "کینیڈا کے مختلف صوبوں کے طلبہ کے لیے آن لائن تعلیم۔",
    australia: "آسٹریلیا بھر کے طلبہ کے لیے آن لائن تعلیم۔",
    europe: "یورپ کے مختلف ممالک اور علاقوں کے طلبہ کے لیے آن لائن تعلیم۔",
    gulf: "عرب خلیجی خطے کے طلبہ کے لیے آن لائن تعلیم۔",
    ireland: "آئرلینڈ میں مقیم طلبہ کے لیے آن لائن تعلیم۔",
    "new-zealand": "نیوزی لینڈ میں مقیم طلبہ کے لیے آن لائن تعلیم۔",
    singapore: "سنگاپور میں مقیم طلبہ کے لیے آن لائن تعلیم۔",
    "south-africa": "جنوبی افریقہ میں مقیم طلبہ کے لیے آن لائن تعلیم۔",
  },
  ar: {
    usa: "تعليم عبر الإنترنت للمتعلمين المقيمين في الولايات المتحدة.",
    uk: "تعليم عبر الإنترنت للمتعلمين المقيمين في المملكة المتحدة.",
    canada: "تعليم عبر الإنترنت للمتعلمين في مختلف مقاطعات كندا.",
    australia: "تعليم عبر الإنترنت للمتعلمين في أنحاء أستراليا.",
    europe: "تعليم عبر الإنترنت للمتعلمين في دول ومناطق أوروبا.",
    gulf: "تعليم عبر الإنترنت للمتعلمين في منطقة الخليج العربي.",
    ireland: "تعليم عبر الإنترنت للمتعلمين المقيمين في أيرلندا.",
    "new-zealand": "تعليم عبر الإنترنت للمتعلمين المقيمين في نيوزيلندا.",
    singapore: "تعليم عبر الإنترنت للمتعلمين المقيمين في سنغافورة.",
    "south-africa": "تعليم عبر الإنترنت للمتعلمين المقيمين في جنوب أفريقيا.",
  },
};

const scheduling: Record<Locale, Record<string, string>> = {
  en: {
    usa: "Sessions would be planned around your local US time zone.",
    uk: "Sessions would be planned around UK time, including daylight saving changes.",
    canada: "Sessions would be planned around your local Canadian time zone.",
    australia: "Sessions would be planned around your local Australian time zone.",
    europe: "Sessions would be planned around your local European time zone.",
    gulf: "Sessions would be planned around your local Gulf time zone.",
    ireland: "Sessions would be planned around Irish local time.",
    "new-zealand": "Sessions would be planned around New Zealand local time.",
    singapore: "Sessions would be planned around Singapore time.",
    "south-africa": "Sessions would be planned around South African local time.",
  },
  ur: {
    usa: "کلاسوں کا وقت آپ کے مقامی امریکی ٹائم زون کے مطابق رکھا جائے گا۔",
    uk: "کلاسوں کا وقت برطانیہ کے مقامی وقت، بشمول ڈے لائٹ سیونگ تبدیلیوں، کے مطابق رکھا جائے گا۔",
    canada: "کلاسوں کا وقت آپ کے مقامی کینیڈین ٹائم زون کے مطابق رکھا جائے گا۔",
    australia: "کلاسوں کا وقت آپ کے مقامی آسٹریلوی ٹائم زون کے مطابق رکھا جائے گا۔",
    europe: "کلاسوں کا وقت آپ کے مقامی یورپی ٹائم زون کے مطابق رکھا جائے گا۔",
    gulf: "کلاسوں کا وقت آپ کے مقامی خلیجی ٹائم زون کے مطابق رکھا جائے گا۔",
    ireland: "کلاسوں کا وقت آئرلینڈ کے مقامی وقت کے مطابق رکھا جائے گا۔",
    "new-zealand": "کلاسوں کا وقت نیوزی لینڈ کے مقامی وقت کے مطابق رکھا جائے گا۔",
    singapore: "کلاسوں کا وقت سنگاپور کے مقامی وقت کے مطابق رکھا جائے گا۔",
    "south-africa": "کلاسوں کا وقت جنوبی افریقہ کے مقامی وقت کے مطابق رکھا جائے گا۔",
  },
  ar: {
    usa: "سيتم ترتيب الحصص بما يناسب منطقتك الزمنية المحلية في الولايات المتحدة.",
    uk: "سيتم ترتيب الحصص حسب التوقيت المحلي في المملكة المتحدة، بما في ذلك تغييرات التوقيت الصيفي.",
    canada: "سيتم ترتيب الحصص بما يناسب منطقتك الزمنية المحلية في كندا.",
    australia: "سيتم ترتيب الحصص بما يناسب منطقتك الزمنية المحلية في أستراليا.",
    europe: "سيتم ترتيب الحصص بما يناسب منطقتك الزمنية المحلية في أوروبا.",
    gulf: "سيتم ترتيب الحصص بما يناسب منطقتك الزمنية المحلية في الخليج.",
    ireland: "سيتم ترتيب الحصص حسب التوقيت المحلي في أيرلندا.",
    "new-zealand": "سيتم ترتيب الحصص حسب التوقيت المحلي في نيوزيلندا.",
    singapore: "سيتم ترتيب الحصص حسب توقيت سنغافورة المحلي.",
    "south-africa": "سيتم ترتيب الحصص حسب التوقيت المحلي في جنوب أفريقيا.",
  },
};

export function getGlobalRegions(locale: Locale): GlobalRegion[] {
  return Object.keys(regionMeta).map((slug) => ({
    slug,
    isDemo: regionMeta[slug].isDemo,
    name: names[locale][slug],
    summary: summaries[locale][slug],
    schedulingNote: scheduling[locale][slug],
  }));
}

export function getGlobalRegion(locale: Locale, slug: string): GlobalRegion | undefined {
  return getGlobalRegions(locale).find((region) => region.slug === slug);
}

// Backward-compatible English export for existing imports during migration.
export const globalRegions: GlobalRegion[] = getGlobalRegions("en");
