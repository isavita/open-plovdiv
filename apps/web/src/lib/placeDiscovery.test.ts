import { describe, expect, it } from "vitest";
import { historyKnowledgePlaces } from "./data";
import { discoveryKeys, discoveryGroups, sortPlacesForDiscovery } from "./placeDiscovery";

describe("visitor-first place discovery", () => {
  it("puts recognizable visitor landmarks ahead of the alphabetical civic catalogue", () => {
    const places = sortPlacesForDiscovery(historyKnowledgePlaces, (place) => place.name_en, "en-GB");
    const firstEight = places.slice(0, 8).map((place) => place.id);

    expect(firstEight).toContain("place-old-town");
    expect(firstEight).toContain("place-ancient-theatre");
    expect(firstEight).toContain("place-nebet-tepe");
    expect(firstEight).toContain("place-kapana-q12282547");
    expect(places[0].id).not.toBe("place-11th-of-may-square-plovdiv-q101081340");
  });

  it("links to real, distinct sights in every group with photos for each preview", () => {
    const places = new Map(historyKnowledgePlaces.map(place => [place.id, place]));
    for (const key of discoveryKeys) {
      const ids = discoveryGroups[key];
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) expect(places.has(id), id).toBe(true);
      for (const id of ids.slice(0, 4)) expect(places.get(id)?.media[0]?.url, id).toBeTruthy();
    }
  });

  it("positions Nedkovich House in the Old Town at the museum building", () => {
    const house = historyKnowledgePlaces.find(place => place.id === "place-house-of-nikola-nedkovich-q29961368")!;
    expect(house.coordinates?.lat).toBeCloseTo(42.149816, 4);
    expect(house.coordinates?.lng).toBeCloseTo(24.753688, 4);
    expect(house.coordinates?.accuracy).toBe("approximate_site");
  });
});
