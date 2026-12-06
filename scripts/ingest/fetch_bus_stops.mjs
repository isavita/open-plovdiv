import fs from "node:fs";
import path from "node:path";
import process from "node:process";

/**
 * Fetches every public-transport stop inside Plovdiv's six districts from
 * OpenStreetMap (Overpass API) and commits the result to
 * data/curated/bus-stops-osm.json, so builds stay offline. The report map on
 * /community/bus-stops loads it as a static file.
 *
 * - One Overpass query per district relation, so each stop carries the
 *   district whose administration receives reports about it.
 * - `ref` is the public stop number used on Plovdiv's arrival boards.
 * - Duplicates (a highway=bus_stop node and a platform node for the same
 *   stop) are merged by stop number, and by name + distance when a node has
 *   no number.
 *
 * Data © OpenStreetMap contributors, ODbL 1.0.
 *
 * Usage: node scripts/ingest/fetch_bus_stops.mjs
 */

const root = process.cwd();
const outPath = path.join(root, "data/curated/bus-stops-osm.json");
const USER_AGENT = "open-plovdiv-bus-stops/1.0 (https://github.com/isavita/open-plovdiv; one-off curated data build)";
const ENDPOINTS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter"];

// OSM admin relations of the six district administrations (admin_level 9).
const DISTRICTS = [
  { name_bg: "Централен", relation: 7289744 },
  { name_bg: "Източен", relation: 7289748 },
  { name_bg: "Западен", relation: 7289746 },
  { name_bg: "Северен", relation: 7289747 },
  { name_bg: "Южен", relation: 7289743 },
  { name_bg: "Тракия", relation: 7289745 }
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function haversineMeters(a, b) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

async function overpass(query) {
  let lastError;
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const endpoint = ENDPOINTS[attempt % ENDPOINTS.length];
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "User-Agent": USER_AGENT, "Content-Type": "application/x-www-form-urlencoded" },
        body: `data=${encodeURIComponent(query)}`
      });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText} from ${endpoint}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      console.warn(`  retrying after: ${error.message}`);
      await sleep(5000 * (attempt + 1));
    }
  }
  throw lastError;
}

function districtQuery(relation) {
  return `[out:json][timeout:90];
area(id:${3600000000 + relation})->.district;
(
  node(area.district)["highway"="bus_stop"];
  node(area.district)["public_transport"="platform"]["bus"="yes"];
  node(area.district)["public_transport"="platform"]["trolleybus"="yes"];
);
out body;`;
}

const cleanName = (value) => (value ? String(value).replace(/\s+/g, " ").trim() : null);
const cleanRef = (value) => {
  const ref = String(value ?? "").trim();
  return /^[0-9]{1,4}$/.test(ref) ? ref : null;
};

const raw = [];
for (const district of DISTRICTS) {
  console.log(`fetching ${district.name_bg} (relation ${district.relation})`);
  const json = await overpass(districtQuery(district.relation));
  for (const element of json.elements ?? []) {
    if (element.type !== "node") continue;
    const tags = element.tags ?? {};
    raw.push({
      osm_node_id: element.id,
      code: cleanRef(tags.ref),
      name_bg: cleanName(tags["name:bg"] ?? tags.name),
      lat: Number(element.lat.toFixed(6)),
      lng: Number(element.lon.toFixed(6)),
      district_bg: district.name_bg,
      busStopTag: tags.highway === "bus_stop"
    });
  }
  console.log(`  ${json.elements?.length ?? 0} nodes`);
  await sleep(4000);
}

// A node on a district border can come back twice; keep the first district.
const byNode = new Map();
for (const stop of raw) if (!byNode.has(stop.osm_node_id)) byNode.set(stop.osm_node_id, stop);

// Merge duplicates that share a stop number: prefer the highway=bus_stop node
// (that is where the sign stands), then the one with a name.
const byCode = new Map();
const withoutCode = [];
for (const stop of byNode.values()) {
  if (!stop.code) {
    withoutCode.push(stop);
    continue;
  }
  const current = byCode.get(stop.code);
  const better =
    !current ||
    (stop.busStopTag && !current.busStopTag) ||
    (stop.busStopTag === current.busStopTag && !current.name_bg && stop.name_bg);
  if (better) byCode.set(stop.code, stop);
}

// A numberless node within 30 m of a numbered stop of the same name is the
// same stop drawn twice; so is a numberless pair of the same name.
const kept = [...byCode.values()];
for (const stop of withoutCode.sort((a, b) => Number(b.busStopTag) - Number(a.busStopTag))) {
  const duplicate = kept.some(
    (other) => (!stop.name_bg || !other.name_bg || other.name_bg === stop.name_bg) && haversineMeters(stop, other) < 30
  );
  if (!duplicate) kept.push(stop);
}

// Only numbered stops: the number is how a report identifies the stop (an
// unnumbered node is usually a private shuttle or an untagged duplicate).
const stops = kept
  .filter((stop) => stop.code)
  .map(({ busStopTag, ...stop }) => stop)
  .sort((a, b) => Number(a.code) - Number(b.code));

const output = {
  source: "OpenStreetMap",
  source_url: "https://www.openstreetmap.org/",
  license: "ODbL 1.0",
  license_url: "https://opendatacommons.org/licenses/odbl/1-0/",
  attribution: "© OpenStreetMap contributors",
  fetched_at: new Date().toISOString().slice(0, 10),
  stops
};

fs.writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`);
const counts = Object.fromEntries(DISTRICTS.map((d) => [d.name_bg, stops.filter((s) => s.district_bg === d.name_bg).length]));
console.log(
  `wrote ${stops.length} numbered stops to ${path.relative(root, outPath)}`,
  counts
);
