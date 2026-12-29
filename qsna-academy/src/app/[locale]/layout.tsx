import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { I18nProvider } from "@/i18n/client";
import { DomTranslator } from "@/i18n/dom-translator";
import { defaultLocale, isLocale, localeDirections, locales } from "@/i18n/config";
import { getDictionaryByLocale } from "@/i18n/dictionaries";
import { createTranslator } from "@/i18n/translate";
import { siteConfig } from "@/data/site-config";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = isLocale(locale) ? locale : defaultLocale;
  const t = createTranslator(getDictionaryByLocale(activeLocale));

  return {
    title: {
      default: t("metadata.defaultTitle"),
      template: t("metadata.titleTemplate"),
    },
    description: t("metadata.description"),
    applicationName: siteConfig.name,
    openGraph: {
      title: siteConfig.name,
      description: t("metadata.description"),
      siteName: siteConfig.name,
      type: "website",
      locale: activeLocale === "en" ? "en_US" : activeLocale === "ur" ? "ur_PK" : "ar_SA",
    },
    robots: { index: false, follow: false },
  };
}

export default async function RootLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionaryByLocale(locale);
  const t = createTranslator(dictionary);

  return (
    <html lang={locale} dir={localeDirections[locale]} data-locale={locale} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("motion-ready")}}catch(e){}})();',
          }}
        />
        <I18nProvider locale={locale} dictionary={dictionary}>
          <DomTranslator />
          <a href="#main-content" className="skip-link">
            {t("skip.mainContent")}
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <MotionProvider />
        </I18nProvider>
      </body>
    </html>
  );
}
