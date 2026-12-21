import { describe, expect, it } from "vitest";
import { localeCodes } from "../i18n/utils";
import { categoryLabel, distanceKm, formatMoneyBGN, knownHistoryLabel, mediaAttribution, projectStatusLabel, sourceTitle } from "./format";

describe("format utilities", () => {
  it.each(localeCodes)("renders history labels and photo credits in %s", (lang) => {
    for (const key of ["historical_timeline", "mayor_term", "city_centroid", "wikidata_coordinate"]) {
      const label = knownHistoryLabel(key, lang);
      expect(label).toBeTruthy();
      expect(label).not.toBe(key);
    }
    expect(mediaAttribution("Gitanes232 · CC BY-SA 4.0", lang)).toBe("Gitanes232 · CC BY-SA 4.0");
    expect(sourceTitle("OpenStreetMap — way 79173495", lang)).toMatch(/^OpenStreetMap — .+ 79173495$/);
    if (lang !== "en") {
      expect(mediaAttribution("Община Пловдив · official profile photo", lang)).not.toMatch(/official profile photo/);
      expect(mediaAttribution("Unknown / Bulgarian Archives State Agency", lang)).not.toMatch(/^Unknown/);
      expect(knownHistoryLabel("Public web reference; reuse terms not verified", lang)).not.toContain("Public web reference");
      expect(mediaAttribution("Unknown author · Public domain", lang)).not.toMatch(/Unknown author|Public domain/);
    }
  });

  it("localizes Bulgarian source and photo labels while keeping names and identifiers intact", () => {
    expect(mediaAttribution("Община Пловдив · official profile photo", "bg")).toBe("Община Пловдив · официална профилна снимка");
    expect(sourceTitle("Wikipedia — Nebet Tepe", "bg")).toBe("Уикипедия — Небет тепе");
    expect(sourceTitle("Wikimedia Commons — Plovdiv.jpg", "bg", "Изглед от Пловдив")).toBe("Wikimedia Commons — Изглед от Пловдив");
    expect(sourceTitle("OpenStreetMap — way 79173495", "bg")).toBe("OpenStreetMap — линия 79173495");
    expect(knownHistoryLabel("wikidata_coordinate", "bg")).toBe("Координати от Wikidata");
    expect(mediaAttribution("Unknown author · Public domain", "bg")).toBe("Неизвестен автор · Обществено достояние");
    expect(mediaAttribution("Gitanes232 · CC BY-SA 4.0", "bg")).toBe("Gitanes232 · CC BY-SA 4.0");
  });

  it("formats BGN without cents", () => {
    expect(formatMoneyBGN(125000)).toContain("125");
    expect(formatMoneyBGN(125000)).toContain("лв");
  });

  it("returns Bulgarian labels", () => {
    expect(categoryLabel("public_transport")).toBe("Транспорт");
    expect(projectStatusLabel("in_progress")).toBe("В процес");
  });

  it("calculates nearby distances in kilometers", () => {
    const distance = distanceKm(
      { lat: 42.1415, lng: 24.7488 },
      { lat: 42.1428, lng: 24.7467 }
    );
    expect(distance).toBeGreaterThan(0.1);
    expect(distance).toBeLessThan(0.3);
  });

  it("localizes generated history labels for German pages", () => {
    expect(knownHistoryLabel("wikidata_coordinate", "de")).toBe("Wikidata-Koordinaten");
    expect(knownHistoryLabel("Modern period, 1984", "de")).toBe("Moderne Zeit, 1984");
    expect(knownHistoryLabel("not identified in the current public source", "de")).toContain("öffentlichen Quelle");
  });

  it("localizes generated history labels for Japanese pages", () => {
    expect(knownHistoryLabel("wikidata_coordinate", "ja")).toBe("Wikidata座標");
    expect(knownHistoryLabel("Modern period, 1984", "ja")).toBe("現代、1984");
    expect(knownHistoryLabel("not identified in the current public source", "ja")).toContain("現在の公開情報源");
  });

  it("localizes generated history labels for Filipino pages", () => {
    expect(knownHistoryLabel("wikidata_coordinate", "tl")).toBe("Koordinada ng Wikidata");
    expect(knownHistoryLabel("Modern period, 1984", "tl")).toBe("Makabagong panahon, 1984");
    expect(knownHistoryLabel("not identified in the current public source", "tl")).toContain("pinagmulan");
  });

  it("turns imported coordinate source names into reader-facing evidence labels", () => {
    expect(sourceTitle("Wikidata — Nebet Tepe coordinates", "en")).toBe("Coordinates (Wikidata) · Nebet Tepe");
    expect(sourceTitle("Wikidata — Nebet Tepe coordinates", "bg")).toBe("Координати (Wikidata) · Nebet Tepe");
  });
});
