import { describe, expect, it } from "vitest";
import { field, localeCodes, localizePath } from "../i18n/utils";
import { historicalArchiveItems, historyKnowledgeEvents, historyKnowledgePlaces } from "./data";
import { buildHistoryMap, buildTimeline } from "./historyGuide";
import { sightIntro } from "./visitorSights";

describe("visitor history downloads", () => {
  it("includes each mapped record with its own credit and local image in every language", () => {
    const sites = historyKnowledgePlaces.filter(place => place.coordinates);
    const archive = historicalArchiveItems.filter(item => item.coordinates);
    for (const lang of localeCodes) {
      const { places, archiveItems } = buildHistoryMap(lang);
      expect(places.map(place => place.id)).toEqual(sites.map(place => place.id));
      expect(archiveItems.map(item => item.id)).toEqual(archive.map(item => item.id));
      expect([...places, ...archiveItems].filter(({ media, source }) =>
        !(media?.url.startsWith("/images/plovdiv/") && media.credit && media.page &&
          media.license && media.licenseUrl && source?.url)
      )).toEqual([]);
      for (const [i, place] of places.entries()) {
        expect(place.href).toBe(localizePath("/places/" + place.id, lang));
        expect(place.summary).toBe(sightIntro(sites[i], lang));
        const photo = sites[i].media[0];
        if (photo?.taken_year) expect(place.media.context).toContain(String(photo.taken_year));
        if (photo?.caption_en) {
          const caption = field(photo, "caption", lang);
          expect(place.media.context, place.id).toContain(caption);
          if (lang !== "en") expect(caption, lang + "/" + place.id).not.toBe(photo.caption_en);
        }
      }
      const survey = archiveItems.find(item => item.kind === "map" && item.dateDisplay.includes("1928"))!;
      expect(survey.overlayBounds?.north).toBeGreaterThan(42.14);
      expect(survey.overlayBounds?.south).toBeLessThan(42.01);
      expect(survey.overlayBounds?.east).toBeGreaterThan(24.876);
    }
  });

  it("retains timeline IDs, contested dates, sources and ordering across language changes", () => {
    const original = new Map(historyKnowledgeEvents.map(event => [event.id, event]));
    const ids = buildTimeline("bg").map(event => event.id);
    expect(new Set(ids)).toEqual(new Set(original.keys()));
    for (const lang of localeCodes) {
      const entries = buildTimeline(lang);
      expect(entries.map(event => event.id)).toEqual(ids);
      let year = -Infinity;
      for (const entry of entries) {
        const source = original.get(entry.id)!;
        expect(source.date.year).toBeGreaterThanOrEqual(year);
        year = source.date.year;
        expect(entry.conflictNote).toBe(field(source, "conflict_notes", lang));
        expect(entry.title).toBe(field(source, "title", lang));
        expect(entry.sources.length).toBe(source.source_ids.length);
      }
      // The raw research downloads include all languages. The interactive
      // timeline only needs the current one.
      expect(JSON.stringify(entries)).not.toMatch(/"(?:title|summary|display)_(?:bg|en)":/);
    }
  });
});
