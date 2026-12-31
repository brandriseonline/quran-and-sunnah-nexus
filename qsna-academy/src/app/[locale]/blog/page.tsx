import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { getArticles } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Blog",
  "Practical articles on Quran reading, Tajweed, Arabic and building a consistent Islamic learning routine.",
  "/blog"
);
};

export default async function BlogPage() {
  const locale = await getCurrentLocale();
  const articles = await getArticles(locale);

  return (
    <>
      <PageHero
        eyebrow="Articles"
        title="Blog and resources"
        description="Practical guides on Quran reading, Tajweed, Arabic and building a steady learning routine."
      />
      <section className="container-qsna py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="surface group flex h-full flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2"
              aria-label={`Read ${article.title}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-emerald/10">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{article.category}</Badge>
                </div>
                <h2 className="mt-4 font-heading text-xl font-semibold">{article.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand-emerald">
                  Read article
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <PageStructuredData
        path="/blog"
        title="Blog"
        description="Practical articles on Quran reading, Tajweed, Arabic and building a consistent Islamic learning routine."
        trail={[{ name: "Blog" }]}
      />
    </>
  );
}
