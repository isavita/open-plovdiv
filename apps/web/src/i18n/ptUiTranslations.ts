import translations from "../../../../data/translations/pt-ui.json";

const portuguese: Record<string, string> = translations;
const structuralKeys = new Set(["id", "key", "value", "href", "url", "src", "srcset", "target", "rel", "method", "role", "type", "slug", "icon", "path", "class", "className", "color"]);

export function ptText(value: string): string {
  return portuguese[value] ?? value;
}

/** Translate interface copy while leaving behaviour and structural values intact. */
export function translatePtUi<T>(value: T): T {
  if (typeof value === "string") {
    if (/^(?:https?:\/\/|\/|#|mailto:|tel:|data:)/i.test(value)) return value;
    return ptText(value) as T;
  }
  if (Array.isArray(value)) return value.map((item) => translatePtUi(item)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, structuralKeys.has(key) ? child : translatePtUi(child)])
    ) as T;
  }
  return value;
}
