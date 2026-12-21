import Link from "next/link";
import { Camera, Music2, Play, UsersRound, X as XIcon } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { whatsappUrl } from "@/lib/whatsapp";

const socialIcons = {
  Instagram: Camera,
  TikTok: Music2,
  Facebook: UsersRound,
  YouTube: Play,
  X: XIcon,
};

const activeSocialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10 text-brand-gold transition duration-200 hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-charcoal hover:shadow-lg hover:shadow-brand-gold/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/70";

const pendingSocialClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/30";

const exploreLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/global-classes", label: "Global classes" },
  { href: "/explore-islam", label: "Explore Islam" },
  { href: "/learning-paths", label: "Learning paths" },
  { href: "/teachers", label: "Our Faculty" },
  { href: "/pricing", label: "Pricing" },
];

const academyLinks = [
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/student-resources", label: "Student resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer data-reveal="fade" className="mt-20 border-t border-border bg-brand-charcoal text-white/80">
      <div className="container-qsna grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-brand-gold text-xs font-bold text-brand-charcoal">
              QSNA
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{siteConfig.name}</p>
              <p className="text-xs text-white/60">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-6">
            Online Quran, Arabic and Islamic studies with qualified teachers, structured courses
            and personal one-to-one learning.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link className="hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Academy</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {academyLinks.map((link) => (
              <li key={link.href}>
                <Link className="hover:text-white" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">Connect</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a className="hover:text-white" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp: {siteConfig.whatsapp.displayNumber}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </li>
            <li>{siteConfig.contact.location}</li>
          </ul>
          <p className="mt-6 text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">Follow QSNA</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.name];
              if (!social.url) {
                return (
                  <span
                    key={social.name}
                    title={`${social.name} URL pending`}
                    className={pendingSocialClass}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    <span className="sr-only">{social.name} URL pending</span>
                  </span>
                );
              }
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (opens in a new tab)`}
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
          <p>© 2026 Quran &amp; Sunnah Nexus Academy. Review build.</p>
          <div className="flex gap-4">
            <Link className="hover:text-white" href="/privacy-policy">
              Privacy policy
            </Link>
            <Link className="hover:text-white" href="/terms">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
