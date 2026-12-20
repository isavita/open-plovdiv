import { distanceMeters, displayDistance, type Point } from "./geo";
import { mapPanel, nearMe, setPressed, updateQuery } from "./explorer";
import { matchesSearchText } from "./searchCore";
import type { GuidePin } from "./guideMap";

type FoodPin = GuidePin & { area: string; tags: string[]; search: string };
type Landmark = Point & { id: string; name: string };
type FoodConfig = { locale: string; origins: Landmark[]; pins: FoodPin[] };

export function initFoodGuide() {
  const { pins, origins, locale }: FoodConfig = JSON.parse(document.getElementById("food-config")!.textContent!);
  const search = document.querySelector<HTMLInputElement>("#food-search")!;
  const area = document.querySelector<HTMLSelectElement>("#food-area")!;
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-tag]")];
  const reset = document.getElementById("food-reset")!;
  const count = document.getElementById("food-count")!;
  const empty = document.getElementById("food-empty")!;
  const list = document.getElementById("food-list")!;
  const from = document.getElementById("food-origin")!;
  const line = document.querySelector<HTMLElement>("[data-straight]")!;
  const cards = new Map(pins.map(pin => [pin.id, document.getElementById(pin.id)!]));
  const url = new URL(location.href);
  let target = origins.find(place => place.id === url.searchParams.get("near"));
  let origin: Point | undefined = target;
  let tag = buttons.find(b => b.dataset.tag === url.searchParams.get("tag"))?.dataset.tag ?? "";
  search.value = url.searchParams.get("q") ?? "";
  area.value = url.searchParams.get("area") ?? "";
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

  function highlight(id: string) {
    for (const [key, card] of cards) card.classList.toggle("selected", key === id);
  }
  function refresh(sync = true) {
    const filtered = pins.filter(pin =>
      (!tag || pin.tags.includes(tag)) && (!area.value || pin.area === area.value) && matchesSearchText(pin.search, search.value)
    );
    const visible = new Set(filtered.map(pin => pin.id));
    for (const [id, card] of cards) card.hidden = !visible.has(id);
    const base = origin;
    if (base) filtered.sort((a, b) => distanceMeters(base, a) - distanceMeters(base, b));
    for (const pin of filtered) {
      const card = cards.get(pin.id)!;
      const distance = card.querySelector<HTMLElement>("[data-distance]")!;
      distance.hidden = !base;
      if (base) distance.textContent = displayDistance(distanceMeters(base, pin), locale);
      list.append(card);
    }
    from.hidden = !base || base !== target;
    line.hidden = !base;
    count.textContent = String(filtered.length);
    empty.hidden = !!filtered.length;
    for (const button of buttons) setPressed(button, button.dataset.tag === tag);
    reset.hidden = !search.value && !area.value && !tag && !origin;
    map.render(filtered, { origin: base, fitResults: Boolean(tag || area.value || search.value) });
    if (sync) {
      highlight("");
      updateQuery({ q: search.value.trim(), area: area.value, tag, near: base === target ? target?.id : undefined }, "");
    }
  }

  for (const button of buttons) button.addEventListener("click", () => {
    tag = button.dataset.tag!;
    refresh();
  });
  search.addEventListener("input", () => refresh());
  area.addEventListener("change", () => refresh());
  reset.addEventListener("click", () => {
    tag = area.value = search.value = "";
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
    if (card.hidden) {
      search.value = area.value = tag = "";
      updateQuery({ q: "", area: "", tag: "" });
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
