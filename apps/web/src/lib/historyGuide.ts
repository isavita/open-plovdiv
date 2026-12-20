import { field, localizePath, type Lang } from "../i18n/utils";
import {
  historicalArchiveItems,
  historyKnowledgeEvents,
  historyKnowledgeOrganizations,
  historyKnowledgePeople,
  historyKnowledgePlaces,
  historyKnowledgeSources,
  type ArchiveMedia
} from "./data";
import { knownHistoryLabel, mediaAttribution, sourceTitle } from "./format";
import { placeImageUrl } from "./commons";
import { walkingDirections } from "./geo";
import { sightIntro, sightPhotoContext } from "./visitorSights";

const sources = new Map(historyKnowledgeSources.map(source => [source.id, source]));
const places = new Map(historyKnowledgePlaces.map(place => [place.id, place]));
const people = new Map(historyKnowledgePeople.map(person => [person.id, person]));
const organizations = new Map(historyKnowledgeOrganizations.map(org => [org.id, org]));
const linkedPlaces = new Set(historyKnowledgeEvents.flatMap(event => event.place_ids));

function sourceFor(id: string, lang: Lang) {
  const source = sources.get(id);
  if (source) return { url: source.url, title: sourceTitle(field(source, "title", lang), lang) };
}

function photograph(media: Pick<ArchiveMedia, "url" | "page_url" | "credit" | "license" | "license_url" | "taken_year">, lang: Lang) {
  return {
    url: placeImageUrl(media.url, 960),
    context: sightPhotoContext(media, lang) || undefined,
    page: media.page_url,
    credit: mediaAttribution(media.credit, lang),
    license: mediaAttribution(media.license, lang),
    licenseUrl: media.license_url || media.page_url
  };
}

// Keep the complete, multilingual research downloads intact. Phone visitors
// only need the fields used in the map panel, in their chosen language.
export function buildHistoryMap(lang: Lang) {
  function label(record: Record<string, unknown>, key: string) {
    return knownHistoryLabel(field(record, key, lang), lang);
  }
  return {
    places: historyKnowledgePlaces.flatMap(place => {
      if (!place.coordinates) return [];
      const architect = label(place, "architect");
      const builder = label(place, "builder");
      const { lat, lng } = place.coordinates;
      return [{
        id: place.id,
        name: label(place, "name"),
        eraKey: place.era,
        era: label(place, "era"),
        summary: sightIntro(place, lang),
        status: label(place, "current_status"),
        built: label(place.date_context, "display"),
        architect, builder,
        creator: !architect && !builder ? label(place.creator_context, "display") : "",
        coordinates: { lat, lng },
        href: localizePath("/places/" + place.id, lang),
        directions: walkingDirections(place.coordinates),
        hasEvents: linkedPlaces.has(place.id),
        media: place.media[0] && photograph(place.media[0], lang),
        source: sourceFor(place.source_ids[0], lang)
      }];
    }),
    archiveItems: historicalArchiveItems.flatMap(item => {
      if (!item.coordinates) return [];
      const { lat, lng } = item.coordinates;
      const bounds = item.overlay_bounds;
      return [{
        id: item.id,
        kind: item.kind,
        title: field(item, "title", lang),
        description: field(item, "description", lang),
        dateDisplay: field(item, "date_display", lang),
        place: field(places.get(item.place_id), "name", lang),
        coordinates: { lat, lng },
        georeference: field(item.georeference, "notes", lang),
        overlayBounds: bounds && {
          south: bounds.south, west: bounds.west, north: bounds.north, east: bounds.east,
          notes: field(bounds, "notes", lang)
        },
        media: photograph(item.media, lang),
        source: {
          url: item.source.url,
          title: sourceTitle(field(item.source, "title", lang), lang),
          license: field(item.source.license, "label", lang) || item.source.license.label
        }
      }];
    })
  };
}

export type HistoryMapData = ReturnType<typeof buildHistoryMap>;

export function buildTimeline(lang: Lang) {
  const entries = [...historyKnowledgeEvents].sort((a, b) =>
    a.date.year - b.date.year ||
    (a.date.year_end ?? a.date.year) - (b.date.year_end ?? b.date.year) ||
    a.id.localeCompare(b.id)
  );
  return entries.map(event => ({
    id: event.id,
    era: event.era,
    category: event.category,
    date: field(event.date, "display", lang),
    title: field(event, "title", lang),
    summary: field(event, "summary", lang),
    conflictNote: field(event, "conflict_notes", lang),
    themeTags: event.theme_tags,
    personIds: event.person_ids,
    placeIds: event.place_ids,
    linkedNames: [
      ...event.person_ids.map(id => field(people.get(id), "name", lang)),
      ...event.place_ids.map(id => field(places.get(id), "name", lang)),
      ...event.organization_ids.map(id => field(organizations.get(id), "name", lang))
    ].filter(Boolean),
    sources: event.source_ids.map(id => sourceFor(id, lang)).filter(Boolean)
  }));
}

export type TimelineEntry = ReturnType<typeof buildTimeline>[number];
