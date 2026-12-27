import type { Lang } from "../i18n/ui";
import { field } from "../i18n/utils";
import { sightTips } from "../i18n/sightTips";
import { theatreVisitText } from "../i18n/theatreVisit";
import type { KnowledgePlace } from "./data";

// A historic view, model or detail needs the same context in a map popup as on the place page.
export function sightPhotoContext(
  photo: Pick<KnowledgePlace["media"][number], "caption_en" | "caption_bg" | "taken_year">,
  lang: Lang
): string {
  return [photo.caption_en && field(photo, "caption", lang), photo.taken_year].filter(Boolean).join(" · ");
}

// Walkers on the map get an on-site prompt when one is available.
// The full catalogue uses the description, keeping the lede for the story.
export function sightIntro(place: KnowledgePlace, lang: Lang): string {
  return sightTips[place.id]?.[lang] || field(place, "summary", lang);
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
  "place-botev-1912-football-complex-q30644373": "Коматево Komatevo ул. Воден 2 Voden 2 Никола Щерев – Старика Nikola Shterev–Starika Ботев 1912 Botev 1912",
  "place-hristo-botev-stadium-q849662": "Колежа Kolezha бул. Източен 10 Iztochen 10",
  "place-childrens-railway": "детско влакче гара Пионер Pioner station children's train Youth Hill",
  "place-natural-history-museum": "planetarium aquarium планетариум аквариум",
  "place-regional-archaeological-museum": "археология archeology archaeology Saedinenie Съединение",
  "place-singing-fountains": "музикални фонтани musical fountains Tsar Simeon Garden"
};

const theatreId = "place-ancient-theatre";

export function sightSearchTerms(id: string, lang: Lang) {
  const terms = [sightTips[id]?.[lang], aliases[id]];
  if (id === theatreId) {
    // Include the spelling used on the operator's English page.
    terms.push(theatreVisitText[lang].address, theatreVisitText.bg.address, theatreVisitText.en.address, "Tsar Ivajlo");
  }
  return [...new Set(terms.filter(Boolean))].join(" ");
}

// The operator's visitor address is independent of the Wikidata street
// address and of the coordinates used for the map and walking directions.
const theatreHolidayEnd = "2027-01-03T00:00:00+02:00"; // Midnight in Plovdiv after 2 January.

export function theatreVisit(lang: Lang, now = Date.now()) {
  const base = lang === "bg" ? "https://oldplovdiv.bg" : "https://oldplovdiv.bg/en";
  return {
    url: base + "/sights/3",
    tickets: true,
    details: {
      address: theatreVisitText[lang].address,
      checkedAt: "2026-12-21",
      ticketUrl: "https://oldplovdiv.urboapp.com/en/p4406-The-Ancient-Theatre",
      winter: "09:00–17:30",
      summer: "09:30–18:00",
      lunch: "12:30–13:00",
      holiday: now < Date.parse(theatreHolidayEnd) ? {
        from: "2026-12-24",
        through: "2027-01-02",
        expires: theatreHolidayEnd,
        hoursUrl: base + "/news/709",
        parkingUrl: "https://www.plovdiv.bg/bezplatna-sinya-zona-24-25-26-27-28-dekemvri-1-yanuari/"
      } : undefined
    }
  };
}

// Ticketed municipal sites managed by the Old Plovdiv Institute.
const municipalTicketedSites = new Set([
  "place-balabanov-house-q12272873", "place-hindliyan-house-q19810343",
  "place-house-of-nikola-nedkovich-q29961368", "place-klianti-house-q50073497",
  "place-zlatyu-boyadzhiev-exposition-q12291130", "place-hippocrates-pharmacy-plovdiv-q113632624",
  "place-small-basilica-q16744679", "place-bishop-s-basilica-of-philippopolis-q20500169",
  "place-eirene-residence-q26898191"
]);
// Free open-air areas where only optional indoor exhibitions or individual houses are ticketed.
const municipalOpenSites = new Set([
  "place-ancient-stadium", "place-old-town"
]);

type VisitorInformation = ReturnType<typeof theatreVisit> | { url: string; tickets?: boolean; details?: never };

export function visitorInformation(placeId: string, lang: Lang): VisitorInformation | undefined {
  if (placeId === theatreId) return theatreVisit(lang);
  if (placeId === "place-botev-1912-football-complex-q30644373" || placeId === "place-hristo-botev-stadium-q849662") {
    return { url: "https://botevplovdiv.bg/contact" };
  }
  if (placeId === "place-childrens-railway") {
    return { url: lang === "bg" ? "https://www.plovdiv.bg/administration/municipal-enterprises/mladezhki-centar/" : "https://www.visitplovdiv.com/en/node/691" };
  }
  if (placeId === "place-natural-history-museum") {
    return { url: lang === "bg" ? "https://rnhm.org/" : "https://rnhm.org/en/" };
  }
  if (placeId === "place-regional-archaeological-museum") return { url: "https://ramplovdiv.com/билети/" };
  if (placeId === "place-singing-fountains") {
    return { url: lang === "bg" ? "https://www.visitplovdiv.com/bg/node/2981" : "https://visitplovdiv.com/en/node/2982" };
  }
  const base = lang === "bg" ? "https://oldplovdiv.bg" : "https://oldplovdiv.bg/en";
  if (municipalTicketedSites.has(placeId)) return { url: base + "/tickets", tickets: true };
  if (municipalOpenSites.has(placeId)) return { url: base + "/tickets" };
  if (placeId === "place-nebet-tepe") return { url: "https://www.plovdiv.bg/20250320/" };
  if (placeId === "place-eastern-gate-of-philippopolis-q20500154") return { url: base + "/sights/16" };
  if (placeId === "place-plovdiv-regional-ethnographic-museum-q876619") {
    return { url: lang === "bg" ? "https://ethnograph.info/" : "https://ethnograph.info/en/visit/" };
  }
  if (placeId === "place-plovdiv-regional-history-museum-q1501330" || placeId === "place-house-of-hristo-g-danov-q29961385") {
    return { url: lang === "bg" ? "https://rimplovdiv.com/kontakti/" : "https://rimplovdiv.com/en/contact-us/" };
  }
}
