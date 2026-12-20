import localPhotos from "./localPhotos.json";
import communityPhotos from "./communityPhotos.json";
import { describe, expect, it } from "vitest";
import { commonsImageUrl, isCommonsUploadImageUrl, placeImageSrcset, placeImageUrl } from "./commons";
import { historicalArchiveItems, historyKnowledgePlaces, storyLongreads, thenNowPairs } from "./data";
import { neighbourhoodHistories } from "./neighbourhoods";
import { mobileCoverUrl } from "./guideCovers";
import { existsSync, readdirSync } from "node:fs";

describe("commons image URLs", () => {
  it("maps every city image to its own credited source and a single local photo", () => {
    const photos = [
      ...historyKnowledgePlaces.flatMap(place => place.media),
      ...historicalArchiveItems.map(item => item.media),
      ...thenNowPairs.flatMap(pair => [pair.then_media, pair.now_media]),
      ...neighbourhoodHistories.flatMap(quarter => quarter.hero_media ? [quarter.hero_media] : []),
      ...Object.values(communityPhotos),
      ...storyLongreads.flatMap(story => story.sections.flatMap(section =>
        [...(section.media ? [section.media] : []), ...(section.gallery ?? [])]
      ))
    ];
    const files = new Set<string>();
    for (const photo of photos) {
      const file = decodeURIComponent(new URL(photo.url).pathname.split("/").at(-1)!);
      expect(decodeURIComponent(new URL(photo.page_url!).pathname), photo.url).toBe("/wiki/File:" + file);
      expect(placeImageUrl(photo.url, 480), file).toMatch(/^\/images\/plovdiv\/.+-480\.webp$/);
      expect(photo.credit.trim(), file).toBeTruthy();
      files.add(file);
    }
    expect(files).toEqual(new Set(Object.keys(localPhotos)));
    expect(new Set(Object.values(localPhotos)).size).toBe(files.size);
  });

  it("pairs compact phone covers with their full photo and keeps a fallback for all other photos", () => {
    const directory = new URL("../../public/images/plovdiv/", import.meta.url);
    const covers = readdirSync(directory).filter(name => name.endsWith("-768.avif"));
    expect(covers).toContain("place-old-town-v2-768.avif");
    for (const cover of covers) {
      const large = cover.replace("-768.avif", "-960.webp");
      expect(existsSync(new URL(large, directory))).toBe(true);
      expect(mobileCoverUrl("/images/plovdiv/" + large)).toBe("/images/plovdiv/" + cover);
    }
    expect(mobileCoverUrl("/images/plovdiv/unknown-960.webp")).toBeUndefined();
    expect(mobileCoverUrl("https://example.com/place-old-town-v2-960.webp")).toBeUndefined();
  });

  it("serves the featured city photographs from existing local derivatives, including thumb inputs", () => {
    const original = "https://upload.wikimedia.org/wikipedia/commons/7/72/View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg";
    for (const width of [320, 480, 640, 960, 1500]) {
      const src = placeImageUrl(original, width);
      expect(src).toMatch(/^\/images\/plovdiv\/.+\.webp$/);
      expect(existsSync(new URL(`../../public${src}`, import.meta.url))).toBe(true);
      expect(placeImageUrl(commonsImageUrl(original, 640), width)).toBe(src);
    }
  });

  it("has a small and a large derivative of every guide photo including non-Latin filenames", () => {
    for (const [file, stem] of Object.entries(localPhotos)) {
      const original = "https://upload.wikimedia.org/wikipedia/commons/d/d6/" + encodeURIComponent(file);
      const large = stem === "archive-fair-1892" ? 748 : 960;
      const srcset = placeImageSrcset(original);
      for (const width of [480, large]) {
        const src = placeImageUrl(original, width);
        expect(src).toBe(`/images/plovdiv/${stem}-${width}.webp`);
        expect(srcset).toContain(`${src} ${width}w`);
        expect(existsSync(new URL(`../../public${src}`, import.meta.url))).toBe(true);
      }
      expect(placeImageUrl(original, 960)).toBe(`/images/plovdiv/${stem}-${large}.webp`);
    }
  });

  it("keeps unbundled archive media and other hosts on their original image pipeline", () => {
    const archive = "https://upload.wikimedia.org/wikipedia/commons/9/9f/Example.jpg";
    expect(placeImageSrcset(archive)).toBeUndefined();
    expect(placeImageUrl(archive, 640)).toBe(commonsImageUrl(archive, 640));
    expect(placeImageUrl("https://example.com/Antique-theater-plovdiv.jpg", 640)).toBe("https://example.com/Antique-theater-plovdiv.jpg");
  });
  it("rounds non-standard requests up to a supported Commons thumbnail width", () => {
    expect(
      commonsImageUrl(
        "https://upload.wikimedia.org/wikipedia/commons/7/72/View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg",
        640
      )
    ).toBe(
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg/960px-View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg"
    );
  });

  it("keeps supported Commons thumbnail widths exact", () => {
    const url = "https://upload.wikimedia.org/wikipedia/commons/7/72/View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg";

    expect(commonsImageUrl(url, 500)).toContain("/500px-View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg");
    expect(commonsImageUrl(url, 960)).toContain("/960px-View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg");
  });

  it("extracts the original file from an existing Commons thumb URL", () => {
    expect(
      commonsImageUrl(
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Dzhumayata.jpg/640px-Dzhumayata.jpg",
        360
      )
    ).toBe("https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Dzhumayata.jpg/500px-Dzhumayata.jpg");
  });

  it("leaves non-Commons URLs unchanged", () => {
    expect(commonsImageUrl("https://example.com/image.jpg", 640)).toBe("https://example.com/image.jpg");
  });

  it("only marks direct Commons uploads as privacy-safe anonymous image requests", () => {
    expect(
      isCommonsUploadImageUrl(
        "https://upload.wikimedia.org/wikipedia/commons/7/72/View_from_Nebet_hill%2C_Plovdiv%2C_Bulgaria.jpg"
      )
    ).toBe(true);
    expect(isCommonsUploadImageUrl("https://commons.wikimedia.org/wiki/File:View_from_Nebet_hill.jpg")).toBe(false);
  });
});
