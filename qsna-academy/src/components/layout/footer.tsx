import { Camera, Music2, Play, UsersRound, X as XIcon } from "lucide-react";
import { LocaleLink } from "@/components/i18n/locale-link";
import { siteConfig } from "@/data/site-config";
import { getT } from "@/i18n/server";
import { whatsappUrl } from "@/lib/whatsapp";

const socialIcons = {
  Instagram: Camera,
  TikTok: Music2,
  Facebook: UsersRound,
  YouTube: Play,
  X: XIcon,
};

const activeSocialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-brand-gold-light/30 bg-brand-gold-light/10 text-brand-gold-light transition duration-200 hover:-translate-y-0.5 hover:border-brand-gold-light hover:bg-brand-gold-light hover:text-brand-charcoal hover:shadow-lg hover:shadow-brand-gold-light/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-light/70";

const pendingSocialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/60";

const exploreLinks = [
  { href: "/courses", labelKey: "nav.courses" },
  { href: "/global-classes", labelKey: "nav.globalClasses" },
  { href: "/explore-islam", labelKey: "nav.courses.explore" },
  { href: "/learning-paths", labelKey: "nav.courses.paths" },
  { href: "/teachers", labelKey: "nav.about.faculty" },
  { href: "/pricing", labelKey: "nav.pricing" },
];

const academyLinks = [
  { href: "/about", labelKey: "nav.about.us" },
  { href: "/how-it-works", labelKey: "nav.about.how" },
  { href: "/testimonials", labelKey: "nav.about.reviews" },
  { href: "/blog", labelKey: "nav.resources.blog" },
  { href: "/student-resources", labelKey: "nav.resources.student" },
  { href: "/faq", labelKey: "nav.resources.faq" },
  { href: "/contact", labelKey: "nav.contact" },
];

export async function Footer() {
  const t = await getT();
  return (
    <footer data-reveal="fade" className="mt-20 border-t border-border bg-brand-charcoal text-white/80">
      <div className="container-qsna grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-gold-light text-xs font-bold text-brand-charcoal">
              QSNA
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{siteConfig.name}</p>
              <p className="text-xs text-white/60">{t("footer.tagline")}</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-6">
            {t("footer.description")}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{t("footer.explore")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <LocaleLink className="hover:text-white" href={link.href}>
                  {t(link.labelKey)}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{t("footer.academy")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {academyLinks.map((link) => (
              <li key={link.href}>
                <LocaleLink className="hover:text-white" href={link.href}>
                  {t(link.labelKey)}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{t("footer.connect")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a className="hover:text-white" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                {t("footer.whatsapp", { number: siteConfig.whatsapp.displayNumber })}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </li>
            <li>{t(siteConfig.contact.location)}</li>
          </ul>
          <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-white/60 uppercase">{t("footer.follow")}</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.name];
              if (!social.url) {
                return (
                  <span
                    key={social.name}
                    title={t("footer.socialPending", { name: social.name })}
                    className={pendingSocialClass}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="sr-only">{t("footer.socialPending", { name: social.name })}</span>
                  </span>
                );
              }
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("footer.socialOpens", { name: social.name })}
                  className={activeSocialClass}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-qsna flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.copyright")}</p>
          <div className="flex gap-4">
            <LocaleLink className="hover:text-white" href="/privacy-policy">
              {t("footer.privacy")}
            </LocaleLink>
            <LocaleLink className="hover:text-white" href="/terms">
              {t("footer.terms")}
            </LocaleLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
