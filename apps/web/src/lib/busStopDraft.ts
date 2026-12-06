/**
 * The Bulgarian report text for a bus stop, shared by the server-rendered
 * cards and the in-browser report tool on /community/bus-stops. Keep this
 * module free of imports: the browser bundle loads it.
 *
 * A report always goes to a district administration in Bulgarian, whatever
 * the page locale, and ends with "С уважение," so the sender signs it with
 * their own name (Plovdiv's districts do not process anonymous signals).
 */

export const PROBLEM_KINDS = ["glass", "shelter", "bench", "sign", "trash", "graffiti", "other"] as const;
export type ProblemKind = (typeof PROBLEM_KINDS)[number];

/** How each problem reads inside the Bulgarian report. */
export const PROBLEM_PHRASES_BG: Record<ProblemKind, string> = {
  glass: "счупени или липсващи стъкла на навеса",
  shelter: "повреден навес или покрив",
  bench: "счупена или липсваща пейка",
  sign: "липсваща или повредена табела с номера и линиите",
  trash: "замърсяване или препълнено кошче",
  graffiti: "графити или залепени обяви",
  other: "друг проблем"
};

/** The municipal enterprise that runs Plovdiv's stops and routes. */
export const TRANSPORT_OPERATOR_BG = "ОП „Организация и контрол на транспорта“";

export type DraftStop = {
  code: string;
  name_bg: string | null;
  district_bg: string;
  lat: number;
  lng: number;
  osm_node_id: number;
  /** Optional street or landmark, e.g. "бул. „Руски“ при Пиано". */
  place_bg?: string;
};

export type ReportDraft = {
  subject: string;
  /** Full text with "Относно" and "До" lines, for copying into a web form. */
  text: string;
  /** The same text without the "Относно" line, for an email body. */
  emailBody: string;
};

export type ReportDraftInput = {
  stop: DraftStop;
  addressee_bg: string;
  /** What is wrong, as one or more Bulgarian phrases. */
  problems: string[];
  /** The sender's own words, kept as typed. */
  details?: string;
  /** A public link that already documents the problem. */
  evidenceLine?: string;
  /** What the sender asks for; defaults to a check and repair. */
  request_bg?: string;
  /** Who the district should forward the report to. */
  forwardTo_bg?: string;
};

export const osmNodeHref = (osmNodeId: number): string => `https://www.openstreetmap.org/node/${osmNodeId}`;

export function stopLabelBg(stop: Pick<DraftStop, "code" | "name_bg">): string {
  return stop.name_bg ? `спирка № ${stop.code} „${stop.name_bg}“` : `спирка № ${stop.code}`;
}

const capitalise = (value: string): string => (value ? value[0].toLocaleUpperCase("bg") + value.slice(1) : value);

/** Join problem phrases into one sentence: "А; б; в." */
export function problemSentence(problems: string[]): string {
  const parts = problems.map((part) => part.trim().replace(/[.;]+$/, "")).filter(Boolean);
  if (parts.length === 0) return "";
  const sentence = capitalise(parts.join("; "));
  return /[!?…]$/.test(sentence) ? sentence : `${sentence}.`;
}

export function reportSubject(stop: Pick<DraftStop, "code" | "name_bg">): string {
  return `Сигнал за ${stopLabelBg(stop)}`;
}

export function buildReportDraft(input: ReportDraftInput): ReportDraft {
  const { stop } = input;
  const subject = reportSubject(stop);
  const where = stop.place_bg ? `${stopLabelBg(stop)}, ${stop.place_bg}` : stopLabelBg(stop);
  const details = (input.details ?? "").trim();
  const problem = problemSentence(input.problems);
  const request = (input.request_bg ?? "Моля, проверете и отстранете проблема.").trim();
  const forwardTo = input.forwardTo_bg ?? TRANSPORT_OPERATOR_BG;

  const body = [
    `До: ${input.addressee_bg}`,
    "",
    "Здравейте,",
    "",
    `Сигнализирам за проблем на спирка на градския транспорт в район „${stop.district_bg}“: ${where}.`,
    `Местоположение: ${stop.lat}, ${stop.lng} — ${osmNodeHref(stop.osm_node_id)}`,
    ""
  ];
  if (problem) body.push(`Проблем: ${problem}`);
  if (details) body.push(details);
  if (input.evidenceLine) body.push(input.evidenceLine);
  body.push(
    "",
    `${request} Ако въпросът не е във вашата компетентност, моля, препратете сигнала до ${forwardTo}.`,
    "",
    "Моля, уведомете ме за входящия номер на сигнала и за предприетите действия.",
    "",
    "С уважение,"
  );

  const emailBody = body.join("\n");
  return { subject, emailBody, text: `Относно: ${subject}\n\n${emailBody}` };
}

/**
 * A mailto: link that opens the sender's own mail app with everything filled
 * in. Line breaks become CRLF, as RFC 6068 asks for in a body.
 */
export function mailtoHref(email: string, subject: string, body: string): string {
  const encode = (value: string): string => encodeURIComponent(value.replace(/\r?\n/g, "\r\n"));
  return `mailto:${email}?subject=${encode(subject)}&body=${encode(body)}`;
}
