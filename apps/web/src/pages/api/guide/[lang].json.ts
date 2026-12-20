import type { APIRoute } from "astro";
import { localeCodes, type Lang } from "@i18n/utils";
import { guideDirectory } from "@lib/guideDirectory";
import { json } from "@lib/server/http";

export const prerender = true;
export const getStaticPaths = () => localeCodes.map(lang => ({ params: { lang } }));

export const GET: APIRoute = ({ params }) =>
  json(guideDirectory(params.lang as Lang), 200, { "Cache-Control": "public, max-age=3600" });
