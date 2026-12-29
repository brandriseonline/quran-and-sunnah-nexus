"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Compass,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Info,
  Library,
  ListChecks,
  Mail,
  Menu,
  Newspaper,
  Phone,
  Star,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LocaleLink } from "@/components/i18n/locale-link";
import { useI18n } from "@/i18n/client";
import { directNavLinks, navGroups, trialNavLink } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

const navItemIcons: Record<string, LucideIcon> = {
  "/courses": BookOpen,
  "/learning-paths": GitBranch,
  "/explore-islam": Compass,
  "/about": Info,
  "/teachers": GraduationCap,
  "/how-it-works": ListChecks,
  "/testimonials": Star,
  "/blog": Newspaper,
  "/student-resources": Library,
  "/faq": HelpCircle,
};

const navLabelKeys: Record<string, string> = {
  Courses: "nav.courses",
  "Global Classes": "nav.globalClasses",
  About: "nav.about",
  Resources: "nav.resources",
  Pricing: "nav.pricing",
  Contact: "nav.contact",
  "Book Free Trial": "nav.bookFreeTrial",
  "All Courses": "nav.courses.all",
  "Learning Paths": "nav.courses.paths",
  "Explore Islam": "nav.courses.explore",
  "About Us": "nav.about.us",
  "Our Faculty": "nav.about.faculty",
  "How It Works": "nav.about.how",
  "Student Reviews": "nav.about.reviews",
  "Blog & Articles": "nav.resources.blog",
  "Student Resources": "nav.resources.student",
  FAQ: "nav.resources.faq",
};

const navDescKeys: Record<string, string> = {
  "Browse the full course catalogue.": "nav.courses.allDesc",
  "See structured study routes.": "nav.courses.pathsDesc",
  "A welcoming route for new learners.": "nav.courses.exploreDesc",
  "Mission, approach and values.": "nav.about.usDesc",
  "Learn about our qualified teaching faculty.": "nav.about.facultyDesc",
  "The learner journey.": "nav.about.howDesc",
  "What students say.": "nav.about.reviewsDesc",
  "Articles and resources.": "nav.resources.blogDesc",
  "Helpful links for learners.": "nav.resources.studentDesc",
  "Expandable answers and guidance.": "nav.resources.faqDesc",
  "Regions for scheduling guidance, not language options.": "nav.globalClasses.note",
};

export function Header() {
  const pathname = usePathname();
  const { locale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  function handleNavigation(event: React.MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("a")) {
      setMobileOpen(false);
      setOpenGroup(null);
      setMobileGroup(null);
    }
  }

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenGroup(null);
        setMobileOpen(false);
        setMobileGroup(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function isActive(href: string) {
    const localePath = `/${locale}${href === "/" ? "" : href}`;
    return pathname === localePath || (href !== "/" && pathname.startsWith(`${localePath}/`));
  }

  function labelFor(text: string) {
    const key = navLabelKeys[text];
    if (key) return t(key);
    if (text.includes(" Classes")) return t(text);
    return text;
  }

  function descriptionFor(text?: string) {
    if (!text) return undefined;
    const key = navDescKeys[text];
    return key ? t(key) : text;
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur"
      onClick={handleNavigation}
    >
      <div ref={navRef} className="container-qsna flex min-h-16 items-center justify-between gap-2">
        <LocaleLink href="/" className="flex shrink-0 items-center gap-2" aria-label={t("header.homeAria")}>
          <BrandLogo className="size-10 shrink-0" />
          <span className="hidden sm:block">
            <span className="block font-heading text-[15px] font-semibold leading-tight tracking-tight text-foreground">
              Quran &amp; Sunnah Nexus
            </span>
            <span className="mt-0.5 block text-[10px] font-semibold leading-tight tracking-[0.28em] text-brand-gold uppercase">
              {t("Academy")}
            </span>
          </span>
        </LocaleLink>

        <nav aria-label={t("header.mainNav")} className="hidden items-center gap-0.5 xl:flex">
          {navGroups.map((group) => {
            const isOpen = openGroup === group.id;
            const isGlobalClasses = group.id === "global-classes";
            const groupActive = isActive(group.href) || group.items.some((item) => isActive(item.href));

            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenGroup(group.id)}
                onMouseLeave={() => setOpenGroup(null)}
              >
                <div className="flex items-center">
                  <LocaleLink
                    href={group.href}
                    className={cn(
                      "rounded-md px-2 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground",
                      groupActive && "text-brand-emerald"
                    )}
                  >
                    {labelFor(group.label)}
                  </LocaleLink>
                  <button
                    type="button"
                    aria-label={isOpen ? t("header.closeLinks", { label: labelFor(group.label) }) : t("header.openLinks", { label: labelFor(group.label) })}
                    aria-expanded={isOpen}
                    aria-controls={`nav-panel-${group.id}`}
                    onClick={() => setOpenGroup(isOpen ? null : group.id)}
                    className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-brand-emerald/10 hover:text-brand-emerald"
                  >
                    <ChevronDown className={cn("size-3.5 transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
                  </button>
                </div>

                <div
                  id={`nav-panel-${group.id}`}
                  className={cn(
                    "absolute top-full start-0 z-50 pt-2",
                    isGlobalClasses ? "w-[23rem]" : "w-60",
                    isOpen ? "block" : "hidden"
                  )}
                >
                  <div className="rounded-xl border border-border bg-card p-1.5 shadow-xl">
                    {isGlobalClasses && group.note && (
                      <p className="px-2.5 pb-1 pt-1 text-[11px] leading-5 text-muted-foreground">{t("nav.globalClasses.note")}</p>
                    )}
                    <ul className={cn("space-y-0.5", isGlobalClasses && "grid grid-cols-2 gap-0.5")}>
                      {group.items.map((item) => {
                        const Icon = navItemIcons[item.href];
                        return (
                          <li key={item.href}>
                            <LocaleLink
                              href={item.href}
                              title={descriptionFor(item.description)}
                              className={cn(
                                "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors hover:bg-brand-emerald/10",
                                isActive(item.href) && "bg-brand-emerald/10 text-brand-emerald"
                              )}
                            >
                              {!isGlobalClasses && Icon && (
                                <Icon className="size-3.5 shrink-0 text-brand-emerald" aria-hidden="true" />
                              )}
                              <span className="truncate">{labelFor(item.label)}</span>
                            </LocaleLink>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}

          {directNavLinks.map((link) => (
            <LocaleLink
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                isActive(link.href) && "text-brand-emerald"
              )}
            >
              {labelFor(link.label)}
            </LocaleLink>
          ))}

          <div className="ms-1 hidden items-center gap-2 border-s border-border ps-3 2xl:flex">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-brand-emerald"
            >
              <Phone className="size-3" aria-hidden="true" />
              <span>{siteConfig.whatsapp.displayNumber}</span>
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-brand-emerald"
            >
              <Mail className="size-3" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>

          <LanguageSwitcher className="ms-1 hidden xl:flex" />
          <Button asChild size="sm" className="ms-1 bg-brand-gold px-3 text-[13px] text-brand-charcoal hover:bg-brand-gold/90">
            <LocaleLink href={trialNavLink.href}>
              {labelFor(trialNavLink.label)} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </LocaleLink>
          </Button>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitcher compact className="me-1" />
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("header.whatsappAsk")}
            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-brand-emerald/10 hover:text-brand-emerald"
          >
            <WhatsAppIcon className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? t("header.closeMenu") : t("header.openMenu")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-brand-emerald/10 hover:text-brand-emerald"
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label={t("header.mobileNav")} className="border-t border-border bg-background xl:hidden">
          <div className="container-qsna max-h-[calc(100vh-4rem)] overflow-y-auto py-4">
            <ul className="space-y-2">
              {navGroups.map((group) => {
                const isOpen = mobileGroup === group.id;
                return (
                  <li key={group.id} className="border-b border-border/70 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <LocaleLink
                        href={group.href}
                        className={cn(
                          "flex-1 py-2 text-sm font-semibold text-foreground",
                          isActive(group.href) && "text-brand-emerald"
                        )}
                      >
                        {labelFor(group.label)}
                      </LocaleLink>
                      <button
                        type="button"
                        aria-label={isOpen ? t("header.closeLinks", { label: labelFor(group.label) }) : t("header.openLinks", { label: labelFor(group.label) })}
                        aria-expanded={isOpen}
                        aria-controls={`mobile-nav-${group.id}`}
                        onClick={() => setMobileGroup(isOpen ? null : group.id)}
                        className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-brand-emerald/10 hover:text-brand-emerald"
                      >
                        <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} aria-hidden="true" />
                      </button>
                    </div>
                    {isOpen && (
                      <ul id={`mobile-nav-${group.id}`} className="mt-1 space-y-1 ps-3">
                        {group.items.map((item) => {
                          const Icon = navItemIcons[item.href];
                          return (
                            <li key={item.href}>
                              <LocaleLink
                                href={item.href}
                                className={cn(
                                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-brand-emerald/10 hover:text-foreground",
                                  isActive(item.href) && "bg-brand-emerald/10 text-brand-emerald"
                                )}
                              >
                                {group.id !== "global-classes" && Icon && (
                                  <Icon className="size-4 shrink-0 text-brand-emerald" aria-hidden="true" />
                                )}
                                {labelFor(item.label)}
                              </LocaleLink>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}

              {directNavLinks.map((link) => (
                <li key={link.href}>
                  <LocaleLink
                    href={link.href}
                    className={cn(
                      "block py-2 text-sm font-semibold text-foreground",
                      isActive(link.href) && "text-brand-emerald"
                    )}
                  >
                    {labelFor(link.label)}
                  </LocaleLink>
                </li>
              ))}

              <li className="space-y-2 border-t border-border/70 pt-4">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand-emerald"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  <span>{siteConfig.whatsapp.displayNumber}</span>
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-brand-emerald"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>

              <li className="pt-2">
                <Button asChild className="w-full bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90">
                  <LocaleLink href={trialNavLink.href}>
                    {labelFor(trialNavLink.label)} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                  </LocaleLink>
                </Button>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
