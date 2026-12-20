import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { historyKnowledgePlaces } from "./data";

type Batch = [number, number, number, number, string];
function snapshot(name: string) {
  return JSON.parse(readFileSync(new URL(`../../public/maps/${name}.json`, import.meta.url), "utf8")) as {
    origin: [number, number];
    groups: Record<string, Batch[]>;
  };
}

describe("local map data", () => {
  const city = snapshot("city");
  it("keeps the street, Old Town and regional drawings in the same coordinate system", () => {
    for (const [name, layers] of [
      ["city", ["main", "road", "walk", "water", "rail", "miniature", "park"]],
      ["detail", ["building", "lane", "path"]],
      ["region", ["main", "road", "rail", "water"]]
    ] as const) {
      const data = snapshot(name);
      expect(data.origin).toEqual(city.origin);
      for (const layer of layers) {
        expect(data.groups[layer]?.length, name + "/" + layer).toBeGreaterThan(0);
      }
      for (const [x1, y1, x2, y2, path] of Object.values(data.groups).flat()) {
        expect(x1 <= x2 && y1 <= y2 && path.startsWith("M"), name).toBe(true);
      }
    }
  });

  it("draws the miniature railway at the visitor entrance on Youth Hill", () => {
    const station = historyKnowledgePlaces.find(place => place.id === "place-childrens-railway");
    const { lat, lng } = station!.coordinates!;
    const size = 256 * 2 ** 18;
    const x = (lng + 180) / 360 * size - city.origin[0];
    const y = (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) * size / 2 - city.origin[1];
    const near = ([west, north, east, south]: Batch) =>
      x >= west - 50 && x <= east + 50 && y >= north - 50 && y <= south + 50;
    expect(city.groups.miniature.some(near)).toBe(true);
    expect(city.groups.park.some(near)).toBe(true);
  });
});
