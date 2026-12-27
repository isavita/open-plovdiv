import type { guideIcons } from "./guideIcons";
import type { KnowledgePlace } from "./data";
import { walkingRoutes } from "./routes";

/**
 * Visitor-facing order for the places catalogue. The full catalogue remains
 * searchable and filterable; this only makes the unfiltered first screen act
 * like a useful city guide instead of an alphabetical database dump.
 */
const featuredPlaceIds = [
  "place-old-town",
  "place-ancient-theatre",
  "place-nebet-tepe",
  "place-kapana-q12282547",
  "place-bishop-s-basilica-of-philippopolis-q20500169",
  "place-ancient-stadium",
  "place-dzhumaya-mosque",
  "place-tzar-simeon-garden-q12298697",
  "place-plovdiv-regional-ethnographic-museum-q876619"
];

const featuredRank = new Map(featuredPlaceIds.map((id, index) => [id, featuredPlaceIds.length - index]));
const routeAppearances = new Map<string, number>();
for (const route of walkingRoutes) {
  for (const stop of route.stops) {
    routeAppearances.set(stop.place_id, (routeAppearances.get(stop.place_id) ?? 0) + 1);
  }
}

export function placeDiscoveryScore(place: KnowledgePlace): number {
  const featured = (featuredRank.get(place.id) ?? 0) * 1_000;
  const routeRelevance = (routeAppearances.get(place.id) ?? 0) * 70;
  const media = place.media?.length ? 35 : 0;
  const sourced = Math.min(place.source_ids?.length ?? 0, 5) * 3;
  const visitorCategory = ["roman", "thracian", "medieval", "ottoman", "revival", "hill"].includes(place.category)
    ? 14
    : 0;
  return featured + routeRelevance + media + sourced + visitorCategory;
}

export function sortPlacesForDiscovery(
  places: KnowledgePlace[],
  localizedName: (place: KnowledgePlace) => string,
  locale: string
): KnowledgePlace[] {
  return [...places].sort((a, b) => {
    const score = placeDiscoveryScore(b) - placeDiscoveryScore(a);
    return score || localizedName(a).localeCompare(localizedName(b), locale);
  });
}

// The first four make up the photographic selection on the home page. The
// same groups filter the whole catalogue and its map. A stop may suit more
// than one visit, unlike the historical classification of the underlying data.
export const discoveryGroups = {
  highlights: featuredPlaceIds,
  antiquity: [
    "place-ancient-theatre", "place-ancient-stadium", "place-odeon-of-philippopolis-q26046109",
    "place-forum-philippopolis", "place-bishop-s-basilica-of-philippopolis-q20500169",
    "place-small-basilica-q16744679", "place-eastern-gate-of-philippopolis-q20500154",
    "place-eirene-residence-q26898191", "place-nebet-tepe"
  ],
  oldTown: [
    "place-hisar-kapia", "place-balabanov-house-q12272873", "place-hindliyan-house-q19810343",
    "place-lamartine-house", "place-old-town", "place-house-of-nikola-nedkovich-q29961368",
    "place-klianti-house-q50073497", "place-plovdiv-regional-ethnographic-museum-q876619",
    "place-hippocrates-pharmacy-plovdiv-q113632624", "place-ancient-theatre", "place-nebet-tepe",
    "place-holy-mother-of-god", "place-church-of-st-constantine-and-helena-q5117391",
    "place-zlatyu-boyadzhiev-exposition-q12291130", "place-house-of-hristo-g-danov-q29961385",
    "place-encho-pironkov-gallery-q12287461", "place-georgi-bojilov-house-museum-q20497770"
  ],
  museums: [
    "place-plovdiv-regional-ethnographic-museum-q876619", "place-regional-archaeological-museum",
    "place-natural-history-museum", "place-house-of-nikola-nedkovich-q29961368",
    "place-zlatyu-boyadzhiev-exposition-q12291130", "place-plovdiv-regional-history-museum-q1501330",
    "place-hippocrates-pharmacy-plovdiv-q113632624", "place-house-of-hristo-g-danov-q29961385",
    "place-encho-pironkov-gallery-q12287461", "place-georgi-bojilov-house-museum-q20497770",
    "place-klianti-house-q50073497", "place-hindliyan-house-q19810343", "place-balabanov-house-q12272873",
    "place-bishop-s-basilica-of-philippopolis-q20500169", "place-small-basilica-q16744679",
    "place-eirene-residence-q26898191", "place-nevena-atanasova-house-plovdiv-q117818220",
    "place-atanas-krastev-house-q118497751", "place-house-of-kirkor-meserbovich-q29961194",
    "place-veren-stambolyan-house-plovdiv-q105552912"
  ],
  family: [
    "place-childrens-railway", "place-natural-history-museum", "place-singing-fountains",
    "place-regional-archaeological-museum", "place-tzar-simeon-garden-q12298697",
    "place-bishop-s-basilica-of-philippopolis-q20500169", "place-rowing-canal-plovdiv"
  ],
  outdoors: [
    "place-tzar-simeon-garden-q12298697", "place-dzhendem-tepe-q5319673", "place-rowing-canal-plovdiv",
    "place-nebet-tepe", "place-sahat-hill-in-plovdiv-q12293012", "place-bunardzhik-q12274023",
    "place-singing-fountains", "place-childrens-railway",
    "place-city-garden-dondukova-garden-q12279001", "place-dzhambaz-hill-in-plovdiv-q12277962"
  ]
};
export type DiscoveryGroup = keyof typeof discoveryGroups;
export const discoveryKeys = Object.keys(discoveryGroups) as DiscoveryGroup[];

const nonChurchReligious = new Set([
  "place-jewish-cemetery-in-plovdiv-q64578596",
  "place-plovdiv-synagogue-q7205169",
  "place-dzhumaya-mosque",
  "place-sahabettin-imaret-mosque-q3409168",
  "place-tashkyopryu-mosque-q26258392"
]);

export function placeIcon(place: KnowledgePlace): keyof typeof guideIcons {
  if (place.id === "place-childrens-railway") return "family";
  if (discoveryGroups.outdoors.includes(place.id) || place.category === "hill") return "outdoors";
  if (discoveryGroups.museums.includes(place.id)) return "museums";
  if (place.category === "roman" || place.category === "thracian") return "antiquity";
  if (place.category === "religious" && !nonChurchReligious.has(place.id)) return "church";
  if (place.category === "monument") return "monument";
  if (discoveryGroups.oldTown.includes(place.id)) return "oldTown";
  return "pin";
}
