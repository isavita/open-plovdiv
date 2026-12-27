import type * as Leaflet from "leaflet";
import type { HistoryMapData } from "./historyGuide";
import { showMapError } from "./mapLoading";
import { updateQuery } from "./explorer";

type Place = HistoryMapData["places"][number];
type Archive = HistoryMapData["archiveItems"][number];
type Stop = Place | Archive;
type Trail = {
  id: string; title: string; summary: string; color: string; stop_ids: string[];
  walk: { title: string; href: string };
};
type Config = {
  url: string; dataVersion: string; labels: Record<string, string>; routes: Trail[];
};

function node<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, className?: string) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function link(title: string, href: string) {
  const a = node("a", title);
  a.href = href;
  if (href.startsWith("https://") || href.startsWith("http://")) {
    a.target = "_blank";
    a.rel = "noreferrer";
  }
  return a;
}

function image(record: Stop) {
  const { media } = record;
  if (!media) return null;
  const figure = node("figure", "", "landmark-media detail-media");
  const photo = node("img");
  photo.alt = ["name" in record ? record.name : record.title, media.context].filter(Boolean).join(" · ");
  photo.src = media.url;
  photo.loading = "lazy";
  const caption = node("figcaption");
  if (media.context) caption.append(media.context, " · ");
  caption.append(link(media.credit, media.page), " · ", link(media.license, media.licenseUrl));
  figure.append(photo, caption);
  return figure;
}

function facts(rows: [string, string][]) {
  const dl = node("dl", "", "place-facts");
  for (const [name, value] of rows) {
    if (value) dl.append(node("dt", name), node("dd", value));
  }
  return dl;
}

export function setupHistoryMap() {
  const canvas = document.getElementById("history-map-canvas")!;
  const detail = document.getElementById("history-place-detail")!;
  const era = document.querySelector<HTMLSelectElement>("#history-map-era")!;
  const archive = document.querySelector<HTMLSelectElement>("#history-map-archive")!;
  const count = document.getElementById("history-map-count")!;
  const archiveCount = document.getElementById("history-archive-map-count")!;
  const opacity = document.querySelector<HTMLInputElement>("#history-map-opacity")!;
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-history-route]")];
  const config: Config = JSON.parse(document.getElementById("history-map-config")!.textContent!);
  const { labels, routes } = config;
  const initial = new URLSearchParams(location.search);
  let trail = routes.find(route => route.id === initial.get("trail"));
  for (const [select, key] of [[era, "mapEra"], [archive, "mapArchive"]] as const) {
    const value = initial.get(key);
    if (value && [...select.options].some(option => option.value === value)) select.value = value;
  }

  function showPlace(place: Place) {
    const actions = node("div", "", "map-detail-actions");
    actions.append(link(labels.details, place.href), link(labels.directions, place.directions));
    const pic = image(place);
    detail.replaceChildren(...(pic ? [pic] : []), node("p", place.era, "guide-kicker"), node("h2", place.name),
      actions, node("p", place.summary));
    if (place.built || place.architect || place.builder) {
      detail.append(facts([
        [labels.built, place.built], [labels.architect, place.architect],
        [labels.builder, place.builder]
      ]));
    }
    if (place.status && place.status !== place.summary) detail.append(node("p", place.status, "meta"));
    if (place.hasEvents) {
      const events = node("button", labels.atlasPlaceEvents, "link-button");
      events.dataset.atlasPlace = place.id;
      events.type = "button";
      detail.append(events);
    }
    if (place.source) detail.append(link(labels.source + " · " + place.source.title, place.source.url));
  }

  function showArchive(record: Archive) {
    const pic = image(record);
    detail.replaceChildren(...(pic ? [pic] : []), node("p", record.dateDisplay, "guide-kicker"),
      node("h2", record.title), node("p", record.description),
      facts([[labels.archivePlace, record.place], [labels.license, record.source.license]]),
      node("p", record.overlayBounds ? labels.archiveOverlayNote : labels.georeference + " · " + record.georeference, "meta"),
      link(labels.source + " · " + record.source.title, record.source.url));
  }

  function showTrail(route: Trail, stops: Place[]) {
    const list = node("ol", "", "route-stop-list");
    for (const [index, stop] of stops.entries()) {
      const li = node("li");
      li.append(node("strong", String(index + 1)), link(stop.name, stop.href));
      list.append(li);
    }
    detail.replaceChildren(node("p", labels.routeStops + " · " + stops.length, "guide-kicker"),
      node("h2", route.title), node("p", route.summary), list, link(route.walk.title, route.walk.href));
  }

  async function init() {
    const [modules, response] = await Promise.all([
      Promise.all([import("leaflet"), import("./guideMap"), import("./cityMap"), import("./pinLayout")])
        .catch(() => undefined),
      fetch(config.url + "?v=" + config.dataVersion)
    ]);
    if (!modules) {
      detail.replaceChildren();
      showMapError(canvas);
      return;
    }
    const [{ default: L }, { fitControl, fitWalk, iconSvg, markerButton, positionStops }, { addCityMap }, { clusterPins }] = modules;
    if (!response.ok) throw new Error("Unable to load map records");
    const { places, archiveItems }: HistoryMapData = await response.json();
    const map = L.map(canvas, { scrollWheelZoom: false, zoomSnap: .5, zoomAnimation: false }).setView([42.148, 24.749], 15);
    void addCityMap(L, map);
    const markers = L.layerGroup().addTo(map);
    const overlays = L.layerGroup().addTo(map);
    let stops: Stop[] = [];
    let selected: string | undefined;
    let survey: Leaflet.LatLngBounds | undefined;

    function fit() {
      if (survey && archive.value === "map") {
        map.fitBounds(survey, { padding: [8, 8], animate: false });
      } else if (stops.length && (trail || era.value !== "all" || archive.value === "photo")) {
        fitWalk(map, stops.map(stop => [stop.coordinates.lat, stop.coordinates.lng]), 17);
      } else {
        map.setView([42.148, 24.749], 15, { animate: false });
      }
    }
    fitControl(map, labels.fit, fit);

    function draw() {
      markers.clearLayers();
      const groups = map.getZoom() >= 18 || (trail && stops.length <= 10)
        ? stops.map((_, i) => [i])
        : clusterPins(stops.map(item => map.latLngToLayerPoint(item.coordinates)), 53);
      const positions = positionStops(map, markers, groups.map(([i]) => stops[i].coordinates), 43);
      for (const [i, group] of groups.entries()) {
        const item = stops[group[0]];
        const cluster = group.length > 1;
        const title = cluster ? labels.results + " · " + group.length
          : "name" in item ? (trail ? (group[0] + 1) + ". " : "") + item.name : item.title;
        const icon = cluster ? group.length : "name" in item
          ? (trail ? group[0] + 1 : iconSvg("pin")) : iconSvg(item.kind === "map" ? "map" : "book");
        const kind = cluster ? "pin-cluster" : "name" in item ? "marker-era-" + item.eraKey : "archive-mark";
        const marker = L.marker(positions[i], {
          title, riseOnHover: true,
          icon: L.divIcon({
            className: "guide-pin history-mark " + kind + (!cluster && selected === item.id ? " is-selected" : ""),
            html: `<span>${icon}</span>`, iconSize: [40, 40], iconAnchor: [20, 20]
          })
        }).addTo(markers);
        markerButton(marker, title);
        if (cluster) {
          marker.on("click", () => {
            const bounds = L.latLngBounds(group.map(index => {
              const { lat, lng } = stops[index].coordinates;
              return [lat, lng];
            }));
            map.setView(bounds.getCenter(), Math.min(18, Math.max(map.getZoom() + 1, map.getBoundsZoom(bounds, false, L.point(108, 108)))));
            canvas.focus({ preventScroll: true });
          });
          continue;
        }
        marker.bindTooltip(title, { direction: "top", offset: [0, -19] });
        marker.on("click", () => {
          canvas.querySelector(".is-selected")?.classList.remove("is-selected");
          marker.getElement()?.classList.add("is-selected");
          selected = item.id;
          if ("name" in item) showPlace(item);
          else showArchive(item);
          if (matchMedia("(max-width: 900px)").matches) {
            const back = node("button", labels.map, "link-button map-return");
            back.type = "button";
            back.addEventListener("click", () => {
              canvas.scrollIntoView({ block: "center" });
              (marker.getElement() ?? canvas).focus({ preventScroll: true });
            });
            detail.prepend(back);
            detail.scrollIntoView({ block: "start" });
            back.focus({ preventScroll: true });
          }
        });
      }
    }

    function refresh() {
      // Show the whole sheet without markers obscuring the railway. "All
      // archive media" keeps the overlays and interactive pins together.
      const compare = archive.value === "map";
      if (compare) {
        trail = undefined;
        era.value = "all";
      }
      const visible = compare ? [] : places.filter(place => (era.value === "all" || place.eraKey === era.value) &&
        (!trail || trail.stop_ids.includes(place.id)));
      if (trail) {
        const order = trail.stop_ids;
        visible.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      }
      const records = archiveItems.filter(item => archive.value === "all" || archive.value === item.kind);
      const oldMaps = records.filter(record => record.overlayBounds);
      opacity.parentElement!.hidden = !oldMaps.length;
      overlays.clearLayers();
      survey = undefined;
      for (const record of oldMaps) {
        const b = record.overlayBounds!;
        const bounds = L.latLngBounds([b.south, b.west], [b.north, b.east]);
        survey = survey ? survey.extend(bounds) : bounds;
        L.imageOverlay(record.media.url, bounds, {
          alt: record.title, className: "historical-map-overlay", interactive: false,
          opacity: opacity.valueAsNumber / 100, zIndex: 180
        }).addTo(overlays);
      }

      stops = [...visible, ...records.filter(record => !record.overlayBounds)];
      selected = undefined;
      if (visible.length && trail) showTrail(trail, visible);
      else if (records.length && archive.value !== "all") showArchive(records[0]);
      else if (visible.length) showPlace(visible[0]);
      else detail.replaceChildren(node("p", labels.noResults));
      count.hidden = compare;
      count.textContent = visible.length + " " + labels.visiblePlaces;
      archiveCount.textContent = compare && oldMaps.length ? oldMaps[0].dateDisplay :
        (records.length - oldMaps.length) + " " + labels.visibleArchiveItems;
      for (const button of buttons) {
        const active = button.dataset.historyRoute === (trail?.id ?? "all");
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      }
      fit();
      draw();
      updateQuery({ trail: trail?.id, mapEra: era.value === "all" ? undefined : era.value,
        mapArchive: archive.value === "off" ? undefined : archive.value });
    }

    map.on("zoomend", draw);
    opacity.addEventListener("input", () => {
      overlays.eachLayer(layer => {
        if (layer instanceof L.ImageOverlay) layer.setOpacity(opacity.valueAsNumber / 100);
      });
    });
    era.addEventListener("change", () => {
      if (archive.value === "map") archive.value = "off";
      trail = undefined;
      refresh();
    });
    archive.addEventListener("change", refresh);
    for (const button of buttons) {
      button.addEventListener("click", () => {
        trail = routes.find(route => route.id === button.dataset.historyRoute);
        era.value = "all";
        archive.value = "off";
        refresh();
      });
    }
    refresh();
  }

  function start() {
    init().catch(() => {
      const retry = node("button", labels.retry, "link-button");
      retry.type = "button";
      retry.addEventListener("click", start);
      detail.replaceChildren(node("p", labels.error), retry);
    });
  }
  if (!("IntersectionObserver" in window)) return start();
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    start();
  }, { rootMargin: "600px 0px" });
  observer.observe(document.getElementById("landmarks")!);
}
