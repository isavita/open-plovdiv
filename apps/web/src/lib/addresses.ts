import type { Lang } from "../i18n/ui";
import { romanizeBulgarian, englishBulgarianAddress } from "./bulgarianTransliteration";

// Street names stay searchable as printed on the Latin-script signs. In the
// templates, # marks the name (or floor number), which moves between languages.
type AddressTerms = {
  street: string;
  boulevard: string;
  square: string;
  district: string;
  floor: string;
  city: string;
  oldTown: string;
  bulgarian: string;
  youthHill: string;
  park: string;
};

const terms: Record<Exclude<Lang, "bg" | "en">, AddressTerms> = {
  de: {
    street: "#-Straße", boulevard: "#-Boulevard", square: "#-Platz", district: "Wohnviertel #", floor: "#. Etage",
    city: "Plovdiv", oldTown: "Altstadt von Plovdiv", bulgarian: "Bulgarisch", youthHill: "Jugendhügel", park: "Park am Jugendhügel"
  },
  fr: {
    street: "rue #", boulevard: "boulevard #", square: "place #", district: "quartier #", floor: "#e étage",
    city: "Plovdiv", oldTown: "Vieille ville de Plovdiv", bulgarian: "bulgare", youthHill: "Colline de la Jeunesse", park: "Parc de la colline de la Jeunesse"
  },
  it: {
    street: "via #", boulevard: "viale #", square: "piazza #", district: "quartiere #", floor: "#° piano",
    city: "Plovdiv", oldTown: "Città vecchia di Plovdiv", bulgarian: "bulgaro", youthHill: "Collina della Gioventù", park: "Parco della Collina della Gioventù"
  },
  tr: {
    street: "# Sokağı", boulevard: "# Bulvarı", square: "# Meydanı", district: "# Mahallesi", floor: "#. kat",
    city: "Filibe", oldTown: "Eski Filibe", bulgarian: "Bulgarca", youthHill: "Gençlik Tepesi", park: "Gençlik Tepesi Parkı"
  },
  es: {
    street: "calle #", boulevard: "bulevar #", square: "plaza #", district: "barrio de #", floor: "planta #",
    city: "Plovdiv", oldTown: "Casco antiguo de Plovdiv", bulgarian: "búlgaro", youthHill: "Colina de la Juventud", park: "Parque de la Colina de la Juventud"
  },
  el: {
    street: "οδός #", boulevard: "λεωφόρος #", square: "πλατεία #", district: "συνοικία #", floor: "#ος όροφος",
    city: "Πλόβντιβ", oldTown: "Παλιά Πόλη του Πλόβντιβ", bulgarian: "βουλγαρικά", youthHill: "Λόφος της Νεολαίας", park: "Πάρκο του Λόφου της Νεολαίας"
  },
  ja: {
    street: "#通り", boulevard: "#大通り", square: "#広場", district: "#地区", floor: "#階",
    city: "プロヴディフ", oldTown: "プロヴディフ旧市街", bulgarian: "ブルガリア語", youthHill: "青年の丘", park: "青年の丘公園"
  },
  zh: {
    street: "#街", boulevard: "#大道", square: "#广场", district: "#区", floor: "#楼",
    city: "普罗夫迪夫", oldTown: "普罗夫迪夫老城", bulgarian: "保加利亚语", youthHill: "青年山", park: "青年山公园"
  },
  tl: {
    street: "Kalye #", boulevard: "Bulebar #", square: "Liwasan ng #", district: "Distrito ng #", floor: "ika-# palapag",
    city: "Plovdiv", oldTown: "Lumang Bayan ng Plovdiv", bulgarian: "Bulgaro", youthHill: "Burol ng Kabataan", park: "Parke ng Burol ng Kabataan"
  },
  uk: {
    street: "вулиця #", boulevard: "бульвар #", square: "площа #", district: "район #", floor: "#-й поверх",
    city: "Пловдив", oldTown: "Старе місто Пловдива", bulgarian: "болгарською", youthHill: "Пагорб Молоді", park: "Парк на Пагорбі Молоді"
  },
  ru: {
    street: "улица #", boulevard: "бульвар #", square: "площадь #", district: "район #", floor: "#-й этаж",
    city: "Пловдив", oldTown: "Старый город Пловдива", bulgarian: "по-болгарски", youthHill: "Холм Молодёжи", park: "Парк на Холме Молодёжи"
  },
  pl: {
    street: "ulica #", boulevard: "bulwar #", square: "plac #", district: "dzielnica #", floor: "#. piętro",
    city: "Płowdiw", oldTown: "Stare Miasto w Płowdiwie", bulgarian: "po bułgarsku", youthHill: "Wzgórze Młodzieży", park: "Park na Wzgórzu Młodzieży"
  },
  pt: {
    street: "rua #", boulevard: "avenida #", square: "praça #", district: "bairro de #", floor: "#.º piso",
    city: "Plovdiv", oldTown: "Cidade Velha de Plovdiv", bulgarian: "búlgaro", youthHill: "Colina da Juventude", park: "Parque da Colina da Juventude"
  }
};

export function localizeVenueName(name: string, lang: Lang) {
  if (lang === "bg" || lang === "en") return name;
  return name.replace(/ · Youth Hill$/, " · " + terms[lang].youthHill);
}

export function localizeLatinAddress(address: string, lang: Lang): string {
  if (lang === "bg" || lang === "en") return address;
  const t = terms[lang];
  if (address === "Youth Hill Park") return t.park;
  return address.split(" & ").map(part => {
    const street = part.match(/^(?:(\d+[A-Z]?) )?(.+) (Blvd|St|Sq\.)$/);
    if (!street) {
      return part.replace(/, floor (\d+)$/, (_, n) => {
        const floorLabel = lang === "fr" && n === "1" ? "1er étage" : t.floor.replace("#", n);
        return ", " + floorLabel;
      });
    }
    const [, number, name, kind] = street;
    const template = kind === "Blvd" ? t.boulevard : kind === "St" ? t.street : t.square;
    const label = template.replace("#", name);
    if (!number) return label;
    return lang === "fr" || lang === "tl" ? number + " " + label : label + " " + number;
  }).join(" / ");
}

/** Keep the exact source spelling alongside a visitor-readable address. */
export function localizeBulgarianAddress(text: string, lang: Lang): string {
  if (lang === "bg" || !/[А-Яа-я]/.test(text)) return text;
  if (lang === "en") return englishBulgarianAddress(text);
  const t = terms[lang];
  if (lang === "uk" || lang === "ru") {
    const readableCyr = text
      .replace(/Старинен Пловдив/g, t.oldTown)
      .replace(/(?:(?:гр\.|град)\s*)?Пловдив\b/g, t.city)
      .replace(/\b(ул|бул|площад|ж\.?к\.?)(?:\.\s*|\s+)("[^"]+"|„[^“]+“|[^№,]+)/giu, (_, kind, street) => {
        const k = kind.toLowerCase().replace(/\./g, "");
        const tmpl = k === "бул" ? t.boulevard : k === "площад" ? t.square : k === "жк" ? t.district : t.street;
        return tmpl.replace("#", street.trim()) + " ";
      })
      .replace(/\s+/g, " ").replace(/,\s*/g, ", ").replace(/ ,/g, ",").trim();
    return readableCyr + " (" + t.bulgarian + ": " + text + ")";
  }
  const kinds: Record<string, string> = { ul: t.street, bul: t.boulevard, ploshtad: t.square, ZhR: t.district };
  const readable = romanizeBulgarian(text)
    .replace(/Starinen Plovdiv/g, t.oldTown)
    .replace(/(?:(?:gr\.|grad)\s*)?Plovdiv\b/g, t.city)
    .replace(/\b(ul|bul|ploshtad|ZhR)(?:\.\s*|\s+)("[^"]+"|„[^“]+“|[^№,]+)/g,
      (_, kind, street) => kinds[kind].replace("#", street.trim()) + " ")
    .replace(/\s+/g, " ").replace(/,\s*/g, ", ").replace(/ ,/g, ",").trim();
  if (lang === "ja" || lang === "zh") return readable + "（" + t.bulgarian + "：" + text + "）";
  return readable + " (" + t.bulgarian + ": " + text + ")";
}
