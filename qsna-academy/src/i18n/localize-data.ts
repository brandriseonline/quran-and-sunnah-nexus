import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const TEXT_FIELDS = new Set([
  "title", "name", "summary", "description", "overview", "audience", "outcomes",
  "texts", "prerequisites", "certificate", "duration", "level", "format", "language",
  "quote", "context", "course", "category", "question", "answer", "schedulingNote",
  "excerpt", "body", "imageAlt", "english", "urdu", "note", "tier", "features",
  "formats", "whatsappMessage", "tagline", "location", "references",
]);

const NESTED_FIELDS = new Set([
  "steps", "modules", "items", "groups", "courses", "categories", "regions",
]);

const cache = new Map<Locale, WeakMap<object, unknown>>();

function translateString(value: string, dictionary: Record<string, unknown>): string {
  const direct = dictionary[value];
  if (typeof direct === "string") return direct;
  const trimmed = value.trim();
  const entry = dictionary[trimmed];
  if (typeof entry === "string") {
    const start = value.indexOf(trimmed);
    return `${value.slice(0, start)}${entry}${value.slice(start + trimmed.length)}`;
  }
  const normalized = trimmed.replace(/\s+/g, " ");
  const match = dictionary[normalized];
  if (typeof match === "string") return value.replace(trimmed, match);
  return value;
}

export function localizeData<T>(value: T, locale: Locale): T {
  if (locale === "en") return value;
  if (value && typeof value === "object") {
    let byValue = cache.get(locale);
    if (!byValue) {
      byValue = new WeakMap<object, unknown>();
      cache.set(locale, byValue);
    }
    if (byValue.has(value)) return byValue.get(value) as T;
    const result = transformTopLevel(value, locale);
    byValue.set(value, result);
    return result as T;
  }
  return transformTopLevel(value, locale);
}

function transformTopLevel<T>(value: T, locale: Locale): T {
  const dictionary = dictionaries[locale] as Record<string, unknown>;

  function transform(node: unknown, key = ""): unknown {
    if (typeof node === "string") {
      return TEXT_FIELDS.has(key) ? translateString(node, dictionary) : node;
    }
    if (Array.isArray(node)) {
      return node.map((item) => {
        if (typeof item === "string" && TEXT_FIELDS.has(key)) {
          return translateString(item, dictionary);
        }
        return transform(item, key);
      });
    }
    if (node && typeof node === "object") {
      const result: Record<string, unknown> = {};
      for (const [childKey, childValue] of Object.entries(node as Record<string, unknown>)) {
        if (["slug", "id", "categoryId", "ayahId", "hadithId", "image", "publishedAt", "url", "href", "isDemo", "featured"].includes(childKey)) {
          result[childKey] = childValue;
        } else if (TEXT_FIELDS.has(childKey)) {
          result[childKey] = transform(childValue, childKey);
        } else if (NESTED_FIELDS.has(childKey) || (Array.isArray(childValue) && typeof childValue[0] === "object")) {
          result[childKey] = transform(childValue, childKey);
        } else if (childValue && typeof childValue === "object") {
          result[childKey] = transform(childValue, childKey);
        } else {
          result[childKey] = childValue;
        }
      }
      return result;
    }
    return node;
  }

  return transform(value) as T;
}
