import L from "leaflet";
import { addCityMap } from "./cityMap";
import { guideIcons } from "./guideIcons";
import { distanceMeters, walkingDirections, type Point } from "./geo";
import { clusterPins, spreadPins } from "./pinLayout";

export type GuidePin = Point & {
  id: string;
  name: string;
  icon: keyof typeof guideIcons;
  href: string;
  subtitle?: string;
  index?: number;
};
export type MapWalk = { line: [number, number][]; accent: string };
export type MapView = { walk?: MapWalk; fitResults?: boolean; origin?: Point };
type Text = { fit: string; directions: string; details: string; title: string };
const latlng = (p: Point): L.LatLngTuple => [p.lat, p.lng];

export function iconSvg(name: keyof typeof guideIcons) {
  return `<svg class="guide-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="${guideIcons[name]}" /></svg>`;
}

export function markerButton(marker: L.Marker, label: string) {
  const node = marker.getElement();
  node?.setAttribute("aria-label", label);
  // Custom markers can activate a cluster, a link or a popup. Avoid a
  // second keypress on markers for which Leaflet handles Enter itself.
  node?.addEventListener("keydown", e => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      marker.fire("click", { latlng: marker.getLatLng() });
    }
  });
}

export function fitControl(map: L.Map, name: string, fit: () => void) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "guide-map-fit";
  button.setAttribute("aria-label", name);
  button.title = name;
  button.innerHTML = iconSvg("expand");
  button.addEventListener("click", fit);
  L.DomEvent.disableClickPropagation(button);
  const control = new L.Control({ position: "topleft" });
  control.onAdd = () => button;
  control.addTo(map);
}

// The zoom and recenter buttons occupy the leftmost 55px of the map.
// Reserve room for half a marker next to them as well.
export function fitWalk(map: L.Map, points: L.LatLngTuple[], maxZoom: number) {
  map.fitBounds(points, { paddingTopLeft: [80, 58], paddingBottomRight: [57, 55], maxZoom, animate: false });
}

// Draw a fine leader to any marker displaced by nearby pins or controls.
export function positionStops(map: L.Map, layer: L.LayerGroup, pins: Point[], gap: number, origin?: Point) {
  const points = pins.map(p => map.latLngToContainerPoint(latlng(p)));
  const size = map.getSize();
  const start = origin && map.latLngToContainerPoint(latlng(origin));
  return spreadPins(points, gap, { width: size.x, height: size.y }, start).map(({ x, y }, i) => {
    const pos = map.containerPointToLatLng([x, y]);
    if (Math.hypot(x - points[i].x, y - points[i].y) > 1) {
      L.polyline([pos, latlng(pins[i])], { color: "#284b4a", weight: 2, dashArray: "3 3", interactive: false }).addTo(layer);
    }
    return pos;
  });
}

export function createGuideMap(el: HTMLElement, labels: Text, onSelect: (id: string) => void) {
  const centre: L.LatLngTuple = [42.148, 24.749];
  const defaultZoom = el.id === "places-map" ? 15 : 14.5;
  const map = L.map(el, { scrollWheelZoom: false, zoomSnap: .5, zoomAnimation: false }).setView(centre, defaultZoom);
  void addCityMap(L, map);
  const pins = L.layerGroup().addTo(map);
  const lines = L.layerGroup().addTo(map);
  const markers = new Map<string, L.Marker>();
  let points: GuidePin[] = [];
  let route: MapWalk | undefined;
  let origin: Point | undefined;
  let selected: string | undefined;

  function fit() {
    const coords = [...(route?.line ?? []), ...points.map(latlng)];
    if (origin) coords.push(latlng(origin));
    if (route && coords.length) fitWalk(map, coords, 17);
    else if (coords.length) map.fitBounds(coords, { padding: [46, 52], maxZoom: 17, animate: false });
  }
  fitControl(map, labels.fit, fit);

  function popup(pin: GuidePin) {
    const box = document.createElement("div");
    box.className = "guide-popup";
    const title = document.createElement("strong");
    title.textContent = pin.name;
    box.append(title);
    if (pin.subtitle) {
      const text = document.createElement("span");
      text.textContent = pin.subtitle;
      box.append(text);
    }
    const details = document.createElement("a");
    details.href = pin.href;
    details.textContent = labels.details;
    const go = document.createElement("a");
    go.href = walkingDirections(pin);
    go.target = "_blank";
    go.rel = "noreferrer";
    go.textContent = labels.directions;
    box.append(details, go);
    return box;
  }

  function draw() {
    pins.clearLayers();
    markers.clear();
    if (origin) {
      L.circleMarker(latlng(origin), {
        radius: 8, weight: 3, color: "#fff", fillColor: "#1456cf", fillOpacity: 1,
        className: "guide-origin", interactive: false
      }).addTo(pins);
    }
    const pixels = points.map(p => map.latLngToLayerPoint(latlng(p)));
    const separate = !!route || map.getZoom() >= 18;
    const groups = separate ? points.map((_, i) => [i]) : clusterPins(pixels, 54);
    const positions = positionStops(map, pins, groups.map(([first]) => points[first]), separate ? 41 : 49, origin);
    for (const [pinIndex, group] of groups.entries()) {
      const index = group[0];
      const p = points[index];
      const cluster = group.length > 1;
      const title = cluster ? `${labels.title} · ${group.length}` : p.name;
      const titleText = p.index ? `${p.index}. ${title}` : title;
      const pos = positions[pinIndex];
      const kind = cluster ? "cluster" : p.index ? "stop" : p.icon;
      const marker = L.marker(pos, {
        title: titleText,
        riseOnHover: true,
        icon: L.divIcon({
          className: "guide-pin pin-" + kind,
          html: `<span>${cluster ? group.length : p.index ?? iconSvg(p.icon)}</span>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
          popupAnchor: [0, -16]
        })
      }).addTo(pins);
      markerButton(marker, titleText);
      if (cluster) {
        marker.on("click", () => {
          const section = group.map(i => latlng(points[i]));
          const bounds = L.latLngBounds(section);
          map.setView(bounds.getCenter(), Math.min(18, Math.max(map.getZoom() + 1, map.getBoundsZoom(bounds, false, L.point(98, 98)))));
          const first = markers.get(p.id);
          first?.getElement()?.focus({ preventScroll: true });
        });
        continue;
      }
      markers.set(p.id, marker);
      const side = el.clientWidth < 460 ? 8 : 68;
      marker.bindPopup(() => popup(p), {
        minWidth: 154, maxWidth: Math.max(154, Math.min(258, el.clientWidth - 80)),
        maxHeight: Math.max(120, el.clientHeight - 100),
        autoPanPaddingTopLeft: L.point(side, 10), autoPanPaddingBottomRight: L.point(side, 26)
      });
      marker.on("popupopen", () => {
        selected = p.id;
        onSelect(p.id);
        marker.getElement()?.classList.add("is-selected");
      });
      marker.on("popupclose", () => marker.getElement()?.classList.remove("is-selected"));
      if (p.id === selected) marker.getElement()?.classList.add("is-selected");
    }
  }
  map.on("zoomend", draw);

  return {
    render(next: GuidePin[], view: MapView = {}) {
      points = next;
      route = view.walk;
      // A visitor planning from another city can still sort by distance.
      // Keep the map on Plovdiv if their location is outside its coverage.
      origin = view.origin && L.latLngBounds([42.065, 24.63], [42.23, 24.87]).contains(view.origin)
        ? view.origin : undefined;
      el.classList.toggle("has-origin", Boolean(origin));
      selected = undefined;
      lines.clearLayers();
      map.invalidateSize({ animate: false });
      if (route?.line.length) {
        L.polyline(route.line, { color: "#fffdf7", weight: 9, interactive: false }).addTo(lines);
        L.polyline(route.line, { color: route.accent, weight: 5, interactive: false }).addTo(lines);
      }
      if (origin && !route) {
        // The list is in distance order. Show a walkable selection first.
        // The fit control always restores every matching pin.
        const here = origin;
        const local = points.slice(0, 5).filter((p, i) => i === 0 || distanceMeters(here, p) <= 1000);
        fitWalk(map, [latlng(here), ...local.map(latlng)], 17);
      } else if (view.fitResults !== false) fit();
      else map.setView(centre, defaultZoom, { animate: false });
      draw();
    },
    show(id: string, focus = true) {
      const pin = points.find(p => p.id === id);
      if (!pin) return;
      if (selected) markers.get(selected)?.getElement()?.classList.remove("is-selected");
      selected = id;
      map.invalidateSize({ animate: false });
      if (origin && !focus) {
        // A link from a sight should show how the two points relate.
        map.closePopup();
        fitWalk(map, [latlng(origin), latlng(pin)], 18);
        draw();
        const marker = markers.get(id);
        if (marker) return;
      }
      map.setView(latlng(pin), 18, { animate: false });
      const marker = markers.get(id);
      marker?.openPopup();
      if (focus) marker?.getElement()?.focus({ preventScroll: true });
    },
    resize() { map.invalidateSize({ animate: false }); }
  };
}
