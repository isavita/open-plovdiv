export type Bookmark = { path: string; title: string; lang: string };

export const storageKey = "op-saved-v1";

// Only logical, local guide destinations can become links, even if a visitor
// edits browser storage or imports an old list. No account or network write.
export function readBookmarks(value: string | null): Map<string, Bookmark> {
  const result = new Map<string, Bookmark>();
  try {
    const items: unknown = JSON.parse(value ?? "[]");
    if (!Array.isArray(items)) return result;
    for (const item of items) {
      if (typeof item?.path !== "string" || typeof item.title !== "string" || !item.title.trim()) continue;
      if (!/^\/(?:(?:places|routes|stories)\/|(?:food|day-trips)#)[a-z0-9-]+$/.test(item.path)) continue;
      result.set(item.path, { path: item.path, title: item.title, lang: String(item.lang ?? "") });
    }
  } catch {
    // Corrupt or obsolete storage must never block navigation.
  }
  return result;
}
