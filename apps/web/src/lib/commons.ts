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

// Local, attributed derivatives keep the main city photographs available
// when Wikimedia throttles image requests. Other archive media stays remote.
const cityPhotoFiles: Record<string, string> = {
  "Antique-theater-plovdiv.jpg": "place-ancient-theatre",
  "View_from_Nebet_hill,_Plovdiv,_Bulgaria.jpg": "place-nebet-tepe",
  "Renovated_house_in_plovdiv_old_town.jpg": "place-old-town",
  "Plovdiv119.jpg": "place-kapana-q12282547",
  "BASA-3K-7-327-1-International_Fair_Plovdiv,_1892.jpg": "archive-fair-1892",
  "BASA-741K-2-124-2-Ivan_Vazov_National_Library,_Plovdiv.JPG": "archive-library-1928"
};

const guidePhotoFiles: Readonly<Record<string, string>> = localPhotos;

export function placeImageUrl(url: string, width: number): string {
  const source = commonsSourcePath(url);
  if (!source) return url;
  let name: string;
  try {
    name = decodeURIComponent(source.split("/").at(-1)!);
  } catch {
    return url;
  }
  const photo = guidePhotoFiles[name];
  if (photo === "story-plovdiv-painters-0" && width > 960) return `/images/plovdiv/${photo}-1881.webp`;
  if (typeof photo === "string") return `/images/plovdiv/${photo}-${width <= 480 ? 480 : 960}.webp`;
  const file = cityPhotoFiles[name];
  if (!file) return commonsImageUrl(url, width);
  const large = file === "place-ancient-theatre" || file === "place-nebet-tepe";
  const size = width <= 480 ? 480 : width <= 768 ? 768 : width > 960 && large ? 1600 : 960;
  return `/images/plovdiv/${file}-${size}.webp`;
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
