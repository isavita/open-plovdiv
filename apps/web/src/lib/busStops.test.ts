import { describe, expect, it } from "vitest";
import {
  busStopFixes,
  cardAction,
  currentStatus,
  isUpcomingEvent,
  reportDraft,
  sortForDisplay,
  statusTrack,
  type BusStopFix,
  type StopUpdate
} from "./busStops";

const evidence = [
  {
    kind: "media_report" as const,
    publisher: "Plovdiv24",
    title: "Тест",
    url: "https://example.org/report",
    published_at: "2026-11-15"
  }
];

const update = (status: StopUpdate["status"], date: string): StopUpdate => ({
  date,
  date_basis: "event",
  status,
  ...(status === "verified" ? { method: "on_site" as const } : {}),
  text_bg: `Обновление ${status} ${date}`,
  text_en: `Update ${status} ${date}`,
  evidence
});

function fixture(updates: StopUpdate[], overrides: Partial<BusStopFix> = {}): BusStopFix {
  return {
    id: "stop-999-test",
    kind: "repair",
    district_bg: "Централен",
    stop: {
      code: "999",
      name_bg: "Тестова",
      place_bg: "бул. „Тестов“",
      place_en: "Test Boulevard",
      lat: 42.14,
      lng: 24.74,
      osm_node_id: 1
    },
    issue_bg: "Счупено стъкло на навеса.",
    issue_en: "Broken shelter glass.",
    request_bg: "Моля, подменете стъклото.",
    authority: {
      name_bg: "ОП „Организация и контрол на транспорта“ към Община Пловдив",
      name_en: "OKT",
      confirmed: true,
      sources: evidence
    },
    channel: {
      name_bg: "Район „Централен“ — форма за сигнали",
      name_en: "Tsentralen District form",
      url: "https://plovdivcentral.org/predlozheniya-mneniya-i-signali/",
      addressee_bg: "Район „Централен“, Община Пловдив",
      checked_at: "2026-12-05"
    },
    updates,
    reviewed_at: "2026-12-05",
    ...overrides
  };
}

const today = "2026-12-05";

describe("bus stop status and the one action per card", () => {
  it("asks for a report only while nobody has reported the stop", () => {
    const record = fixture([update("verified", "2026-11-15")]);
    expect(currentStatus(record)).toBe("verified");
    expect(cardAction(record, today)).toMatchObject({ kind: "report", channel: { url: record.channel.url } });
  });

  it("shows the latest update instead of asking everyone to report again", () => {
    const submitted = fixture([update("verified", "2026-11-15"), update("submitted", "2026-11-20")]);
    expect(cardAction(submitted, today)).toMatchObject({ kind: "follow", update: { status: "submitted" } });

    const responded = fixture([
      update("verified", "2026-11-15"),
      update("submitted", "2026-11-20"),
      update("responded", "2026-12-01")
    ]);
    expect(cardAction(responded, today)).toMatchObject({ kind: "follow", update: { date: "2026-12-01" } });
  });

  it("shows the outcome once a stop is fixed", () => {
    const record = fixture([update("verified", "2026-11-15"), update("fixed", "2026-11-30")]);
    expect(cardAction(record, today)).toMatchObject({ kind: "fixed", update: { status: "fixed" } });
  });

  it("orders updates by date, not by their position in the file", () => {
    const record = fixture([update("submitted", "2026-11-20"), update("verified", "2026-11-15")]);
    expect(currentStatus(record)).toBe("submitted");
  });

  it("offers Включи се only for a cleanup with a confirmed, upcoming date and signup link", () => {
    const event = {
      organiser_bg: "Сдружение",
      organiser_en: "Association",
      date: "2026-12-12",
      signup_url: "https://example.org/signup",
      confirmed_at: "2026-12-01",
      source_url: "https://example.org/event"
    };
    const cleanup = fixture([update("verified", "2026-11-15")], { kind: "cleanup", event });
    expect(cardAction(cleanup, today)).toMatchObject({ kind: "join", event: { date: "2026-12-12" } });
    expect(cardAction(cleanup, "2026-12-13")).toEqual({ kind: "await-organiser" });
    expect(cardAction(fixture([update("verified", "2026-11-15")], { kind: "cleanup" }), today)).toEqual({
      kind: "await-organiser"
    });
    expect(isUpcomingEvent({ ...event, signup_url: "http://example.org/signup" }, today)).toBe(false);
    expect(isUpcomingEvent({ ...event, confirmed_at: "2026-12-20" }, today)).toBe(false);
  });
});

describe("status track", () => {
  it("never marks a step done without its own dated update", () => {
    const record = fixture([update("verified", "2026-11-15"), update("fixed", "2026-11-30")]);
    expect(statusTrack(record).map((step) => step.state)).toEqual(["done", "skipped", "skipped", "current"]);
  });

  it("restarts the track when a fixed stop breaks again", () => {
    const record = fixture([
      update("verified", "2025-01-10"),
      update("submitted", "2025-01-12"),
      update("fixed", "2025-02-01"),
      update("verified", "2026-11-15")
    ]);
    expect(currentStatus(record)).toBe("verified");
    expect(statusTrack(record).map((step) => step.state)).toEqual(["current", "todo", "todo", "todo"]);
    expect(cardAction(record, today).kind).toBe("report");
  });
});

describe("report draft", () => {
  const record = fixture([update("verified", "2026-11-15")]);
  const { subject, text: draft, emailBody } = reportDraft(record);

  it("names the stop, its location, the problem and the evidence in Bulgarian", () => {
    expect(draft).toContain("спирка № 999 „Тестова“, бул. „Тестов“");
    expect(draft).toContain("район „Централен“");
    expect(draft).toContain("Местоположение: 42.14, 24.74 — https://www.openstreetmap.org/node/1");
    expect(draft).toContain("Проблем: Счупено стъкло на навеса.");
    expect(draft).toContain("документиран публично на 15.11.2026: https://example.org/report");
    expect(draft).toContain("Моля, подменете стъклото.");
    expect(draft).toContain("ОП „Организация и контрол на транспорта“");
    expect(draft.split("\n")[0]).toBe(`Относно: ${subject}`);
    expect(subject).toBe("Сигнал за спирка № 999 „Тестова“");
  });

  it("leaves the subject line out of the email body", () => {
    expect(emailBody.startsWith("До: ")).toBe(true);
    expect(draft.endsWith(emailBody)).toBe(true);
    expect(emailBody.trimEnd().endsWith("С уважение,")).toBe(true);
  });

  it("contains nothing about the person who sends it", () => {
    expect(draft).not.toMatch(/@|\+359|\bимейл\b|телефон:/i);
    expect(emailBody).not.toMatch(/@|\+359/);
  });
});

describe("published records", () => {
  it("cover at least three stops in one district", () => {
    expect(busStopFixes.length).toBeGreaterThanOrEqual(3);
    expect(new Set(busStopFixes.map((record) => record.district_bg)).size).toBe(1);
  });

  it("give every open repair a working report action with a draft that names the stop", () => {
    for (const record of busStopFixes) {
      const action = cardAction(record, today);
      if (currentStatus(record) === "verified" && record.kind === "repair") {
        expect(action.kind, record.id).toBe("report");
        const { text: draft } = reportDraft(record);
        expect(draft, record.id).toContain(`№ ${record.stop.code}`);
        expect(draft, record.id).toContain(record.stop.place_bg);
      }
      if (currentStatus(record) === "fixed") expect(action.kind, record.id).toBe("fixed");
    }
  });

  it("list open problems before fixed ones", () => {
    const sorted = sortForDisplay(busStopFixes).map((record) => currentStatus(record));
    expect(sorted.indexOf("fixed") === -1 || sorted.lastIndexOf("verified") < sorted.indexOf("fixed")).toBe(true);
  });

  it("carry localized copy for German without falling back to Bulgarian", () => {
    for (const record of busStopFixes) {
      const translated = record as unknown as Record<string, string>;
      expect(translated.issue_de, record.id).toBeTruthy();
      expect(translated.issue_de, record.id).not.toMatch(/[Ѐ-ӿ]/);
    }
  });
});
