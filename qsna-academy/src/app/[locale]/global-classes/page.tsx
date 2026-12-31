import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight, Globe2 } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getGlobalRegions } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Global Classes",
  "Explore the regions where QSNA online classes are scheduled.",
  "/global-classes"
);
};

export default async function GlobalClassesPage() {
  const locale = await getCurrentLocale();
  const regions = await getGlobalRegions(locale);

  return (
    <>
      <PageHero
        eyebrow="Global Classes"
        title="Online learning, planned around your region"
        description="Explore the countries and regions we serve for scheduling guidance."
      >
        <Button asChild size="lg" className="bg-brand-gold text-brand-ivory hover:bg-brand-gold/90">
          <Link href="/free-trial">
            Book a free trial <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="container-qsna py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region) => (
            <Card key={region.slug} className="surface flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                  <Globe2 className="size-5" aria-hidden="true" />
                </span>
              </div>
              <h2 className="mt-5 font-heading text-xl font-semibold text-foreground">{region.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{region.summary}</p>
              <Button variant="link" asChild className="mt-5 justify-start px-0 text-brand-emerald">
                <Link href={`/global-classes/${region.slug}`}>
                  View region <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>
      <PageStructuredData
        path="/global-classes"
        title="Global Classes"
        description="Explore the regions where QSNA online classes are scheduled."
        trail={[{ name: "Global Classes" }]}
      />
    </>
  );
}
