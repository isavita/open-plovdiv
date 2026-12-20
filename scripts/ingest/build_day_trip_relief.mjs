// Offline map artwork. See apps/web/public/maps/README.md for inputs and credits.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) throw new Error("Pass the directory of Mapzen Skadi .hgt.gz files");
const { north, south, west, east } = JSON.parse(readFileSync("apps/web/src/lib/dayTripBounds.json", "utf8"));
const tiles = new Map();
for (let y = Math.floor(south); y < north; y++) {
  for (let x = Math.floor(west); x < east; x++) {
    const file = `N${y}E${String(x).padStart(3, "0")}.hgt.gz`;
    const values = gunzipSync(readFileSync(path.join(source, file)));
    if (values.length !== 3601 ** 2 * 2) throw new Error("Unexpected HGT dimensions in " + file);
    tiles.set(y * 360 + x, values);
  }
}

// The guide positions links using the same equirectangular bounds. Sample
// across each pixel to keep fine ridges visible without aliasing.
const width = 1700, height = 1000, stride = width + 2;
const heights = new Float32Array(stride * (height + 2));
const dx = (east - west) / width, dy = (north - south) / height;
for (let y = 0; y <= height + 1; y++) {
  for (let x = 0; x <= width + 1; x++) {
    let sum = 0;
    for (let r = 0; r < 3; r++) {
      const lat = north - (y - .5 + (r - 1) / 3) * dy;
      const row = Math.round((Math.floor(lat) + 1 - lat) * 3600);
      for (let s = 0; s < 4; s++) {
        const lng = west + (x - .5 + (s - 1.5) / 4) * dx;
        const col = Math.round((lng - Math.floor(lng)) * 3600);
        const tile = tiles.get(Math.floor(lat) * 360 + Math.floor(lng));
        sum += Math.max(0, tile.readInt16BE(2 * (row * 3601 + col)));
      }
    }
    heights[y * stride + x] = sum / 12;
  }
}

// Muted ochre in the plain, green in the foothills and pale summits.
const palette = [
  [0, 249, 234, 193], [210, 246, 228, 188], [340, 229, 218, 175],
  [510, 196, 208, 164], [810, 148, 184, 149], [1250, 108, 155, 138],
  [1630, 98, 137, 124], [1970, 152, 171, 151], [2500, 238, 226, 191]
];
const pixels = Buffer.alloc(width * height * 3);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const i = (y + 1) * stride + x + 1;
    const h = heights[i];
    const slopeX = (heights[i + 1] - heights[i - 1]) / 150;
    const slopeY = (heights[i + stride] - heights[i - stride]) / 150;
    const light = (.75 + .55 * slopeX + .38 * slopeY) / Math.hypot(1, slopeX, slopeY);
    const k = palette.findIndex(stop => stop[0] >= h);
    const [a, b] = [palette[Math.max(k - 1, 0)], palette[k < 0 ? palette.length - 1 : k]];
    const ratio = Math.min(1, (h - a[0]) / (b[0] - a[0] || 1));
    for (let c = 0; c < 3; c++) {
      const base = a[c + 1] * (1 - ratio) + b[c + 1] * ratio;
      const intensity = (light - .75) * (c === 0 ? 113 : 89);
      pixels[(y * width + x) * 3 + c] = Math.max(0, Math.min(255, Math.round(base + intensity)));
    }
  }
}
for (const w of [680, 1360]) {
  const artwork = sharp(pixels, { raw: { width, height, channels: 3 } }).resize(w);
  await artwork.clone().webp({ quality: 80 }).toFile(`apps/web/public/maps/day-trips-${w}.webp`);
  if (w === 680) {
    await artwork.avif({ quality: 43, effort: 6 }).toFile("apps/web/public/maps/day-trips-680.avif");
  }
}
