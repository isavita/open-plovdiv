import { strict as assert } from "node:assert";
import { test } from "node:test";
import { isSourceImageFilename, localizeCityName, preserveBiographicalName, preserveSourceImageFilenames } from "./translation_guards.mjs";
import { localizeLandmarkReferences } from "./landmark_references.mjs";
import { localizeArchiveReferences } from "./archive_references.mjs";

test("keeps localized occupations, captions and periods in front of dates", () => {
  assert.equal(preserveBiographicalName("Bulgarian footballer (1944–2024)", "ブルガリアのサッカー選手（1944–2024）"), "ブルガリアのサッカー選手（1944–2024）");
  assert.equal(preserveBiographicalName("The poet (1898–1923)", "Поет (1898–1923)"), "Поет (1898–1923)");
  assert.equal(preserveBiographicalName("Ivan Petrov (born 1961)", "Иван Петров (род. 1961)"), "Ivan Petrov (род. 1961)");
});

test("uses local forms for the city while preserving brands, links and photo identifiers", () => {
  assert.equal(localizeCityName("στην Plovdiv", "el"), "στο Πλόβντιβ");
  assert.equal(localizeCityName("της Πλόβντιβ και η Πλόβντιβ", "el"), "του Πλόβντιβ και το Πλόβντιβ");
  assert.equal(localizeCityName("У Plovdiv і поблизу Plovdiv", "uk"), "У Пловдиві і поблизу Пловдива");
  assert.equal(localizeCityName("Мэр Plovdiv живёт в Plovdiv", "ru"), "Мэр Пловдива живёт в Пловдиве");
  assert.equal(localizeCityName("Plovdivで Open Plovdiv", "ja"), "プロヴディフで Open Plovdiv");
  assert.equal(localizeCityName("Plovdiv https://example.org/?q=Plovdiv", "zh"), "普罗夫迪夫 https://example.org/?q=Plovdiv");
  assert.equal(localizeCityName("Plovdiv 2025.jpg", "ja"), "Plovdiv 2025.jpg");
  assert.equal(localizeCityName("写真 Plovdiv", "ja", "License: Plovdiv 2025.jpg."), "写真 Plovdiv");
  assert.equal(localizeCityName("Plovdiv'nin, Plovdiv’ye, Plovdiv'yi, Plovdiv'sine ve Filibe’nin", "tr"), "Plovdiv’in, Plovdiv’e, Plovdiv’i, Plovdiv’ine ve Filibe’nin");
  assert.equal(localizeCityName("Plovdiv, z Plovdivu, w Plovdivie, nad Plovdivem", "pl"), "Płowdiw, z Płowdiwu, w Płowdiwie, nad Płowdiwem");
  assert.equal(localizeCityName("Open Plovdiv https://example.org/Plovdivie", "pl"), "Open Plovdiv https://example.org/Plovdivie");
});

test("uses the translated landmark name in evidence labels, including old aliases", () => {
  const place = { name_en: "Old House", source: { title: "Wikidata — Къща" }, media: [{ title: "Plovdiv House.jpg" }] };
  const caption = "Media and license for Old House: Plovdiv House.jpg.";
  const labels = { "Old House": "Casa antigua", "Coordinates for Къща.": "Old House", [caption]: "Old House" };
  localizeLandmarkReferences(labels, [place], "es");
  assert.deepEqual(labels, {
    "Old House": "Casa antigua",
    "Coordinates for Къща.": "Coordenadas · Casa antigua",
    [caption]: "Material multimedia y licencia · Casa antigua · Plovdiv House.jpg"
  });
});

test("uses the local publisher name in biographical citations", () => {
  const titles = { "Wikipedia - Ivan Petrov": "Wikipedia — Ivan Petrov" };
  localizeLandmarkReferences(titles, [], "ja");
  assert.equal(titles["Wikipedia - Ivan Petrov"], "ウィキペディア — Ivan Petrov");
});

test("uses the historic photo title and modern place name together without replacing authored captions", () => {
  const note = "The image is linked to the coordinates of the existing place record: Former name.";
  const item = { id: "photo", title_en: "Old station", place_id: "place-station", georeference: { notes_en: note } };
  const pair = {
    historical_archive_item_id: item.id,
    title_en: "Old station — then/now",
    place_id: item.place_id,
    caption_en: "Comparison between the archive image “Old station” and a modern open-licensed image of Former name."
  };
  const dated = {
    ...pair,
    caption_en: "Comparison between the archive image “Old station” and a modern open-licensed image of Former name (modern reference photograph from 2016)."
  };
  const custom = { ...pair, caption_en: "Notice the new railway." };
  const map = {
    "New station": "Estación nueva", "Old station": "Estación antigua",
    [note]: "", [pair.title_en]: "", [pair.caption_en]: "", [dated.caption_en]: "", [custom.caption_en]: "Fíjese en la nueva vía."
  };
  localizeArchiveReferences(map, [{ id: "landmark-station", name_en: "New station" }], [item], [pair, dated, custom], "es");
  assert.match(map[note], /Estación nueva/);
  assert.match(map[pair.title_en], /^Estación antigua — antes y ahora$/);
  assert.match(map[pair.caption_en], /Estación antigua.*licencia abierta.*Estación nueva/);
  assert.match(map[dated.caption_en], /Estación antigua.*licencia abierta, 2016.*Estación nueva/);
  assert.equal(map[custom.caption_en], "Fíjese en la nueva vía.");
});

test("preserves literal image filenames without converting translated provenance prose", () => {
  const filename = "Wikimedia Commons — 0530 Вид на улицу, январь 1878.jpg";
  const prose = "Media for landmark: Old Town.jpg";
  const translations = { [filename]: "Incorrectly translated filename", [prose]: "Traduit : Old Town.jpg" };
  preserveSourceImageFilenames(translations);
  assert.equal(translations[filename], filename);
  assert.equal(translations[prose], "Traduit : Old Town.jpg");
  assert.equal(isSourceImageFilename("A caption. An image.jpg"), false);
  assert.equal(isSourceImageFilename("An image.JPG"), true);
  assert.equal(isSourceImageFilename("File:Old town3.jpg"), true);
});
