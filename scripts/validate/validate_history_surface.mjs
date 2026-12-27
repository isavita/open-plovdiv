import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { parseHTML } from "linkedom";
import { publicRecordDescription, publicRecordLabel } from "../../apps/web/src/i18n/publicRecords.ts";
import { theatreVisitText } from "../../apps/web/src/i18n/theatreVisit.ts";

const root = process.cwd();
const clientDir = path.join(root, "apps/web/dist/client");

if (!fs.existsSync(clientDir)) {
  throw new Error("history surface: apps/web/dist/client is missing; run npm run build first");
}

const issues = [];

function fail(message) {
  issues.push(message);
}

function fileForUrl(url) {
  const clean = url.replace(/^\//, "");
  if (clean.endsWith("/")) return path.join(clientDir, clean, "index.html");
  if (path.extname(clean)) return path.join(clientDir, clean);
  return path.join(clientDir, clean, "index.html");
}

function assertFile(url) {
  const filePath = fileForUrl(url);
  if (!fs.existsSync(filePath)) {
    fail(`missing built file for ${url}`);
    return null;
  }
  if (fs.statSync(filePath).size === 0) {
    fail(`empty built file for ${url}`);
    return null;
  }
  return filePath;
}

function readBuilt(url) {
  const filePath = assertFile(url);
  return filePath ? fs.readFileSync(filePath, "utf8") : "";
}

function readJson(url) {
  const filePath = assertFile(url);
  if (!filePath) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    fail(`invalid JSON at ${url}: ${error.message}`);
    return null;
  }
}

function readSourceJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

function collectionFromPayload(payload, preferredKey) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return null;
  if (preferredKey && Array.isArray(payload[preferredKey])) return payload[preferredKey];
  const arrays = Object.values(payload).filter(Array.isArray);
  return arrays.length === 1 ? arrays[0] : null;
}

function assertContains(url, html, patterns) {
  for (const pattern of patterns) {
    const matches = pattern instanceof RegExp ? pattern.test(html) : html.includes(pattern);
    if (!matches) fail(`${url} is missing required hook ${String(pattern)}`);
  }
}

function assertNotContains(url, html, patterns) {
  for (const pattern of patterns) {
    const matches = pattern instanceof RegExp ? pattern.test(html) : html.includes(pattern);
    if (matches) fail(`${url} still contains retired hook ${String(pattern)}`);
  }
}

function assertAlternateLinks(url, html, bgHref, enHref) {
  if (!html.includes(`hreflang="bg" href="${bgHref}"`)) {
    fail(`${url} missing bg alternate ${bgHref}`);
  }
  if (!html.includes(`hreflang="en" href="${enHref}"`)) {
    fail(`${url} missing en alternate ${enHref}`);
  }
}

function resolvePublicSiteOrigin() {
  const configuredSiteUrl = process.env.PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) return new URL(configuredSiteUrl).origin;

  const rootHtml = fs.readFileSync(fileForUrl("/"), "utf8");
  const canonicalTag = rootHtml.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
  const canonicalHref = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  if (!canonicalHref) {
    throw new Error("history surface: root page is missing a canonical URL");
  }
  return new URL(canonicalHref).origin;
}

const publicSiteOrigin = resolvePublicSiteOrigin();

const englishFirstDay = readBuilt("/en/routes/first-day-plovdiv/");
assertContains("/en/routes/first-day-plovdiv/", englishFirstDay, [
  "<title>One day in Plovdiv: a self-guided walking itinerary · Open Plovdiv</title>",
  /<h1\b[^>]*>One day in Plovdiv: a self-guided walking itinerary<\/h1>/
]);
assertContains("/routes/first-day-plovdiv/", readBuilt("/routes/first-day-plovdiv/"), [
  /<h1\b[^>]*>Първи ден в Пловдив<\/h1>/
]);

// English place details must remain usable to visitors while preserving the
// source spelling for local records and directions.
for (const [url, expected] of [
  ["/en/places/place-ancient-theatre/", ["Tsar Ivaylo", "Bulgarian:", "Цар Ивайло"]],
  ["/en/places/place-chalakova-house/", ["Old Plovdiv", "Bulgarian:", "Старинен Пловдив"]],
  ["/en/places/place-evangelical-cathedral-plovdiv-q57275218/", ["Georgi Fingov", "Bulgarian:", "Георги Фингов"]],
  ["/en/places/place-st-nedelya-church-q12293066/", ["Petko Boz", "Bulgarian:", "Петко Боз"]]
]) {
  assertContains(url, readBuilt(url), expected);
}

function absolutePageHref(url) {
  const href = new URL(url, `${publicSiteOrigin}/`).href;
  return href.endsWith("/") && href !== `${publicSiteOrigin}/` ? href.slice(0, -1) : href;
}

function assertCountAtLeast(label, actual, target) {
  if (typeof actual !== "number" || actual < target) {
    fail(`${label}: expected at least ${target}, got ${actual}`);
  }
}

function occurrenceCount(value, needle) {
  return value.split(needle).length - 1;
}

const visibleWikidataClaimKeys = new Set([
  "instance_of",
  "heritage_designation",
  "inception",
  "start_time",
  "architect",
  "creator",
  "owned_by",
  "operator",
  "location",
  "street_address"
]);

function hasVisibleWikidataValue(value, lang) {
  if (!value || typeof value !== "object") return false;
  if (value.type === "item") return Boolean(publicRecordLabel(value.labels, lang));
  // Dates are formatted through Intl and source text values (for example a
  // street address) are deliberately retained as source-language facts.
  if (value.type === "time" || value.type === "text") return Boolean(value.time ?? value.text);
  return false;
}

function hasWikidataPanel(record, lang) {
  if (!record) return false;
  if (publicRecordDescription(record.descriptions, lang) || record.sitelinks?.[lang] ||
      (lang === "zh" && record.sitelinks?.en)) return true;
  return Object.entries(record.claims ?? {}).some(
    ([key, values]) =>
      visibleWikidataClaimKeys.has(key) &&
      Array.isArray(values) &&
      values.some((value) => hasVisibleWikidataValue(value, lang))
  );
}

const corePagePairs = [
  { bg: "/", en: "/en/", hooks: ["<h1"] },
  {
    bg: "/history/",
    en: "/en/history/",
    hooks: [
      'id="history-search"',
      'id="history-search-hints"',
      "data-history-suggest",
      'id="history-count"',
      'id="history-event-list"',
      'id="history-map-canvas"',
      'id="history-timeline-config"',
      'id="history-map-config"',
      "PLOVDIV 2019",
      "Kapana.jpg"
    ]
  },
  {
    bg: "/history/editorial-review/",
    en: "/en/history/editorial-review/",
    hooks: [
      'id="editorial-review-dashboard"',
      'id="source-coverage-dashboard"',
      'id="editorial-review-config"',
      'id="editorial-review-list"',
      "/api/history/editorial-review.json",
      "/api/history/source-coverage.json"
    ]
  },
  {
    bg: "/people/",
    en: "/en/people/",
    hooks: [
      'id="people-graph"',
      'class="people-graph"',
      'id="people-list"',
      'id="people-config"',
      'id="featured-people"',
      'id="relationship-preview"',
      'id="people-catalog-controls"',
      '"catalog":"/api/history/people-catalog/v1/'
    ]
  },
  {
    bg: "/places/",
    en: "/en/places/",
    hooks: ['id="places-search"', 'id="places-list"']
  },
  {
    bg: "/stories/",
    en: "/en/stories/",
    hooks: ['class="story-grid"', "data-story-card"]
  },
  {
    bg: "/mayors/",
    en: "/en/mayors/",
    hooks: ['id="mayor-search"', 'id="mayor-config"', "data-mayor-card"]
  },
  {
    bg: "/neighbourhoods/",
    en: "/en/neighbourhoods/",
    hooks: ['id="nb-card-grid"', 'class="nb-card-media"', 'id="nb-index-map"']
  }
];

for (const pair of corePagePairs) {
  const bgHtml = readBuilt(pair.bg);
  const enHtml = readBuilt(pair.en);
  assertAlternateLinks(pair.bg, bgHtml, absolutePageHref(pair.bg), absolutePageHref(pair.en));
  assertAlternateLinks(pair.en, enHtml, absolutePageHref(pair.bg), absolutePageHref(pair.en));
  assertContains(pair.bg, bgHtml, pair.hooks);
  assertContains(pair.en, enHtml, pair.hooks);
}

const neighbourhoods = readSourceJson("data/curated/neighbourhood-histories.json");
const neighbourhoodLocalePrefixes = ["", "en", "de", "fr", "it", "tr", "es", "el", "ja", "zh", "tl", "uk", "ru", "pl", "pt"];
for (const prefix of neighbourhoodLocalePrefixes) {
  const localeRoot = prefix ? `/${prefix}` : "";
  const indexUrl = `${localeRoot}/neighbourhoods/`;
  const indexHtml = readBuilt(indexUrl);
  const mediaCount = occurrenceCount(indexHtml, 'class="nb-card-media"');
  if (mediaCount !== neighbourhoods.length) {
    fail(`${indexUrl} must render ${neighbourhoods.length} photographed cards, got ${mediaCount}`);
  }

  for (const neighbourhood of neighbourhoods) {
    const detailUrl = `${localeRoot}/neighbourhoods/${neighbourhood.id}/`;
    const detailHtml = readBuilt(detailUrl);
    assertContains(detailUrl, detailHtml, [
      'class="nb-hero-media"',
      'class="nb-hero-media-link"'
    ]);
  }
}

const retiredHistoryControls = [
  'id="history-era"',
  'id="history-category"',
  'id="history-theme"',
  'id="history-person"',
  'id="history-place"',
  'id="history-linked"',
  'id="history-on-this-day-date"'
];
assertNotContains("/history/", readBuilt("/history/"), retiredHistoryControls);
assertNotContains("/en/history/", readBuilt("/en/history/"), retiredHistoryControls);

const historyIndex = readJson("/api/history/index.json");
if (historyIndex) {
  const { counts = {}, targets = {}, endpoints = {}, downloads = {} } = historyIndex;
  assertCountAtLeast("events", counts.events, targets.events ?? 300);
  assertCountAtLeast("exact-date events", counts.exact_date_events, targets.exact_date_events ?? 60);
  assertCountAtLeast("people", counts.people, targets.people ?? 200);
  assertCountAtLeast("places", counts.places, targets.places ?? 150);
  assertCountAtLeast("places with media", counts.places_with_media, targets.places_with_media ?? targets.places ?? 150);
  assertCountAtLeast("georeferenced archive items", counts.georeferenced_archive_items, targets.georeferenced_archive_items ?? 30);
  assertCountAtLeast("then-now pairs", counts.then_now_pairs, targets.then_now_pairs ?? 20);
  assertCountAtLeast("story longreads", counts.story_longreads, targets.longreads ?? 10);
  assertCountAtLeast("lesson plans", counts.lesson_plans, targets.lesson_plans ?? 5);

  for (const [name, endpoint] of Object.entries(endpoints)) {
    const data = readJson(endpoint);
    if (!data) continue;
    const arrayKey = name === "editorial_review" ? "records" : name;
    if (endpoint !== "/api/history/index.json" && !collectionFromPayload(data, arrayKey)) {
      fail(`history endpoint ${name} must return a wrapped or raw JSON array`);
    }
  }

  for (const [name, download] of Object.entries(downloads)) {
    if (name.endsWith("_directory")) continue;
    const filePath = assertFile(download);
    if (!filePath) continue;
    if (download.endsWith(".json")) readJson(download);
    if (download.endsWith(".csv")) {
      const lineCount = fs.readFileSync(filePath, "utf8").trim().split(/\r?\n/).length;
      const minimumRows = name === "editorial_signoffs_csv" ? 1 : 2;
      if (lineCount < minimumRows) {
        fail(`download ${download} must include a header${minimumRows > 1 ? " and at least one data row" : ""}`);
      }
    }
  }
}

const archiveItems = collectionFromPayload(readJson("/api/history/archive-items.json"), "archive_items") ?? [];
const historyEvents = collectionFromPayload(readJson("/api/history/events.json"), "events") ?? [];
const multiSourceTimelineEvents = historyEvents.filter(
  (event) => event.category === "historical_timeline" && new Set(event.source_ids ?? []).size >= 2
);
if (multiSourceTimelineEvents.length < 10) {
  fail(`history API must include at least 10 multi-source core timeline records, got ${multiSourceTimelineEvents.length}`);
}
if (!historyEvents.some((event) => event.conflict_notes_bg && event.conflict_notes_en)) {
  fail("history API must expose at least one bilingual timeline conflict note");
}
const mapOverlayItems = archiveItems.filter((item) => item.kind === "map" && item.overlay_bounds);
if (mapOverlayItems.length === 0) {
  fail("history archive layer must include at least one historical map with overlay_bounds");
}
for (const item of mapOverlayItems) {
  const bounds = item.overlay_bounds;
  if (!(bounds.south < bounds.north) || !(bounds.west < bounds.east)) {
    fail(`history archive map ${item.id} has invalid overlay_bounds`);
  }
}

const historyAssetScripts = fs
  .readdirSync(path.join(clientDir, "_astro"), { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.startsWith("HistoryView") && entry.name.endsWith(".js"))
  .map((entry) => fs.readFileSync(path.join(clientDir, "_astro", entry.name), "utf8"))
  .join("\n");
if (!historyAssetScripts.includes("imageOverlay")) {
  fail("history map bundle is missing Leaflet imageOverlay support");
}
if (!historyAssetScripts.includes("historical-map-overlay")) {
  fail("history map bundle is missing the historical-map-overlay layer class");
}
if (!historyAssetScripts.includes("history-conflict-note")) {
  fail("history timeline bundle is missing conflict-note rendering");
}

const localePrefixes = ["", "/en", "/de", "/fr", "/it", "/tr", "/es", "/el", "/ja", "/zh", "/uk", "/tl", "/ru", "/pl", "/pt"];
const localeByPrefix = new Map([
  ["", "bg"],
  ["/en", "en"],
  ["/de", "de"],
  ["/fr", "fr"],
  ["/it", "it"],
  ["/tr", "tr"],
  ["/es", "es"],
  ["/el", "el"],
  ["/ja", "ja"],
  ["/zh", "zh"],
  ["/uk", "uk"],
  ["/tl", "tl"],
  ["/ru", "ru"],
  ["/pl", "pl"],
  ["/pt", "pt"]
]);
const placeWikidataEnrichment = readSourceJson("data/curated/place-wikidata-enrichment.json");
const places = collectionFromPayload(readJson("/api/history/places.json"), "places") ?? [];
const fullSources = collectionFromPayload(readJson("/api/history/sources.json"), "sources") ?? [];
const originalSourcesById = new Map(fullSources.map((source) => [source.id, source]));
const placesWithEvents = new Set(historyEvents.flatMap(event => event.place_ids));

// Compare what a visitor sees with the public data in that exact language.
// Checking for a section alone misses fallback copy and missing paragraphs.
function assertPlaceStory(url, html, place, lang) {
  const start = html.indexOf('class="sight-intro"');
  const story = html.indexOf("data-place-story=");
  const end = html.indexOf("</section>", story);
  if (start < 0 || story < start || end < story) return fail(`${url} has no place introduction or story`);
  const { document } = parseHTML(html.slice(html.lastIndexOf("<div", start), end + 10));
  const panel = document.querySelector("[data-place-story]");
  const text = value => String(value ?? "").replace(/\s+/g, " ").trim();
  function check(label, actual, expected) {
    if (!text(expected) || text(actual) !== text(expected)) fail(`${url} has an incorrect or missing ${label} in ${lang}`);
  }
  check("summary", document.querySelector(".sight-intro .lead")?.textContent, place[`summary_${lang}`]);
  if (place.id === "place-ancient-theatre") {
    const visit = document.querySelector("#visit");
    if (!document.querySelector('.sight-intro a[href="#visit"]') || !visit || visit.closest("details")) {
      fail(`${url} is missing the theatre's visible visitor information or shortcut`);
    } else {
      const t = theatreVisitText[lang];
      const operator = lang === "bg" ? "https://oldplovdiv.bg" : "https://oldplovdiv.bg/en";
      check("visitor address", visit.querySelector(".address strong")?.textContent, t.address);
      check("daily schedule", visit.querySelector(".regular h3")?.textContent, t.daily);
      check("theatre operator", visit.querySelector(`a[href="${operator}/sights/3"]`)?.textContent, t.operator);
      check("theatre ticket link", visit.querySelector('a[href="https://oldplovdiv.urboapp.com/en/p4406-The-Ancient-Theatre"]')?.textContent, t.buy);
      const hours = [...visit.querySelectorAll("dl > div")];
      for (const [label, range] of [[t.winter, "09:00–17:30"], [t.summer, "09:30–18:00"], [t.lunch, "12:30–13:00"]]) {
        const row = hours.find(node => text(node.querySelector("dt")?.textContent) === label);
        check(label, row?.querySelector("dd")?.textContent, range);
      }
      const { lat, lng } = place.coordinates;
      const directions = document.querySelector('.sight-intro a[href*="google.com/maps/dir"]');
      check("walking destination", directions && new URL(directions.getAttribute("href")).searchParams.get("destination"), `${lat},${lng}`);
      const map = document.querySelector('.sight-intro a[href*="view=map"]');
      check("map pin", map && new URL(map.getAttribute("href"), publicSiteOrigin).searchParams.get("pin"), place.id);
    }
  }
  if (!place.history || !panel) return fail(`${url} is missing its place history`);
  const { sections } = place.history;
  const title = sections.length === 1 ? sections[0][`heading_${lang}`] : place.history[`title_${lang}`];
  check("story title", panel.querySelector("h2")?.textContent, title);
  check("story introduction", panel.querySelector(".place-history-lede")?.textContent, place.history[`lede_${lang}`]);
  const facts = panel.querySelectorAll(".place-history-highlights div");
  const highlights = place.history.highlights ?? [];
  if (facts.length !== highlights.length) fail(`${url} has the wrong number of story highlights`);
  highlights.forEach((item, index) => {
    check(`highlight label ${index + 1}`, facts[index]?.querySelector("dt")?.textContent, item[`label_${lang}`]);
    // Bare numbers and date ranges can be shared without a translation.
    const value = item[`value_${lang}`] ?? (/\p{L}/u.test(item.value_en) ? "" : item.value_en);
    check(`highlight value ${index + 1}`, facts[index]?.querySelector("dd")?.textContent, value);
  });
  const chapters = panel.querySelectorAll(".place-history-section");
  if (chapters.length !== sections.length) fail(`${url} has the wrong number of chapters`);
  sections.forEach((section, index) => {
    const chapter = chapters[index];
    if (!chapter) return;
    if (sections.length > 1) check(`heading ${index + 1}`, chapter.querySelector("h3")?.textContent, section[`heading_${lang}`]);
    const body = [...chapter.querySelectorAll("p")].map(node => node.textContent).join(" ");
    check(`chapter ${index + 1}`, body, section[`body_${lang}`]);
    check(`citation ${index + 1}`, chapter.querySelector("a.src-link")?.getAttribute("href"), section.source?.url);
  });
  check("visit note", panel.querySelector(".place-visit-note")?.textContent,
    place[`current_status_${lang}`]);

  const list = html.indexOf('class="place-evidence-list"');
  if (list < 0) return fail(`${url} is missing the place's references`);
  const references = parseHTML(html.slice(html.lastIndexOf("<ul", list), html.indexOf("</ul>", list) + 5)).document;
  const rows = [...references.querySelectorAll("li")];
  const byUrl = new Map(rows.map(row => [row.querySelector("a")?.getAttribute("href"), row]));
  if (byUrl.size !== rows.length || rows.length !== place.source_ids.length) fail(`${url} has missing or duplicate references`);
  for (const id of place.source_ids) {
    const source = originalSourcesById.get(id);
    const row = byUrl.get(source?.url);
    check(`access date for ${id}`, row?.querySelector("time")?.getAttribute("datetime"), source?.accessed_at);
    if (!text(row?.querySelector("p")?.textContent)) fail(`${url} has no purpose listed for ${id}`);
  }
  for (const section of sections) {
    const purpose = byUrl.get(section.source?.url)?.querySelector("p")?.textContent;
    if (!text(purpose).includes(text(section[`heading_${lang}`]))) fail(`${url} has an unlabelled chapter reference in ${lang}`);
  }
}

for (const place of places) {
  for (const prefix of localePrefixes) {
    const url = `${prefix}/places/${place.id}/`;
    const html = readBuilt(url);
    const lang = localeByPrefix.get(prefix);
    if (!lang) {
      fail(`${url} has no locale mapping in history surface validation`);
      continue;
    }
    const hooks = [
      `data-place-story="${place.id}"`,
      'class="place-story-prose"',
      'class="place-evidence-list"'
    ];
    assertPlaceStory(url, html, place, lang);
    const eventsHook = `data-place-event-browser="${place.id}"`;
    if (place.event_ids.length || placesWithEvents.has(place.id)) hooks.push(eventsHook);
    else assertNotContains(url, html, [eventsHook]);
    assertNotContains(url, html, [`data-place-history-atlas="${place.id}"`]);
    const wikidataHook = `data-place-wikidata="${place.id}"`;
    const record = placeWikidataEnrichment[place.id];
    if (hasWikidataPanel(record, lang)) {
      hooks.push(wikidataHook);
      // Validate the visible translation, including records for which Wikidata
      // has no native label but the guide supplies an editorial equivalent.
      const start = html.indexOf(wikidataHook);
      if (start !== -1) {
        const panel = parseHTML(html.slice(html.lastIndexOf("<section", start), html.indexOf("</section>", start) + 10)).document;
        const description = publicRecordDescription(record.descriptions, lang);
        if (description && panel.querySelector("p")?.textContent.trim() !== description) {
          fail(`${url} has a missing or incorrect public record description`);
        }
        const facts = [...panel.querySelectorAll("dd")].map(node => node.textContent);
        const street = record.claims.street_address?.[0]?.text;
        if (place.id === "place-ancient-theatre" && (!street || !facts.some(fact => fact.includes(street)))) {
          fail(`${url} must keep the Wikidata street address separate from the visitor address`);
        }
        for (const [key, values] of Object.entries(record.claims)) {
          if (!visibleWikidataClaimKeys.has(key)) continue;
          for (const value of values.slice(0, 5)) {
            if (value.type !== "item") continue;
            const label = publicRecordLabel(value.labels, lang);
            if (!label || !facts.some(text => text.includes(label))) fail(`${url} is missing the localized ${key} label for ${value.id}`);
          }
        }
      }
    } else if (html.includes(wikidataHook)) {
      fail(`${url} exposes an empty or untranslated Wikidata panel`);
    }
    assertContains(url, html, hooks);
  }
}

const people = collectionFromPayload(readJson("/api/history/people.json"), "people") ?? [];
const peopleViewSource = fs.readFileSync(
  path.join(root, "apps/web/src/components/views/PeopleView.astro"),
  "utf8"
);
assertContains("PeopleView.astro", peopleViewSource, [
  'id="featured-people"',
  'id="relationship-preview"',
  'id="people-catalog-controls"',
  "config.api.catalog",
  "loadCatalogData()",
  "catalog.events",
  "catalog.person_relationships"
]);
const fullRelationships = collectionFromPayload(readJson("/api/history/person-relationships.json"), "person_relationships") ?? [];
const originalEventsById = new Map(historyEvents.map((event) => [event.id, event]));
const originalPeopleById = new Map(people.map((person) => [person.id, person]));
const originalRelationshipsById = new Map(fullRelationships.map((relationship) => [relationship.id, relationship]));
const localized = (record, base, lang) => String(lang === "zh"
  ? (record?.[`${base}_zh`] || record?.[`${base}_en`] || "")
  : (record?.[`${base}_${lang}`] ?? record?.[`${base}_en`] ?? record?.[`${base}_bg`] ?? ""));
for (const prefix of localePrefixes) {
  const lang = localeByPrefix.get(prefix);
  const url = `${prefix}/people/`;
  assertContains(url, readBuilt(url), [
    'id="featured-people"',
    'id="relationship-preview"',
    'id="people-catalog-controls"',
    'id="people-graph-toggle"',
    'id="people-relationship-list"',
    `"catalog":"/api/history/people-catalog/v1/${lang}.json"`
  ]);

  const catalogUrl = `/api/history/people-catalog/v1/${lang}.json`;
  const catalog = readJson(catalogUrl);
  if (!catalog || ![catalog.people, catalog.sources, catalog.person_relationships, catalog.events].every(Array.isArray)) {
    fail(`${catalogUrl} must include people, sources, relationships and events arrays`);
    continue;
  }
  const peopleById = new Map(catalog.people.map((person) => [person.id, person]));
  const sourcesById = new Map(catalog.sources.map((source) => [source.id, source]));
  const eventsById = new Map(catalog.events.map((event) => [event.id, event]));
  const relationshipsById = new Map(catalog.person_relationships.map((relationship) => [relationship.id, relationship]));
  if (peopleById.size !== people.length || catalog.people.length !== people.length) fail(`${catalogUrl} must contain every person exactly once`);
  if (relationshipsById.size !== fullRelationships.length || catalog.person_relationships.length !== fullRelationships.length) fail(`${catalogUrl} must contain every relationship exactly once`);
  if (sourcesById.size !== catalog.sources.length || eventsById.size !== catalog.events.length) fail(`${catalogUrl} has duplicate source or event IDs`);

  for (const person of people) {
    const compact = peopleById.get(person.id);
    if (!compact) { fail(`${catalogUrl} missing person ${person.id}`); continue; }
    if (compact.name !== localized(person, "name", lang) || compact.summary !== localized(person, "summary", lang)) fail(`${catalogUrl} has incorrect localized name or summary for ${person.id}`);
    if (JSON.stringify(compact.roles) !== JSON.stringify(person.roles) || JSON.stringify(compact.relationships) !== JSON.stringify(person.relationships) || JSON.stringify(compact.term_events) !== JSON.stringify(person.term_events)) fail(`${catalogUrl} changed roles, relationships or term events for ${person.id}`);
    if (JSON.stringify(compact.source_ids) !== JSON.stringify(person.source_ids.slice(0, 1))) fail(`${catalogUrl} changed the primary source for ${person.id}`);
    if (compact.birth_year !== person.birth_year || compact.death_year !== person.death_year || compact.image !== person.image) fail(`${catalogUrl} changed biographical data for ${person.id}`);
    for (const id of compact.term_events ?? []) if (originalEventsById.has(id) && !eventsById.has(id)) fail(`${catalogUrl} missing person term event ${id}`);
    for (const id of compact.source_ids ?? []) if (originalSourcesById.has(id) && !sourcesById.has(id)) fail(`${catalogUrl} missing person source ${id}`);
    for (const relationship of compact.relationships ?? []) if (originalSourcesById.has(relationship.source_id) && !sourcesById.has(relationship.source_id)) fail(`${catalogUrl} missing relationship source ${relationship.source_id}`);
  }
  for (const relationship of catalog.person_relationships) {
    const original = originalRelationshipsById.get(relationship.id);
    if (!original) { fail(`${catalogUrl} has unexpected relationship ${relationship.id}`); continue; }
    for (const key of ["relationship_type", "from_person_id", "to_person_id", "event_id", "evidence_property", "source_ids"]) {
      if (JSON.stringify(relationship[key]) !== JSON.stringify(original[key])) fail(`${catalogUrl} changed ${key} for relationship ${relationship.id}`);
    }
    for (const id of [relationship.from_person_id, relationship.to_person_id]) if (originalPeopleById.has(id) && !peopleById.has(id)) fail(`${catalogUrl} missing related person ${id}`);
    if (relationship.event_id && originalEventsById.has(relationship.event_id) && !eventsById.has(relationship.event_id)) fail(`${catalogUrl} missing relationship event ${relationship.event_id}`);
    for (const id of relationship.source_ids ?? []) if (originalSourcesById.has(id) && !sourcesById.has(id)) fail(`${catalogUrl} missing relationship source ${id}`);
  }
  for (const event of catalog.events) {
    const original = originalEventsById.get(event.id);
    if (!original || event.title !== localized(original, "title", lang) || event.date?.year !== original.date?.year || event.date?.display !== localized(original.date, "display", lang)) fail(`${catalogUrl} has incorrect title or date for event ${event.id}`);
  }
  for (const source of catalog.sources) {
    const original = originalSourcesById.get(source.id);
    if (!original || source.url !== original.url || source.title !== localized(original, "title", lang)) fail(`${catalogUrl} has incorrect source ${source.id}`);
  }
}
for (const prefix of localePrefixes) {
  const url = `${prefix}/people/`;
  const document = parseHTML(readBuilt(url)).document;
  const catalogue = document.querySelector("#people-list");
  const profileLinks = new Set(
    [...(catalogue?.querySelectorAll("a[href]") ?? [])]
      .filter((link) => link.textContent.trim() && !link.closest('[hidden], [aria-hidden="true"], noscript'))
      .map((link) => link.getAttribute("href"))
  );
  for (const person of people) {
    const profile = `${prefix}/people/${person.id}`;
    if (!profileLinks.has(profile)) fail(`${url} must render a visible, crawlable link to ${profile}`);
  }
  const sourcesUrl = `${prefix}/data-sources/`;
  const sourcesDocument = parseHTML(readBuilt(sourcesUrl)).document;
  const reviewPath = `${prefix}/history/editorial-review`;
  if (![...sourcesDocument.querySelectorAll("main a[href]")].some((link) =>
    link.getAttribute("href") === reviewPath && link.textContent.trim() &&
    !link.closest('[hidden], [aria-hidden="true"], noscript')
  )) fail(`${sourcesUrl} must link visibly to ${reviewPath}`);
}
for (const person of people) {
  const hooks = [
    `data-person-profile="${person.id}"`,
    'class="profile-source-list"'
  ];
  if (person.term_events?.length || person.event_ids?.length) {
    hooks.push('class="profile-event-list"');
  }
  if (person.image_page_url || person.image_license || person.image_license_url) {
    hooks.push("data-person-portrait-source");
  }
  if (person.image_page_url) {
    hooks.push(`href="${person.image_page_url}"`);
  }
  if (person.image_license_url) {
    hooks.push(`href="${person.image_license_url}"`);
  }
  for (const prefix of localePrefixes) {
    const url = `${prefix}/people/${person.id}/`;
    assertContains(url, readBuilt(url), hooks);
  }
}
assertCountAtLeast("person profile pages", people.length, 200);

const stories = collectionFromPayload(readJson("/api/history/story-longreads.json"), "story_longreads") ?? [];
for (const story of stories) {
  for (const prefix of localePrefixes) {
    const url = `${prefix}/stories/${story.id}/`;
    const html = readBuilt(url);
    assertContains(url, html, [
      "data-story-detail",
      'class="story-contents"',
      'class="story-chapter"',
      'class="story-endnotes"'
    ]);
    assertNotContains(url, html, ['class="story-section-sources"', 'class="story-evidence-panel"']);
  }
}

const cityArchive = collectionFromPayload(readJson("/data/city-archive.json")) ?? [];
const mayorTerms = cityArchive.filter((record) => record.kind === "mayor_term");
for (const term of mayorTerms) {
  const portrait = term.image && people.find((person) => person.image === term.image && person.roles.includes("mayor"));
  for (const prefix of localePrefixes) {
    const url = `${prefix}/mayors/${term.id}/`;
    const html = readBuilt(url);
    if (portrait?.image_page_url && portrait.image_license_url) {
      assertContains(url, html, [
        `src="${term.image}"`,
        "data-mayor-portrait-source",
        `href="${portrait.image_page_url}"`,
        `href="${portrait.image_license_url}"`
      ]);
    }
    assertContains(url, html, [
      `data-mayor-story="${term.id}"`,
      'class="mayor-story-prose"',
      'class="mayor-story-sources"'
    ]);
  }
}
assertCountAtLeast("mayor detail pages", mayorTerms.length, 66);

if (issues.length > 0) {
  console.error(`history surface validation failed: ${issues.length} issue(s)`);
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(
  `history surface validation passed: ${corePagePairs.length * 2} core pages, ${people.length * localePrefixes.length} person pages, ${places.length * localePrefixes.length} place pages, ${stories.length * localePrefixes.length} story pages, ${mayorTerms.length * localePrefixes.length} mayor pages`
);
