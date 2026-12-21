import { siteConfig } from "@/data/site-config";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.shortName} on WhatsApp`}
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-brand-emerald px-4 py-3 text-sm font-medium text-white shadow-lg sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
