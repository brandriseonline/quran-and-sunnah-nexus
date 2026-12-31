import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { getCurrentLocale } from "@/i18n/server";
import { siteConfig } from "@/data/site-config";
import { defaultUrl, isProductionSite, localizedUrl } from "@/lib/site-url";

type PageMetadataOptions = {
  locale?: Locale;
  keywords?: string | string[];
  ogType?: "website" | "article";
  noIndex?: boolean;
};

function translateLocalized(locale: Locale, value: string): string {
  const dictionary = dictionaries[locale] as Record<string, unknown>;
  const entry = dictionary[value];
  return typeof entry === "string" ? entry : value;
}

export async function pageMetadata(
  title: string,
  description: string,
  path = "/",
  options: PageMetadataOptions = {}
): Promise<Metadata> {
  const l = options.locale ?? (await getCurrentLocale());
  const localizedTitle = translateLocalized(l, title);
  const localizedDescription = translateLocalized(l, description);
  const fullTitleKey = `${title} | ${siteConfig.shortName}`;
  const localizedOpenGraphTitle =
    translateLocalized(l, fullTitleKey) !== fullTitleKey
      ? translateLocalized(l, fullTitleKey)
      : `${localizedTitle} | ${siteConfig.shortName}`;

  const canonical = localizedUrl(l, path);
  const localeRoot = localizedUrl(l);
  const ogImage = localeRoot ? `${localeRoot}/opengraph-image` : null;
  const twitterImage = localeRoot ? `${localeRoot}/twitter-image` : null;
  const languageAlternates: Record<string, string> = {};
  for (const locale of locales) {
    const alternate = localizedUrl(locale, path);
    if (alternate) languageAlternates[locale] = alternate;
  }
  const xDefault = defaultUrl(path);
  if (xDefault) languageAlternates["x-default"] = xDefault;

  const indexable = isProductionSite() && !options.noIndex;

  const keywords = options.keywords
    ? (Array.isArray(options.keywords) ? options.keywords : [options.keywords]).map((keyword) =>
        translateLocalized(l, keyword)
      )
    : undefined;

  return {
    title: localizedTitle,
    description: localizedDescription,
    ...(keywords ? { keywords } : {}),
    ...(canonical
      ? {
          alternates: {
            canonical,
            ...(Object.keys(languageAlternates).length === locales.length + 1
              ? { languages: languageAlternates }
              : {}),
          },
        }
      : {}),
    openGraph: {
      title: localizedOpenGraphTitle,
      description: localizedDescription,
      siteName: siteConfig.name,
      type: options.ogType ?? "website",
      locale: l === "en" ? "en_US" : l === "ur" ? "ur_PK" : "ar_SA",
      ...(canonical ? { url: canonical } : {}),
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: localizedOpenGraphTitle,
      description: localizedDescription,
      ...(twitterImage ? { images: [twitterImage] } : {}),
    },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
