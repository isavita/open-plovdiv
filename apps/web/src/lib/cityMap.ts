import type * as Leaflet from "leaflet";
import leafletStyles from "leaflet/dist/leaflet.css?inline";
import { romanizeBulgarian } from "./bulgarianTransliteration";
import { showMapError } from "./mapLoading";

type Engine = typeof Leaflet;
type Batch = [west: number, north: number, east: number, south: number, path: string];
type Street = [x: number, y: number, angle: number, minZoom: number, name: string];
type Data = { origin: [number, number]; groups: Record<string, Batch[]>; streets: Street[] };
type Label = { x: number; y: number; angle: number; text: string; kind: "river" | "district" | "street" | "park" | "station" };

const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>';
const snapshots = new Map<string, Promise<Data>>();
const paths = new WeakMap<Batch, Path2D>();
const tileSize = 256;

// Astro hoists a normal CSS import into every page with a saved-list dialog.
// Load the Leaflet rules with the map module, before the site's overrides.
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = leafletStyles;
  document.head.prepend(style);
}

function load(name: "city" | "detail" | "region"): Promise<Data> {
  const cached = snapshots.get(name);
  if (cached) return cached;
  const pending = fetch(`/maps/${name}.json`).then(response => {
    if (!response.ok) throw new Error("Map layer unavailable");
    return response.json() as Promise<Data>;
  }).catch(error => {
    snapshots.delete(name);
    throw error;
  });
  snapshots.set(name, pending);
  return pending;
}

const areas: Array<[number, number, string, number, number?]> = [
  [42.14185, 24.74993, "Пловдив", 10],
  [42.00736, 24.87627, "Асеновград", 10],
  [42.08719, 24.81998, "Крумово", 11],
  [42.10019, 24.86895, "Катуница", 12],
  [42.03378, 24.78782, "Куклен", 12],
  [42.13423, 24.93748, "Садово", 11],
  [42.1500, 24.7484, "Капана", 14],
  [42.1482, 24.7530, "Старият град", 14],
  [42.1506, 24.7361, "Мараша", 13],
  [42.1443, 24.7657, "Каменица", 12],
  [42.1576, 24.7456, "Кършияка", 12],
  [42.1644, 24.7401, "Филипово", 13],
  [42.1539, 24.7834, "Столипиново", 13],
  [42.1520, 24.7911, "Изгрев", 14],
  [42.1317, 24.7076, "Христо Смирненски", 12],
  [42.1325, 24.7627, "Съдийски", 13],
  [42.1237, 24.7327, "Въстанически", 12],
  [42.1352, 24.7858, "Тракия", 12],
  [42.14363, 24.7070, "Гребен канал", 13, -41],
  [42.1550, 24.7497, "Марица", 12, -9],
  [42.1533, 24.7235, "Марица", 13, -3],
  [42.1563, 24.7669, "Марица", 14, 12],
  [42.1423, 24.6951, "Марица", 14, -24],
  [42.1630, 24.7839, "Марица", 13, -25]
];

// These are orientation labels, not interactive attractions. Keep the local
// names from signs legible even at the street zoom used for walking.
const waypoints: Array<[number, number, string, number, "park" | "station"]> = [
  [42.13653, 24.73042, "Младежки хълм", 14, "park"],
  [42.1445, 24.73838, "Бунарджик", 15, "park"],
  [42.14158, 24.74687, "Цар-Симеонова градина", 15, "park"],
  [42.14565, 24.74665, "Данов хълм", 16, "park"],
  [42.13833, 24.77879, "Лаута", 14, "park"],
  [42.13442, 24.74137, "Централна гара", 14, "station"],
  [42.13577, 24.74428, "Автогара Юг", 16, "station"],
  [42.13328, 24.74246, "Автогара Родопи", 16, "station"],
  [42.16435, 24.73588, "Автогара Север", 16, "station"],
  [42.13508, 24.72969, "Пионер", 16, "station"],
  [42.13746, 24.72786, "Снежанка", 17, "station"],
  [42.13854, 24.72937, "Панорама", 16, "station"]
];

// Lay out all labels once per zoom in world pixels. Neighbouring tiles then
// draw exactly the same text across the seam, including on high-DPI screens.
function labelsAtZoom(L: Engine, data: Data[], zoom: number, oldTown: string): Label[] {
  const cyrillic = ["bg", "ru", "uk"].includes(document.documentElement.lang);
  const labels: Label[] = [];
  const occupied = new Set<string>();
  const add = (x: number, y: number, name: string, rotation: number, kind: Label["kind"]) => {
    const angle = rotation * Math.PI / 180;
    const text = name === "Старият град" ? oldTown : cyrillic ? name : romanizeBulgarian(name);
    const halfWidth = Math.max(23, text.length * (kind === "street" ? 3.45 : 4.7));
    const cells = [];
    for (let offset = -halfWidth; offset <= halfWidth; offset += 9) {
      const col = Math.floor((x + Math.cos(angle) * offset) / 17);
      const row = Math.floor((y + Math.sin(angle) * offset) / 17);
      for (const dx of [0, 1]) for (const dy of [0, 1]) {
        const cell = `${col + dx}/${row + dy}`;
        if (occupied.has(cell)) return;
        cells.push(cell);
      }
    }
    cells.forEach(cell => occupied.add(cell));
    labels.push({ x, y, text, angle, kind });
  };
  for (const [lat, lng, name, min, rotation] of areas) {
    if (zoom < min || (zoom > 16 && !rotation)) continue;
    if (name === "Пловдив" && zoom >= 12) continue;
    const p = L.CRS.EPSG3857.latLngToPoint(L.latLng(lat, lng), zoom);
    add(p.x, p.y, name, rotation ?? 0, rotation ? "river" : "district");
  }
  for (const [lat, lng, name, min, kind] of waypoints) {
    if (zoom < min) continue;
    const p = L.CRS.EPSG3857.latLngToPoint(L.latLng(lat, lng), zoom);
    add(p.x, p.y + (kind === "station" ? 15 : 0), name, 0, kind);
  }
  const scale = 2 ** (zoom - 18);
  for (const { streets, origin } of data) {
    for (const [x, y, angle, min, name] of streets) {
      if (min > zoom) continue;
      add((x + origin[0]) * scale, (y + origin[1]) * scale, name.replace(/^(?:ул|бул)\.\s*/, ""), angle, "street");
    }
  }
  return labels;
}

function drawStreets(ctx: CanvasRenderingContext2D, tile: Leaflet.Coords, layers: Data[]) {
  const scale = 2 ** (tile.z - 18);
  const [ox, oy] = layers[0].origin;
  const left = tile.x * tileSize / scale - ox;
  const top = tile.y * tileSize / scale - oy;
  const length = tileSize / scale;
  ctx.fillStyle = "#f1ecde";
  ctx.fillRect(0, 0, tileSize, tileSize);
  ctx.save();
  ctx.scale(scale, scale);
  ctx.translate(-left, -top);
  ctx.lineCap = ctx.lineJoin = "round";

  const paint = (kind: string, colour: string, width = 0, dash: number[] = []) => {
    ctx.fillStyle = ctx.strokeStyle = colour;
    ctx.lineWidth = width / scale;
    ctx.setLineDash(dash.map(step => step / scale));
    for (const layer of layers) {
      for (const batch of layer.groups[kind] ?? []) {
        const [x, y, maxX, maxY] = batch;
        const margin = (width + 2) / scale;
        if (maxX < left - margin || x > left + length + margin || maxY < top - margin || y > top + length + margin) continue;
        let path = paths.get(batch);
        if (!path) { path = new Path2D(batch[4]); paths.set(batch, path); }
        if (width) ctx.stroke(path);
        else ctx.fill(path, kind === "water" ? "evenodd" : "nonzero");
      }
    }
  };
  const street = Math.max(1.65, 18 * scale ** .74);
  const main = Math.max(tile.z < 12 ? 1.45 : 3.5, 32 * scale ** .75);
  paint("business", "#e6e3d9");
  paint("park", "#bcd7b3");
  paint("stream", "#9bcfcf", Math.max(1, 4 * scale));
  paint("water", "#8dcbd3");
  if (tile.z >= 16) paint("building", "#ded1bf");
  if (tile.z >= 13) {
    paint("rail", "#c2b6ab", 2.4);
    paint("rail", "#f6f4ed", 1.4, [4, 4]);
  }
  if (tile.z >= 15) {
    paint("lane", "#fffdf8", street * .66);
    paint("path", "#bbaa90", Math.max(1.3, 1.4 * scale), [3, 4]);
    paint("miniature", "#995035", 3);
    paint("miniature", "#fff8dc", 1.6, [4, 5]);
  }
  if (tile.z >= 12) {
    paint("road", "#ded5c4", street + 1.4);
    paint("road", "#fffefa", street);
  }
  paint("walk", "#f6cd85", street + 1.8);
  paint("walk", "#fff0cc", street);
  paint("main", "#dbbf8f", main + 1.7);
  paint("main", "#fff7dc", main);
  if (tile.z < 13) {
    // Keep the modern railway visible under the historical survey.
    paint("rail", "#766956", 2.1);
    paint("rail", "#fffaf1", 1.1, [3, 3]);
  }
  ctx.restore();
}

function drawNames(ctx: CanvasRenderingContext2D, tile: Leaflet.Coords, labels: Label[]) {
  for (const label of labels) {
    const x = label.x - tile.x * tileSize;
    const y = label.y - tile.y * tileSize;
    if (x < -180 || y < -180 || x > tileSize + 180 || y > tileSize + 180) continue;
    const district = label.kind === "district";
    const river = label.kind === "river";
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(label.angle);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = river ? "italic 15px Georgia, serif" : district ? "bold 12px system-ui" :
      label.kind === "street" ? "500 11px system-ui" : "600 12px system-ui";
    ctx.lineWidth = 3.5;
    ctx.lineJoin = "round";
    ctx.strokeStyle = river ? "#aadce0" : "#fffdf1ed";
    ctx.fillStyle = river ? "#27647a" : district ? "#686453" : label.kind === "park" ? "#315c3c" :
      label.kind === "station" ? "#82412c" : "#645d50";
    const name = district ? label.text.toUpperCase() : label.text;
    ctx.strokeText(name, 0, 0);
    ctx.fillText(name, 0, 0);
    ctx.restore();
  }
}

export function streetTiles(L: Engine) {
  return L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution });
}

/** Local by default. The standard street layer can be selected for areas
 * outside Plovdiv or more detail. Keep both layers under Leaflet controls. */
export async function addCityMap(L: Engine, map: Leaflet.Map, oldTown = document.body.dataset.mapOldTown ?? "Stariyat grad") {
  map.setMaxZoom(19);
  map.setMinZoom(10);
  map.attributionControl.setPrefix(false);
  // Unlike a window resize, opening filters, replacing a detail panel, or
  // revealing a hidden map doesn't automatically update Leaflet's viewport.
  if (typeof ResizeObserver !== "undefined") {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = container;
      if (width && height && !map.getSize().equals(L.point(width, height))) {
        map.invalidateSize({ animate: false, debounceMoveend: true });
      }
    });
    observer.observe(container);
    map.once("unload", () => observer.disconnect());
  }
  const street = streetTiles(L);
  // One unavailable tile need not disrupt an otherwise usable map. Warn if
  // the whole fallback layer is unavailable (for example while offline).
  let painted = false;
  street.on("loading", () => { painted = false; });
  street.on("tileload", () => {
    painted = true;
    map.getContainer().querySelector(".map-retry")?.remove();
  });
  street.on("load", () => {
    if (!painted && map.hasLayer(street)) showMapError(map.getContainer());
  });
  street.on("remove", () => map.getContainer().querySelector(".map-retry")?.remove());
  let base: Data;
  try {
    base = await load("city");
    if (typeof Path2D !== "function") throw new Error("Canvas paths unavailable");
  } catch {
    street.addTo(map);
    return;
  }
  const layers = [base];
  const names = new Map<number, Label[]>();
  class CityLayer extends L.GridLayer {
    protected createTile(tile: Leaflet.Coords): HTMLElement {
      const canvas = document.createElement("canvas");
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = canvas.height = Math.round(tileSize * ratio);
      const ctx = canvas.getContext("2d")!;
      ctx.scale(ratio, ratio);
      drawStreets(ctx, tile, layers);
      if (!names.has(tile.z)) names.set(tile.z, labelsAtZoom(L, layers, tile.z, oldTown));
      drawNames(ctx, tile, names.get(tile.z)!);
      return canvas;
    }
  }
  const city = new CityLayer({ attribution, tileSize, noWrap: true, keepBuffer: 1 });
  // Match EXTENT in build_city_map.py. Panning beyond this snapshot would
  // otherwise leave visitors looking at a blank map with no way back.
  const coverage = L.latLngBounds([41.96, 24.60], [42.24, 25.08]);
  const cityBounds = L.latLngBounds([42.065, 24.63], [42.23, 24.87]);
  city.on("add", () => map.setMaxBounds(coverage));
  city.on("remove", () => map.setMaxBounds());
  map.whenReady(() => (coverage.contains(map.getCenter()) ? city : street).addTo(map));
  L.control.layers({ "Open Plovdiv": city, OpenStreetMap: street }, {}, { position: "topright" }).addTo(map);
  const requested = new Set<string>();
  function addLayer(name: "detail" | "region") {
    if (requested.has(name)) return;
    requested.add(name);
    load(name).then(layer => {
      layers.push(layer);
      names.clear();
      if (map.hasLayer(city)) city.redraw();
    }).catch(() => requested.delete(name));
  }
  function updateLayers() {
    if (!map.hasLayer(city)) return;
    if (map.getZoom() >= 15) addLayer("detail");
    if (!cityBounds.contains(map.getBounds())) addLayer("region");
  }
  map.on("moveend baselayerchange", updateLayers);
  map.whenReady(updateLayers);
}
