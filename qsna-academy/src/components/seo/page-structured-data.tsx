import { getCurrentLocale } from "@/i18n/server";
import { getDictionaryByLocale } from "@/i18n/dictionaries";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbSchema, pageSchema } from "@/lib/structured-data";

type TrailItem = { name: string; path?: string };

export async function PageStructuredData({
  path,
  title,
  description,
  trail = [],
  extras = [],
}: {
  path: string;
  title: string;
  description: string;
  trail?: TrailItem[];
  extras?: Record<string, unknown>[];
}) {
  const locale = await getCurrentLocale();
  const dictionary = getDictionaryByLocale(locale) as Record<string, unknown>;
  const translate = (value: string) => {
    const entry = dictionary[value];
    return typeof entry === "string" ? entry : value;
  };

  const localizedTitle = translate(title);
  const localizedDescription = translate(description);
  const breadcrumb = breadcrumbSchema(
    locale,
    path,
    trail.map((item) => ({ ...item, name: translate(item.name) }))
  );
  const schemas = [
    ...pageSchema(locale, path, localizedTitle, localizedDescription),
    ...(breadcrumb ? [breadcrumb] : []),
    ...extras,
  ];

  return <StructuredData data={schemas} />;
}
