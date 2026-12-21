import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const publicDir = path.join(root, "apps/web/public");
const symbol = await readFile(path.join(root, "apps/web/src/components/plovdiv-symbol.svg"), "utf8");

// The transparent master already includes its clear space. Only the browser
// tab and the inline site mark adapt the ink to a dark background.
const markSvg = symbol.replaceAll("currentColor", "#103938");
const faviconSvg = markSvg.replace("</svg>", `  <style>@media (prefers-color-scheme: dark) { svg { fill: #fffdf8 } }</style>
</svg>`);

// Keep the art inside the safe circle on launchers that crop the tile.
const tile = symbol.trim().replace("<svg ", '<svg x="14" y="14" width="100" height="100" ')
  .replaceAll("currentColor", "#fffdf8");
const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" fill="#103938"/>
  ${tile}
</svg>\n`;
await mkdir(path.join(publicDir, "brand"), { recursive: true });
await writeFile(path.join(publicDir, "brand/open-plovdiv-mark.svg"), markSvg);
await writeFile(path.join(publicDir, "brand/open-plovdiv-maskable.svg"), maskableSvg);
await writeFile(path.join(publicDir, "favicon.svg"), faviconSvg);
await writeFile(path.join(publicDir, "safari-pinned-tab.svg"), symbol.replace(/fill="#[\da-fA-F]+"/g, 'fill="currentColor"'));

async function renderPng(source, size, filename) {
  const output = await sharp(Buffer.from(source), { density: 288 })
    .resize(size, size, { fit: "fill" })
    .png({ compressionLevel: 9, palette: false })
    .toBuffer();
  await writeFile(path.join(publicDir, filename), output);
  return output;
}

const faviconSizes = [16, 32, 48];
const faviconPngs = [];
for (const size of faviconSizes) {
  faviconPngs.push(await renderPng(markSvg, size, `favicon-${size}x${size}.png`));
}

await renderPng(maskableSvg, 180, "apple-touch-icon.png");
await renderPng(markSvg, 192, "android-chrome-192x192.png");
const largeIcon = await renderPng(markSvg, 512, "brand/open-plovdiv-mark.png");
await writeFile(path.join(publicDir, "android-chrome-512x512.png"), largeIcon);
await renderPng(maskableSvg, 192, "android-chrome-maskable-192x192.png");
await renderPng(maskableSvg, 512, "android-chrome-maskable-512x512.png");
await renderPng(maskableSvg, 150, "mstile-150x150.png");

function createIco(images, sizes) {
  const headerSize = 6;
  const directorySize = images.length * 16;
  const header = Buffer.alloc(headerSize + directorySize);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = header.length;
  images.forEach((image, index) => {
    const entry = headerSize + index * 16;
    const size = sizes[index];
    header.writeUInt8(size === 256 ? 0 : size, entry);
    header.writeUInt8(size === 256 ? 0 : size, entry + 1);
    header.writeUInt8(0, entry + 2);
    header.writeUInt8(0, entry + 3);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(image.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += image.length;
  });

  return Buffer.concat([header, ...images]);
}

await writeFile(path.join(publicDir, "favicon.ico"), createIco(faviconPngs, faviconSizes));

console.log(`Generated Open Plovdiv icons at ${faviconSizes.join(", ")}, 150, 180, 192, and 512 px.`);
