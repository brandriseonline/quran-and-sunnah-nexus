import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getArticleBySlug, getArticles } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/structured-data";
import { PageStructuredData } from "@/components/seo/page-structured-data";

type ArticleDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = await getArticles("en");
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticleDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const article = await getArticleBySlug(slug, locale);
  if (!article)
    return await pageMetadata("Article not found", "The requested article could not be found.", `/blog/${slug}`, {
      noIndex: true,
    });
  return await pageMetadata(article.title, article.excerpt, `/blog/${slug}`, { ogType: "article" });
}

export default async function ArticleDetailPage({ params }: ArticleDetailProps) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const article = await getArticleBySlug(slug, locale);
  if (!article) notFound();

  return (
    <>
      <PageHero eyebrow={article.category} title={article.title} description={article.excerpt}>
        <Link href="/blog" className={buttonVariants({ variant: "outline", size: "lg" })}>
          <ArrowLeft className="size-4" aria-hidden="true" /> All articles
        </Link>
      </PageHero>

      <article className="container-qsna py-10">
        <div data-reveal="zoom" className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl border border-border bg-brand-emerald/10">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 900px"
          />
        </div>
        <div data-reveal="fade" className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{article.category}</Badge>
            <span className="text-xs text-muted-foreground">
              Published <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            </span>
          </div>
          <div className="mt-8 space-y-6 text-sm leading-8 text-muted-foreground sm:text-base">
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      <PageStructuredData
        path={`/blog/${article.slug}`}
        title={article.title}
        description={article.excerpt}
        trail={[{ name: "Blog", path: "/blog" }, { name: article.title }]}
        extras={[articleSchema(article, locale)].filter(
          (schema): schema is Record<string, unknown> => Boolean(schema)
        )}
      />
    </>
  );
}
