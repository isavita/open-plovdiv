import { describe, expect, it } from "vitest";
import { field, localeCodes } from "../i18n/utils";
import { foodNotes } from "../i18n/food";
import { describeFood, foodAreas, foodStops, foodTags, nearbyFood } from "./food";
import { walkingDirections } from "./geo";
import { readBookmarks } from "./savedGuide";
import { guideDirectory } from "./guideDirectory";
import { historyKnowledgePlaces, storyLongreads } from "./data";
import { walkingRoutes } from "./routes";

describe("food guide", () => {
  it("covers every locale, area and filter, with distinct stable links", () => {
    const ids = foodStops.map(stop => stop.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(Object.keys(foodNotes).sort()).toEqual(ids.sort());
    for (const tag of foodTags) expect(foodStops.some(stop => stop.tags.includes(tag)), tag).toBe(true);
    for (const area of foodAreas) expect(foodStops.some(stop => stop.area === area), area).toBe(true);
    for (const lang of localeCodes) {
      for (const stop of foodStops) {
        const info = describeFood(stop, lang);
        expect(info.text.length, lang + "/" + info.id).toBeGreaterThan(12);
        expect(info.areaLabel).toBeTruthy();
        expect(info.tagLabels.every(Boolean)).toBe(true);
        expect(info.aliases).toContain(stop.address_bg);
        expect(info.aliases).toContain(stop.address_latin);
        expect(info.path).toBe("/food#" + stop.id);
      }
    }
  });

  it("shows nearby stops in distance order, with no distant substitute", () => {
    const nearby = nearbyFood({ lat: 42.148, lng: 24.748 });
    expect(nearby[0].stop.id).toBe("dzhumaya");
    expect(nearby[0].metres).toBeLessThan(20);
    expect(nearby.map(item => item.metres)).toEqual(nearby.map(item => item.metres).sort((a, b) => a - b));
    expect(nearbyFood({ lat: 42.12, lng: 24.8 })).toEqual([]);
    const dest = new URL(walkingDirections(nearby[0].stop.coordinates));
    expect(dest.searchParams.has("origin")).toBe(false);
    expect(dest.searchParams.get("destination")).toBe("42.1480415,24.7481102");
  });

  it("finds a local option from the children's railway west of the centre", () => {
    const railway = historyKnowledgePlaces.find(place => place.id === "place-childrens-railway");
    const [first] = nearbyFood(railway!.coordinates!);
    expect(first.stop.id).toBe("brothers");
    expect(first.metres).toBeLessThan(600);
  });

  it.each([
    ["place-adata-bridge-plovdiv-q56616556", "bellagio"],
    ["place-eastern-district-q12281496", "buratino"],
    ["place-rhodope-overpass-in-plovdiv-q57069714", "smokeys"]
  ])("offers a food stop in range of %s", (placeId, id) => {
    const place = historyKnowledgePlaces.find(place => place.id === placeId);
    expect(nearbyFood(place!.coordinates!).some(row => row.stop.id === id)).toBe(true);
  });
});

describe("saved guide", () => {
  it("resolves every bookmark in each language and maps only sights and food", () => {
    for (const lang of localeCodes) {
      const entries = guideDirectory(lang);
      const byPath = new Map(entries.map(entry => [entry.path, entry]));
      expect(byPath.size).toBe(entries.length);
      const stored = JSON.stringify(entries.map(({ path, title }) => ({ path, title, lang })));
      expect(readBookmarks(stored).size, lang).toBe(entries.length);
      for (const place of historyKnowledgePlaces) {
        const entry = byPath.get("/places/" + place.id);
        expect(entry?.title).toBe(field(place, "name", lang));
        if (place.coordinates) {
          const { lat, lng } = place.coordinates;
          expect(entry?.point).toMatchObject({ lat, lng });
        } else expect(entry?.point).toBeUndefined();
      }
      for (const stop of foodStops) {
        const { path, title, address, coordinates } = describeFood(stop, lang);
        expect(byPath.get(path)).toMatchObject({ title, point: { ...coordinates, subtitle: address } });
      }
      for (const route of walkingRoutes) {
        const entry = byPath.get("/routes/" + route.id);
        expect(entry?.title).toBe(field(route, "title", lang));
        expect(entry?.point).toBeUndefined();
      }
      for (const story of storyLongreads) {
        const entry = byPath.get("/stories/" + story.id);
        expect(entry?.title).toBe(field(story, "title", lang));
        expect(entry?.point).toBeUndefined();
      }
    }
  });

  it("recovers bookmarks safely and accepts only local guide destinations", () => {
    const items = ["/places/place-old-town", "/routes/first-day-plovdiv", "/food#veggic", "/stories/story-railway-1873"];
    const stored = [...items, ...items, "//example.org", "/food#../../x", "/projects/fake", "/places/../account"]
      .map(path => ({ path, title: "Plovdiv", lang: "en" }));
    expect([...readBookmarks(JSON.stringify(stored)).keys()]).toEqual(items);
    expect(readBookmarks("broken data").size).toBe(0);
  });
});
