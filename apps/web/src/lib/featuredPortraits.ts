import type { Lang } from "../i18n/ui";
import { commonsImageUrl } from "./commons";

/**
 * WebP and AVIF derivatives of Wikimedia portraits. The
 * original source URL is checked so a changed photo cannot silently retain an
 * outdated local image or attribution. These files were resized to 330/500px
 * and re-encoded; the page displays each source, creator and licence.
 */
const originals: Record<string, string> = {
  "person-miro-q2833189": "https://upload.wikimedia.org/wikipedia/commons/5/52/WMC_AEWMIRO-CHAMP.jpg",
  "person-boris-christoff-q362106": "https://upload.wikimedia.org/wikipedia/commons/b/bb/%D0%91%D0%BE%D1%80%D0%B8%D1%81_%D0%A5%D1%80%D0%B8%D1%81%D1%82%D0%BE%D0%B2._crop.jpg",
  "person-georgi-atanasov-q5547103": "https://upload.wikimedia.org/wikipedia/commons/7/7b/BASA-1271K-1-161-58-Maestro_Georgi_Atanasov.JPG",
  "person-zhan-videnov-q511954": "https://upload.wikimedia.org/wikipedia/commons/3/34/Jean_Videnov_1995.png",
  "person-ivan-evstratiev-geshov-q523393": "https://upload.wikimedia.org/wikipedia/commons/5/55/BASA-568K-2-147-3-Ivan_Evstratiev_Geshov_%28cropped%29.jpg",
  "person-yordan-yovchev-q887271": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Yordan_Yovchev.jpg",
  "person-konstantin-stoilov-q523488": "https://upload.wikimedia.org/wikipedia/commons/4/4a/BASA-568K-2-157-1-Konstantin_Stoilov.jpg",
  "person-maria-petrova-q2629523": "https://upload.wikimedia.org/wikipedia/commons/0/04/Maria_petrova.jpg",
  "person-moni-ovadia-q741709": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Moni_Ovadia_2010.jpg",
  "person-nayden-todorov-q1963895": "https://upload.wikimedia.org/wikipedia/commons/1/16/Todorov.jpg",
  "person-panayot-pipkov-q2048895": "https://upload.wikimedia.org/wikipedia/commons/d/d7/BASA-1154K-1-344-76-Panayot_Pipkov.JPG",
  "person-petar-stoyanov-q81215": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Petar_Stoyanov_2006.jpg",
  "person-samuel-finzi-q106781": "https://upload.wikimedia.org/wikipedia/commons/3/3f/3800Samuel_Finzi.JPG",
  "person-solomon-passy-q1371792": "https://upload.wikimedia.org/wikipedia/commons/4/46/Solomon_Isaac_Passy.jpg",
  "person-sonya-yoncheva-q3490781": "https://upload.wikimedia.org/wikipedia/commons/2/23/SonyaYoncheva2019_%28cropped%29.jpg",
  "person-stanislav-dospevski-q7598986": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Stanislav-Dospevski-selfportrait-c.1872.jpg",
  "person-hristo-bonev-q706715": "https://upload.wikimedia.org/wikipedia/commons/3/35/Hristo_bonev.JPG",
  "person-christo-grozev-q104420787": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Christo_Grozev%2C_March_2021.jpg",
  "person-hristo-stoichkov-q187125": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Hristo_stoichkov-2010.jpg",
  "person-tsanko-lavrenov-q7849377": "https://upload.wikimedia.org/wikipedia/commons/8/88/Tsanko-Lavrenov.jpg"
};

export function featuredPortraitDerivative(id: string, source: string) {
  if (originals[id] !== source) return null;
  const base = `/images/people/${id}`;
  return { small: `${base}-330-v1.webp`, large: `${base}-500-v1.webp`, avif: `${base}-500-v1.avif` };
}

export const resizedLabel: Record<Lang, string> = {
  bg: "преоразмерено", en: "resized", de: "verkleinert", fr: "redimensionnée",
  it: "ridimensionata", tr: "yeniden boyutlandırıldı", es: "redimensionada",
  el: "αλλαγή μεγέθους", ja: "サイズ変更", zh: "已调整大小", tl: "binago ang laki",
  uk: "розмір змінено", ru: "размер изменён", pl: "zmieniono rozmiar", pt: "redimensionada"
};

export function portraitThumbnail(id: string, image: string) {
  return featuredPortraitDerivative(id, image)?.small ?? commonsImageUrl(image, 330);
}
