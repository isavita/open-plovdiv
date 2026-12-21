import { describe, expect, it } from "vitest";
import { localeCodes, localizePath } from "../i18n/utils";
import { editorialReviewStatusLabel } from "./editorial";
import { historyKnowledgeEvents } from "./data";
import { matchesSearchText, normalizeSearchText, rankSiteSearch } from "./searchCore";
import { buildSiteSearchIndex, collectLocalizedStrings } from "./siteSearch";

describe("universal site search", () => {
  it("only includes the requested long-form locale, with English fallback for missing Chinese", () => {
    const content = {
      text_en: "English long form",
      text_ja: "日本語本文",
      text_zh: "中文正文",
      text_pt: "Texto em português",
      missing_en: "English fallback",
      missing_zh: ""
    };
    expect(collectLocalizedStrings(content, "en")).toEqual(["English long form", "English fallback"]);
    expect(collectLocalizedStrings(content, "ja")).toEqual(["日本語本文"]);
    expect(collectLocalizedStrings(content, "zh")).toEqual(["中文正文", "English fallback"]);
    expect(collectLocalizedStrings(content, "pt")).toEqual(["Texto em português"]);
  });
  it("indexes every public content surface", () => {
    const index = buildSiteSearchIndex("bg");
    expect(index.count).toBe(index.items.length);
    expect(index.items.length).toBeGreaterThan(850);
    expect(index.items.some((item) => item.id === "page:history")).toBe(true);
    expect(index.items.some((item) => item.id === "route:first-day-plovdiv")).toBe(true);
    expect(index.items.some((item) => item.id === "place:place-ancient-theatre")).toBe(true);
    expect(index.items.some((item) => item.id === "person:person-kostadin-dimitrov")).toBe(true);
    expect(index.items.some((item) => item.id === "story:story-roman-philippopolis")).toBe(true);
    expect(index.items.some((item) => item.id === "neighbourhood:kapana")).toBe(true);
    expect(index.items.some((item) => item.kind === "project")).toBe(true);
    expect(index.items.some((item) => item.kind === "initiative")).toBe(true);
    expect(index.items.filter((item) => item.kind === "event").map((item) => item.id).sort()).toEqual(
      historyKnowledgeEvents.map((event) => `event:${event.id}`).sort()
    );
    for (const item of index.items.filter(item => item.kind === "event")) {
      expect(item.href).toBe(`/history?event=${item.id.slice("event:".length)}#timeline`);
    }
  });

  it("finds food, local signage and the same venue across languages", () => {
    const index = buildSiteSearchIndex("en");
    expect(rankSiteSearch(index.items, "restaurants", 5).map(item => item.href)).toContain("/en/food");
    expect(rankSiteSearch(index.items, "Паваж", 1)[0].href).toBe("/en/food#pavaj");
    expect(rankSiteSearch(index.items, "Zlatarska 9", 4).map(item => item.href)).toContain("/en/food#veggic");
    expect(rankSiteSearch(index.items, "Slow mornings", 1)[0].href).toBe("/en/food?collection=breakfast");
    expect(rankSiteSearch(index.items, "restaurants with kids", 1)[0].href).toBe("/en/food?collection=family");
    const bg = buildSiteSearchIndex("bg");
    expect(rankSiteSearch(bg.items, "Dzhumaya", 6).map(item => item.href)).toContain("/food#dzhumaya");
  });

  it("shows Bulgarian place titles for local names and English search aliases", () => {
    const index = buildSiteSearchIndex("bg");
    for (const query of ["Къщата с главите", "House with the heads"]) {
      expect(rankSiteSearch(index.items, query, 1)[0]?.title, query).toBe("Къщата с главите");
    }
    expect(rankSiteSearch(index.items, "Шалом Алейхем", 1)[0]?.title).toBe("Народно читалище „Шалом Алейхем – 1945“");
    expect(rankSiteSearch(index.items, "Музей на ютията", 1)[0]?.title).toBe("Къща на Невена Атанасова");
  });

  it("finds day trips by name, local signage and landmarks", () => {
    const index = buildSiteSearchIndex("en");
    const best = (query: string) => rankSiteSearch(index.items, query, 1)[0]?.href;
    expect(best("day trips")).toBe("/en/day-trips");
    expect(best("Асенова крепост")).toBe("/en/day-trips#asens-fortress");
    expect(best("Bachkovo")).toBe("/en/day-trips#bachkovo");
    expect(best("Клептуза")).toBe("/en/day-trips#velingrad");
    expect(best("Rose Museum")).toBe("/en/day-trips#kazanlak");
  });

  it("finds family activities by the attraction and the station name", () => {
    const index = buildSiteSearchIndex("en");
    const top = (query: string) => rankSiteSearch(index.items, query, 5).map(item => item.href);
    expect(top("with kids")).toContain("/en/places?group=family");
    expect(top("planetarium")).toContain("/en/places/place-natural-history-museum");
    expect(top("гара Пионер")).toContain("/en/places/place-childrens-railway");
    expect(top("musical fountains")).toContain("/en/places/place-singing-fountains");
  });

  it.each(localeCodes)("makes every suggested query productive in %s", (lang) => {
    const dining: Record<string, string> = {
      bg: "къде да хапнем", en: "where to eat", de: "Essen gehen", fr: "où manger",
      it: "dove mangiare", tr: "nerede yemek yenir", es: "dónde comer", el: "πού να φάμε",
      ja: "レストラン", zh: "美食", tl: "saan kakain", uk: "де поїсти", ru: "где поесть",
      pl: "gdzie zjeść", pt: "onde comer"
    };
    const index = buildSiteSearchIndex(lang);
    expect(rankSiteSearch(index.items, dining[lang], 1)[0].href, lang).toBe(localizePath("/food", lang));
    expect(rankSiteSearch(index.items, "with kids", 1)[0].href, lang).toBe(localizePath("/places?group=family", lang));
    expect(index.suggestions.length, lang).toBeGreaterThanOrEqual(4);
    for (const suggestion of index.suggestions) {
      expect(rankSiteSearch(index.items, suggestion, 3).length, `${lang}: ${suggestion}`).toBeGreaterThan(0);
    }
  });

  it("indexes privacy and editorial review in every locale", () => {
    for (const lang of localeCodes) {
      const index = buildSiteSearchIndex(lang);
      expect(
        index.items.find((item) => item.id === "page:history/editorial-review"),
        `${lang} editorial review`
      ).toMatchObject({
        title: editorialReviewStatusLabel(lang),
        href: localizePath("/history/editorial-review", lang)
      });
      expect(index.items.find((item) => item.id === "page:privacy"), `${lang} privacy`).toMatchObject({
        href: localizePath("/privacy", lang)
      });
    }
  });

  it("keeps every locale's index payload within the mobile budget", () => {
    // The browser downloads and parses this JSON when search first opens.
    // Long-form text must ship in one language per index; a jump past this
    // budget usually means another all-locale field leaked in.
    for (const lang of localeCodes) {
      const serialized = JSON.stringify(buildSiteSearchIndex(lang));
      expect(serialized.length, `${lang} index bytes`).toBeLessThan(1_200_000);
    }
  });

  it("matches words in any order and tolerates a modest typo", () => {
    const index = buildSiteSearchIndex("en");
    const reordered = rankSiteSearch(index.items, "theatre ancient", 5);
    const typo = rankSiteSearch(index.items, "ancint theatre", 5);
    expect(reordered.map((item) => item.id)).toContain("place:place-ancient-theatre");
    expect(typo.map((item) => item.id)).toContain("place:place-ancient-theatre");
  });

  it("keeps Bulgarian records discoverable from common Latin spellings", () => {
    const index = buildSiteSearchIndex("bg");
    expect(rankSiteSearch(index.items, "Kapana", 8).some((item) => item.id === "place:place-kapana-q12282547")).toBe(true);
    expect(rankSiteSearch(index.items, "ancint theatre", 8)[0]?.id).toBe("place:place-ancient-theatre");
  });

  it("finds Chinese and Japanese text when the search is inside an unspaced word", () => {
    const fixture = {
      id: "place:theatre", kind: "place" as const, typeLabel: "Place", title: "古剧场",
      description: "普罗夫迪夫的古代剧院", href: "/zh/places/theatre",
      titleSearch: "古剧场", titleAliases: ["古代劇場"], searchText: "古剧场 普罗夫迪夫的古代剧院", weight: 0
    };
    expect(rankSiteSearch([fixture], "剧场").map((item) => item.id)).toContain("place:theatre");
    expect(rankSiteSearch([fixture], "劇場").map((item) => item.id)).toContain("place:theatre");
    expect(rankSiteSearch([fixture], "罗夫").map((item) => item.id)).toContain("place:theatre");
    expect(rankSiteSearch([fixture], "不存在")).toHaveLength(0);
  });

  it("normalizes accents, punctuation and catalogue word order", () => {
    expect(normalizeSearchText("  Théâtre—ANTIQUE ")).toBe("theatre antique");
    expect(matchesSearchText("Ancient Roman Theatre", "theatre ancient")).toBe(true);
    expect(matchesSearchText("Ancient Roman Theatre", "theatre medieval")).toBe(false);
  });

  it("matches place names across keyboard and casing variants without splitting voiced kana", () => {
    expect(normalizeSearchText("İsa’nın")).toBe("isa nin");
    expect(matchesSearchText("İsa’nın Göğe Yükselişi Ortodoks Kilisesi", "ISA'NIN GOGE YUKSELISI")).toBe(true);
    expect(matchesSearchText("Θέατρο της Φιλιππούπολης", "ΘΕΑΤΡΟ ΤΗΣ ΦΙΛΙΠΠΟΥΠΟΛΗΣ")).toBe(true);
    expect(normalizeSearchText("プロヴディフ")).toBe("プロヴディフ");
  });
});
