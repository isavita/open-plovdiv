// A single archive title appears on the photo, the comparison, and several
// evidence records. Resolve its place by ID so historical titles need not
// match the modern name. Leave individually written captions untouched.
const archiveLabels = {
  de: ["damals und heute", "Archivbild", "Heutige Ansicht", "unter freier Lizenz", "Lizenz und Quelle", "Bildposition nach den Koordinaten des Ortseintrags"],
  fr: ["hier et aujourd’hui", "Image d’archive", "Vue actuelle", "sous licence libre", "Licence et source", "Image située à partir des coordonnées de la fiche du lieu"],
  it: ["ieri e oggi", "Immagine d’archivio", "Vista attuale", "con licenza aperta", "Licenza e fonte", "Posizione dell’immagine basata sulle coordinate della scheda del luogo"],
  tr: ["geçmişte ve bugün", "Arşiv görüntüsü", "Bugünkü görünüm", "açık lisanslı", "Lisans ve kaynak", "Görüntü için yer kaydındaki koordinatlar kullanıldı"],
  es: ["antes y ahora", "Imagen de archivo", "Vista actual", "con licencia abierta", "Licencia y fuente", "Imagen situada según las coordenadas de la ficha del lugar"],
  el: ["τότε και τώρα", "Αρχειακή εικόνα", "Σημερινή όψη", "με ανοιχτή άδεια", "Άδεια και πηγή", "Η θέση της εικόνας βασίζεται στις συντεταγμένες της καταχώρισης του τόπου"],
  ja: ["今昔比較", "所蔵写真", "現在の様子", "オープンライセンス", "ライセンスと出典", "写真の位置には登録地点の座標を使用"],
  zh: ["当时/现在", "历史照片", "今日景象", "开放许可", "许可协议与来源", "图片位置采用地点条目中的坐标"],
  tl: ["noon at ngayon", "Larawan mula sa arkibo", "Tanawin ngayon", "may bukás na lisensiya", "Lisensiya at pinagmulan", "Ang lokasyon ng larawan ay batay sa mga koordinado sa tala ng lugar"],
  uk: ["тоді й тепер", "Архівне фото", "Сучасний вигляд", "відкрита ліцензія", "Ліцензія та джерело", "Місце зйомки позначено за координатами з картки місця"],
  ru: ["тогда и сейчас", "Архивное фото", "Современный вид", "открытая лицензия", "Лицензия и источник", "Положение снимка на карте задано по координатам из карточки места"],
  pl: ["dawniej i dziś", "Zdjęcie archiwalne", "Widok współczesny", "na otwartej licencji", "Licencja i źródło", "Położenie zdjęcia na mapie według współrzędnych z opisu miejsca"],
  pt: ["ontem e hoje", "Imagem de arquivo", "Vista atual", "com licença aberta", "Licença e fonte", "Imagem localizada pelas coordenadas da ficha do lugar"]
};

export function localizeArchiveReferences(translations, landmarks, items, pairs, lang) {
  const [comparison, historical, current, open, credit, position] = archiveLabels[lang];
  const names = new Map(landmarks.map(place => [place.id.replace(/^landmark-/, "place-"), translations[place.name_en]]));
  const titles = new Map(items.map(item => [item.id, translations[item.title_en]]));
  const update = (key, value) => {
    if (Object.hasOwn(translations, key)) translations[key] = value;
  };

  for (const item of items) {
    const note = item.georeference?.notes_en;
    const place = names.get(item.place_id);
    if (place && note?.startsWith("The image is linked to the coordinates of the existing place record: ")) {
      update(note, `${position} · ${place}`);
    }
  }
  for (const pair of pairs) {
    const title = titles.get(pair.historical_archive_item_id);
    if (!title || !pair.title_en.endsWith(" — then/now")) continue;
    const place = names.get(pair.place_id);
    if (place && pair.caption_en.startsWith("Comparison between the archive image “") &&
        pair.caption_en.includes("” and a modern open-licensed image of ")) {
      const refYear = pair.caption_en.match(/\(modern reference photograph from (\d{4})\)/)?.[1];
      const currentMeta = refYear ? `${open}, ${refYear}` : open;
      update(pair.caption_en, `${historical} · ${title} — ${current} (${currentMeta}) · ${place}`);
    }
    update(pair.title_en, `${title} — ${comparison}`);
    for (const [source, label] of [["Historical image", historical], ["Current comparison image", current]]) {
      update(`${source} for then/now pair: ${pair.title_en}`, `${label} · ${title}`);
      update(`${source}, license and source page for then/now pair "${pair.title_en}".`, `${label} · ${title} · ${credit}`);
    }
  }
}
