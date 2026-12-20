#!/usr/bin/env python3
"""Build the Leaflet street layers from an OpenStreetMap PBF, without fetching tiles.

Run with 'uv run scripts/ingest/build_city_map.py bulgaria-latest.osm.pbf'.
The resulting data is © OpenStreetMap contributors, licensed under ODbL 1.0.
See apps/web/public/maps/README.md for provenance and update instructions.
"""
# /// script
# requires-python = ">=3.11"
# dependencies = ["osmium==4.4.0", "shapely==2.2.0"]
# ///
import argparse
from collections import defaultdict
import json
from math import asinh, atan2, degrees, floor, pi, radians, tan
from pathlib import Path

import osmium
from shapely.geometry import LineString, Polygon, box
from shapely.ops import linemerge

DEST = Path(__file__).resolve().parents[2] / "apps/web/public/maps"
# Include the Plovdiv–Asenovgrad railway for the 1928 survey comparison.
EXTENT = box(24.60, 41.96, 25.08, 42.24)
CITY = box(24.63, 42.065, 24.87, 42.23)
CENTRE = box(24.729, 42.131, 24.771, 42.159)
# Integer Web Mercator pixels at zoom 18, relative to a fixed local origin.
SIZE = 256 << 18
ORIGIN = (38150000, 24860000)
BUCKET = 3072


def project(lon, lat):
    x = (lon + 180) / 360 * SIZE
    y = (1 - asinh(tan(radians(lat))) / pi) * SIZE / 2
    return round(x) - ORIGIN[0], round(y) - ORIGIN[1]


def layer_for(t):
    highway = t.get("highway", "").split("_link")[0]
    if t.get("building"):
        return "building"
    if highway:
        if t.get("access") == "private" or t.get("area") == "yes":
            return None
        if highway in ("footway", "steps", "cycleway", "path", "service"):
            return "lane" if highway == "service" else "path"
        if highway == "pedestrian":
            return "walk"
        if highway in ("motorway", "trunk", "primary", "secondary", "tertiary"):
            return "main"
        if highway in ("residential", "unclassified", "living_street", "road"):
            return "road"
    if t.get("railway") == "rail" and not t.get("service"):
        return "rail"
    if t.get("railway") == "miniature":
        return "miniature"
    if t.get("landuse") in ("grass", "forest", "meadow", "village_green", "cemetery", "recreation_ground") or (
        t.get("leisure") in ("garden", "park", "pitch", "nature_reserve", "playground", "golf_course")
        or t.get("natural") in ("wood", "scrub", "grassland")
    ):
        return "park"
    if t.get("landuse") in ("industrial", "railway", "commercial", "retail"):
        return "business"
    if t.get("waterway") in ("canal", "stream"):
        return "stream"
    return None


class Features:
    def __init__(self):
        self.groups = defaultdict(list)
        self.streets = defaultdict(list)

    def add(self, kind, coords, name=None):
        if len(coords) < 2:
            return
        if kind in ("building", "park", "business", "water"):
            if len(coords) < 4 or coords[0] != coords[-1]:
                return
            poly = Polygon(coords)
            if poly.area < (50 if kind == "building" else 380):
                return
            tolerance = {"building": 1.2, "water": 1.5, "park": 2.8, "business": 6}[kind]
            simple = poly.simplify(tolerance).exterior
        else:
            simple = LineString(coords).simplify(1.6, preserve_topology=False)
            if len(simple.coords) < 2 or simple.length < 5:
                return
            if name:
                self.streets[kind, name].append(simple)
        west, north, east, south = simple.bounds
        key = (kind, floor(west / BUCKET), floor(north / BUCKET))
        # Short relative line commands keep the static asset compact.
        pts = list(simple.coords)
        x, y = pts[0]
        parts = [f"M{int(x)} {int(y)}l"]
        for ex, ey in pts[1:]:
            parts.append(f"{int(ex-x)} {int(ey-y)}")
            x, y = ex, ey
        self.groups[key].append((simple.bounds, parts[0] + " ".join(parts[1:])))

    def streets_for_display(self):
        # Merge split OSM ways before choosing label positions. Long roads
        # have repeat labels so they remain identifiable at walking scale.
        for (kind, name), parts in sorted(self.streets.items()):
            lines = linemerge(parts)
            for line in getattr(lines, "geoms", [lines]):
                if line.length < 60:
                    continue
                min_zoom = max({"main": 14, "road": 16, "walk": 15, "lane": 17, "path": 17}[kind],
                               16 if line.length < 480 else 14, 17 if line.length < 200 else 14)
                count = max(1, round(line.length / 1800))
                for i in range(count):
                    distance = (i + 0.5) / count * line.length
                    a, mid, b = [line.interpolate(max(0, distance+d)) for d in (-100, 0, 100)]
                    angle = (round(degrees(atan2(b.y-a.y, b.x-a.x))) + 90) % 180 - 90
                    yield [round(mid.x), round(mid.y), angle, min_zoom, name]

    def save(self, name):
        groups = defaultdict(list)
        for (kind, _, _), batch in sorted(self.groups.items()):
            bounds, paths = zip(*batch)
            left, top, right, bottom = zip(*bounds)
            groups[kind].append([int(min(left)), int(min(top)), int(max(right)), int(max(bottom)), "".join(paths)])
        data = {
            "credit": "© OpenStreetMap contributors · ODbL 1.0 · https://www.openstreetmap.org/copyright",
            "origin": ORIGIN,
            "groups": groups,
            "streets": sorted(self.streets_for_display(), key=lambda row: (row[3], -len(row[4])))
        }
        file = DEST / f"{name}.json"
        file.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")
        print(f"{file.name}: {file.stat().st_size:,} bytes")


def build(source):
    base, detail, region = Features(), Features(), Features()
    west, south, east, north = EXTENT.bounds
    city_west, city_south, city_east, city_north = CITY.bounds
    centre_west, centre_south, centre_east, centre_north = CENTRE.bounds
    # The Maritsa and parks such as Youth Hill and Lauta have boundaries
    # assembled from multiple ways. The individual lines do not enclose them.
    objects = osmium.FileProcessor(source).with_locations().with_areas().with_filter(
        osmium.filter.KeyFilter("landuse", "natural", "leisure", "railway", "highway", "waterway", "building")
    )
    for item in objects:
        if item.is_area():
            water = item.tags.get("natural") == "water" or item.tags.get("waterway") == "riverbank"
            # Closed park ways are already rendered by the normal way pass.
            park = not item.from_way() and layer_for(item.tags) == "park"
            if not (water or park):
                continue
            for outer in item.outer_rings():
                if park and not water:
                    if any(city_west < n.lon < city_east and city_south < n.lat < city_north for n in outer):
                        base.add("park", [project(n.lon, n.lat) for n in outer])
                    continue
                if any(west < n.lon < east and south < n.lat < north for n in outer):
                    layer = base if any(
                        city_west < n.lon < city_east and city_south < n.lat < city_north for n in outer
                    ) else region
                    for ring in [outer, *item.inner_rings(outer)]:
                        layer.add("water", [project(n.lon, n.lat) for n in ring])
            continue
        if not item.is_way() or len(item.nodes) < 2 or not item.nodes[0].location.valid():
            continue
        first = item.nodes[0]
        if not (west < first.lon < east and south < first.lat < north):
            continue
        kind = layer_for(item.tags)
        if not kind:
            continue
        if not (city_west < first.lon < city_east and city_south < first.lat < city_north):
            if kind in ("rail", "main", "road", "stream"):
                region.add(kind, [project(n.lon, n.lat) for n in item.nodes if n.location.valid()])
            continue
        if kind == "building" and not (
            centre_west < first.lon < centre_east and centre_south < first.lat < centre_north
        ):
            continue
        layer = detail if kind in ("building", "lane", "path") else base
        name = item.tags.get("name") if kind in ("main", "road", "walk", "lane", "path") else None
        layer.add(kind, [project(n.lon, n.lat) for n in item.nodes if n.location.valid()], name)
    DEST.mkdir(parents=True, exist_ok=True)
    base.save("city")
    detail.save("detail")
    region.save("region")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pbf", type=Path)
    build(parser.parse_args().pbf)
