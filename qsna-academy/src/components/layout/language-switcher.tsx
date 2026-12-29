"use client";

import { usePathname, useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { localeLabels, locales, type Locale } from "@/i18n/config";
import { localizedHref } from "@/i18n/links";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <label className={cn("inline-flex items-center gap-2", className)}>
      <Languages className="size-4 text-brand-gold" aria-hidden="true" />
      <span className="sr-only">{t("language.switcherLabel")}</span>
      <select
        data-i18n-skip
        value={locale}
        onChange={(e) => router.push(localizedHref(e.target.value as Locale, pathname))}
        className={cn(
          "rounded-md border border-border bg-background px-2 py-1.5 text-sm font-medium text-foreground shadow-xs outline-none transition focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/20",
          compact ? "min-w-0" : "min-w-[112px]"
        )}
        aria-label={t("language.switcherLabel")}
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {localeLabels[item]}
          </option>
        ))}
      </select>
    </label>
  );
}
