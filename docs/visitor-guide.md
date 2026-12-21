# Maintaining the visitor guide

Bulgarian pages start at `/`. The other 14 languages use a prefix such as `/en` or `/el`. Language changes preserve the current page, filters and fragment. Keep record IDs stable so previously saved stops and shared links continue to work.

## Try a visit

| Goal | Example on the local server |
| --- | --- |
| Follow the first-day walk | `/en/routes/first-day-plovdiv` |
| See family outings on a map | `/en/places?group=family&view=map` |
| Locate the Ancient Theatre | `/en/places?view=map&pin=place-ancient-theatre` |
| Find lunch from the children’s railway | `/en/food?near=place-childrens-railway&view=map` |
| Find outdoor dining with meat-free dishes in the Old Town | `/en/food?collection=terrace&tag=meatFree&area=oldTown` |
| Browse restaurants for families | `/en/food?collection=family` |
| Share a restaurant | `/en/food#veggic` |
| Find half-day trips by train | `/en/day-trips?time=half-day&transport=train` |
| Open the narrow-gauge excursion | `/en/day-trips#velingrad` |
| Browse street stories | `/en/stories?topic=streets` |
| Open the historical map | `/en/history#landmarks` |

Saving a place, walk, story, venue or day trip adds it to the current browser's list. The saved map displays city sights and venues. Day trips have a separate regional map. To translate the list, the browser looks up paths in the public `/api/guide/<lang>.json` file. The site does not send the list to a service. See [privacy](privacy.md) for storage and location details.

## Day trips

- Keep [destinations](../data/curated/day-trips.json) in editorial order. Choose one practical way to get there and a half-day or full-day plan. Check the attraction, first stop, return journey and source links before updating `checked_at`. Keep prices, ratings and fixed departures out of the guide.
- For rail trips, open both directions on [BDŽ](https://razpisanie.bdz.bg/en) and use the actual station slug. The return may require a change. Record the coordinates of the arrival station as `walk_from` when the next leg is on foot. Use `trainTaxi` for a taxi connection. A pair of nearby half-day trips can link to one another via `pair_with`.
- Add a destination title, a detail to look for, directions and photo description in every language in [dayTrips.ts](../apps/web/src/i18n/dayTrips.ts). A shorter `pin` label can help on narrow screens. Keep station names easy to match to signs. Save a trip, switch languages and open a saved or paired destination hidden by a filter.
- Pin locations use the destination coordinates. Adjust only the label centres in [DayTripMap.astro](../apps/web/src/components/DayTripMap.astro) to avoid collisions. Check the smallest phone layout in each language. [Terrain source and rendering notes](../apps/web/public/maps/README.md#regional-day-trip-map) explain how to regenerate the background.
- Record the original Commons file, author, licence, links and capture year in the destination's `photo` field. Export local WebP and AVIF copies at 480 and 960 pixels wide, retaining aspect ratio and licence, under [images/day-trips](../apps/web/public/images/day-trips) as `<id>-<width>.<format>`. Check the crop in the guide and the homepage preview.

## Update a place or a meal

- Edit [landmarks](../data/curated/plovdiv-landmarks.json) and [sources](../data/curated/sources.json) before regenerating the public data. Check the visitor entrance against the operator's directions. A building centre can fall on the wrong side of a wall or a park. Add discovery groups in [placeDiscovery.ts](../apps/web/src/lib/placeDiscovery.ts), on-site observations in [sightTips.ts](../apps/web/src/i18n/sightTips.ts) and official links and aliases in [visitorSights.ts](../apps/web/src/lib/visitorSights.ts).
- Record food venues in [food-stops.json](../data/curated/food-stops.json). The [schema](../data/schemas/food-stop.schema.json) lists the area and filter values. Check the address, location, venue page and any direct menu link, then update `checked_at`. Omit a menu link if it has expired. Write a practical suggestion for each locale in [food.ts](../apps/web/src/i18n/food.ts). The directory is a dated selection. Opening times, availability and menus can change.
- Use `menu_url` for the working default menu and optional `menu_locales` for verified translations on the venue’s own site. Open the menu and check that the dishes load. A successful HTTP response can still be an empty menu. Without a menu, the guide shows a details link.
- The six collections use the same tags as the venue records. The first tag supplies the card label. Check the venue’s outdoor seating, family facilities or meat-free dishes before assigning those tags. Keep search terms and collection labels in [dining.ts](../apps/web/src/i18n/dining.ts).
- A sight's sidebar lists up to three food stops within one kilometre in a straight line. It keeps the two nearest stops and includes a lunch or dinner option when one is in range. The directory shows 12 cards at a time, and the map shows every match. Use the directions link to check the walking route across the river or around a hill.
- Use an appropriately licensed photo of the food or drink. The expandable caption identifies it as an example and links to the source and licence. In [foodPhotos.json](../apps/web/src/lib/foodPhotos.json) record the original title, creator, source page and licence for each venue ID. Put cropped versions in [images/food](../apps/web/public/images/food) as `<id>-720.avif` (720 × 405) and `<id>-400.webp` (400 × 225). Both versions retain the source photograph’s licence.
- For the two Botev grounds, compare the [club’s training address in Komatevo](https://botevplovdiv.bg/akademiyata-na-botev-plovdiv-startira-formiraneto-na-devicheski-otbori) with its [stadium address](https://botevplovdiv.bg/contact).

## Stories, maps and images

Edit [story long reads](../data/curated/story-longreads.json) and their source records. Check the date, subject and vantage point of each archival photograph. A city-wide comparison can connect two different sites. Only describe the views as the same place when the sources establish that. [storyGuide.ts](../apps/web/src/lib/storyGuide.ts) connects the reading to a sight and, where appropriate, a walk.

The Bulgarian and English source text and the translation files under `data/translations` supply the main records. Preserve reviewed translations when revising the source. Interface labels for the guide live in [visitor.ts](../apps/web/src/i18n/visitor.ts) and [discoveryLabels.ts](../apps/web/src/i18n/discoveryLabels.ts).

- [Map provenance and regeneration](../apps/web/public/maps/README.md) covers the OpenStreetMap layers. Check the Old Town lanes, the miniature railway and the historical overlay after rebuilding them.
- See [photograph credits](../apps/web/public/images/plovdiv/README.md) and [portrait credits](../apps/web/public/images/people/README.md) for the local derivatives. Keep the original source, creator and licence visible. [localPhotos.json](../apps/web/src/lib/localPhotos.json) maps the decoded Commons filenames to local file stems. [featuredPortraits.ts](../apps/web/src/lib/featuredPortraits.ts) also checks the person ID against the original URL.
- [Guide artwork](visitor-artwork.md) lists the responsive illustrations and generation prompts. After editing the [header emblem](../apps/web/src/components/plovdiv-symbol.svg), run `npm run brand:icons` to rebuild the [transparent SVG](../apps/web/public/brand/open-plovdiv-mark.svg), [512 × 512 PNG](../apps/web/public/brand/open-plovdiv-mark.png) and browser icons. The [larger house sketch](../apps/web/src/components/PlovdivDoodle.astro) lives below the homepage buttons.

## Before publishing

```sh
npm run typecheck
npm test
PUBLIC_SITE_URL=https://openplovdiv.com npm run build
npm run validate:seo
npm run validate:history-surface
npm run validate:history-api
npm run validate:llms
npm run validate:a11y
npm run audit:media:strict
```

The media audit reports records whose reuse terms need confirmation. Review them against the original publisher’s terms. For an interactive check, open a filtered link on a phone, switch languages, save a venue and a sight, explore their map and return to the list. Also try the keyboard, dark mode, denied location permission and a connection that blocks external imagery.
