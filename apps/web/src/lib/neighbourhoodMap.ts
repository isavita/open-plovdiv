import L from "leaflet";
import { addCityMap } from "./cityMap";
import { clusterPins } from "./pinLayout";
import type { Point } from "./geo";
import { fitControl, fitWalk, iconSvg, markerButton, positionStops } from "./guideMap";

export type NeighbourhoodPin = Point & { name: string; href: string; id?: string; color?: string };

// Both maps show approximate neighbourhood centres. Only a specific landmark
// has a precise location, so don't offer directions to an arbitrary centre.
export function neighbourhoodMap(el: HTMLElement, fitLabel: string, area?: { center: Point; accent: string }) {
  const map = L.map(el, { scrollWheelZoom: false, zoomAnimation: false, zoomSnap: .5 });
  map.setView(area?.center ?? [42.148, 24.749], area ? 14 : 13);
  const layer = L.layerGroup().addTo(map);
  let places: NeighbourhoodPin[] = [];
  void addCityMap(L, map);
  if (area) {
    L.circle(area.center, {
      radius: 420, color: area.accent, weight: 2, dashArray: "6 7",
      fillOpacity: .07, interactive: false
    }).addTo(map);
  }

  const fit = () => {
    const points = places.map(({lat, lng}): L.LatLngTuple => [lat, lng]);
    if (area) points.push([area.center.lat, area.center.lng]);
    if (points.length) fitWalk(map, points, area ? 15 : 14);
  };
  fitControl(map, fitLabel, fit);

  function draw() {
    layer.clearLayers();
    const groups = map.getZoom() >= 16 ? places.map((_, i) => [i])
      : clusterPins(places.map(p => map.latLngToLayerPoint(p)), 51);
    const positions = positionStops(map, layer, groups.map(([i]) => places[i]), 43);
    groups.forEach((group, i) => {
      const place = places[group[0]];
      const cluster = group.length > 1;
      const title = cluster ? group.length + " · " + group.map(n => places[n].name).join(", ") : place.name;
      const marker = L.marker(positions[i], {
        title,
        icon: L.divIcon({
          className: "guide-pin " + (cluster ? "pin-cluster" : "neighbourhood-pin"),
          html: `<span>${cluster ? group.length : iconSvg(area ? "pin" : "oldTown")}</span>`,
          iconSize: [40, 40], iconAnchor: [20, 20]
        })
      }).addTo(layer);
      markerButton(marker, title);
      if (cluster) {
        marker.on("click", () => {
          const bounds = L.latLngBounds(group.map(n => [places[n].lat, places[n].lng]));
          map.setView(bounds.getCenter(), Math.min(16, Math.max(map.getZoom() + 1, map.getBoundsZoom(bounds, false, L.point(106, 106)))));
          map.getContainer().focus({ preventScroll: true });
        });
        return;
      }
      const color = place.color ?? area?.accent;
      if (color) marker.getElement()?.style.setProperty("--nb-color", color);
      marker.bindTooltip(place.name, { direction: "top", offset: [0, -18] });
      marker.on("click", () => {
        const card = place.id ? document.getElementById("nb-" + place.id) : null;
        if (!card || card.hidden) {
          window.location.assign(place.href);
          return;
        }
        card.scrollIntoView({ block: "center" });
        card.querySelector<HTMLAnchorElement>("h2 a, h3 a")?.focus({preventScroll: true});
        card.classList.remove("nb-card-flash");
        void card.offsetWidth;
        card.classList.add("nb-card-flash");
      });
    });
  }
  map.on("zoomend", draw);
  return (pins: NeighbourhoodPin[]) => {
    places = pins;
    if (!places.length && !area) map.setView([42.148, 24.749], 13);
    else fit();
    draw();
  };
}
