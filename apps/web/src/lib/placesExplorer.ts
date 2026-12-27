import { distanceMeters, displayDistance, type Point } from "./geo";
import { mapPanel, nearMe, setPressed, updateQuery } from "./explorer";
import { matchesSearchText } from "./searchCore";
import type { GuidePin, MapWalk } from "./guideMap";

type Entry = Omit<GuidePin, "lat" | "lng"> & {
  coords: Point | null;
  archive: boolean;
  thenNow: boolean;
  category: string;
  era: string;
  search: string;
};
type Walk = MapWalk & {
  id: string;
  title: string;
  href: string;
  km?: string;
  minutes: number;
  stops: { id: string; index: number }[];
  nearbyIds: string[];
  detourCount: number;
};
type Config = {
  locale: string;
  batch: number;
  entries: Entry[];
  groups: Record<string, string[]>;
  routes: Walk[];
  words: { km: string; minutes: string; stops: string; nearRoute: string; nearPlusDetours: string; hideNearby: string };
};

export function initPlaces() {
  const el = (key: string) => document.getElementById("places-" + key)!;
  const { locale, entries, batch, groups, routes, words }: Config = JSON.parse(el("config").textContent!);
  const url = new URL(location.href);
  const search = el("search") as HTMLInputElement;
  const list = el("list");
  const filters = el("filters") as HTMLDetailsElement;
  const count = el("count").querySelector("strong")!;
  const more = el("load-more");
  const reset = el("reset");
  const near = el("route-nearby");
  const active = el("route-active");
  const line = document.querySelector<HTMLElement>("[data-straight]")!;
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("#places-results [data-group]")];
  const extras = document.querySelector<HTMLTemplateElement>("#more-sights")!.content;
  // Each card exists once. Detached cards keep their state and do not start
  // image loads. All text and destinations use this page's language.
  const allCards = [...list.querySelectorAll<HTMLElement>("[data-place-card]"),
    ...extras.querySelectorAll<HTMLElement>("[data-place-card]")];
  const cards = new Map(allCards.map(card => [card.dataset.placeCard!, card]));
  const select = (key: string) => {
    const input = el(key) as HTMLSelectElement;
    const value = url.searchParams.get(key);
    input.value = value && [...input.options].some(o => o.value === value) ? value : "";
    return input;
  };
  const era = select("era");
  const category = select("category");
  const evidence = select("evidence");
  const route = select("route");
  filters.open = Boolean(era.value || category.value || evidence.value);
  search.value = url.searchParams.get("q") ?? "";
  let group = buttons.find(button => button.dataset.group === url.searchParams.get("group"))?.dataset.group ?? "";
  let includeNearby = Boolean(route.value && url.searchParams.get("nearby") === "1");
  let origin: Point | undefined;
  let limit = Math.min(entries.length, Math.max(batch, Number.parseInt(url.searchParams.get("limit") ?? "", 10) || batch));
  let filtered: Entry[] = [];
  const map = mapPanel(highlight, visible => {
    updateQuery({ view: visible ? "map" : "list", pin: undefined }, "");
    highlight("");
  });
  const clearLocation = nearMe(point => {
    origin = point;
    refresh();
  });

  function highlight(id: string) {
    for (const card of list.querySelectorAll<HTMLElement>("[data-place-card]")) {
      card.classList.toggle("selected", card.dataset.placeCard === id);
    }
    if (id) updateQuery({ view: "map", pin: id }, "");
  }
  function updateWalk(walk?: Walk) {
    active.hidden = !walk;
    if (!walk) return;
    el("route-active-title").textContent = walk.title;
    el("route-active-stats").textContent = [
      walk.km && walk.km + " " + words.km, walk.minutes + " " + words.minutes, walk.stops.length + " " + words.stops
    ].filter(Boolean).join(" · ");
    (el("route-active-open") as HTMLAnchorElement).href = walk.href;
    near.hidden = !walk.nearbyIds.length;
    const text = walk.detourCount ? words.nearPlusDetours : words.nearRoute;
    near.textContent = includeNearby ? words.hideNearby : `+${walk.nearbyIds.length} ${text}`;
    near.setAttribute("aria-label", near.textContent);
    setPressed(near, includeNearby);
  }
  function drawList(start = 0) {
    if (!start) list.replaceChildren();
    const shown = Math.min(limit, filtered.length);
    const fragment = document.createDocumentFragment();
    for (const entry of filtered.slice(start, shown)) {
      const card = cards.get(entry.id)!;
      const badge = card.querySelector<HTMLElement>("[data-stop-number]")!;
      const distance = card.querySelector<HTMLElement>("[data-distance]")!;
      badge.hidden = !entry.index;
      badge.textContent = entry.index ? String(entry.index) : "";
      distance.hidden = !origin || !entry.coords;
      if (origin && entry.coords) distance.textContent = displayDistance(distanceMeters(origin, entry.coords), locale);
      card.classList.remove("selected");
      fragment.append(card);
    }
    list.append(fragment);
    more.hidden = shown === filtered.length;
    more.querySelector("span")!.textContent = `${shown} / ${filtered.length}`;
    el("empty").hidden = filtered.length > 0;
    count.textContent = String(filtered.length);
    document.dispatchEvent(new Event("guide:cards"));
  }
  function refresh(sync = true) {
    if (sync) limit = batch;
    const walk = routes.find(w => w.id === route.value);
    const stopNumbers = new Map(walk?.stops.map(stop => [stop.id, stop.index]));
    const groupIds = group ? groups[group] : undefined;
    const here = origin;
    filtered = [];
    const hasFilters = Boolean(group || era.value || category.value || evidence.value || search.value.trim() || walk);
    for (const entry of entries) {
      if (groupIds && !groupIds.includes(entry.id)) continue;
      if (era.value && entry.era !== era.value) continue;
      if (category.value && entry.category !== category.value) continue;
      if (evidence.value === "archive" && !entry.archive) continue;
      if (evidence.value === "then-now" && !entry.thenNow) continue;
      if (walk && !stopNumbers.has(entry.id) && !(includeNearby && walk.nearbyIds.includes(entry.id))) continue;
      if (!matchesSearchText(entry.search, search.value)) continue;
      filtered.push({ ...entry, index: stopNumbers.get(entry.id) });
    }
    if (here) {
      const distance = (item: Entry) => item.coords ? distanceMeters(here, item.coords) : Infinity;
      filtered.sort((a, b) => distance(a) - distance(b));
    } else if (walk) {
      filtered.sort((a, b) => (a.index ?? Infinity) - (b.index ?? Infinity));
    } else if (groupIds) {
      filtered.sort((a, b) => groupIds.indexOf(a.id) - groupIds.indexOf(b.id));
    }
    line.hidden = !here;
    for (const b of buttons) setPressed(b, b.dataset.group === group);
    reset.hidden = !hasFilters && !here;
    updateWalk(walk);
    // On the initial visit the server has already rendered this batch.
    // Keep its pictures in place while the browser decodes them.
    if (sync || hasFilters || limit !== batch) drawList();
    const points = filtered.flatMap(({ coords, id, name, subtitle, icon, index, href }) =>
      coords ? [{ ...coords, id, name, subtitle, icon, index, href }] : []);
    map.render(points, { walk, fitResults: hasFilters, origin: here });
    if (sync) updateQuery({
      q: search.value.trim(), group, era: era.value, category: category.value,
      evidence: evidence.value, route: route.value, nearby: includeNearby ? "1" : undefined,
      limit: undefined, pin: undefined, view: map.isVisible() ? "map" : undefined
    }, "");
  }

  for (const b of buttons) b.addEventListener("click", () => {
    group = b.dataset.group!;
    refresh();
  });
  for (const input of [era, category, evidence]) input.addEventListener("change", () => refresh());
  route.addEventListener("change", () => {
    includeNearby = false;
    if (route.value && !map.isVisible()) map.setVisible(true);
    refresh();
  });
  near.addEventListener("click", () => {
    includeNearby = !includeNearby;
    refresh();
  });
  el("route-clear").addEventListener("click", () => {
    route.value = "";
    includeNearby = false;
    refresh();
    route.focus({ preventScroll: true });
  });
  search.addEventListener("input", () => refresh());
  reset.addEventListener("click", () => {
    search.value = era.value = category.value = evidence.value = route.value = group = "";
    includeNearby = false;
    origin = undefined;
    clearLocation();
    refresh();
    search.focus({ preventScroll: true });
  });
  more.addEventListener("click", () => {
    const start = limit;
    limit += batch;
    drawList(start);
    updateQuery({ limit: String(limit) });
    const next = list.children[start]?.querySelector<HTMLAnchorElement>("h2 a");
    next?.focus({ preventScroll: true });
    list.children[start]?.scrollIntoView({ block: "nearest" });
  });
  list.addEventListener("click", e => {
    const button = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-show-on-map]") : null;
    if (button) void map.show(button.dataset.showOnMap!);
  });
  refresh(false);
  const pin = url.searchParams.get("pin");
  const anchor = url.hash === "#places-map-section" || url.hash === "#places-map";
  const view = url.searchParams.get("view");
  map.setVisible(anchor || view === "map" || (!!route.value && view !== "list"));
  if (anchor) requestAnimationFrame(() => el("results").scrollIntoView({ block: "start" }));
  if (pin && filtered.some(entry => entry.id === pin)) void map.show(pin);
}
