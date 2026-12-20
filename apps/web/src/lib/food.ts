import stops from "../../../../data/curated/food-stops.json";
import { visitor } from "../i18n/visitor";
import { foodNotes } from "../i18n/food";
import type { Lang } from "../i18n/ui";
import { distanceMeters, type Point } from "./geo";
import { romanizeBulgarian } from "./bulgarianTransliteration";

export const foodTags = ["localFood", "breakfast", "cafes", "meals", "quick", "meatFree", "drinks"] as const;
export const foodAreas = ["kapana", "oldTown", "centre", "canal", "north", "east", "south", "west"] as const;
export type FoodTag = (typeof foodTags)[number];
type FoodArea = (typeof foodAreas)[number];
type FoodStop = Omit<(typeof stops)[number], "area" | "tags"> & { area: FoodArea; tags: FoodTag[] };

// The schema in data/schemas/food-stop.schema.json checks area and tag IDs.
export const foodStops = stops as FoodStop[];

export function foodIcon(tag: FoodTag) {
  if (tag === "drinks") return "wine";
  if (tag === "cafes" || tag === "breakfast") return "coffee";
  if (tag === "meatFree") return "leaf";
  return "food";
}

export function describeFood(stop: FoodStop, lang: Lang) {
  const v = visitor[lang];
  const title = lang === "bg" ? stop.name_bg : stop.name_en;
  const text = foodNotes[stop.id][lang];
  const area = v[stop.area];
  const address = lang === "bg" ? stop.address_bg : stop.address_latin;
  const tags = stop.tags.map(tag => v[tag]);
  const aliases = [
    stop.name_bg, stop.name_en, romanizeBulgarian(stop.name_bg), stop.address_bg, stop.address_latin,
    area, v.food, ...tags, ...stop.tags.map(tag => visitor.en[tag]), foodNotes[stop.id].en,
    foodNotes[stop.id].bg, visitor.bg[stop.area], visitor.en[stop.area]
  ];
  return { ...stop, title, text, areaLabel: area, address, tagLabels: tags, aliases, path: `/food#${stop.id}` };
}

export function nearbyFood(origin: Point, maximum = 3, radius = 1000) {
  return foodStops
    .map(stop => ({ stop, metres: distanceMeters(origin, stop.coordinates) }))
    .filter(row => row.metres <= radius)
    .sort((a, b) => a.metres - b.metres)
    .slice(0, maximum);
}
