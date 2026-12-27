import type { Lang } from "./ui";
import { recordTerms } from "./publicRecordTerms.ts";
import { romanizeBulgarian } from "../lib/bulgarianTransliteration.ts";

type Labels = Partial<Record<Lang, string>>;

// Wikidata's language coverage varies from item to item. Preserve names of
// people, companies and teams when the source provides no local variant.
const names = new Set(["Artin Gidikov", "Botev Plovdiv", "Georgi Fingov", "Lucien Chevallaz", "Mariano Pernigoni", "Molson Coors Brewing Company", "PFC Lokomotiv Plovdiv"]);

export function publicRecordLabel(values: Labels, lang: Lang): string {
  if (values[lang] && (lang === "en" || values[lang] !== values.en)) return values[lang];
  if (!values.en) return values.bg ? (lang === "uk" || lang === "ru" ? values.bg : romanizeBulgarian(values.bg)) : "";
  if (names.has(values.en)) return values.en;
  const key = values.en === "quarter" ? "neighborhood" : values.en;
  return recordTerms[key]?.[lang] ?? "";
}

// Fallbacks are keyed by the exact imported descriptions. Some older records
// only have a Bulgarian, German or Spanish description. Reuse the same terms
// as the fact rows, with the location from the description.
type Location = "city" | "country";
const descriptions: Record<string, [string, Location?]> = {
  "11-metre-tall ferroconcrete statue of a Soviet soldier on Bunarjik Hill in Plovdiv, Bulgaria": ["11-metre reinforced concrete statue of a Soviet soldier on Bunardzhik Hill"],
  "Armenian Apostolic church in Plovdiv": ["Armenian Apostolic church", "city"],
  "Basilica in Plovdiv, Bulgaria": ["basilica", "city"],
  "Bulgarian beer company": ["brewery", "country"],
  "Bulgarian university": ["university", "country"],
  "Cathedral in Plovdiv, Bulgaria": ["cathedral", "city"],
  "Djakov House - House of architect Stefan Djakov from the beginning of the 20th century": ["House of the architect Stefan Djakov, early 20th century"],
  "Early Christian temple, located in Plovdiv, Bulgaria": ["Early Christian church", "city"],
  "Neighborhood in Plovdiv (Bulgaria)": ["neighborhood", "city"],
  "Roman theatre in Plovdiv, Bulgaria": ["Roman theatre", "city"],
  "ancient Building": ["ancient building"],
  "ancient Roman odeon in Plovdiv, Bulgaria": ["Roman odeon", "city"],
  "ancient Roman stadium": ["Roman stadium"],
  "ancient building in Plovdiv, Bulgaria": ["ancient building", "city"],
  "ancient city, modern Plovdiv": ["The ancient city on the site of modern Plovdiv"],
  "bridge in Plovdiv, Bulgaria": ["bridge", "city"],
  "building in Plovdiv": ["building", "city"],
  "building in Plovdiv, Bulgaria": ["building", "city"],
  "bulgaria's largest and oldest international trade fair": ["Bulgaria’s oldest and largest international trade fair"],
  "church building in Plovdiv": ["church building", "city"],
  "church building in Plovdiv, Bulgaria": ["church building", "city"],
  "church in Plovdiv, Bulgaria": ["church building", "city"],
  "cinema in Plovdiv, Bulgaria": ["movie theater", "city"],
  "city in Plovdiv municipality, Plovdiv oblast, Bulgaria": ["city in Plovdiv municipality, Plovdiv oblast, Bulgaria"],
  "district of Bulgaria": ["district", "country"],
  "district of Plovdiv, Bulgaria": ["district", "city"],
  "education organization in Plovdiv, Bulgaria": ["educational institution", "city"],
  "ethnographic Museum in Plovdiv, Bulgaria": ["ethnographic museum", "city"],
  "football complex in Bulgaria": ["football complex", "country"],
  "football stadium": ["football stadium"],
  "gallery in Plovdiv, Bulgaria": ["art gallery", "city"],
  "gate in Plovdiv, Bulgaria": ["gate", "city"],
  "highest hill of Plovdiv, Bulgaria": ["Plovdiv’s highest hill"],
  "historic Roman plaza in the city of Plovdiv, Bulgaria": ["Roman forum", "city"],
  "historical building in Plovdiv": ["historic building", "city"],
  "history museum in Plovdiv, Bulgaria": ["history museum", "city"],
  "hospital in Bulgaria": ["hospital", "country"],
  "hotel": ["hotel"],
  "hotel in Plovdiv, Bulgaria": ["hotel", "city"],
  "house of Konstantin Stoilov in Plovdiv": ["House of Konstantin Stoilov", "city"],
  "house of culture in Plovdiv, Bulgaria": ["house of culture", "city"],
  "library in Bulgaria": ["library", "country"],
  "medical school in Plovdiv, Bulgaria": ["medical school", "city"],
  "mosque in Bulgaria": ["mosque", "country"],
  "mountain in Bulgaria": ["hill", "city"],
  "multi-purpose stadium in Plovdiv, Bulgaria": ["multi-purpose stadium", "city"],
  "museum in Plovdiv": ["museum", "city"],
  "museum in Plovdiv, Bulgaria": ["museum", "city"],
  "neighbourhood in Plovdiv": ["neighborhood", "city"],
  "old part of Plovdiv, Bulgaria": ["Plovdiv old town"],
  "one of the syenite hills in Plovdiv, Bulgaria": ["One of Plovdiv’s syenite hills"],
  "organization in Plovdiv, Bulgaria": ["organization", "city"],
  "park in Plovdiv, Bulgaria": ["urban park", "city"],
  "public school": ["public school"],
  "railway station in Bulgaria": ["railway station", "country"],
  "school in Plovdiv, Bulgaria": ["school", "city"],
  "street in Plovdiv, Bulgaria": ["street", "city"],
  "synagogue in Plovdiv, Bulgaria": ["synagogue", "city"],
  "theatre in Plovdiv, Bulgaria": ["theatre building", "city"],
  "площад в Пловдив": ["square", "city"],
  "църква в Пловдив": ["church building", "city"],
  "къща в Пловдив": ["house", "city"],
  "хълм в Пловдив": ["hill", "city"],
  "булевард в Пловдив": ["boulevard", "city"],
  "хотел в Пловдив": ["hotel", "city"],
  "възрожденска къща в Пловдив": ["Bulgarian Revival house", "city"],
  "хамам в Пловдив": ["hammam", "city"],
  "училище в Пловдив": ["school", "city"],
  "пътен тунел в Пловдив": ["road tunnel", "city"],
  "природна забележителност в България": ["natural monument", "country"],
  "пазар в Пловдив": ["open market", "city"],
  "художествена галерия в Пловдив": ["art gallery", "city"],
  "парк в Пловдив": ["urban park", "city"],
  "странноприемница в Пловдив": ["inn", "city"],
  "баня в Пловдив, България": ["bathhouse", "city"],
  "спортна зала в Пловдив": ["sports hall", "city"],
  "Gebäude in Plowdiw, Bulgarien": ["building", "city"],
  "jüdischer Friedhof in Bulgarien": ["Jewish cemetery", "country"],
  "Iglesia de Bulgaria": ["church building", "country"]
};

export function publicRecordDescription(values: Labels | undefined, lang: Lang): string {
  if (!values) return "";
  // The source describes two of the city's hills as mountains in English.
  // Follow the Bulgarian description and the "hill" classification there.
  const source = values.en ?? values.bg ?? values.de ?? values.es;
  if (!source) return "";
  if (values[lang] && source !== "mountain in Bulgaria" && source !== "ancient city, modern Plovdiv") return values[lang];
  const description = descriptions[source];
  if (!description) return "";
  const [term, location] = description;
  const label = recordTerms[term][lang];
  if (!location) return label;
  const country = recordTerms.Bulgaria[lang];
  const city = recordTerms.Plovdiv[lang];
  const place =
    location === "country"
      ? country
      : lang === "ja"
        ? country + "・" + city
        : lang === "zh"
          ? country + "·" + city
          : city + ", " + country;
  return label + " · " + place;
}
