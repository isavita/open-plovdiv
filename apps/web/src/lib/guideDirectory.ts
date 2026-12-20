import { field, type Lang } from "../i18n/utils";
import { historyKnowledgePlaces, storyLongreads } from "./data";
import { dayTrips, describeTrip } from "./dayTrips";
import { walkingRoutes } from "./routes";
import { describeFood, foodIcon, foodStops } from "./food";
import type { GuidePin } from "./guideMap";
import { placeIcon } from "./placeDiscovery";

export interface GuideEntry {
  path: string;
  title: string;
  point?: Pick<GuidePin, "lat" | "lng" | "icon" | "subtitle">;
}

// The same public file serves everyone in a language. The browser selects
// its own bookmarks, so no saved IDs need to be sent to the server.
export function guideDirectory(lang: Lang): GuideEntry[] {
  return [
    ...historyKnowledgePlaces.map(place => ({
      path: "/places/" + place.id,
      title: field(place, "name", lang),
      point: place.coordinates ? {
        lat: place.coordinates.lat, lng: place.coordinates.lng, icon: placeIcon(place)
      } : undefined
    })),
    ...foodStops.map(stop => {
      const { path, title, address, coordinates, tags } = describeFood(stop, lang);
      return { path, title, point: { ...coordinates, icon: foodIcon(tags[0]), subtitle: address } };
    }),
    // Regional outings have their own map. Keep the saved city map local.
    ...dayTrips.map(trip => {
      const { path, title } = describeTrip(trip, lang);
      return { path, title };
    }),
    // A walk or story may span many places. Never invent a single pin for one.
    ...walkingRoutes.map(route => ({ path: "/routes/" + route.id, title: field(route, "title", lang) })),
    ...storyLongreads.map(story => ({ path: "/stories/" + story.id, title: field(story, "title", lang) }))
  ];
}
