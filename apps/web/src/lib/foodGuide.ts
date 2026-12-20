import { distanceMeters, displayDistance, type Point } from "./geo";
import { mapPanel, nearMe, setPressed, updateQuery } from "./explorer";
import { matchesSearchText } from "./searchCore";
import type { GuidePin } from "./guideMap";

type FoodPin = GuidePin & { area: string; tags: string[]; search: string };
type Landmark = Point & { id: string; name: string };
type FoodConfig = { locale: string; origins: Landmark[]; pins: FoodPin[]; batch: number };

export function initFoodGuide() {
  const { pins, origins, locale, batch }: FoodConfig = JSON.parse(document.getElementById("food-config")!.textContent!);
  const search = document.querySelector<HTMLInputElement>("#food-search")!;
  const area = document.querySelector<HTMLSelectElement>("#food-area")!;
  const type = document.querySelector<HTMLSelectElement>("#food-type")!;
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-tag]")];
  const collections = [...document.querySelectorAll<HTMLButtonElement>("[data-collection]")];
  const reset = document.getElementById("food-reset")!;
  const count = document.getElementById("food-count")!;
  const empty = document.getElementById("food-empty")!;
  const list = document.getElementById("food-list")!;
  const more = document.getElementById("food-load-more")!;
  const from = document.getElementById("food-origin")!;
  const line = document.querySelector<HTMLElement>("[data-straight]")!;
  const cards = new Map(pins.map(pin => [pin.id, document.getElementById(pin.id)!]));
  const url = new URL(location.href);
  let filtered: FoodPin[] = [];
  let target = origins.find(place => place.id === url.searchParams.get("near"));
  let origin: Point | undefined = target;
  // Links from the previous directory used ?tag= for both kinds of filter.
  const requested = url.searchParams.get("tag");
  const occasion = url.searchParams.get("collection") ?? requested;
  let tag = buttons.find(b => b.dataset.tag === requested)?.dataset.tag ?? "";
  let collection = collections.find(b => b.dataset.collection === occasion)?.dataset.collection ?? "";
  search.value = url.searchParams.get("q") ?? "";
  area.value = url.searchParams.get("area") ?? "";
  if (area.selectedIndex < 0) area.selectedIndex = 0;
  if (target) {
    const link = from.querySelector("a")!;
    link.textContent = target.name;
    link.href = location.pathname.replace(/\/food\/?$/, "/places/" + target.id);
  }

  const map = mapPanel(highlight, visible => updateQuery({ view: visible ? "map" : "list" }));
  const clearLocation = nearMe(point => {
    origin = point ?? target;
    refresh();
  });

  // The server renders the full directory for visitors without JavaScript.
  // Retain the original nodes for bookmarks, credits and links from the map.
  function appendCards(limit: number) {
    const end = Math.min(limit, filtered.length);
    const fragment = document.createDocumentFragment();
    for (const pin of filtered.slice(list.childElementCount, end)) {
      const card = cards.get(pin.id)!;
      card.removeAttribute("data-deferred");
      const image = card.querySelector("img")!;
      const first = pin === filtered[0];
      image.fetchPriority = first ? "high" : "low";
      image.loading = first ? "eager" : "lazy";
      const distance = card.querySelector<HTMLElement>("[data-distance]")!;
      distance.hidden = !origin;
      if (origin) distance.textContent = displayDistance(distanceMeters(origin, pin), locale);
      fragment.append(card);
    }
    list.append(fragment);
    more.hidden = end === filtered.length;
    more.querySelector("span")!.textContent = end + " / " + filtered.length;
    document.dispatchEvent(new Event("guide:cards"));
  }
  function highlight(id: string) {
    const index = filtered.findIndex(pin => pin.id === id);
    if (index >= list.childElementCount) appendCards((Math.floor(index / batch) + 1) * batch);
    for (const [key, card] of cards) card.classList.toggle("selected", key === id);
  }
  function refresh(sync = true) {
    filtered = pins.filter(pin =>
      (!collection || pin.tags.includes(collection)) && (!tag || pin.tags.includes(tag)) &&
      (!area.value || pin.area === area.value) && matchesSearchText(pin.search, search.value)
    );
    const base = origin;
    if (base) filtered.sort((a, b) => distanceMeters(base, a) - distanceMeters(base, b));
    if (!sync && !base && filtered.length === pins.length && list.childElementCount === pins.length) {
      // Keep the initially visible cards in place while their images load.
      while (list.childElementCount > batch) list.lastElementChild!.remove();
    } else {
      list.replaceChildren();
    }
    appendCards(batch);
    from.hidden = !base || base !== target;
    line.hidden = !base;
    count.textContent = String(filtered.length);
    empty.hidden = !!filtered.length;
    type.value = tag;
    for (const button of collections) setPressed(button, button.dataset.collection === collection);
    for (const button of buttons) setPressed(button, button.dataset.tag ? button.dataset.tag === tag : !tag && !collection);
    const hasFilters = Boolean(tag || collection || area.value || search.value);
    reset.hidden = !hasFilters && !base;
    map.render(filtered, { origin: base, fitResults: hasFilters });
    if (sync) {
      highlight("");
      updateQuery({ q: search.value.trim(), area: area.value, tag, collection, near: base === target ? target?.id : undefined }, "");
    }
  }

  for (const button of collections) button.addEventListener("click", () => {
    collection = button.dataset.collection === collection ? "" : button.dataset.collection!;
    refresh();
  });
  for (const button of buttons) button.addEventListener("click", () => {
    if (!button.dataset.tag) collection = "";
    tag = button.dataset.tag === tag ? "" : button.dataset.tag!;
    refresh();
  });
  more.addEventListener("click", () => {
    const first = list.childElementCount;
    appendCards(first + batch);
    const card = list.children[first] as HTMLElement;
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "start" });
  });
  search.addEventListener("input", () => refresh());
  area.addEventListener("change", () => refresh());
  type.addEventListener("change", () => {
    tag = type.value;
    refresh();
  });
  reset.addEventListener("click", () => {
    collection = tag = area.value = search.value = "";
    origin = undefined;
    target = undefined;
    clearLocation();
    refresh();
    search.focus({ preventScroll: true });
  });
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-show-on-map]")) {
    button.addEventListener("click", () => {
      const id = button.dataset.showOnMap!;
      updateQuery({ view: "map" }, id);
      void map.show(id);
    });
  }
  function followHash() {
    const id = location.hash.slice(1);
    const card = cards.get(id);
    if (!card) return;
    if (!filtered.some(pin => pin.id === id)) {
      search.value = area.value = tag = collection = "";
      updateQuery({ q: "", area: "", tag: "", collection: "" });
      refresh(false);
    }
    highlight(id);
    void map.select(id);
    card.scrollIntoView({ block: "center" });
    card.focus({ preventScroll: true });
  }
  refresh(false);
  map.setVisible(url.searchParams.get("view") === "map" ||
    (url.searchParams.get("view") !== "list" && matchMedia("(min-width: 981px)").matches));
  window.addEventListener("hashchange", followHash);
  if (location.hash) followHash();
}
