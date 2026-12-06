import busStopFixesJson from "../../../../data/curated/bus-stop-fixes.json";
import districtReportChannelsJson from "../../../../data/curated/district-report-channels.json";
import { withTranslatedFields } from "../i18n/deTranslations";
import { buildReportDraft, type ReportDraft } from "./busStopDraft";

/**
 * "Спирки за оправяне": specific public-transport stops with a documented
 * problem, the official channel for reporting it and a dated history.
 *
 * Source data lives in data/curated/bus-stop-fixes.json (BG + EN; the other
 * locales come from the shared translation maps). There are no accounts, no
 * submission form and no database: editors add an update only when there is
 * dated public evidence, and records never hold details of the people who
 * reported a problem.
 */

export const STOP_STATUSES = ["verified", "submitted", "responded", "fixed"] as const;
export type StopStatus = (typeof STOP_STATUSES)[number];

export type StopEvidence = {
  kind: "media_report" | "official_document" | "official_page" | "registration" | "photo";
  publisher: string;
  title: string;
  title_en?: string;
  url?: string;
  reference?: string;
  published_at: string;
};

export type StopUpdate = {
  date: string;
  date_basis: "event" | "published";
  status: StopStatus;
  method?: "published_photo" | "on_site" | "official_record";
  text_bg: string;
  text_en: string;
  evidence: StopEvidence[];
};

export type StopEvent = {
  organiser_bg: string;
  organiser_en: string;
  date: string;
  signup_url: string;
  confirmed_at: string;
  source_url: string;
};

export type StopPhoto = {
  role: "before" | "after";
  url: string;
  page_url: string;
  credit: string;
  license: string;
  license_url: string;
  taken_at: string;
};

export type BusStopFix = {
  id: string;
  kind: "repair" | "cleanup";
  district_bg: string;
  stop: {
    code: string;
    name_bg: string;
    place_bg: string;
    place_en: string;
    lat: number;
    lng: number;
    osm_node_id: number;
  };
  issue_bg: string;
  issue_en: string;
  request_bg: string;
  authority: {
    name_bg: string;
    name_en: string;
    confirmed: boolean;
    note_bg?: string;
    note_en?: string;
    sources: StopEvidence[];
  };
  channel: {
    name_bg: string;
    name_en: string;
    url: string;
    addressee_bg: string;
    note_bg?: string;
    note_en?: string;
    checked_at: string;
  };
  updates: StopUpdate[];
  photos?: StopPhoto[];
  event?: StopEvent;
  reviewed_at: string;
};

export const busStopFixes = withTranslatedFields(busStopFixesJson) as BusStopFix[];

/** Where a resident writes about a stop: the district administration it stands in. */
export type DistrictReportChannel = {
  district_bg: string;
  addressee_bg: string;
  email: string;
  email_source_url: string;
  form_url: string | null;
  checked_at: string;
  /** The district asks emailed reports for full name, address and phone (source page). */
  sender_details_source_url?: string;
};

export const districtReportChannels = districtReportChannelsJson as DistrictReportChannel[];

export function channelForDistrict(district_bg: string): DistrictReportChannel | undefined {
  return districtReportChannels.find((channel) => channel.district_bg === district_bg);
}

const statusRank = (status: StopStatus): number => STOP_STATUSES.indexOf(status);

/** Updates in date order; equal dates keep their order in the record. */
export function orderedUpdates(record: BusStopFix): StopUpdate[] {
  return record.updates
    .map((update, index) => ({ update, index }))
    .sort((a, b) => a.update.date.localeCompare(b.update.date) || a.index - b.index)
    .map(({ update }) => update);
}

export function latestUpdate(record: BusStopFix): StopUpdate {
  const updates = orderedUpdates(record);
  return updates[updates.length - 1];
}

export function currentStatus(record: BusStopFix): StopStatus {
  return latestUpdate(record).status;
}

/**
 * The updates of the current cycle. A stop that breaks again after a fix
 * starts a new cycle with a fresh "verified" update; the older cycle stays in
 * the history but no longer drives the status track.
 */
export function currentCycle(record: BusStopFix): StopUpdate[] {
  const updates = orderedUpdates(record);
  let start = 0;
  updates.forEach((update, index) => {
    if (update.status === "verified") start = index;
  });
  return updates.slice(start);
}

export type TrackStep = {
  status: StopStatus;
  /** The latest update that recorded this step in the current cycle. */
  update?: StopUpdate;
  state: "done" | "current" | "skipped" | "todo";
};

/**
 * Проверен → Подаден → Получен отговор → Отстранен. A step only counts as
 * reached when an update with evidence recorded it; a step that the stop
 * moved past without its own evidence is "skipped", never shown as done.
 */
export function statusTrack(record: BusStopFix): TrackStep[] {
  const cycle = currentCycle(record);
  const status = currentStatus(record);
  const currentRank = statusRank(status);
  return STOP_STATUSES.map((step) => {
    const updates = cycle.filter((update) => update.status === step);
    const update = updates[updates.length - 1];
    const rank = statusRank(step);
    let state: TrackStep["state"];
    if (rank === currentRank) state = "current";
    else if (rank > currentRank) state = "todo";
    else state = update ? "done" : "skipped";
    return { status: step, update, state };
  });
}

/** Has the organiser's confirmed date not passed yet (ISO dates compare as strings)? */
export function isUpcomingEvent(event: StopEvent | undefined, today: string): event is StopEvent {
  return Boolean(
    event &&
      event.date >= today &&
      event.signup_url.startsWith("https://") &&
      event.confirmed_at &&
      event.confirmed_at <= event.date
  );
}

export type CardAction =
  /** Nobody has reported it yet: copy the Bulgarian draft and open the official channel. */
  | { kind: "report"; channel: BusStopFix["channel"] }
  /** Already reported: show the latest update instead of asking everyone to report again. */
  | { kind: "follow"; update: StopUpdate }
  /** A cleanup with an organiser-confirmed date and signup link. */
  | { kind: "join"; event: StopEvent }
  /** Fixed: show the evidence of the outcome. */
  | { kind: "fixed"; update: StopUpdate }
  /** A cleanup still waiting for an organiser to confirm a date. */
  | { kind: "await-organiser" };

/** Exactly one useful action per card. */
export function cardAction(record: BusStopFix, today: string): CardAction {
  const status = currentStatus(record);
  if (status === "fixed") return { kind: "fixed", update: latestUpdate(record) };
  if (record.kind === "cleanup") {
    return isUpcomingEvent(record.event, today) ? { kind: "join", event: record.event } : { kind: "await-organiser" };
  }
  if (status === "verified") return { kind: "report", channel: record.channel };
  return { kind: "follow", update: latestUpdate(record) };
}

/** Open problems first, in pipeline order; within a status the newest first. */
export function sortForDisplay(records: BusStopFix[]): BusStopFix[] {
  return [...records].sort((a, b) => {
    const byStatus = statusRank(currentStatus(a)) - statusRank(currentStatus(b));
    if (byStatus !== 0) return byStatus;
    return latestUpdate(b).date.localeCompare(latestUpdate(a).date);
  });
}

/** 2026-11-15 → 15.11.2026, the form a Bulgarian administration expects. */
export function bulgarianDate(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}

export function osmNodeUrl(record: BusStopFix): string {
  return `https://www.openstreetmap.org/node/${record.stop.osm_node_id}`;
}

/** The first public link that documents the problem in the current cycle. */
export function documentingEvidence(record: BusStopFix): StopEvidence | undefined {
  const verified = currentCycle(record)[0];
  return verified?.evidence.find((item) => item.url);
}

/**
 * The report for a tracked stop: the same Bulgarian text the report tool
 * builds, plus the record's own wording of the problem, its request and the
 * public link that documents it. It never contains anything about the person
 * sending it.
 */
export function reportDraft(record: BusStopFix): ReportDraft {
  const { stop } = record;
  const evidence = documentingEvidence(record);
  const verified = currentCycle(record)[0];
  return buildReportDraft({
    stop: { ...stop, district_bg: record.district_bg },
    addressee_bg: record.channel.addressee_bg,
    problems: [record.issue_bg],
    evidenceLine:
      evidence?.url && verified
        ? `Проблемът е документиран публично на ${bulgarianDate(verified.date)}: ${evidence.url}`
        : undefined,
    request_bg: record.request_bg,
    forwardTo_bg: record.authority.name_bg
  });
}
