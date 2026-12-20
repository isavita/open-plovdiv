import { publicDir } from "astro:config/server";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { placeImageUrl } from "../commons";

// Measure each local photo once while prerendering the different language editions.
type Size = { width: number; height: number };
const dimensions = new Map<string, Promise<Size>>();

export function photoDimensions(source: string): Promise<Size> | undefined {
  const path = placeImageUrl(source, 960);
  if (!path.startsWith("/images/plovdiv/")) return;
  let pending = dimensions.get(path);
  if (!pending) {
    const file = fileURLToPath(new URL(path.slice(1), publicDir));
    pending = sharp(file).metadata().then(({ width, height }) => ({ width, height }));
    dimensions.set(path, pending);
  }
  return pending;
}
