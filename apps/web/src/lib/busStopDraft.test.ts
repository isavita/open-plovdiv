import { describe, expect, it } from "vitest";
import { PROBLEM_KINDS, PROBLEM_PHRASES_BG, buildReportDraft, mailtoHref, problemSentence } from "./busStopDraft";

const stop = {
  code: "412",
  name_bg: "Гладстон",
  district_bg: "Южен",
  lat: 42.1352,
  lng: 24.7417,
  osm_node_id: 123
};

describe("report tool draft", () => {
  const draft = buildReportDraft({
    stop,
    addressee_bg: "Район „Южен“, Община Пловдив",
    problems: [PROBLEM_PHRASES_BG.glass, PROBLEM_PHRASES_BG.bench],
    details: "Стъклото откъм тротоара липсва от седмица."
  });

  it("names the stop, the district, the location and every chosen problem", () => {
    expect(draft.subject).toBe("Сигнал за спирка № 412 „Гладстон“");
    expect(draft.text).toContain("район „Южен“: спирка № 412 „Гладстон“.");
    expect(draft.text).toContain("Местоположение: 42.1352, 24.7417 — https://www.openstreetmap.org/node/123");
    expect(draft.text).toContain(
      "Проблем: Счупени или липсващи стъкла на навеса; счупена или липсваща пейка."
    );
    expect(draft.text).toContain("Стъклото откъм тротоара липсва от седмица.");
    expect(draft.text).toContain("ОП „Организация и контрол на транспорта“");
    expect(draft.emailBody.startsWith("До: Район „Южен“, Община Пловдив")).toBe(true);
  });

  it("works for a stop without a name and without details", () => {
    const bare = buildReportDraft({
      stop: { ...stop, name_bg: null },
      addressee_bg: "Район „Южен“, Община Пловдив",
      problems: [PROBLEM_PHRASES_BG.trash]
    });
    expect(bare.subject).toBe("Сигнал за спирка № 412");
    expect(bare.text).not.toContain("undefined");
    expect(bare.text).not.toContain("null");
  });

  it("has a Bulgarian phrase for every problem kind", () => {
    for (const kind of PROBLEM_KINDS) expect(PROBLEM_PHRASES_BG[kind]).toMatch(/[а-я]/);
  });

  it("joins problems into one sentence", () => {
    expect(problemSentence(["първо.", " второ; ", ""])).toBe("Първо; второ.");
    expect(problemSentence([])).toBe("");
    expect(problemSentence(["липсва ли табелата?"])).toBe("Липсва ли табелата?");
  });
});

describe("mailto link", () => {
  it("encodes the subject and the body with CRLF line breaks", () => {
    const href = mailtoHref("signal@south-plovdiv.bg", "Сигнал & въпрос", "ред 1\nред 2");
    expect(href.startsWith("mailto:signal@south-plovdiv.bg?subject=")).toBe(true);
    const url = new URL(href);
    expect(url.searchParams.get("subject")).toBe("Сигнал & въпрос");
    expect(url.searchParams.get("body")).toBe("ред 1\r\nред 2");
    expect(href).not.toMatch(/\s/);
    expect(href.match(/&/g)).toHaveLength(1);
  });
});
