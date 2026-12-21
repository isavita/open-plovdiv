import stops from "../../../../data/curated/food-stops.json";
import { visitor } from "../i18n/visitor";
import { foodNotes } from "../i18n/food";
import { dining } from "../i18n/dining";
import type { Lang } from "../i18n/ui";
import { distanceMeters, type Point } from "./geo";
import { romanizeBulgarian } from "./bulgarianTransliteration";
import { localizeLatinAddress, localizeVenueName } from "./addresses";
import { normalizeSearchText } from "./searchCore";

export const foodCollections = ["localFood", "breakfast", "terrace", "family", "evening", "quick"] as const;
export const foodTypes = ["meals", "cafes", "meatFree", "drinks"] as const;
export const foodTags = [...foodCollections, ...foodTypes];
export const foodAreas = ["kapana", "oldTown", "centre", "canal", "north", "east", "south", "west"] as const;
export type FoodTag = (typeof foodTags)[number];
type FoodArea = (typeof foodAreas)[number];
type FoodStop = Omit<(typeof stops)[number], "area" | "tags" | "menu_locales"> & {
  area: FoodArea;
  tags: FoodTag[];
  menu_locales?: Partial<Record<Lang, string>>;
};

// The schema in data/schemas/food-stop.schema.json checks area and tag IDs.
export const foodStops = stops as FoodStop[];

export function foodTagLabel(tag: FoodTag, lang: Lang) {
  if (tag === "terrace" || tag === "evening") return dining[lang][tag];
  return visitor[lang][tag];
}

export function collectionTitle(tag: (typeof foodCollections)[number], lang: Lang) {
  return tag === "family" || tag === "quick" ? visitor[lang][tag] : dining[lang][tag];
}

export function foodIcon(tag: FoodTag) {
  if (tag === "drinks") return "wine";
  if (tag === "cafes" || tag === "breakfast") return "coffee";
  if (tag === "meatFree") return "leaf";
  return "food";
}

export function describeFood(stop: FoodStop, lang: Lang) {
  const v = visitor[lang];
  const title = lang === "bg" ? stop.name_bg : localizeVenueName(stop.name_en, lang);
  const text = foodNotes[stop.id][lang];
  const area = v[stop.area];
  const address = lang === "bg" ? stop.address_bg : localizeLatinAddress(stop.address_latin, lang);
  const tags = stop.tags.map(tag => foodTagLabel(tag, lang));
  const searchLanguages = new Set<Lang>([lang, "bg", "en"]);
  const aliases = [
    title, address, stop.name_bg, stop.name_en, romanizeBulgarian(stop.name_bg), stop.address_bg, stop.address_latin,
    v.food,
    ...Array.from(searchLanguages).flatMap(language => [
      visitor[language][stop.area], foodNotes[stop.id][language],
      ...(stop.tags.includes("meals") ? [visitor[language].eat, ...dining[language].queries] : []),
      ...stop.tags.flatMap(tag => [foodTagLabel(tag, language), dining[language].terms[tag]]),
      ...foodCollections.filter(tag => stop.tags.includes(tag)).map(tag => collectionTitle(tag, language))
    ])
  ];
  const menu = stop.menu_locales?.[lang] ?? stop.menu_url;
  return { ...stop, menu_url: menu, title, text, areaLabel: area, address, tagLabels: tags, aliases, path: `/food#${stop.id}` };
}

// The directory matches each search word in any order. Send each word only
// once, even if it appears on the sign, in the note and in a category name.
export function foodSearchText(entry: ReturnType<typeof describeFood>, city: string) {
  const words = normalizeSearchText([city, "Plovdiv", "Пловдив", ...entry.aliases].join(" ")).split(" ");
  return [...new Set(words)].join(" ");
}

export function nearbyFood(origin: Point, maximum = 3, radius = 1000) {
  const nearby = foodStops
    .map(stop => ({ stop, metres: distanceMeters(origin, stop.coordinates) }))
    .filter(row => row.metres <= radius)
    .sort((a, b) => a.metres - b.metres);
  const picks = nearby.slice(0, Math.max(0, maximum));
  // Keep the closest stops, but leave room for one lunch or dinner when
  // the whole short list would otherwise be cafés, drinks or snacks.
  const meal = nearby.find(row => row.stop.tags.includes("meals"));
  if (meal && picks.length > 1 && !picks.includes(meal)) picks[picks.length - 1] = meal;
  return picks;
}
