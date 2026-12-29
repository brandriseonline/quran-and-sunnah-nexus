export type Dictionary = Record<string, unknown>;

export type TranslateFn = (key: string, values?: Record<string, string | number>) => string;

function getByPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

export function createTranslator(dictionary: Dictionary): TranslateFn {
  return (key, values) => {
    const direct = dictionary[key];
    const raw = typeof direct === "string" ? direct : getByPath(dictionary, key);
    let text = typeof raw === "string" ? raw : key;

    if (values) {
      for (const [name, value] of Object.entries(values)) {
        text = text.replaceAll(`{${name}}`, String(value));
      }
    }

    return text;
  };
}

export function getValue<T = unknown>(dictionary: Dictionary, key: string): T | undefined {
  if (key in dictionary) return dictionary[key] as T;
  return getByPath(dictionary, key) as T | undefined;
}
