import records from "../../../../data/curated/day-trips.json";
import { dayTripText } from "../i18n/dayTrips";
import type { Lang } from "../i18n/ui";
import bounds from "./dayTripBounds.json";
import type { Point } from "./geo";

type Trip = Omit<(typeof records)[number], "duration" | "transport"> & {
  duration: "half-day" | "full-day";
  transport: "train" | "trainTaxi" | "bus" | "car";
};

// Validated in data/schemas/day-trip.schema.json. Order is editorial.
export const dayTrips = records as Trip[];

export function mapPosition(point: Point) {
  return {
    x: (point.lng - bounds.west) * 100 / (bounds.east - bounds.west),
    y: (bounds.north - point.lat) * 100 / (bounds.north - bounds.south)
  };
}

// BDZ uses station names, which can differ from the name of the destination.
// Undated routes open today's timetable and allow a different travel date.
function trainLinks(station: string, lang: Lang) {
  const base = "https://razpisanie.bdz.bg/" + (lang === "bg" ? "bg" : "en");
  return {
    outbound: base + "/plovdiv/" + station,
    inbound: base + "/" + station + "/plovdiv"
  };
}

export function describeTrip(trip: Trip, lang: Lang) {
  const { id, station, transport, coordinates, walk_from } = trip;
  const copy = dayTripText[lang].trips[id];
  const bg = dayTripText.bg.trips[id];
  const mode: "train" | "bus" | "car" = transport === "trainTaxi" ? "train" : transport;
  const point = (p: Point) => encodeURIComponent(p.lat + "," + p.lng);
  const directions = "https://www.google.com/maps/dir/?api=1&destination=" + point(coordinates);
  return {
    ...trip,
    ...copy,
    path: "/day-trips#" + id,
    sign: station === "velingrad-jug" ? "Велинград Юг" : bg.title,
    mode,
    transportLabel: dayTripText[lang][transport],
    timetable: station ? trainLinks(station, lang) : undefined,
    map: "https://www.google.com/maps/search/?api=1&query=" + point(coordinates),
    walk: walk_from ? directions + "&travelmode=walking&origin=" + point(walk_from) : undefined,
    drive: transport === "car" ? directions + "&travelmode=driving&origin=Plovdiv%2C+Bulgaria" : undefined
  };
}
