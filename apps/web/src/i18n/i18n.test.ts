import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
// Relative imports: vitest does not resolve the tsconfig path aliases.
import {
  categoryLabels,
  communityStatusLabels,
  fixStatusDescriptions,
  fixStatusLabels,
  fundingSourceLabels,
  languages,
  projectStatusLabels,
  roleLabels,
  sourceTitleLabels,
  ui,
  type Lang
} from "./ui";
import { delocalizePath, field, getLangFromUrl, localizePath, localeForLang } from "./utils";
import { ptText } from "./ptUiTranslations";
import { zhText } from "./zhUiTranslations";
import { routeLabels } from "../lib/routeLabels";

const locales = Object.keys(languages) as Lang[];
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");
const CYRILLIC = /[Ѐ-ӿ]/;
const GREEK = /[Ͱ-Ͽἀ-῿]/;
const JAPANESE = /[\u3040-\u30ff\u3400-\u9fff]/;
// Letters that exist in the Ukrainian Cyrillic alphabet but not the Bulgarian
// one (\u0456, \u0457, \u0454, \u0491). Used to confirm uk text is genuinely Ukrainian rather than
// an untranslated Bulgarian passthrough, since the generic CYRILLIC check
// can't distinguish the two related, same-script languages.
const UKRAINIAN_ONLY_LETTERS = /[\u0456\u0457\u0454\u0491]/i;
// Letters that exist in the Russian Cyrillic alphabet but never appear in
// Bulgarian text (\u044b, \u044d, \u0451). Used the same way as UKRAINIAN_ONLY_LETTERS: to
// confirm ru text is genuinely Russian rather than an untranslated Bulgarian
// passthrough, since the generic CYRILLIC check can't distinguish the two
// related, same-script languages.
const RUSSIAN_ONLY_LETTERS = /[\u044b\u044d\u0451]/i;
// Letters that only Polish uses among the shipped Latin locales (\u0105, \u0107, \u0119,
// \u0142, \u0144, \u015b, \u017a, \u017c). Polish shares the Latin script with en/de/fr/it/tr/es/tl,
// so the "no Bulgarian Cyrillic" check cannot tell a real translation from an
// English passthrough; this confirms ui.pl is genuinely Polish.
const POLISH_ONLY_LETTERS = /[\u0105\u0107\u0119\u0142\u0144\u015b\u017a\u017c]/i;
// Non-Bulgarian locales whose UI must not leak Bulgarian Cyrillic. Greek (`el`) is
// included: it uses its own (Greek) script, which the CYRILLIC range does not match,
// so the same no-Cyrillic-leak assertion is Greek-aware (allows Greek, catches Cyrillic).
// Ukrainian (`uk`) and Russian (`ru`) are intentionally excluded: they share
// Bulgarian's Cyrillic script, so a blanket "no Cyrillic" assertion would
// false-positive on correctly translated text. See the dedicated "Ukrainian UI"
// and "Russian UI" tests below instead.
const NON_BG_SCRIPT_LOCALES: Lang[] = ["en", "de", "fr", "it", "tr", "es", "el", "ja", "zh", "tl", "pl", "pt"];
// Locales written in the Latin script (used for assertions that are Latin-only).
const LATIN_LOCALES: Lang[] = ["en", "de", "fr", "it", "tr", "es", "tl", "pl", "pt"];

/** Collect [dottedPath, value] for every *string* leaf; skip functions. */
function collectStrings(
  obj: Record<string, unknown>,
  prefix = "",
  out: Array<[string, string]> = []
): Array<[string, string]> {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") out.push([path, value]);
    else if (typeof value === "function") continue;
    else if (value && typeof value === "object" && !Array.isArray(value)) {
      collectStrings(value as Record<string, unknown>, path, out);
    }
  }
  return out;
}

describe("i18n locales", () => {
  it("registers every shipped locale", () => {
    expect(locales).toEqual(["bg", "en", "de", "fr", "it", "tr", "es", "el", "ja", "zh", "tl", "uk", "ru", "pl", "pt"]);
  });

  it("provides a localized walking-route introduction for every locale", () => {
    const english = routeLabels("en").indexIntro;
    for (const locale of locales) {
      const intro = routeLabels(locale).indexIntro;
      expect(intro.trim(), locale).toBeTruthy();
      if (locale !== "en") expect(intro, locale).not.toBe(english);
    }
    expect(routeLabels("pt").indexIntro).toBe("Caminhe ao seu ritmo. Encontre um percurso para o tempo que tem.");
    for (const locale of locales) {
      const label = routeLabels(locale).filterRoutes;
      expect(label.trim(), locale).toBeTruthy();
      if (locale !== "en") expect(label, locale).not.toBe(routeLabels("en").filterRoutes);
    }
    expect(routeLabels("pt").filterRoutes).toBe("Filtrar percursos");
  });

  it("every locale exposes a non-empty display name", () => {
    for (const loc of locales) {
      expect(languages[loc]?.trim().length, `languages.${loc}`).toBeGreaterThan(0);
    }
  });

  it("describes Neolithic evidence as regional rather than dating the hills to the sixth millennium", () => {
    expect(ui.en.history.eraBlurbs.prehistory).toBe("Neolithic settlements in the wider Plovdiv area.");
    for (const locale of locales) {
      const blurb = ui[locale].history.eraBlurbs.prehistory;
      expect(blurb.trim(), locale).toBeTruthy();
      if (locale !== "en") expect(blurb, locale).not.toBe(ui.en.history.eraBlurbs.prehistory);
    }
  });
});

describe("ui dictionary parity", () => {
  const bgKeys = collectStrings(ui.bg)
    .map(([path]) => path)
    .sort();

  it("each locale has exactly the same string keys as the bg source of truth", () => {
    for (const loc of locales) {
      const keys = collectStrings(ui[loc])
        .map(([path]) => path)
        .sort();
      expect(keys, `${loc} keys drift from bg`).toEqual(bgKeys);
    }
  });

  it("no locale ships an empty or whitespace-only UI string", () => {
    for (const loc of locales) {
      for (const [path, value] of collectStrings(ui[loc])) {
        expect(value.trim().length, `${loc}.${path} is empty`).toBeGreaterThan(0);
      }
    }
  });

  it("non-Bulgarian-script UI never leaks untranslated Bulgarian (Cyrillic)", () => {
    for (const loc of NON_BG_SCRIPT_LOCALES) {
      for (const [path, value] of collectStrings(ui[loc])) {
        expect(CYRILLIC.test(value), `${loc}.${path} contains Cyrillic: "${value}"`).toBe(false);
      }
    }
  });

  it("Greek UI is actually translated into Greek script (not left in English)", () => {
    // A handful of brand/loanword strings legitimately stay Latin (site.name,
    // facebook, the BG/EN admin field labels). Most strings must contain Greek.
    const greekStrings = collectStrings(ui.el).filter(([, value]) => GREEK.test(value));
    expect(greekStrings.length).toBeGreaterThan(200);
  });

  it("Japanese UI is actually translated into Japanese script (not left in English)", () => {
    const japaneseStrings = collectStrings(ui.ja).filter(([, value]) => JAPANESE.test(value));
    expect(japaneseStrings.length).toBeGreaterThan(200);
  });

  it("Chinese UI uses Simplified Chinese with English as the missing-string fallback", () => {
    const chineseStrings = collectStrings(ui.zh).filter(([, value]) => /[\u3400-\u9fff]/u.test(value));
    expect(chineseStrings.length).toBeGreaterThan(200);
    expect(zhText("Untranslated fallback for testing")).toBe("Untranslated fallback for testing");
  });

  it("Ukrainian UI is genuinely Ukrainian (uses letters absent from Bulgarian), not an untranslated bg passthrough", () => {
    const ukrainianStrings = collectStrings(ui.uk).filter(([, value]) => UKRAINIAN_ONLY_LETTERS.test(value));
    expect(ukrainianStrings.length).toBeGreaterThan(100);
  });

  it("Ukrainian UI is not just a copy of the Bulgarian source strings", () => {
    const bgPairs = collectStrings(ui.bg);
    const ukByPath = new Map(collectStrings(ui.uk));
    const identical = bgPairs.filter(([bgPath, bgValue]) => ukByPath.get(bgPath) === bgValue);
    // A handful of strings (site name, shared proper nouns) may legitimately match.
    expect(identical.length).toBeLessThan(bgPairs.length * 0.1);
  });

  it("Russian UI is genuinely Russian (uses letters absent from Bulgarian), not an untranslated bg passthrough", () => {
    const russianStrings = collectStrings(ui.ru).filter(([, value]) => RUSSIAN_ONLY_LETTERS.test(value));
    expect(russianStrings.length).toBeGreaterThan(100);
  });

  it("Russian UI is not just a copy of the Bulgarian source strings", () => {
    const bgPairs = collectStrings(ui.bg);
    const ruByPath = new Map(collectStrings(ui.ru));
    const identical = bgPairs.filter(([bgPath, bgValue]) => ruByPath.get(bgPath) === bgValue);
    expect(identical.length).toBeLessThan(bgPairs.length * 0.1);
  });

  it("Polish UI is genuinely Polish (uses Polish-only letters), not an untranslated English passthrough", () => {
    const polishStrings = collectStrings(ui.pl).filter(([, value]) => POLISH_ONLY_LETTERS.test(value));
    expect(polishStrings.length).toBeGreaterThan(100);
  });

  it("Polish UI is not just a copy of the English source strings", () => {
    const enPairs = collectStrings(ui.en);
    const plByPath = new Map(collectStrings(ui.pl));
    const identical = enPairs.filter(([enPath, enValue]) => plByPath.get(enPath) === enValue);
    // Brand names and shared loanwords (site.name, Facebook, Menu, Status) match.
    expect(identical.length).toBeLessThan(enPairs.length * 0.1);
  });

  it("Polish UI uses the correct singular, paucal and plural noun forms", () => {
    expect(ui.pl.projects.count(1)).toBe("1 projekt");
    expect(ui.pl.projects.count(2)).toBe("2 projekty");
    expect(ui.pl.projects.count(12)).toBe("12 projektów");
    expect(ui.pl.projects.count(22)).toBe("22 projekty");
    expect(ui.pl.mayors.yearsApprox(2)).toBe("2 lata");
    expect(ui.pl.community.count(3)).toBe("3 inicjatywy");
  });

  it("Ukrainian and Russian UI use one, few and many forms at Slavic boundaries", () => {
    expect(ui.uk.mayors.count(1)).toBe("1 каденція");
    expect(ui.uk.mayors.count(2)).toBe("2 каденції");
    expect(ui.uk.mayors.count(5)).toBe("5 каденцій");
    expect(ui.uk.mayors.count(11)).toBe("11 каденцій");
    expect(ui.uk.mayors.count(12)).toBe("12 каденцій");
    expect(ui.uk.mayors.count(21)).toBe("21 каденція");
    expect(ui.uk.mayors.count(22)).toBe("22 каденції");
    expect(ui.uk.mayors.yearsApprox(2)).toBe("2 роки");
    expect(ui.uk.projects.countFiltered(2, 22)).toBe("2 з 22 проєктів");
    expect(ui.uk.projects.countFiltered(2, 21)).toBe("2 з 21 проєкту");
    expect(ui.uk.community.count(3)).toBe("3 ініціативи");

    expect(ui.ru.mayors.count(1)).toBe("1 каденция");
    expect(ui.ru.mayors.count(2)).toBe("2 каденции");
    expect(ui.ru.mayors.count(5)).toBe("5 каденций");
    expect(ui.ru.mayors.count(11)).toBe("11 каденций");
    expect(ui.ru.mayors.count(12)).toBe("12 каденций");
    expect(ui.ru.mayors.count(21)).toBe("21 каденция");
    expect(ui.ru.mayors.count(22)).toBe("22 каденции");
    expect(ui.ru.mayors.yearsApprox(2)).toBe("2 года");
    expect(ui.ru.projects.countFiltered(2, 22)).toBe("2 из 22 проектов");
    expect(ui.ru.projects.countFiltered(2, 21)).toBe("2 из 21 проекта");
    expect(ui.ru.community.count(3)).toBe("3 инициативы");
  });
});

describe("generated translation JSON", () => {
  it.each(locales.filter(lang => lang !== "en" && lang !== "bg"))(
    "keeps the river walks, biographical labels and historical amounts accurate in %s",
    locale => {
      const map = JSON.parse(fs.readFileSync(path.join(repoRoot, `data/translations/${locale}.json`), "utf8")) as Record<string, string>;
      const entries = Object.entries(map);
      // These four passages describe the banks of the Maritsa. Other archive
      // records really do refer to financial institutions.
      const financialBank = /\b(?:banks?|banques?|banca|bancos?|bankadaki|bankasına|bankanın|banku|bangko)\b|τράπεζ|банку|銀行|银行/iu;
      for (const prefix of [
        "Communities on the bank",
        "1960: A Bridge Toward the Fairground Bank",
        "The bank's first big communities",
        "Start from Unification square or the Dondukova garden"
      ]) {
        const line = entries.find(([key]) => key.startsWith(prefix))?.[1];
        expect(line, prefix).toBeTruthy();
        expect(line, prefix).not.toMatch(financialBank);
      }
      for (const [key, value] of entries) {
        if (/^Bulgarian .+ \(born \d{4}\)$/.test(key)) expect(value, key).not.toContain("Bulgarian ");
      }
      const decree = entries.find(([key]) => key.startsWith("Council of Ministers Decree 149 from 29 June 2007"));
      const digits = decree?.[1].replace(/[,\.\s]/g, "");
      for (const amount of ["9900000", "2500000", "7400000"]) expect(digits).toContain(amount);
    }
  );

  it("preserves literal image filenames and human-reviewed content corrections across locales", () => {
    const locales = ["de", "fr", "it", "tr", "es", "el", "ja", "zh", "tl", "uk", "ru", "pl", "pt"];
    const reviewed = JSON.parse(fs.readFileSync(path.join(repoRoot, "data/translations/reviewed-overrides.json"), "utf8")) as Record<string, Record<string, string>>;
    const filename = /^(?:Wikimedia Commons — )?(?:File:)?[^:\n]+\.(?:jpg|jpeg|png|webp|svg|tif|tiff|gif)$/i;
    for (const locale of locales) {
      const translations = JSON.parse(fs.readFileSync(path.join(repoRoot, `data/translations/${locale}.json`), "utf8")) as Record<string, string>;
      for (const [source, value] of Object.entries(translations)) {
        if (filename.test(source) && !/[.!?]\s/.test(source)) expect(value, `${locale}: ${source}`).toBe(source);
      }
      for (const [source, value] of Object.entries(reviewed[locale] ?? {})) {
        expect(translations[source], `${locale}: ${source}`).toBe(value);
      }
    }
  });

  it("keeps key historical translations and biography dates accurate", () => {
    const load = (locale: string) => JSON.parse(fs.readFileSync(path.join(repoRoot, `data/translations/${locale}.json`), "utf8")) as Record<string, string>;
    expect(load("fr")["Sacked by the Goths"]).toContain("Pillée");
    expect(load("es")["The first grammar school"]).toContain("secundaria");
    expect(load("de")["1908: The Station Gained a Face"]).toContain("Bahnhof");
    const turkish = load("tr");
    expect(turkish["Trimontium and Filibe"]).toBe("Trimontium ve Filibe");
    expect(turkish["The Hristo Botev chitalishte"]).toContain("Kültür Merkezi");
    for (const [source, translation] of Object.entries(turkish)) {
      if (source.includes("known as Filibe")) expect(translation, source).toContain("Filibe");
    }
    const greek = load("el");
    const tomasyan = Object.keys(greek).find((source) => source.startsWith("Dr Garabed Tomasyan (1935-2014) was a Bulgarian public figure"));
    const malchev = Object.keys(greek).find((source) => source.startsWith("Petar Malchev (1885-1964) was a Bulgarian public figure"));
    expect(tomasyan).toBeDefined();
    expect(malchev).toBeDefined();
    expect(greek[tomasyan!]).toContain("1989");
    expect(greek[malchev!]).toMatch(/1935\s*[-–]\s*1941/);
    expect(greek[malchev!]).not.toContain("1993");
  });

  it("covers every Japanese content key in Chinese without blank translations", () => {
    const ja = JSON.parse(fs.readFileSync(path.join(repoRoot, "data/translations/ja.json"), "utf8")) as Record<string, string>;
    const zh = JSON.parse(fs.readFileSync(path.join(repoRoot, "data/translations/zh.json"), "utf8")) as Record<string, string>;
    const missing = Object.keys(ja).filter((key) => !zh[key]?.trim());
    expect(missing, "Japanese keys missing or blank in Chinese").toEqual([]);
  });

  it("Japanese translations have exact key parity with the other generated locales and no blanks", () => {
    const langs = ["de", "fr", "it", "tr", "es", "el", "ja", "tl", "uk", "ru", "pl", "pt"];
    const translations = Object.fromEntries(
      langs.map((lang) => [
        lang,
        JSON.parse(fs.readFileSync(path.join(repoRoot, `data/translations/${lang}.json`), "utf8")) as Record<string, string>
      ])
    );
    const jaKeys = Object.keys(translations.ja).sort();
    expect(jaKeys.length).toBeGreaterThan(0);
    for (const lang of langs.filter((item) => item !== "ja")) {
      expect(Object.keys(translations[lang]).sort(), `data/translations/${lang}.json`).toEqual(jaKeys);
    }
    for (const [key, value] of Object.entries(translations.ja)) {
      expect(value.trim().length, `data/translations/ja.json:${key}`).toBeGreaterThan(0);
    }
  });

  it("keeps Portuguese navigation and history terminology accurate", () => {
    expect(ptText("All quarters")).toBe("Todos os bairros");
    expect(ptText("Open quarter")).toBe("Abrir bairro");
    expect(ptText("Open route")).toBe("Abrir percurso");
    expect(ptText("Died in office")).toBe("Morreu no exercício do cargo");
    expect(ptText("succeeds")).toBe("sucede a");
    expect(ptText("m")).toBe("m");
    expect(roleLabels.conductor.pt).toBe("maestro");
    expect(roleLabels.general.pt).toBe("general");
    expect(roleLabels.mayor.pt).toBe("autarca");
    expect(categoryLabels.pt.sport).toBe("Desporto");
    const content = JSON.parse(fs.readFileSync(path.join(repoRoot, "data/translations/pt.json"), "utf8")) as Record<string, string>;
    expect(content["The quarter is level; the central lanes have the smoothest paving."]).toContain("bairro");
    expect(content["Any time; the quarter is workaday by nature."]).not.toContain("trimestre");
  });

  it("preserves named placeholders in Portuguese interface text", () => {
    const content = JSON.parse(fs.readFileSync(path.join(repoRoot, "data/translations/pt-ui.json"), "utf8")) as Record<string, string>;
    const placeholders = (value: string) => (value.match(/\{[a-zA-Z_][\w]*\}/g) ?? []).sort();
    for (const [source, translation] of Object.entries(content)) {
      expect(placeholders(translation), source).toEqual(placeholders(source));
    }
  });

  it("translates representative biographical snippets across locales", () => {
    const source = "Bulgarian footballer (1944–2024)";
    for (const lang of ["ja", "uk", "ru"]) {
      const content = JSON.parse(fs.readFileSync(path.join(repoRoot, `data/translations/${lang}.json`), "utf8")) as Record<string, string>;
      expect(content[source], lang).not.toBe(source);
      expect(content[source], lang).toContain("1944–2024");
    }
  });

  it("Portuguese mayor succession records preserve names and direction", () => {
    const translations = JSON.parse(fs.readFileSync(path.join(repoRoot, "data/translations/pt.json"), "utf8")) as Record<string, string>;
    let count = 0;
    for (const [source, translated] of Object.entries(translations)) {
      if (source.startsWith("Mayor: Dr. ")) expect(translated, source).toBe(source.replace("Mayor: ", "Autarca: "));
      // The original Bulgarian citation and its Portuguese title refer to
      // the same person. Reject both injected and duplicated names.
      const names = /Garabed Tomasyan|Гарабед Томасян/g;
      const sourceNames = source.match(names)?.length ?? 0;
      expect(translated.match(names)?.length ?? 0, source).toBeLessThanOrEqual(sourceNames);
      const match = source.match(/^Person relationship: (.+) — (succeeded by|succeeds) — (.+)\.$/);
      if (!match) continue;
      const [, person, direction, other] = match;
      expect(translated, source).toBe(`Relação entre pessoas: ${person} — ${direction === "succeeded by" ? "sucedido por" : "sucede a"} — ${other}.`);
      count++;
    }
    expect(count).toBeGreaterThan(100);
    expect(translations["Wikipedia — д-р Гарабед Томасян"]).toBe("Wikipédia — Dr. Garabed Tomasyan");
    expect(translations["Roman period, late 1st c."]).toBe("Período romano, final do século I");
    expect(translations["1st c. AD"]).toBe("século I d.C.");
  });

  it("Polish mayor succession translations preserve the source direction", () => {
    const translations = JSON.parse(
      fs.readFileSync(path.join(repoRoot, "data/translations/pl.json"), "utf8")
    ) as Record<string, string>;
    const localizePersonName = (name: string) => name.replace(/^Eng\. /, "inż. ");
    let titleCount = 0;
    let claimCount = 0;
    let summaryCount = 0;

    for (const [source, translated] of Object.entries(translations)) {
      let match = source.match(/^Person relationship: (.+) — (succeeded by|succeeds) — (.+)\.$/);
      if (match) {
        const [, person, direction, otherPerson] = match;
        const relation = direction === "succeeded by" ? "zastąpiony przez" : "zastąpił";
        expect(translated, source).toBe(
          `Relacja osobowa: ${localizePersonName(person)} — ${relation} — ${localizePersonName(otherPerson)}.`
        );
        claimCount += 1;
        continue;
      }

      match = source.match(
        /^The mayoral chronology links (.+) with (.+) through the relationship "(succeeded by|succeeds)"\.$/
      );
      if (match) {
        const [, person, otherPerson, direction] = match;
        const relation = direction === "succeeded by" ? "zastąpiony przez" : "zastąpił";
        expect(translated, source).toBe(
          `Chronologia burmistrzów: ${localizePersonName(person)} — ${relation} — ${localizePersonName(otherPerson)}.`
        );
        summaryCount += 1;
        continue;
      }

      match = source.match(/^(.+) — (succeeded by|succeeds) — (.+)$/);
      if (match) {
        const [, person, direction, otherPerson] = match;
        const relation = direction === "succeeded by" ? "zastąpiony przez" : "zastąpił";
        expect(translated, source).toBe(
          `${localizePersonName(person)} — ${relation} — ${localizePersonName(otherPerson)}`
        );
        titleCount += 1;
      }
    }

    expect(titleCount).toBeGreaterThan(100);
    expect(claimCount).toBe(titleCount);
    expect(summaryCount).toBe(titleCount);
  });
});

describe("data-label maps", () => {
  // Maps whose every locale must carry the same inner keys.
  const symmetricMaps: Array<[string, Record<Lang, Record<string, string>>]> = [
    ["categoryLabels", categoryLabels],
    ["projectStatusLabels", projectStatusLabels],
    ["communityStatusLabels", communityStatusLabels],
    ["fixStatusLabels", fixStatusLabels],
    ["fixStatusDescriptions", fixStatusDescriptions],
    ["fundingSourceLabels", fundingSourceLabels]
  ];

  it("every data-label map has all locales with matching keys and no empty values", () => {
    for (const [name, map] of symmetricMaps) {
      for (const loc of locales) {
        expect(map[loc], `${name}.${loc} missing`).toBeTruthy();
      }
      const refKeys = Object.keys(map.bg).sort();
      for (const loc of locales) {
        expect(Object.keys(map[loc]).sort(), `${name}.${loc} key drift`).toEqual(refKeys);
        for (const [key, value] of Object.entries(map[loc])) {
          expect(value.trim().length, `${name}.${loc}.${key} empty`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("non-Bulgarian-script data labels contain no leaked Cyrillic", () => {
    for (const [name, map] of symmetricMaps) {
      for (const loc of NON_BG_SCRIPT_LOCALES) {
        for (const [key, value] of Object.entries(map[loc])) {
          expect(CYRILLIC.test(value), `${name}.${loc}.${key}: "${value}"`).toBe(false);
        }
      }
    }
  });

  it("every shared role tag is translated into all locales with no Cyrillic leak", () => {
    for (const [role, byLocale] of Object.entries(roleLabels)) {
      for (const loc of locales) {
        const value = byLocale[loc];
        expect(typeof value === "string" && value.trim().length > 0, `roleLabels.${role}.${loc}`).toBe(
          true
        );
      }
      for (const loc of NON_BG_SCRIPT_LOCALES) {
        expect(CYRILLIC.test(byLocale[loc]), `roleLabels.${role}.${loc}: "${byLocale[loc]}"`).toBe(
          false
        );
      }
    }
  });

  it("source-title translations keep matching keys across translated locales", () => {
    // Bulgarian usually keeps original titles; the translated locale maps share keys.
    const enKeys = Object.keys(sourceTitleLabels.en).sort();
    const deKeys = Object.keys(sourceTitleLabels.de).sort();
    const frKeys = Object.keys(sourceTitleLabels.fr).sort();
    const itKeys = Object.keys(sourceTitleLabels.it).sort();
    const trKeys = Object.keys(sourceTitleLabels.tr).sort();
    const esKeys = Object.keys(sourceTitleLabels.es).sort();
    const elKeys = Object.keys(sourceTitleLabels.el).sort();
    const jaKeys = Object.keys(sourceTitleLabels.ja).sort();
    const tlKeys = Object.keys(sourceTitleLabels.tl).sort();
    const ukKeys = Object.keys(sourceTitleLabels.uk).sort();
    const ruKeys = Object.keys(sourceTitleLabels.ru).sort();
    const plKeys = Object.keys(sourceTitleLabels.pl).sort();
    expect(deKeys, "de source titles drift from en").toEqual(enKeys);
    expect(frKeys, "fr source titles drift from en").toEqual(enKeys);
    expect(itKeys, "it source titles drift from en").toEqual(enKeys);
    expect(trKeys, "tr source titles drift from en").toEqual(enKeys);
    expect(esKeys, "es source titles drift from en").toEqual(enKeys);
    expect(elKeys, "el source titles drift from en").toEqual(enKeys);
    expect(jaKeys, "ja source titles drift from en").toEqual(enKeys);
    expect(tlKeys, "tl source titles drift from en").toEqual(enKeys);
    expect(ukKeys, "uk source titles drift from en").toEqual(enKeys);
    expect(ruKeys, "ru source titles drift from en").toEqual(enKeys);
    expect(plKeys, "pl source titles drift from en").toEqual(enKeys);
    for (const loc of NON_BG_SCRIPT_LOCALES) {
      for (const [key, value] of Object.entries(sourceTitleLabels[loc])) {
        expect(value.trim().length, `sourceTitleLabels.${loc}.${key} empty`).toBeGreaterThan(0);
      }
    }
    for (const loc of ["uk", "ru"] as const) {
      for (const [key, value] of Object.entries(sourceTitleLabels[loc])) {
        expect(value.trim().length, `sourceTitleLabels.${loc}.${key} empty`).toBeGreaterThan(0);
      }
    }
  });
});

describe("route parity", () => {
  function routeFiles(locale: "en" | "ja" | "zh" | "tl" | "uk" | "ru" | "pl" | "pt") {
    const base = path.join(repoRoot, "apps/web/src/pages", locale);
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return walk(full);
        return entry.isFile() ? [path.relative(base, full)] : [];
      });
    return walk(base).sort();
  }

  it("/ja has exact source route parity with /en", () => {
    expect(routeFiles("ja")).toEqual(routeFiles("en"));
  });

  it("/zh has exact source route parity with /en and /ja", () => {
    expect(routeFiles("zh")).toEqual(routeFiles("en"));
    expect(routeFiles("zh")).toEqual(routeFiles("ja"));
  });

  it("/tl has exact source route parity with /en", () => {
    expect(routeFiles("tl")).toEqual(routeFiles("en"));
  });

  it("/uk has exact source route parity with /en", () => {
    expect(routeFiles("uk")).toEqual(routeFiles("en"));
  });

  it("/ru has exact source route parity with /en", () => {
    expect(routeFiles("ru")).toEqual(routeFiles("en"));
  });

  it("/pl has exact source route parity with /en", () => {
    expect(routeFiles("pl")).toEqual(routeFiles("en"));
  });

  it("/pt has exact source route parity with /en", () => {
    expect(routeFiles("pt")).toEqual(routeFiles("en"));
  });
});

describe("localised routing", () => {
  it("builds the correct prefix for every locale and never an empty slug", () => {
    for (const path of ["/", "/projects", "/community"]) {
      expect(localizePath(path, "bg")).toBe(path);
      for (const loc of locales.filter((l) => l !== "bg")) {
        const expected = path === "/" ? `/${loc}` : `/${loc}${path}`;
        expect(localizePath(path, loc)).toBe(expected);
      }
    }
  });

  it("preserves hashes and trailing slashes when localising editorial-review links", () => {
    expect(localizePath("/history#event-1", "de")).toBe("/de/history#event-1");
    expect(localizePath("/people/person-1/#relationships", "uk")).toBe(
      "/uk/people/person-1/#relationships"
    );
    expect(localizePath("/history#data", "bg")).toBe("/history#data");
  });

  it("detects the locale from a URL and round-trips back to the logical path", () => {
    expect(getLangFromUrl("/de/projects")).toBe("de");
    expect(getLangFromUrl("/fr/history")).toBe("fr");
    expect(getLangFromUrl("/it/mayors")).toBe("it");
    expect(getLangFromUrl("/tr/places")).toBe("tr");
    expect(getLangFromUrl("/es/projects")).toBe("es");
    expect(getLangFromUrl("/el/history")).toBe("el");
    expect(getLangFromUrl("/ja/history")).toBe("ja");
    expect(getLangFromUrl("/zh/history")).toBe("zh");
    expect(getLangFromUrl("/tl/history")).toBe("tl");
    expect(getLangFromUrl("/uk/history")).toBe("uk");
    expect(getLangFromUrl("/ru/history")).toBe("ru");
    expect(getLangFromUrl("/pl/history")).toBe("pl");
    expect(getLangFromUrl("/en/history")).toBe("en");
    expect(getLangFromUrl("/projects")).toBe("bg");
    expect(delocalizePath("/ja/projects")).toBe("/projects");
    expect(delocalizePath("/zh/projects")).toBe("/projects");
    expect(delocalizePath("/tl/projects")).toBe("/projects");
    expect(delocalizePath("/uk/projects")).toBe("/projects");
    expect(delocalizePath("/ru/projects")).toBe("/projects");
    expect(delocalizePath("/pl/projects")).toBe("/projects");
    expect(delocalizePath("/el/projects")).toBe("/projects");
    expect(delocalizePath("/de/projects")).toBe("/projects");
    expect(delocalizePath("/de")).toBe("/");
    expect(delocalizePath("/projects")).toBe("/projects");
  });

  it("field() falls back de → en → bg so a label is never blank", () => {
    const record = { summary_en: "English", summary_bg: "Български" };
    expect(field(record, "summary", "de")).toBe("English");
    expect(field({ summary_de: "Deutsch", ...record }, "summary", "de")).toBe("Deutsch");
    expect(field({ summary_bg: "само BG" }, "summary", "de")).toBe("само BG");
    expect(field({ summary: "legacy BG" }, "summary", "de")).toBe("legacy BG");
    expect(field(undefined, "summary", "de")).toBe("");
    expect(field(record, "summary", "bg")).toBe("Български");
    expect(field(record, "summary", "ja")).toBe("English");
    expect(field({ summary_ja: "日本語", ...record }, "summary", "ja")).toBe("日本語");
    expect(field(record, "summary", "zh")).toBe("English");
    expect(field({ summary_zh: "中文", ...record }, "summary", "zh")).toBe("中文");
    expect(field({ summary_zh: " ", ...record }, "summary", "zh")).toBe("English");
    expect(field({ summary_bg: "само BG" }, "summary", "zh")).toBe("");
  });

  it("maps every supported language to an Intl locale", () => {
    expect(localeForLang("bg")).toBe("bg-BG");
    expect(localeForLang("en")).toBe("en-GB");
    expect(localeForLang("de")).toBe("de-DE");
    expect(localeForLang("fr")).toBe("fr-FR");
    expect(localeForLang("it")).toBe("it-IT");
    expect(localeForLang("tr")).toBe("tr-TR");
    expect(localeForLang("es")).toBe("es-ES");
    expect(localeForLang("el")).toBe("el-GR");
    expect(localeForLang("ja")).toBe("ja-JP");
    expect(localeForLang("zh")).toBe("zh-CN");
    expect(localeForLang("tl")).toBe("fil-PH");
    expect(localeForLang("uk")).toBe("uk-UA");
    expect(localeForLang("ru")).toBe("ru-RU");
    expect(localeForLang("pl")).toBe("pl-PL");
    expect(localeForLang("pt")).toBe("pt-PT");
  });
});
