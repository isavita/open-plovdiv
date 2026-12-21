import type { Lang } from "./ui";

export const historyCategories: Record<string, Record<Lang, string>> = {
  historical_timeline: {
    bg: "Хронология", en: "Timeline", de: "Zeitleiste",
    fr: "Chronologie", it: "Cronologia", tr: "Zaman çizelgesi",
    es: "Cronología", el: "Χρονολόγιο", ja: "年表",
    zh: "历史年表", tl: "Kronolohiya", uk: "Хронологія",
    ru: "Хронология", pl: "Chronologia", pt: "Cronologia"
  },
  mayor_term: {
    bg: "Кметски мандат", en: "Mayoral term", de: "Amtszeit des Bürgermeisters",
    fr: "Mandat de maire", it: "Mandato di sindaco", tr: "Belediye başkanlığı görev süresi",
    es: "Mandato de alcalde", el: "Θητεία δημάρχου", ja: "市長任期",
    zh: "市长任期", tl: "Termino ng Alkalde", uk: "Каденція міського голови",
    ru: "Срок полномочий мэра", pl: "Kadencja burmistrza", pt: "Mandato do presidente da câmara"
  },
  historical_event: {
    bg: "Историческо събитие", en: "Historical event", de: "Historisches Ereignis",
    fr: "Événement historique", it: "Evento storico", tr: "Tarihî olay",
    es: "Evento histórico", el: "Ιστορικό γεγονός", ja: "歴史的出来事",
    zh: "历史事件", tl: "Makasaysayang Pangyayari", uk: "Історична подія",
    ru: "Историческое событие", pl: "Wydarzenie historyczne", pt: "Evento histórico"
  },
  cultural_programme: {
    bg: "Културна програма", en: "Cultural programme", de: "Kulturprogramm",
    fr: "Programme culturel", it: "Programma culturale", tr: "Kültür programı",
    es: "Programa cultural", el: "Πολιτιστικό πρόγραμμα", ja: "文化プログラム",
    zh: "文化项目", tl: "Programang Pangkultura", uk: "Культурна програма",
    ru: "Культурная программа", pl: "Program kulturalny", pt: "Programa cultural"
  },
  historical_finance: {
    bg: "Исторически финанси", en: "Historical finance", de: "Historische Finanzen",
    fr: "Finances historiques", it: "Finanze storiche", tr: "Tarihsel finans",
    es: "Finanzas históricas", el: "Ιστορικά οικονομικά", ja: "財政の歴史",
    zh: "历史财政记录", tl: "Kasaysayan ng pananalapi", uk: "Історичні фінанси",
    ru: "Исторические финансы", pl: "Finanse historyczne", pt: "Finanças históricas"
  },
  municipal_programme: {
    bg: "Общинска програма", en: "Municipal programme", de: "Städtisches Programm",
    fr: "Programme municipal", it: "Programma comunale", tr: "Belediye programı",
    es: "Programa municipal", el: "Δημοτικό πρόγραμμα", ja: "自治体プログラム",
    zh: "市政项目", tl: "Programang Munisipal", uk: "Муніципальна програма",
    ru: "Муниципальная программа", pl: "Program gminny", pt: "Programa municipal"
  },
  governance_change: {
    bg: "Управленска промяна", en: "Governance change", de: "Verwaltungswechsel",
    fr: "Changement de gouvernance", it: "Cambio di governo", tr: "Yönetim değişikliği",
    es: "Cambio de gobierno", el: "Αλλαγή διακυβέρνησης", ja: "行政上の変更",
    zh: "治理变迁", tl: "Pagbabago sa Pamamahala", uk: "Зміна врядування",
    ru: "Изменение управления", pl: "Zmiana w zarządzaniu", pt: "Mudança de governação"
  },
  notable_person_birth: {
    bg: "Раждане на известна личност", en: "Notable person birth", de: "Geburt einer bekannten Persönlichkeit",
    fr: "Naissance d'une personnalité", it: "Nascita di una personalità", tr: "Önemli bir kişinin doğumu",
    es: "Nacimiento de una personalidad", el: "Γέννηση αξιόλογου προσώπου", ja: "著名人物の誕生",
    zh: "知名人物出生", tl: "Kapanganakan ng Kilalang Tao", uk: "Народження відомої особи",
    ru: "Рождение известной личности", pl: "Narodziny znanej osoby", pt: "Nascimento de pessoa notável"
  },
  archive_source: {
    bg: "Архивен източник", en: "Archive source", de: "Archivquelle",
    fr: "Source d'archives", it: "Fonte d'archivio", tr: "Arşiv kaynağı",
    es: "Fuente de archivo", el: "Πηγή αρχείου", ja: "アーカイブ出典",
    zh: "档案来源", tl: "Sanggunian mula sa arkibo", uk: "Архівне джерело",
    ru: "Архивный источник", pl: "Źródło archiwalne", pt: "Fonte de arquivo"
  }
};

export const coordinateLabels: Record<string, Record<Lang, string>> = {
  wikidata_coordinate: {
    bg: "Координати от Wikidata", en: "Wikidata coordinates", de: "Wikidata-Koordinaten",
    fr: "Coordonnées Wikidata", it: "Coordinate Wikidata", tr: "Wikidata koordinatları",
    es: "Coordenadas de Wikidata", el: "Συντεταγμένες Wikidata", ja: "Wikidata座標",
    zh: "维基数据坐标", tl: "Koordinada ng Wikidata", uk: "Координати Wikidata",
    ru: "Координаты Wikidata", pl: "Współrzędne Wikidata", pt: "Coordenadas Wikidata"
  },
  approximate_site: {
    bg: "Приблизително местоположение", en: "Approximate location", de: "Ungefährer Standort",
    fr: "Emplacement approximatif", it: "Posizione approssimativa", tr: "Yaklaşık konum",
    es: "Ubicación aproximada", el: "Τοποθεσία κατά προσέγγιση", ja: "おおよその位置",
    zh: "大致位置", tl: "Tinatayang lokasyon", uk: "Приблизне розташування",
    ru: "Примерное местоположение", pl: "Przybliżona lokalizacja", pt: "Localização aproximada"
  },
  city_centroid: {
    bg: "Географски център на града", en: "Geographic centre of the city", de: "Geografischer Mittelpunkt der Stadt",
    fr: "Centre géographique de la ville", it: "Centro geografico della città", tr: "Kentin coğrafi merkezi",
    es: "Centro geográfico de la ciudad", el: "Γεωγραφικό κέντρο της πόλης", ja: "市の地理的中心",
    zh: "城市地理中心", tl: "Heograpikong sentro ng lungsod", uk: "Географічний центр міста",
    ru: "Географический центр города", pl: "Geograficzny środek miasta", pt: "Centro geográfico da cidade"
  },
  official_regatta_venue_boathouse: {
    bg: "Лодъчна база на Гребния канал", en: "Rowing canal boathouse", de: "Bootshaus am Ruderkanal",
    fr: "Hangar à bateaux du bassin d’aviron", it: "Rimessa per le barche del canale di canottaggio", tr: "Kürek kanalındaki kayıkhane",
    es: "Cobertizo de embarcaciones del canal de remo", el: "Λεμβοστάσιο του κωπηλατοδρομίου", ja: "ボート競技場の艇庫",
    zh: "赛艇水道船库", tl: "Imbakan ng mga bangka sa kanal ng paggaod", uk: "Човнова станція на веслувальному каналі",
    ru: "Лодочная станция на гребном канале", pl: "Przystań na kanale wioślarskim", pt: "Hangar de barcos da pista de remo"
  }
};

export const sourceTerms = {
  bg: {
    profilePhoto: "официална профилна снимка", owner: "Собственик",
    ministryCrop: "Министерство на транспорта и съобщенията · изрязана снимка",
    attributionChanges: "При повторно използване посочете източника и промените",
    publicReference: "Публично достъпен уеб източник. Условията за повторно използване не са проверени.",
    author: "Неизвестен автор", photographer: "Неизвестен фотограф", artist: "Неизвестен художник",
    publicDomain: "Обществено достояние", node: "точка", way: "линия"
  },
  en: {
    profilePhoto: "official profile photo", owner: "Owner",
    ministryCrop: "Ministry of Transport and Communications · cropped photo",
    attributionChanges: "Reuse with attribution and notice of changes",
    publicReference: "Public web reference; reuse terms not verified",
    author: "Unknown author", photographer: "Unknown photographer", artist: "Unknown artist",
    publicDomain: "Public domain", node: "node", way: "way"
  },
  de: {
    profilePhoto: "offizielles Profilfoto", owner: "Eigentümer",
    ministryCrop: "Ministerium für Verkehr und Kommunikation · Bildausschnitt",
    attributionChanges: "Bei Weiterverwendung Quelle und Änderungen angeben",
    publicReference: "Öffentlich zugängliche Internetquelle. Bedingungen für die Weiterverwendung nicht geprüft.",
    author: "Autor unbekannt", photographer: "Fotograf unbekannt", artist: "Künstler unbekannt",
    publicDomain: "Gemeinfrei", node: "Knoten", way: "Weg"
  },
  fr: {
    profilePhoto: "photo de profil officielle", owner: "Propriétaire",
    ministryCrop: "Ministère des Transports et des Communications · photo recadrée",
    attributionChanges: "Réutilisation avec mention de la source et des modifications",
    publicReference: "Source publique en ligne. Conditions de réutilisation non vérifiées.",
    author: "Auteur inconnu", photographer: "Photographe inconnu", artist: "Artiste inconnu",
    publicDomain: "Domaine public", node: "nœud", way: "chemin"
  },
  it: {
    profilePhoto: "foto ufficiale del profilo", owner: "Proprietario",
    ministryCrop: "Ministero dei trasporti e delle comunicazioni · foto ritagliata",
    attributionChanges: "Per il riutilizzo indicare la fonte e le modifiche",
    publicReference: "Fonte online pubblica. Condizioni di riutilizzo non verificate.",
    author: "Autore sconosciuto", photographer: "Fotografo sconosciuto", artist: "Artista sconosciuto",
    publicDomain: "Pubblico dominio", node: "nodo", way: "percorso"
  },
  tr: {
    profilePhoto: "resmî profil fotoğrafı", owner: "Sahibi",
    ministryCrop: "Ulaştırma ve Haberleşme Bakanlığı · kırpılmış fotoğraf",
    attributionChanges: "Yeniden kullanımda kaynağı ve değişiklikleri belirtin",
    publicReference: "Herkese açık internet kaynağı. Yeniden kullanım koşulları doğrulanmadı.",
    author: "Eser sahibi bilinmiyor", photographer: "Fotoğrafçı bilinmiyor", artist: "Sanatçı bilinmiyor",
    publicDomain: "Kamu malı", node: "düğüm", way: "yol"
  },
  es: {
    profilePhoto: "foto oficial de perfil", owner: "Propietario",
    ministryCrop: "Ministerio de Transportes y Comunicaciones · foto recortada",
    attributionChanges: "Para reutilizarla, indique la fuente y los cambios",
    publicReference: "Fuente pública en línea. No se han verificado las condiciones de reutilización.",
    author: "Autor desconocido", photographer: "Fotógrafo desconocido", artist: "Artista desconocido",
    publicDomain: "Dominio público", node: "nodo", way: "vía"
  },
  el: {
    profilePhoto: "επίσημη φωτογραφία προφίλ", owner: "Ιδιοκτήτης",
    ministryCrop: "Υπουργείο Μεταφορών και Επικοινωνιών · τμήμα φωτογραφίας",
    attributionChanges: "Για επαναχρησιμοποίηση αναφέρετε την πηγή και τις αλλαγές",
    publicReference: "Δημόσια διαδικτυακή πηγή. Οι όροι επαναχρησιμοποίησης δεν έχουν επαληθευτεί.",
    author: "Άγνωστος δημιουργός", photographer: "Άγνωστος φωτογράφος", artist: "Άγνωστος καλλιτέχνης",
    publicDomain: "Κοινό κτήμα", node: "κόμβος", way: "γραμμή"
  },
  ja: {
    profilePhoto: "公式プロフィール写真", owner: "所有者",
    ministryCrop: "ブルガリア運輸通信省 · 写真の一部を切り抜き",
    attributionChanges: "再利用時は出典と変更内容を明記してください",
    publicReference: "公開ウェブ資料。再利用条件は未確認です。",
    author: "作者不明", photographer: "撮影者不明", artist: "作者不明",
    publicDomain: "パブリックドメイン", node: "ノード", way: "ウェイ"
  },
  zh: {
    profilePhoto: "官方个人照", owner: "所有者",
    ministryCrop: "保加利亚交通和通信部 · 照片已裁剪",
    attributionChanges: "再使用时请注明来源和修改内容",
    publicReference: "公开网络资料。尚未核实再利用条款。",
    author: "作者不详", photographer: "摄影师不详", artist: "艺术家不详",
    publicDomain: "公有领域", node: "节点", way: "路径"
  },
  tl: {
    profilePhoto: "opisyal na larawan sa profile", owner: "May-ari",
    ministryCrop: "Ministeryo ng Transportasyon at Komunikasyon · bahagi ng larawan",
    attributionChanges: "Sa muling paggamit, banggitin ang pinagmulan at mga pagbabago",
    publicReference: "Pampublikong sanggunian sa internet. Hindi pa nasusuri ang mga tuntunin sa muling paggamit.",
    author: "Hindi kilala ang may-akda", photographer: "Hindi kilala ang potograpo", artist: "Hindi kilala ang pintor",
    publicDomain: "Pampublikong dominyo", node: "punto", way: "daan"
  },
  uk: {
    profilePhoto: "офіційне фото профілю", owner: "Власник",
    ministryCrop: "Міністерство транспорту та зв’язку · кадроване фото",
    attributionChanges: "У разі повторного використання вкажіть джерело та зміни",
    publicReference: "Загальнодоступне вебджерело. Умови повторного використання не перевірено.",
    author: "Автор невідомий", photographer: "Фотограф невідомий", artist: "Художник невідомий",
    publicDomain: "Суспільне надбання", node: "вузол", way: "лінія"
  },
  ru: {
    profilePhoto: "официальная фотография профиля", owner: "Владелец",
    ministryCrop: "Министерство транспорта и связи · фрагмент фотографии",
    attributionChanges: "При повторном использовании укажите источник и изменения",
    publicReference: "Общедоступный интернет-источник. Условия повторного использования не проверены.",
    author: "Автор неизвестен", photographer: "Фотограф неизвестен", artist: "Художник неизвестен",
    publicDomain: "Общественное достояние", node: "узел", way: "линия"
  },
  pl: {
    profilePhoto: "oficjalne zdjęcie profilowe", owner: "Właściciel",
    ministryCrop: "Ministerstwo Transportu i Łączności · wykadrowane zdjęcie",
    attributionChanges: "Przy ponownym użyciu należy podać źródło i wskazać zmiany",
    publicReference: "Publicznie dostępne źródło internetowe. Nie zweryfikowano warunków ponownego wykorzystania.",
    author: "Autor nieznany", photographer: "Fotograf nieznany", artist: "Artysta nieznany",
    publicDomain: "Domena publiczna", node: "węzeł", way: "linia"
  },
  pt: {
    profilePhoto: "fotografia oficial de perfil", owner: "Proprietário",
    ministryCrop: "Ministério dos Transportes e das Comunicações · fotografia recortada",
    attributionChanges: "Ao reutilizar, indique a fonte e as alterações",
    publicReference: "Fonte pública na Internet. As condições de reutilização não foram verificadas.",
    author: "Autor desconhecido", photographer: "Fotógrafo desconhecido", artist: "Artista desconhecido",
    publicDomain: "Domínio público", node: "nó", way: "via"
  }
} satisfies Record<Lang, Record<"profilePhoto" | "ministryCrop" | "attributionChanges" | "owner" | "publicReference" | "author" | "photographer" | "artist" | "publicDomain" | "node" | "way", string>>;
