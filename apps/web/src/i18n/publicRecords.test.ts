import { describe, expect, it } from "vitest";
import { placeWikidataEnrichment } from "../lib/data";
import { publicRecordDescription, publicRecordLabel } from "./publicRecords";
import { localeCodes } from "./utils";

describe("localized public records", () => {
  it.each(localeCodes)("covers every available place description and fact label in %s", lang => {
    for (const record of Object.values(placeWikidataEnrichment)) {
      const key = lang + " " + record.place_id;
      if (Object.values(record.descriptions).some(Boolean)) {
        expect(publicRecordDescription(record.descriptions, lang), key).toBeTruthy();
      }
      for (const values of Object.values(record.claims)) {
        for (const claim of values) {
          if (claim.type !== "item") continue;
          expect(publicRecordLabel(claim.labels, lang), key + " " + claim.id).toBeTruthy();
        }
      }
    }
  });

  it("distinguishes landmarks from other meanings of common English words", () => {
    expect(publicRecordLabel({ en: "square" }, "ja")).toBe("広場");
    expect(publicRecordLabel({ en: "quarter" }, "es")).toBe("Barrio");
    expect(publicRecordDescription({ en: "mountain in Bulgaria", bg: "хълм в Пловдив" }, "en")).toBe("Hill · Plovdiv, Bulgaria");
    expect(publicRecordDescription({ bg: "възрожденска къща в Пловдив" }, "fr")).toContain("Maison");
  });

  it("respects native records and personal names and avoids unreviewed foreign prose", () => {
    expect(publicRecordLabel({ en: "church building", pt: "Igreja" }, "pt")).toBe("Igreja");
    expect(publicRecordLabel({ bg: "Петко Боз" }, "fr")).toBe("Petko Boz");
    expect(publicRecordLabel({ en: "Lucien Chevallaz" }, "it")).toBe("Lucien Chevallaz");
    expect(publicRecordLabel({ en: "uncatalogued item" }, "de")).toBe("");
    expect(publicRecordDescription({ en: "no translation yet" }, "zh")).toBe("");
  });
});
