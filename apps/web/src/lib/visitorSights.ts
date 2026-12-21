import type { Lang } from "../i18n/ui";
import { field } from "../i18n/utils";
import { sightTips } from "../i18n/sightTips";
import type { KnowledgePlace } from "./data";

// A historic view, model or detail needs the same context in a map popup as on the place page.
export function sightPhotoContext(
  photo: Pick<KnowledgePlace["media"][number], "caption_en" | "caption_bg" | "taken_year">,
  lang: Lang
): string {
  return [photo.caption_en && field(photo, "caption", lang), photo.taken_year].filter(Boolean).join(" · ");
}

// Prefer a concrete observation to a catalogue description on small screens.
export function sightIntro(place: KnowledgePlace, lang: Lang): string {
  const tip = sightTips[place.id]?.[lang];
  if (tip) return tip;
  const summary = field(place, "summary", lang);
  if (place.history && (place.summary_en?.length ?? 0) < 68) {
    return field(place.history, "lede", lang) || summary;
  }
  return summary;
}

// Visitors often look for the activity or the station on a sign, rather
// than the formal name of the museum or attraction.
const aliases: Record<string, string> = {
  "place-dzhumaya-square-q59368698": "Dzhumaya Square Джумая Джумаята площад Римски стадион",
  "place-house-with-the-locket-plovdiv-q113633922": "House with the locket Къщата с медальона",
  "place-secondary-school-ekzarh-antim-i-q106329286": "Ekzarh Antim I ОУ Екзарх Антим I",
  "place-natsionalno-uchilishte-za-muzikalno-i-tantsovo-izkustvo-dobrin-petkov-q12297325": "НУМТИ Добрин Петков NUMTI Dobrin Petkov",
  "place-brezovsko-shose-in-plovdiv-q60402282": "Brezovsko shose Брезовско шосе",
  "place-jewish-cultural-centre-shalom-aleichem-plovdiv-q113559164": "Еврейски културен дом Еврейски културен център Шалом Алейхем",
  "place-nevena-atanasova-house-plovdiv-q117818220": "Музей на ютията Къщата на ангелите Iron Museum House of Angels",
  "place-atanas-krastev-house-q118497751": "Начо Културата Червеното пони Red Pony Gallery",
  "place-house-with-the-heads-plovdiv-q113646361": "Показния магазин Показен магазин",
  "place-lokomotiv-stadium-q3623331": "Христо Бонев Локомотив Лаута Hristo Bonev Lokomotiv Lauta",
  "place-novotel-plovdiv-q7065087": "Grand Hotel Plovdiv Novotel Гранд Хотел Пловдив Новотел",
  "place-hospital-st-josif-plovdiv-q27048499": "St Joseph St Josif Свети Йосиф",
  "place-botev-1912-football-complex-q30644373": "Коматево Komatevo ул. Воден 2 Voden 2",
  "place-hristo-botev-stadium-q849662": "Колежа Kolezha бул. Източен 10 Iztochen 10",
  "place-childrens-railway": "детско влакче гара Пионер Pioner station children's train Youth Hill",
  "place-natural-history-museum": "planetarium aquarium планетариум аквариум",
  "place-regional-archaeological-museum": "археология archeology archaeology Saedinenie Съединение",
  "place-singing-fountains": "музикални фонтани musical fountains Tsar Simeon Garden"
};

export function sightSearchTerms(id: string, lang: Lang) {
  return [sightTips[id]?.[lang], aliases[id]].filter(Boolean).join(" ");
}

// Keep prices, opening times and closures on the operator's own pages.
const municipalSites = new Set([
  "place-ancient-theatre", "place-ancient-stadium", "place-old-town",
  "place-balabanov-house-q12272873", "place-hindliyan-house-q19810343",
  "place-house-of-nikola-nedkovich-q29961368", "place-klianti-house-q50073497",
  "place-zlatyu-boyadzhiev-exposition-q12291130", "place-hippocrates-pharmacy-plovdiv-q113632624",
  "place-small-basilica-q16744679", "place-bishop-s-basilica-of-philippopolis-q20500169",
  "place-eirene-residence-q26898191"
]);

export function visitorInformation(placeId: string, lang: Lang) {
  if (placeId === "place-botev-1912-football-complex-q30644373" || placeId === "place-hristo-botev-stadium-q849662") {
    return { url: "https://botevplovdiv.bg/contact" };
  }
  if (placeId === "place-childrens-railway") {
    return { url: lang === "bg" ? "https://www.plovdiv.bg/administration/municipal-enterprises/mladezhki-centar/" : "https://www.visitplovdiv.com/en/node/691" };
  }
  if (placeId === "place-natural-history-museum") {
    return { url: lang === "bg" ? "https://rnhm.org/exposition/planetarium/" : "https://rnhm.org/en/exposition/planetarium/" };
  }
  if (placeId === "place-regional-archaeological-museum") return { url: "https://ramplovdiv.com/билети/" };
  if (placeId === "place-singing-fountains") {
    return { url: lang === "bg" ? "https://www.visitplovdiv.com/bg/node/2981" : "https://visitplovdiv.com/en/node/2982" };
  }
  const base = lang === "bg" ? "https://oldplovdiv.bg" : "https://oldplovdiv.bg/en";
  if (municipalSites.has(placeId)) return { url: base + "/tickets", tickets: true };
  if (placeId === "place-eastern-gate-of-philippopolis-q20500154") return { url: base + "/sights/16" };
  if (placeId === "place-plovdiv-regional-ethnographic-museum-q876619") {
    return { url: lang === "bg" ? "https://ethnograph.info/" : "https://ethnograph.info/en/visit/" };
  }
  if (placeId === "place-plovdiv-regional-history-museum-q1501330" || placeId === "place-house-of-hristo-g-danov-q29961385") {
    return { url: lang === "bg" ? "https://rimplovdiv.com/kontakti/" : "https://rimplovdiv.com/en/contact-us/" };
  }
}
