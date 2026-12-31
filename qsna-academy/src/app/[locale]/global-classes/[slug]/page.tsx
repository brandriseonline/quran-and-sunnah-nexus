import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3, Video } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { getGlobalRegionBySlug, getGlobalRegions } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { whatsappUrl } from "@/lib/whatsapp";

type GlobalRegionPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const regions = await getGlobalRegions("en");
  return regions.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({ params }: GlobalRegionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const region = await getGlobalRegionBySlug(slug, locale);

  if (!region) {
    return await pageMetadata("Region not found", "The requested QSNA global class region was not found.", `/global-classes/${slug}`, {
      noIndex: true,
    });
  }

  return await pageMetadata(
    `${region.name} Online Quran Classes`,
    `Scheduling guidance for learners based in ${region.name}.`,
    `/global-classes/${region.slug}`
  );
}

export default async function GlobalRegionPage({ params }: GlobalRegionPageProps) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const region = await getGlobalRegionBySlug(slug, locale);

  if (!region) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow="Global Classes"
        title={`Online Quran & Sunnah learning for ${region.name}`}
        description={region.summary}
      >
        <Button asChild size="lg" className="bg-brand-gold text-brand-ivory hover:bg-brand-gold/90">
          <Link href="/free-trial">
            Book a free trial <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <section className="container-qsna py-16">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Card className="surface p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Regional guidance</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold text-foreground">How classes would be arranged</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {region.schedulingNote} The trial form collects a preferred class time so a suitable schedule can be discussed
              during the complimentary session.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex gap-3">
                <Video className="mt-0.5 size-5 shrink-0 text-brand-emerald" aria-hidden="true" />
                <span className="text-sm leading-6 text-muted-foreground">Live online sessions in a calm one-to-one setting.</span>
              </li>
              <li className="flex gap-3">
                <Clock3 className="mt-0.5 size-5 shrink-0 text-brand-emerald" aria-hidden="true" />
                <span className="text-sm leading-6 text-muted-foreground">Timing discussed with the learner or parent or guardian.</span>
              </li>
              <li className="flex gap-3">
                <WhatsAppIcon className="mt-0.5 size-5 shrink-0 text-brand-emerald" aria-hidden="true" />
                <span className="text-sm leading-6 text-muted-foreground">WhatsApp available for enquiries before booking.</span>
              </li>
            </ul>
          </Card>

          <Card className="surface p-8">
            <h2 className="font-heading text-2xl font-semibold text-foreground">Next step</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Try the redesigned free-trial form, or open WhatsApp to ask a question before completing it.
            </p>
            <div className="mt-7 space-y-3">
              <Button asChild className="w-full bg-brand-gold text-brand-ivory hover:bg-brand-gold/90">
                <Link href="/free-trial">
                  Open the trial form <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-4" aria-hidden="true" /> Ask on WhatsApp
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </section>
      <PageStructuredData
        path={`/global-classes/${region.slug}`}
        title={`${region.name} Online Quran Classes`}
        description={`Scheduling guidance for learners based in ${region.name}.`}
        trail={[{ name: "Global Classes", path: "/global-classes" }, { name: region.name }]}
      />
    </>
  );
}
