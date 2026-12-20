import type { Point } from "./geo";
import type { createGuideMap, GuidePin, MapView } from "./guideMap";
import { showMapError } from "./mapLoading";

export function setPressed(button: HTMLElement, state: boolean) {
  if (button.getAttribute("aria-pressed") === String(state)) return;
  button.setAttribute("aria-pressed", String(state));
  // A link can open the last filter in a horizontally scrolling row.
  // Scroll only that row so a deep link keeps its vertical position.
  const row = button.parentElement;
  if (!state || !row?.classList.contains("guide-chips") || row.scrollWidth <= row.clientWidth) return;
  const { left, right, width } = button.getBoundingClientRect();
  const bounds = row.getBoundingClientRect();
  if (left < bounds.left + 8 || right > bounds.right - 8) {
    row.scrollLeft += left - bounds.left - (bounds.width - width) / 2;
  }
}

// Only request location on an explicit action. A filter reset, denied request
// or repeated tap must not allow an old callback to reorder the list later.
export function nearMe(onChange: (point?: Point) => void) {
  const button = document.querySelector<HTMLButtonElement>("[data-near-me]")!;
  const message = document.querySelector<HTMLElement>("[data-location-status]")!;
  let request = 0;
  function clear() {
    request++;
    message.textContent = "";
    setPressed(button, false);
  }
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") {
      clear();
      onChange();
      return;
    }
    const id = ++request;
    setPressed(button, true);
    message.textContent = button.dataset.locating!;
    function failed() {
      if (id !== request) return;
      setPressed(button, false);
      message.textContent = button.dataset.error!;
    }
    if (!navigator.geolocation) return failed();
    navigator.geolocation.getCurrentPosition(position => {
      if (id !== request) return;
      message.textContent = button.dataset.origin!;
      onChange({ lat: position.coords.latitude, lng: position.coords.longitude });
    }, failed, { timeout: 9000, maximumAge: 60000 });
  });
  return clear;
}

export function updateQuery(values: Record<string, string | undefined>, hash = location.hash) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  url.hash = hash;
  history.replaceState(history.state, "", url);
}

export function mapPanel(onSelect: (id: string) => void, onToggle: (visible: boolean) => void) {
  const toggle = document.querySelector<HTMLButtonElement>("[data-map-toggle]")!;
  const panel = document.querySelector<HTMLElement>("[data-map-panel]")!;
  const el = panel.querySelector<HTMLElement>("[data-map-canvas]")!;
  const { title, fit, directions, details } = el.dataset;
  let map: ReturnType<typeof createGuideMap> | undefined;
  let pending: Promise<void> | undefined;
  let points: GuidePin[] = [];
  let view: MapView = {};

  function load() {
    if (map) return Promise.resolve();
    if (!pending) pending = import("./guideMap").then(({ createGuideMap }) => {
      if (panel.hidden) return;
      map = createGuideMap(el, { title: title!, fit: fit!, directions: directions!, details: details! }, onSelect);
      map.render(points, view);
    }).catch(() => {
      showMapError(el);
    }).finally(() => { pending = undefined; });
    return pending;
  }
  function setVisible(show: boolean) {
    setPressed(toggle, show);
    panel.hidden = !show;
    panel.parentElement!.classList.toggle("with-map", show);
    if (show) {
      if (map) map.render(points, view);
      else void load();
    }
  }
  toggle.addEventListener("click", () => {
    setVisible(Boolean(panel.hidden));
    onToggle(!panel.hidden);
    if (!panel.hidden) panel.scrollIntoView({ block: "nearest" });
  });

  return {
    setVisible,
    isVisible: () => !panel.hidden,
    render(next: GuidePin[], options: MapView) {
      points = next;
      view = options;
      if (!panel.hidden) map?.render(next, view);
    },
    async select(id: string) {
      if (panel.hidden) return;
      await load();
      if (!panel.hidden) map?.show(id, false);
    },
    async show(id: string) {
      if (panel.hidden) setVisible(true);
      panel.scrollIntoView({ block: "nearest" });
      await load();
      map?.show(id);
    }
  };
}
