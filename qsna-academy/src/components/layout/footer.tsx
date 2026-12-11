import Link from "next/link";
import { Camera, UsersRound, Play, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { whatsappUrl } from "@/lib/whatsapp";

const socialIcons = {
  Instagram: Camera,
  TikTok: MessageCircle,
  Facebook: UsersRound,
  YouTube: Play,
};

const exploreLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/global-classes", label: "Global classes" },
  { href: "/explore-islam", label: "Explore Islam" },
  { href: "/learning-paths", label: "Learning paths" },
  { href: "/teachers", label: "Teachers" },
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
          <div className="mt-5 flex flex-wrap gap-2">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.name];
              if (!social.url) {
                return (
                  <span
                    key={social.name}
                    title={`${social.name} URL pending`}
                    className="inline-flex size-9 items-center justify-center rounded-lg border border-white/20 text-white/40"
                  >
                    <Icon className="size-4" aria-hidden="true" />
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
                  aria-label={social.name}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-white/20 hover:bg-white/10"
                >
                  <Icon className="size-4" aria-hidden="true" />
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
