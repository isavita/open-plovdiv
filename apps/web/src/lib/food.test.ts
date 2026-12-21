import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { field, localeCodes } from "../i18n/utils";
import { foodNotes } from "../i18n/food";
import { collectionTitle, describeFood, foodAreas, foodCollections, foodSearchText, foodStops, foodTags, nearbyFood } from "./food";
import photos from "./foodPhotos.json";
import { matchesSearchText } from "./searchCore";
import { visitorGuide } from "./visitorGuide";
import { distanceMeters, walkingDirections } from "./geo";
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
      for (const tag of foodCollections) expect(collectionTitle(tag, lang)).toBeTruthy();
      for (const stop of foodStops) {
        const info = describeFood(stop, lang);
        expect(info.text.length, lang + "/" + info.id).toBeGreaterThan(12);
        expect(info.areaLabel).toBeTruthy();
        expect(info.tagLabels.every(Boolean)).toBe(true);
        expect(info.aliases).toContain(stop.address_bg);
        expect(info.aliases).toContain(stop.address_latin);
        if (lang !== "en") {
          expect(info.address, lang).not.toMatch(/\b(?:Blvd|St|Sq\.|Youth Hill Park|floor \d+)\b/);
          expect(info.title, lang).not.toContain(" · Youth Hill");
        }
        expect(info.path).toBe("/food#" + stop.id);
      }
    }
  });

  it("credits one source for both sizes of every example photo", () => {
    expect(Object.keys(photos).sort()).toEqual(foodStops.map(stop => stop.id).sort());
    for (const [id, photo] of Object.entries(photos)) {
      expect(photo.title).toBeTruthy();
      expect(photo.credit).toBeTruthy();
      expect(new URL(photo.page_url).protocol).toBe("https:");
      expect(photo.license).toBeTruthy();
      expect(new URL(photo.license_url).protocol).toBe("https:");
      for (const variant of ["400.webp", "720.avif"]) {
        const file = new URL(`../../public/images/food/${id}-${variant}`, import.meta.url);
        expect(existsSync(file), file.pathname).toBe(true);
      }
    }
  });

  it("returns the meal options when visitors search for restaurants in each language", () => {
    const restaurants = {
      bg: "ресторанти", en: "restaurants", de: "Restaurants", fr: "restaurants",
      it: "ristoranti", tr: "restoranlar", es: "restaurantes", el: "εστιατόρια",
      ja: "レストラン", zh: "餐厅", tl: "mga restawran", uk: "ресторани", ru: "рестораны",
      pl: "restauracje", pt: "restaurantes"
    };
    const meals = foodStops.filter(stop => stop.tags.includes("meals"));
    for (const lang of localeCodes) {
      const city = visitorGuide(lang).city;
      const matches = foodStops.filter(stop =>
        matchesSearchText(foodSearchText(describeFood(stop, lang), city), restaurants[lang] + " " + city));
      expect(matches.map(stop => stop.id), lang).toEqual(meals.map(stop => stop.id));
    }
  });

  it("combines street signs, translated categories, dishes and areas", () => {
    const entries = foodStops.map(stop => describeFood(stop, "en"));
    const search = (q: string) => entries.filter(item => matchesSearchText(foodSearchText(item, "Plovdiv"), q)).map(item => item.id);
    const meals = search("restaurants");
    expect(search("restaurants in Plovdiv")).toEqual(meals);
    expect(search("where to eat")).toEqual(meals);
    expect(search("coffee shops")).toContain("kava");
    expect(search("outdoor seating")).toContain("central-park");
    expect(search("bulgarian restaurant kapana")).toContain("pavaj");
    expect(search("Златарска vegetarian")).toContain("veggic");
    expect(search("garden kids hummus")).toContain("central-park");
    expect(search("ресторанти с деца")).toContain("central-park");
    expect(search("banitsa")).toContain("el-greco");
    expect(search("slow mornings")).toContain("turtles");
  });

  it("links to a verified menu in the chosen language, with a fallback for other languages", () => {
    const kava = foodStops.find(stop => stop.id === "kava")!;
    expect(describeFood(kava, "tr").menu_url).toContain("/tr/menu/");
    expect(describeFood(kava, "ja").menu_url).toBe(kava.menu_url);
    const withoutMenu = foodStops.find(stop => !stop.menu_url)!;
    expect(describeFood(withoutMenu, "en").menu_url).toBeUndefined();
  });

  it("shows nearby stops in distance order, with no distant substitute", () => {
    const nearby = nearbyFood({ lat: 42.148, lng: 24.748 });
    expect(nearby[0].stop.id).toBe("dzhumaya");
    expect(nearby[0].metres).toBeLessThan(20);
    expect(nearby.map(item => item.metres)).toEqual(nearby.map(item => item.metres).sort((a, b) => a - b));
    const edge = { lat: 42.12, lng: 24.8 };
    expect(nearbyFood(edge)[0].stop.id).toBe("ribarnika");
    expect(nearbyFood(edge, 3, 990)).toEqual([]);
    expect(nearbyFood({ lat: 42.10, lng: 24.8 })).toEqual([]);
    const dest = new URL(walkingDirections(nearby[0].stop.coordinates));
    expect(dest.searchParams.has("origin")).toBe(false);
    expect(dest.searchParams.get("destination")).toBe("42.1480415,24.7481102");
  });

  it("finds a local option from the children's railway west of the centre", () => {
    const railway = historyKnowledgePlaces.find(place => place.id === "place-childrens-railway");
    const nearby = nearbyFood(railway!.coordinates!);
    expect(nearby[0].stop.id).toBe("central-park");
    expect(nearby[0].stop.tags).toContain("family");
    expect(nearby[0].metres).toBeLessThan(200);
    expect(nearby.find(row => row.stop.id === "brothers")?.metres).toBeLessThan(600);
  });

  it("retains the closest two stops plus a meal within one kilometre of every mapped sight", () => {
    for (const place of historyKnowledgePlaces) {
      const origin = place.coordinates;
      if (!origin) continue;
      const closest = foodStops.map(stop => ({ stop, metres: distanceMeters(origin, stop.coordinates) }))
        .filter(row => row.metres <= 1000).sort((a, b) => a.metres - b.metres);
      const picks = nearbyFood(origin);
      expect(picks, place.id).toHaveLength(Math.min(3, closest.length));
      expect(picks.slice(0, 2), place.id).toEqual(closest.slice(0, 2));
      expect(picks, place.id).toContainEqual(closest.find(row => row.stop.tags.includes("meals")));
      expect(nearbyFood(origin, 1), place.id).toEqual(closest.slice(0, 1));
    }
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
