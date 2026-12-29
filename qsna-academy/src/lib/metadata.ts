import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { getCurrentLocale } from "@/i18n/server";
import { siteConfig } from "@/data/site-config";

export async function pageMetadata(
  title: string,
  description: string,
  locale?: Locale,
  path = "/"
): Promise<Metadata> {
  const l = locale ?? (await getCurrentLocale());
  const dictionary = dictionaries[l] as Record<string, unknown>;
  const translate = (value: string) =>
    typeof dictionary[value] === "string" ? (dictionary[value] as string) : value;
  const fullTitleKey = `${title} | ${siteConfig.shortName}`;
  const localizedTitle = translate(title);
  const localizedOpenGraphTitle =
    typeof dictionary[fullTitleKey] === "string"
      ? (dictionary[fullTitleKey] as string)
      : `${localizedTitle} | ${siteConfig.shortName}`;
  const localizedDescription = translate(description);
  const localizedPath = path === "/" ? `/${l}` : `/${l}${path}`;
  return {
    title: localizedTitle,
    description: localizedDescription,
    alternates: {
      canonical: localizedPath,
      languages: {
        en: path === "/" ? "/en" : `/en${path}`,
        ur: path === "/" ? "/ur" : `/ur${path}`,
        ar: path === "/" ? "/ar" : `/ar${path}`,
      },
    },
    openGraph: {
      title: localizedOpenGraphTitle,
      description: localizedDescription,
      siteName: siteConfig.name,
      type: "website",
      locale: l === "en" ? "en_US" : l === "ur" ? "ur_PK" : "ar_SA",
      url: localizedPath,
    },
    robots: { index: false, follow: false },
  };
}
