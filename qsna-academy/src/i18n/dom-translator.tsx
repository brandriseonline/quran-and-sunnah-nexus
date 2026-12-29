"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/i18n/client";
import { localeDirections } from "@/i18n/config";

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
    const html = document.documentElement;
    html.lang = locale;
    html.dir = localeDirections[locale];
    html.dataset.locale = locale;
    document.cookie = `qsna-locale=${locale}; path=/; max-age=31536000; samesite=lax`;

    if (locale === "en") return;

    const originalText = new Map<Text, string>();
    const originalAttributes = new Map<HTMLElement, Map<string, string>>();
    const originalTitle = document.title;
    const dict = dictionary as Record<string, unknown>;

    function rememberAttribute(element: HTMLElement, attribute: string, value: string) {
      let attributes = originalAttributes.get(element);
      if (!attributes) {
        attributes = new Map();
        originalAttributes.set(element, attributes);
      }
      if (!attributes.has(attribute)) attributes.set(attribute, value);
    }

    function applyTranslations() {
      const elements = document.body.querySelectorAll<HTMLElement>("*");
      for (const element of elements) {
        if (element.closest("script, style, [data-i18n-skip]")) continue;
        for (const attr of VISIBLE_ATTRIBUTES) {
          const current = element.getAttribute(attr);
          if (!current) continue;
          const translated = translateText(current, dict);
          if (translated && translated !== current) {
            rememberAttribute(element, attr, current);
            element.setAttribute(attr, translated);
          }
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
        const value = node.nodeValue ?? "";
        const translated = translateText(value, dict);
        if (translated && translated !== value) {
          if (!originalText.has(node)) originalText.set(node, value);
          node.nodeValue = translated;
        }
      }
    }

    applyTranslations();
    const translatedTitle = translateText(document.title, dict);
    if (translatedTitle) document.title = translatedTitle;
    const observer = new MutationObserver(() => applyTranslations());
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      document.title = originalTitle;
      for (const [node, value] of originalText) node.nodeValue = value;
      for (const [element, attributes] of originalAttributes) {
        for (const [attr, value] of attributes) element.setAttribute(attr, value);
      }
    };
  }, [locale, dictionary, pathname]);

  return null;
}
