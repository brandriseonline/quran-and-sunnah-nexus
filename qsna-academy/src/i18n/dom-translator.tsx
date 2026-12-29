"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/i18n/client";

const VISIBLE_ATTRIBUTES = ["aria-label", "alt", "title", "placeholder"];

function translateText(value: string, dictionary: Record<string, unknown>) {
  const entry = dictionary[value];
  if (typeof entry === "string") return entry;
  const trimmed = value.trim();
  const direct = dictionary[trimmed];
  if (typeof direct === "string") {
    const start = value.indexOf(trimmed);
    return `${value.slice(0, start)}${direct}${value.slice(start + trimmed.length)}`;
  }
  const normalized = trimmed.replace(/\s+/g, " ");
  const match = dictionary[normalized];
  if (typeof match === "string") return value.replace(trimmed, match);
  return null;
}

export function DomTranslator() {
  const { locale, dictionary } = useI18n();
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (locale === "en") return;

    function applyTranslations() {
      const elements = document.body.querySelectorAll<HTMLElement>("*");
      for (const element of elements) {
        if (element.closest("script, style, [data-i18n-skip]")) continue;
        for (const attr of VISIBLE_ATTRIBUTES) {
          const current = element.getAttribute(attr);
          if (!current) continue;
          const translated = translateText(current, dictionary as Record<string, unknown>);
          if (translated && translated !== current) element.setAttribute(attr, translated);
        }
      }

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (!node.nodeValue?.trim()) continue;
        if (node.parentElement?.closest("script, style, [data-i18n-skip]")) continue;
        nodes.push(node);
      }
      for (const node of nodes) {
        const translated = translateText(node.nodeValue ?? "", dictionary as Record<string, unknown>);
        if (translated && translated !== node.nodeValue) node.nodeValue = translated;
      }
    }

    applyTranslations();
    const translatedTitle = translateText(document.title, dictionary as Record<string, unknown>);
    if (translatedTitle) document.title = translatedTitle;
    const observer = new MutationObserver(() => applyTranslations());
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale, dictionary, pathname]);

  return null;
}
