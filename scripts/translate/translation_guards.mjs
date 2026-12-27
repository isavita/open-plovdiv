/** Literal image filenames are identifiers and must not be machine-translated. */
export function isSourceImageFilename(source) {
  return /^(?:Wikimedia Commons — )?(?:File:)?[^:\n]+\.(?:jpg|jpeg|png|webp|svg|tif|tiff|gif)$/i.test(source)
    && !/[.!?]\s/.test(source);
}

export function preserveSourceImageFilenames(translations) {
  for (const source of Object.keys(translations)) {
    if (isSourceImageFilename(source)) translations[source] = source;
  }
}

// Only reset the name in a biographical lead. An occupation or an event
// followed by dates is translated prose, even if it begins with a capital.
export function preserveBiographicalName(source, translated) {
  const name = source.match(/^(\p{Lu}[\p{L}’'.-]*(?: \p{Lu}[\p{L}’'.-]*){1,4}) \((?:b\.|born|c\.|active|fl\.|\d{3,4})/u)?.[1];
  return name ? translated.replace(/^.+?(?=\s*[（(])/, name) : translated;
}

// The name of the city also occurs in protected birthplace fields. Machine
// translation can leave the Latin spelling behind, even in inflected text.
const cityNames = { el: "Πλόβντιβ", ja: "プロヴディフ", zh: "普罗夫迪夫", uk: "Пловдив", ru: "Пловдив" };
const brand = /(?:Open|Visit|Krasiv|Lost in|Radio|Grand Hotel|24 Chasa|Botev|Lokomotiv|PFC|BC|SSK|Roma-) ?$/i;
const genitive = {
  uk: /(?:^|[^\p{L}])(?:мер(?:а|ом|ів)?|муніципалітет(?:у|ом)?|міста|бюджет|до|з|із|від|після|для|поблизу|ради|рада|старого|сучасного|музей|музею|відродження|район(?:у|ів)?|історії|центрі|центр|університет|пагорбів|квартал(?:у|ів)?|адміністрації|спадщини|губернатором|громадянина|ідентичності|жителів|мешканців|життя|місць|базиліка|вокзалу|архіву|вулиць|площі|частини|краю|півдня|півночі|сходу|заходу|околиць|околицях) $/iu,
  ru: /(?:^|[^\p{L}])(?:мэр(?:а|ом|ы|ов)?|муниципалитет(?:а|ом)?|бюджет|совета|совет|города|из|от|после|для|до|старого|современного|музей|музея|район(?:а|ов)?|истории|холмов|университет|возрождения|администрации|центре|центр|квартал(?:а|ов)?|евреев|посещение|идентичности|жителей|жизни|велосипедистов|вокзала|базилика|архива|улиц|площади|части|края|юга|севера|востока|запада|окрестностей|окрестностях) $/iu
};

export function localizeCityName(value, lang, source = value) {
  if (/\.(?:jpg|jpeg|png|webp|svg|tiff?|gif)\b/i.test(source)) return value;
  let text = value;
  if (lang === "el") {
    text = text.replace(/(στην?|Στην?|της|Της|την|Την|η|Η) (Plovdiv|Πλόβντιβ)(?![\w/]|\.[a-z]| (?:Now|Online)\b)/gu, (match, article, city, offset) => {
      if (offset && /\p{L}/u.test(text[offset - 1])) return match;
      const forms = { στη: "στο", στην: "στο", Στη: "Στο", Στην: "Στο", της: "του", Της: "Του", την: "το", Την: "Το", η: "το", Η: "Το" };
      return `${forms[article]} ${city}`;
    });
  }
  if (!text.includes("Plovdiv")) return text;
  if (lang === "tr") {
    const forms = { nin: "’in", ye: "’e", yi: "’i", sine: "’ine", sinin: "’inin" };
    return text.replace(
      /https?:\/\/\S+|(?<![\p{L}\d_/.])Plovdiv['’](nin|ye|yi|sine|sinin)(?![\p{L}\d_])/gu,
      (word, ending) => (ending ? "Plovdiv" + forms[ending] : word)
    );
  }
  if (lang === "pl") {
    const forms = { u: "u", ie: "ie", em: "em", owi: "owi" };
    text = text.replace(
      /https?:\/\/\S+|(?<![\p{L}\d_/.])Plovdiv(u|ie|em|owi)(?![\p{L}\d_])/gu,
      (word, ending) => (ending ? "Płowdiw" + forms[ending] : word)
    );
    return text.replace(/https?:\/\/[^\s]+|(?<![a-zA-Z0-9_/.])Plovdiv(?![a-zA-Z0-9_/]|\.[a-z]| (?:Now|Online|2019|24)\b)/g, (word, offset) => {
      if (word !== "Plovdiv") return word;
      const before = text.slice(0, offset);
      if (brand.test(before)) return word;
      return "Płowdiw";
    });
  }
  const name = cityNames[lang];
  if (!name) return text;
  return text.replace(/https?:\/\/[^\s]+|(?<![a-zA-Z0-9_/.])Plovdiv(?![a-zA-Z0-9_/]|\.[a-z]| (?:Now|Online)\b)/g, (word, offset) => {
    if (word !== "Plovdiv") return word;
    const before = text.slice(0, offset);
    if (brand.test(before)) return word;
    if (lang === "uk" || lang === "ru") {
      if (/(?:^|[^\p{L}])(?:в|у|місті|городе) $/iu.test(before)) return lang === "uk" ? "Пловдиві" : "Пловдиве";
      if (genitive[lang].test(before)) return "Пловдива";
      if (/(?:^|[^\p{L}])(?:с|між|между) $/iu.test(before)) return "Пловдивом";
    }
    return name;
  });
}
