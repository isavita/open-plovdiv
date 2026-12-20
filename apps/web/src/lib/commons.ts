import localPhotos from "./localPhotos.json";

export function commonsImageUrl(url: string, width: number): string {
  const sourcePath = commonsSourcePath(url);
  if (!sourcePath) return url;

  const fileName = sourcePath.split("/").at(-1);
  if (!fileName) return url;

  // Wikimedia serves a small, stable set of responsive derivatives. Going
  // straight to upload.wikimedia.org avoids the cookie-setting MediaWiki
  // Special:Redirect endpoint while keeping the requested image sized for its
  // rendered surface.
  const thumbnailWidth = commonsThumbnailWidth(width);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${sourcePath}/${thumbnailWidth}px-${fileName}`;
}

// Read the available widths at build time. Some archives have a smaller original
// and only selected photographs have an extra-large zoom image.
const photoWidths = new Map<string, number[]>();
for (const path of Object.keys(import.meta.glob("../../public/images/plovdiv/*-*.webp"))) {
  const match = path.match(/\/([^/]+)-(\d+)\.webp$/);
  if (!match) continue;
  const [, stem, width] = match;
  const widths = photoWidths.get(stem) ?? [];
  widths.push(Number(width));
  photoWidths.set(stem, widths);
}
for (const widths of photoWidths.values()) widths.sort((a, b) => a - b);

const guidePhotoFiles: Readonly<Record<string, string>> = localPhotos;

function guidePhoto(url: string) {
  const source = commonsSourcePath(url);
  if (!source) return;
  try {
    const stem = guidePhotoFiles[decodeURIComponent(source.split("/").at(-1)!)];
    const widths = photoWidths.get(stem);
    if (widths) return { path: `/images/plovdiv/${stem}`, widths };
  } catch {
    // Fall back to the source URL for malformed file names.
  }
}

export function placeImageUrl(url: string, width: number): string {
  const photo = guidePhoto(url);
  if (!photo) return commonsImageUrl(url, width);
  const size = photo.widths.find(w => w >= width) ?? photo.widths.at(-1);
  return `${photo.path}-${size}.webp`;
}

export function placeImageSrcset(url: string): string | undefined {
  const photo = guidePhoto(url);
  if (!photo) return;
  return photo.widths.filter(w => w <= 960).map(w => `${photo.path}-${w}.webp ${w}w`).join(", ");
}

export function isCommonsUploadImageUrl(url: string): boolean {
  return Boolean(commonsSourcePath(url));
}

const responsiveThumbnailWidths = [330, 500, 960, 1280, 1920, 3840] as const;

function commonsThumbnailWidth(width: number): number {
  const requestedWidth = Number.isFinite(width) ? Math.max(1, Math.round(width)) : 500;
  return responsiveThumbnailWidths.find((candidate) => candidate >= requestedWidth) ?? responsiveThumbnailWidths.at(-1)!;
}

function commonsSourcePath(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }

  if (parsed.hostname !== "upload.wikimedia.org") return null;

  const marker = "/wikipedia/commons/";
  const markerIndex = parsed.pathname.indexOf(marker);
  if (markerIndex === -1) return null;

  const commonsPath = parsed.pathname.slice(markerIndex + marker.length);
  if (!commonsPath) return null;

  if (commonsPath.startsWith("thumb/")) {
    const parts = commonsPath.split("/");
    if (parts.length !== 5) return null;
    return parts.slice(1, -1).join("/");
  }

  const parts = commonsPath.split("/");
  return parts.length === 3 ? commonsPath : null;
}
