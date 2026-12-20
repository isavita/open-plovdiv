import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { dayTripText } from "../i18n/dayTrips";
import { localeCodes } from "../i18n/utils";
import { dayTrips, describeTrip, mapPosition } from "./dayTrips";
import { distanceMeters } from "./geo";
import { guideDirectory } from "./guideDirectory";
import { readBookmarks } from "./savedGuide";

describe("day trips from Plovdiv", () => {
  it("has complete localized visitor notes with no prices or scores", () => {
    const ids = dayTrips.map(trip => trip.id).sort();
    expect(new Set(ids).size).toBe(ids.length);
    expect(Object.keys(dayTripText).sort()).toEqual([...localeCodes].sort());
    for (const lang of localeCodes) {
      const { trips, ...labels } = dayTripText[lang];
      expect(Object.keys(trips).sort(), lang).toEqual(ids);
      expect(Object.values(labels).every(value => value.trim()), lang).toBe(true);
      for (const id of ids) {
        const entry = trips[id];
        const context = lang + "/" + id;
        expect(entry.title.trim(), context).toBeTruthy();
        for (const key of ["see", "travel", "alt"] as const) {
          expect(entry[key].trim().length, context).toBeGreaterThan(8);
          if (lang !== "en") expect(entry[key], context).not.toBe(dayTripText.en.trips[id][key]);
        }
        expect(Object.values(entry).join(" "), context).not.toMatch(/[€$£★☆⭐]|\bBGN\b|\d+\s*лв\.|\d\s*\/\s*(5|10)\b/i);
      }
    }
  });

  it("maps each destination inside the relief and only pairs nearby half days", () => {
    for (const trip of dayTrips) {
      const { x, y } = mapPosition(trip.coordinates);
      expect(x > 0 && x < 100 && y > 0 && y < 100, trip.id).toBe(true);
      const { map, drive, walk } = describeTrip(trip, "en");
      const coordinates = trip.coordinates.lat + "," + trip.coordinates.lng;
      expect(new URL(map).searchParams.get("query")).toBe(coordinates);
      if (trip.transport === "car") {
        const route = new URL(drive!).searchParams;
        expect(route.get("travelmode")).toBe("driving");
        expect(route.get("origin")).toBe("Plovdiv, Bulgaria");
        expect(route.get("destination")).toBe(coordinates);
      }
      if (trip.transport === "train") {
        const route = new URL(walk!).searchParams;
        expect(route.get("travelmode")).toBe("walking");
        expect(route.get("origin")).toBe(trip.walk_from!.lat + "," + trip.walk_from!.lng);
        expect(route.get("destination")).toBe(coordinates);
        expect(distanceMeters(trip.walk_from!, trip.coordinates)).toBeLessThan(3000);
      } else expect(walk).toBeUndefined();
      if (trip.pair_with) {
        const pair = dayTrips.find(item => item.id === trip.pair_with);
        expect(pair?.id).not.toBe(trip.id);
        expect(pair?.pair_with).toBe(trip.id);
        expect(pair?.duration).toBe("half-day");
        expect(distanceMeters(trip.coordinates, pair!.coordinates)).toBeLessThan(30000);
      }
    }
  });

  it("links both directions by station slug and distinguishes the taxi connection", () => {
    const stations: Record<string, string> = {
      "asens-fortress": "asenovgrad", hisarya: "hisar", karlovo: "karlovo", velingrad: "velingrad-jug"
    };
    for (const trip of dayTrips) {
      for (const lang of localeCodes) {
        const { timetable, transportLabel, mode } = describeTrip(trip, lang);
        const station = stations[trip.id];
        if (!station) {
          expect(timetable).toBeUndefined();
          continue;
        }
        expect(mode).toBe("train");
        expect(transportLabel).toBe(dayTripText[lang][trip.id === "asens-fortress" ? "trainTaxi" : "train"]);
        const base = "https://razpisanie.bdz.bg/" + (lang === "bg" ? "bg" : "en");
        expect(timetable?.outbound).toBe(base + "/plovdiv/" + station);
        expect(timetable?.inbound).toBe(base + "/" + station + "/plovdiv");
      }
    }
  });

  it("keeps photographs, sources and saved regional links separate from city pins", () => {
    for (const trip of dayTrips) {
      expect(trip.sources.length).toBeGreaterThan(0);
      expect(trip.photo.credit.trim()).toBeTruthy();
      expect(new URL(trip.photo.page_url).hostname).toBe("commons.wikimedia.org");
      for (const size of [480, 960]) {
        for (const format of ["avif", "webp"]) {
          const file = new URL(`../../public/images/day-trips/${trip.id}-${size}.${format}`, import.meta.url);
          expect(existsSync(file), file.pathname).toBe(true);
        }
      }
    }
    for (const lang of localeCodes) {
      const entries = guideDirectory(lang).filter(item => item.path.startsWith("/day-trips#"));
      expect(entries).toHaveLength(dayTrips.length);
      expect(entries.some(entry => entry.point)).toBe(false);
      const saved = readBookmarks(JSON.stringify([...entries, { path: "/day-trips#../bad", title: "bad" }]));
      expect(saved.size).toBe(dayTrips.length);
      for (const { id } of dayTrips) {
        expect(saved.get("/day-trips#" + id)?.title).toBe(dayTripText[lang].trips[id].title);
      }
    }
  });
});
