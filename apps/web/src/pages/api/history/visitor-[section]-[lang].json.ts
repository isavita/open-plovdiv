import type { APIRoute } from "astro";
import { localeCodes, type Lang } from "@i18n/utils";
import { buildHistoryMap, buildTimeline } from "@lib/historyGuide";
import { json } from "@lib/server/http";

export const prerender = true;

export function getStaticPaths() {
  return localeCodes.flatMap(lang => ["map", "timeline"].map(section => ({ params: { section, lang } })));
}

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const data = params.section === "map" ? buildHistoryMap(lang) : buildTimeline(lang);
  return json(data, 200, { "Cache-Control": "public, max-age=300" });
};
