"use client";

import { siteConfig } from "@/data/site-config";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useI18n } from "@/i18n/client";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  const { t } = useI18n();

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp.aria", { name: siteConfig.shortName })}
      className="fixed end-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-brand-emerald px-4 py-3 text-sm font-medium text-white shadow-lg sm:end-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">{t("whatsapp.chat")}</span>
    </a>
  );
}
