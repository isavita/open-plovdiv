// The knowledge graph generates several references to the same landmark.
// Translate the labels only once and reuse its reviewed name, even for
// legacy source titles that were originally imported in Bulgarian.
const referenceLabels = {
  de: ["Sehenswürdigkeit", "Koordinaten", "Beschreibung und historischer Hintergrund", "Medien", "Medien und Lizenz"],
  fr: ["Lieu à découvrir", "Coordonnées", "Description et contexte historique", "Médias", "Médias et licence"],
  it: ["Luogo di interesse", "Coordinate", "Descrizione e contesto storico", "Materiali multimediali", "Materiali multimediali e licenza"],
  tr: ["Görülecek yer", "Koordinatlar", "Açıklama ve tarihî bağlam", "Görseller", "Görseller ve lisans"],
  es: ["Lugar de interés", "Coordenadas", "Descripción y contexto histórico", "Material multimedia", "Material multimedia y licencia"],
  el: ["Αξιοθέατο", "Συντεταγμένες", "Περιγραφή και ιστορικό πλαίσιο", "Πολυμέσα", "Πολυμέσα και άδεια χρήσης"],
  ja: ["名所", "座標", "概要と歴史的背景", "メディア", "メディアとライセンス"],
  zh: ["景点", "坐标", "简介与历史背景", "媒体资料", "媒体资料与许可"],
  tl: ["Pasyalan", "Mga koordinado", "Paglalarawan at kasaysayan", "Mga larawan", "Mga larawan at lisensiya"],
  uk: ["Пам’ятка", "Координати", "Опис та історичний контекст", "Медіаматеріали", "Медіаматеріали й ліцензія"],
  ru: ["Достопримечательность", "Координаты", "Описание и исторический контекст", "Медиаматериалы", "Медиаматериалы и лицензия"],
  pl: ["Miejsce", "Współrzędne", "Opis i kontekst historyczny", "Multimedia", "Multimedia i licencja"],
  pt: ["Local de interesse", "Coordenadas", "Descrição e contexto histórico", "Multimédia", "Multimédia e licença"]
};

const wikipedia = {
  de: "Wikipedia", fr: "Wikipédia", it: "Wikipedia", tr: "Vikipedi", es: "Wikipedia",
  el: "Βικιπαίδεια", ja: "ウィキペディア", zh: "维基百科", tl: "Wikipedia",
  uk: "Вікіпедія", ru: "Википедия", pl: "Wikipedia", pt: "Wikipédia"
};

export function localizeLandmarkReferences(translations, landmarks, lang) {
  const [landmark, coordinates, description, media, license] = referenceLabels[lang];
  function update(key, value) {
    if (Object.hasOwn(translations, key)) translations[key] = value;
  }

  // Biographical and place citations use the same publisher. Only replace
  // its label, leaving the article name and any disambiguation intact.
  for (const [source, title] of Object.entries(translations)) {
    if (/^Wikipedia [—-] /.test(source)) {
      translations[source] = title.replace(/^Wikipedia(?= [—–-] )/, wikipedia[lang]);
    }
  }

  for (const place of landmarks) {
    const name = translations[place.name_en];
    if (!name) continue;
    const source = place.source?.title;
    // Several landmarks share the general article on Plovdiv. Its citation
    // should always name the city, regardless of the order of the landmarks.
    if (source?.startsWith("Wikipedia — ") && (source !== "Wikipedia — Plovdiv" || place.name_en === "Plovdiv")) {
      update(source, `${wikipedia[lang]} — ${name}`);
    }
    const coordinateSource = place.coordinate_source?.title;
    // A former name can carry a date that the present name omits (Botev 1912).
    // Preserve the separately translated evidence label in that case.
    if (coordinateSource?.startsWith("Wikidata — ") && coordinateSource.endsWith(" coordinates") &&
        (coordinateSource.match(/\d{4}/g) ?? []).every(year => name.includes(year))) {
      update(coordinateSource, `${coordinates} (Wikidata) · ${name}`);
    }
    const names = new Set([place.name_en]);
    if (source?.startsWith("Wikidata — ")) names.add(source.slice("Wikidata — ".length));
    for (const alias of names) {
      update(`Landmark: ${alias}`, `${landmark} · ${name}`);
      update(`Coordinates for landmark: ${alias}`, `${coordinates} · ${name}`);
      update(`Coordinates for ${alias}.`, `${coordinates} · ${name}`);
      update(`Description and historical context for ${alias}.`, `${description} · ${name}`);
      update(`Media for landmark: ${alias}`, `${media} · ${name}`);
      update(`Wikidata — ${alias}`, `Wikidata — ${name}`);
      update(`Wikidata — ${alias} coordinates`, `${coordinates} (Wikidata) · ${name}`);
      for (const image of place.media ?? []) {
        update(`Media and license for ${alias}: ${image.title}.`, `${license} · ${name} · ${image.title}`);
      }
    }
  }
}
