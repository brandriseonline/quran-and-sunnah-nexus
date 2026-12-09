import { siteConfig } from "@/data/site-config";

export function whatsappUrl(message?: string): string {
  const text = message ?? siteConfig.whatsapp.greeting;
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(text)}`;
}
