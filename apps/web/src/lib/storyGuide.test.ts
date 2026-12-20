import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { field, localeCodes } from "../i18n/utils";
import { sightTips } from "../i18n/sightTips";
import { placeImageUrl } from "./commons";
import { historyKnowledgePlaces, storyLongreads } from "./data";
import { routeStopPlaceIds } from "./routes";
import { storyCover, storySectionPhotos, storyTopics, storyVisit } from "./storyGuide";
import { sightIntro, visitorInformation } from "./visitorSights";

describe("reading and visiting Plovdiv", () => {
  it("keeps the dated hill view and the stadium opening tied to their subjects", () => {
    const hills = storyLongreads.find(story => story.id === "story-deep-time-seven-hills")!;
    const nebet = storyVisit(hills.id).place!;
    const view = storyCover(hills, "en")!;
    expect(view.caption).toContain("2012");
    expect(nebet.media.find(photo => photo.url === view.url)?.taken_year).toBe(2012);
    expect(nebet.media[0].taken_year).toBeGreaterThan(2012);
    const roman = storyLongreads.find(story => story.id === "story-roman-philippopolis")!;
    const stadium = historyKnowledgePlaces.find(place => place.id === "place-ancient-stadium")!;
    expect(stadium.media.map(photo => photo.url)).toContain(storyCover(roman, "en")?.url);
  });

  it("shows each photograph only once in a story, including its cover and galleries", () => {
    for (const story of storyLongreads) {
      const cover = storyCover(story, "en")!;
      const images = [cover.url];
      for (const section of story.sections) {
        const { media, gallery } = storySectionPhotos(section, cover.url);
        if (media) images.push(media.url);
        images.push(...gallery.map(photo => photo.url));
      }
      expect(new Set(images).size, story.id).toBe(images.length);
    }
  });

  it("links each story to a real place, and only to walks that actually stop there", () => {
    const topics = new Set<string>();
    for (const story of storyLongreads) {
      const { topic, place, walk } = storyVisit(story.id);
      expect(place?.coordinates, story.id).toBeTruthy();
      expect(storyTopics).toContain(topic);
      topics.add(topic);
      if (walk) expect(routeStopPlaceIds(walk), story.id).toContain(place?.id);
    }
    expect(topics).toEqual(new Set(storyTopics));
  });

  it("keeps the opening image, its source and the translated introduction together", () => {
    for (const story of storyLongreads) {
      const cover = storyCover(story, "en")!;
      expect(cover?.page_url, story.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\//);
      expect(cover.credit).toBeTruthy();
      for (const width of [480, 960, 1880]) {
        const url = placeImageUrl(cover.url, width);
        expect(url).toMatch(/^\/images\/plovdiv\//);
        expect(existsSync(new URL("../../public" + url, import.meta.url)), url).toBe(true);
      }
      for (const lang of localeCodes) {
        expect(storyCover(story, lang)?.caption, lang + "/" + story.id).toBeTruthy();
        const intro = field(story, "dek", lang);
        expect(intro).toBeTruthy();
        if (lang !== "en") expect(intro, lang + "/" + story.id).not.toBe(story.dek_en);
      }
    }
  });

  it("uses the same translated sight tips and visitor links on maps and place pages", () => {
    const ids = new Set(historyKnowledgePlaces.map(place => place.id));
    for (const id of Object.keys(sightTips)) expect(ids.has(id), id).toBe(true);
    for (const lang of localeCodes) {
      for (const place of historyKnowledgePlaces) {
        const tip = sightTips[place.id]?.[lang];
        if (tip) expect(sightIntro(place, lang)).toBe(tip);
        const info = visitorInformation(place.id, lang);
        if (info) expect(new URL(info.url).protocol).toBe("https:");
      }
    }
    expect(visitorInformation("place-ancient-theatre", "bg")?.url).toBe("https://oldplovdiv.bg/tickets");
    expect(visitorInformation("place-ancient-theatre", "de")?.url).toBe("https://oldplovdiv.bg/en/tickets");
  });
});
