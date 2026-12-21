import { describe, expect, it } from "vitest";
import { englishBulgarianAddress, englishBulgarianName, romanizeBulgarian } from "./bulgarianTransliteration";
import { localizeBulgarianAddress, localizeLatinAddress } from "./addresses";
import { localeCodes } from "../i18n/utils";

describe("Bulgarian details on English pages", () => {
  it("transliterates architect names while preserving the original", () => {
    expect(englishBulgarianName("Георги Фингов")).toBe("Georgi Fingov (Bulgarian: Георги Фингов)");
    expect(englishBulgarianName("Петко Боз")).toBe("Petko Boz (Bulgarian: Петко Боз)");
    expect(englishBulgarianName("Georgi Fingov")).toBe("Georgi Fingov");
  });

  it("keeps the source address intact and renders a readable Latin-script form", () => {
    const original = 'ул. "Цар Ивайло" № 2А, град Пловдив';
    expect(englishBulgarianAddress(original)).toBe('Street "Tsar Ivaylo" № 2A, city of Plovdiv (Bulgarian: ' + original + ")");
    const boulevard = 'бул. "Цар Борис III Обединител"';
    expect(englishBulgarianAddress(boulevard)).toBe('Boulevard "Tsar Boris III Obedinitel" (Bulgarian: ' + boulevard + ")");
    expect(englishBulgarianAddress("Старинен Пловдив")).toBe("Old Plovdiv (Bulgarian: Старинен Пловдив)");
    expect(englishBulgarianAddress("15 Main Street")).toBe("15 Main Street");
    expect(romanizeBulgarian("Шести септември")).toBe("Shesti septemvri");
  });
});

describe("local street signs", () => {
  it("translates address terms without losing the original address", () => {
    const original = 'гр. Пловдив, ул. "Македония" № 73а';
    expect(localizeBulgarianAddress(original, "bg")).toBe(original);
    expect(localizeBulgarianAddress(original, "en")).toBe(englishBulgarianAddress(original));
    expect(localizeBulgarianAddress(original, "ja")).toContain('プロヴディフ, "Makedoniya"通り № 73a');
    expect(localizeBulgarianAddress("Старинен Пловдив", "fr")).toContain("Vieille ville de Plovdiv");
    expect(localizeBulgarianAddress("площад „Съединение“ №1, град Пловдив", "el")).toContain("πλατεία „Saedinenie“ №1, Πλόβντιβ");
    for (const lang of localeCodes.filter(l => l !== "bg" && l !== "en")) {
      const value = localizeBulgarianAddress(original, lang);
      expect(value, lang).toContain(original);
      expect(value, lang).not.toMatch(/Street |Bulgarian:|city of |undefined/);
    }
  });

  it("uses the local word order for food addresses", () => {
    expect(localizeLatinAddress("6 Kapana Sq.", "fr")).toBe("6 place Kapana");
    expect(localizeLatinAddress("104 Vasil Aprilov Blvd", "tr")).toBe("Vasil Aprilov Bulvarı 104");
    expect(localizeLatinAddress("Dunav Blvd & Pobeda St", "zh")).toBe("Dunav大道 / Pobeda街");
    expect(localizeLatinAddress("50 Kapitan Raycho, floor 3", "pt")).toBe("50 Kapitan Raycho, 3.º piso");
  });
});
