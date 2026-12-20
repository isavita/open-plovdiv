import { field, type Lang } from "../i18n/utils";
import { historicalArchiveItems, historyKnowledgePlaces, thenNowPairs, type StoryLongread } from "./data";
import { walkingRoutes } from "./routes";

export const storyTopics = ["arts", "streets", "turns", "antiquity"] as const;
type Topic = typeof storyTopics[number];
type Visit = { topic: Topic; place: string; walk?: string };

// The stop is somewhere you can go today. The 1928 library photo is of
// the former building, so we link to its successor without implying a route.
const visits: Record<string, Visit> = {
  "story-plovdiv-painters": { topic: "arts", place: "place-zlatyu-boyadzhiev-exposition-q12291130", walk: "rainy-day-museums" },
  "story-deep-time-seven-hills": { topic: "antiquity", place: "place-nebet-tepe", walk: "first-day-plovdiv" },
  "story-roman-philippopolis": { topic: "antiquity", place: "place-ancient-stadium", walk: "roman-plovdiv-90" },
  "story-medieval-crossroads": { topic: "streets", place: "place-hisar-kapia", walk: "old-town-gates-and-churches" },
  "story-ottoman-filibe-city": { topic: "arts", place: "place-chifte-hamam", walk: "filibe-ottoman-layer" },
  "story-revival-houses-schools": { topic: "turns", place: "place-holy-mother-of-god", walk: "old-town-revival-houses" },
  "story-unification-civic-memory": { topic: "turns", place: "place-unification-square-plovdiv-q58885892", walk: "unification-civic-memory" },
  "story-railway-1873": { topic: "turns", place: "place-plovdiv-central-railway-station-q7205164", walk: "station-to-old-town" },
  "story-international-fair-modernity": { topic: "streets", place: "place-tzar-simeon-garden-q12298697", walk: "family-green-afternoon" },
  "story-1928-earthquake": { topic: "turns", place: "place-ivan-vazov-national-library-q630839" },
  "story-socialist-infrastructure": { topic: "streets", place: "place-trimontsium-hotel-in-plovdiv-q60318638", walk: "modern-plovdiv-20th-century" },
  "story-old-plovdiv-restoration": { topic: "arts", place: "place-lamartine-house", walk: "old-town-revival-houses" },
  "story-kapana-crafts-creative": { topic: "streets", place: "place-kapana-q12282547", walk: "kapana-creative-hour" },
  "story-european-capital-culture": { topic: "arts", place: "place-kapana-q12282547", walk: "kapana-creative-hour" },
  "story-maritsa-bridges": { topic: "streets", place: "place-gerdzhika-bridge-q56636017", walk: "marasha-between-the-bridges" }
};

const places = new Map(historyKnowledgePlaces.map((place) => [place.id, place]));

export function storyVisit(id: string) {
  const visit = visits[id];
  return {
    topic: visit?.topic,
    place: places.get(visit?.place),
    walk: walkingRoutes.find((route) => route.id === visit?.walk)
  };
}

export function storyCover(story: StoryLongread, lang: Lang) {
  // Lead with the painting named in the opening line, instead of a facade.
  if (story.id === "story-plovdiv-painters") {
    const work = story.sections[0].media;
    if (work?.page_url) {
      return { ...work, page_url: work.page_url, caption: field(work, "caption", lang), license: "", license_url: "" };
    }
  }
  const { kind, ref_id } = story.hero;
  const photo = kind === "archive_item" ? historicalArchiveItems.find((item) => item.id === ref_id)?.media
    : kind === "then_now_pair" ? thenNowPairs.find((pair) => pair.id === ref_id)?.then_media
    : places.get(ref_id)?.media[story.hero.media_index ?? 0];
  return photo && { ...photo, caption: field(story.hero, "caption", lang) };
}

// The complete archive stays available in the data even when a work leads the story.
export function storySectionPhotos(section: StoryLongread["sections"][number], coverUrl?: string) {
  return {
    media: section.media?.url === coverUrl ? undefined : section.media,
    gallery: section.gallery?.filter(item => item.url !== coverUrl) ?? []
  };
}
