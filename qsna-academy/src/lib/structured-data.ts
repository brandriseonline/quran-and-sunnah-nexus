import type { Locale } from "@/i18n/config";
import { getDictionaryByLocale } from "@/i18n/dictionaries";
import { siteConfig } from "@/data/site-config";
import type { Article, Course, CourseDetail, Faq } from "@/types";
import { localizedUrl } from "@/lib/site-url";

type BreadcrumbItem = { name: string; path?: string };

function orgId(base: string) {
  return `${base}/#organization`;
}

function websiteId(base: string) {
  return `${base}/#website`;
}

function makeOrganization(base: string, locale: Locale) {
  const t = getDictionaryByLocale(locale) as Record<string, unknown>;
  const description =
    typeof t["metadata.description"] === "string"
      ? (t["metadata.description"] as string)
      : siteConfig.description;
  const socials = siteConfig.socials
    .map((social) => social.url)
    .filter((url): url is string => Boolean(url));

  return {
    "@type": "EducationalOrganization",
    "@id": orgId(base),
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: `${base}/${locale}`,
    description,
    email: siteConfig.contact.email,
    areaServed: "Worldwide",
    ...(socials.length ? { sameAs: socials } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${siteConfig.whatsapp.number}`,
      contactType: "admissions",
      availableLanguage: ["English", "Urdu", "Arabic"],
    },
  };
}

export function globalSchemas(locale: Locale): Record<string, unknown>[] {
  const base = localizedUrl(locale);
  if (!base) return [];
  const organization = makeOrganization(base, locale);
  return [
    organization,
    {
      "@type": "WebSite",
      "@id": websiteId(base),
      url: `${base}/`,
      name: siteConfig.name,
      inLanguage: locale,
      publisher: { "@id": orgId(base) },
    },
  ];
}

export function pageSchema(
  locale: Locale,
  path: string,
  title: string,
  description: string
): Record<string, unknown>[] {
  const canonical = localizedUrl(locale, path);
  const rootUrl = localizedUrl(locale);
  if (!canonical || !rootUrl) return [];

  return [
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: locale,
      isPartOf: { "@id": websiteId(rootUrl) },
      about: { "@id": orgId(rootUrl) },
    },
  ];
}

export function breadcrumbSchema(
  locale: Locale,
  path: string,
  trail: BreadcrumbItem[]
): Record<string, unknown> | null {
  const rootUrl = localizedUrl(locale);
  if (!rootUrl || path === "/" || trail.length === 0) return null;

  const items: Record<string, unknown>[] = [
    {
      "@type": "ListItem",
      position: 1,
      name:
        locale === "ur" ? "صفحۂ اول" : locale === "ar" ? "الرئيسية" : "Home",
      item: `${rootUrl}/`,
    },
  ];

  for (const [index, entry] of trail.entries()) {
    const entryUrl = entry.path ? localizedUrl(locale, entry.path) : undefined;
    items.push({
      "@type": "ListItem",
      position: index + 2,
      name: entry.name,
      ...(entryUrl ? { item: entryUrl } : {}),
    });
  }

  return {
    "@type": "BreadcrumbList",
    "@id": `${localizedUrl(locale, path)}#breadcrumb`,
    itemListElement: items,
  };
}

export function faqPageSchema(items: Pick<Faq, "question" | "answer">[]): Record<string, unknown> | null {
  if (!items.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function courseSchema(
  course: Course,
  detail: CourseDetail | undefined,
  locale: Locale
): Record<string, unknown> | null {
  const url = localizedUrl(locale, `/courses/${course.slug}`);
  const rootUrl = localizedUrl(locale);
  if (!url || !rootUrl) return null;

  return {
    "@type": "Course",
    "@id": `${url}#course`,
    url,
    name: course.title,
    description: detail?.description ?? course.summary,
    inLanguage: locale === "en" ? "en" : locale === "ur" ? "ur" : "ar",
    provider: { "@id": orgId(rootUrl) },
  };
}

export function articleSchema(
  article: Article,
  locale: Locale
): Record<string, unknown> | null {
  const url = localizedUrl(locale, `/blog/${article.slug}`);
  const rootUrl = localizedUrl(locale);
  const image = localizedUrl(locale, article.image);
  if (!url || !rootUrl) return null;

  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    inLanguage: locale,
    author: { "@id": orgId(rootUrl) },
    publisher: { "@id": orgId(rootUrl) },
    ...(image ? { image } : {}),
  };
}
