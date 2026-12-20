import type { Lang } from "./ui";
import type { FoodTag } from "../lib/food";

type Dining = {
  localFood: string;
  breakfast: string;
  terrace: string;
  evening: string;
  occasions: string;
  example: string;
  exampleNote: string;
  edit: string;
  queries: string[];
  terms: Record<FoodTag, string>;
};

// Search vocabulary is separate from short labels. In particular, a
// meat-free option is not a claim that an entire menu is vegetarian.
export const dining = {
  "bg": {
    "localFood": "Вкусът на България",
    "breakfast": "Бавни сутрини",
    "terrace": "На открито",
    "evening": "Вечер навън",
    "occasions": "Изберете според повода",
    "example": "Примерна снимка",
    "exampleNote": "Снимките показват примерни ястия и напитки. Проверете менюто на заведението.",
    "edit": "Изрязана снимка",
    "queries": ["ресторанти", "къде да хапнем", "къде да ядем", "заведения"],
    "terms": {
      "meals": "ресторант ресторанти заведение заведения хапване обяд вечеря",
      "localFood": "традиционна традиционно традиционни българска български българско местна местни кухня",
      "breakfast": "закуска брънч сутрин",
      "terrace": "градина тераса навън открито градини тераси маси",
      "family": "семейство семейства семеен семейни деца детски дете кът детска",
      "evening": "вечер навън",
      "quick": "бързо хранене за из път",
      "cafes": "кафене кафенета кафе десерт десерти сладкарница сладкарници кафета",
      "meatFree": "вегетариански вегетарианска вегетарианско вегетарианци без месо",
      "drinks": "бар барове бира вино напитки"
    }
  },
  "en": {
    "localFood": "Taste Bulgaria",
    "breakfast": "Slow mornings",
    "terrace": "Eating outdoors",
    "evening": "Evenings out",
    "occasions": "Choose an occasion",
    "example": "Example photo",
    "exampleNote": "Photos show examples of dishes and drinks. Check each venue’s menu for what it serves.",
    "edit": "Cropped",
    "queries": ["restaurants", "where to eat", "where can I eat", "dining"],
    "terms": {
      "meals": "restaurant restaurants lunch dinner dine dining eat meals",
      "localFood": "local traditional regional Bulgarian Bulgaria cuisine",
      "breakfast": "breakfast brunch morning mornings",
      "terrace": "outside outdoor outdoors terrace patio garden alfresco seating al fresco",
      "family": "family families child children kids friendly kid",
      "evening": "evening evenings night out",
      "quick": "fast food takeaway takeout to go quick bites street snacks",
      "cafes": "cafe cafes coffee pastry sweets dessert desserts shop shops",
      "meatFree": "vegetarian vegetarians veggie meatless meat free",
      "drinks": "bar bars wine beer drinks"
    }
  },
  "de": {
    "localFood": "Bulgarisch essen",
    "breakfast": "Spät frühstücken",
    "terrace": "Im Freien",
    "evening": "Abends ausgehen",
    "occasions": "Nach Anlass wählen",
    "example": "Beispielfoto",
    "exampleNote": "Die Fotos zeigen Beispiele für Speisen und Getränke. Das aktuelle Angebot steht auf der jeweiligen Speisekarte.",
    "edit": "Bildausschnitt",
    "queries": ["Restaurants", "wo kann man essen", "Essen gehen"],
    "terms": {
      "meals": "Restaurant Restaurants Lokal Lokale essen Mittagessen Abendessen",
      "localFood": "traditionell traditionelles traditionelle bulgarisch bulgarische bulgarisches regionale Küche",
      "breakfast": "Frühstück frühstücken Brunch morgens",
      "terrace": "draußen draussen Garten Terrasse Freien Sitzplätze",
      "family": "Kinder Kindern Kind Familien Familie kinderfreundlich",
      "evening": "abends Abend ausgehen Nacht",
      "quick": "Imbiss schnell mitnehmen unterwegs",
      "cafes": "Café Cafés Kaffee Kuchen Dessert Süßes",
      "meatFree": "vegetarisch vegetarische vegetarisches Vegetarier fleischlos",
      "drinks": "Bar Bars Bier Wein Getränke"
    }
  },
  "fr": {
    "localFood": "Goûts de Bulgarie",
    "breakfast": "Matins tranquilles",
    "terrace": "En terrasse",
    "evening": "Sortir le soir",
    "occasions": "Choisir une occasion",
    "example": "Photo indicative",
    "exampleNote": "Les photos illustrent des plats et boissons. Consultez la carte de chaque adresse pour connaître son offre.",
    "edit": "Photo recadrée",
    "queries": ["restaurants", "où manger", "où déjeuner"],
    "terms": {
      "meals": "restaurant restaurants restos déjeuner dîner manger",
      "localFood": "traditionnel traditionnelle typique cuisine locale bulgare bulgares",
      "breakfast": "matin petit déjeuner brunch",
      "terrace": "terrasse jardin extérieur plein air terrasses",
      "family": "enfant enfants famille familles adapté",
      "evening": "soir soirée sorties nuit",
      "quick": "rapide emporter sur le pouce",
      "cafes": "café cafés dessert pâtisserie goûter",
      "meatFree": "végétarien végétariens végétarienne végétariennes sans viande",
      "drinks": "bar bars vin bière boissons"
    }
  },
  "it": {
    "localFood": "Sapori bulgari",
    "breakfast": "Con calma al mattino",
    "terrace": "All’aperto",
    "evening": "Uscire la sera",
    "occasions": "Scegli per occasione",
    "example": "Foto di esempio",
    "exampleNote": "Le foto mostrano esempi di piatti e bevande. Consulta il menu del locale per l’offerta attuale.",
    "edit": "Foto ritagliata",
    "queries": ["ristoranti", "dove mangiare"],
    "terms": {
      "meals": "ristorante ristoranti trattoria pranzo cena mangiare",
      "localFood": "tipico tipici cucina locale bulgara bulgaro tradizionale",
      "breakfast": "colazione mattina brunch",
      "terrace": "fuori giardino terrazza aperto all'aperto",
      "family": "famiglie famiglia bambini bimbi",
      "evening": "sera serata uscire",
      "quick": "veloce asporto al volo",
      "cafes": "bar caffè dolci pasticceria dessert",
      "meatFree": "vegetariano vegetariana vegetariani vegetariane senza carne",
      "drinks": "birra vino bevande bar"
    }
  },
  "tr": {
    "localFood": "Bulgar lezzetleri",
    "breakfast": "Keyifli sabahlar",
    "terrace": "Açık havada",
    "evening": "Akşam dışarıda",
    "occasions": "Duruma göre seçin",
    "example": "Örnek fotoğraf",
    "exampleNote": "Fotoğraflar örnek yemek ve içecekleri gösterir. Güncel seçenekler için mekânın menüsüne bakın.",
    "edit": "Kırpılmış fotoğraf",
    "queries": ["restoranlar", "lokantalar", "nerede yemek yenir"],
    "terms": {
      "meals": "restoran restoranlar lokanta lokantalar öğle akşam yemeği yemek",
      "localFood": "geleneksel yerel Bulgar mutfağı",
      "breakfast": "kahvaltı kahvalti sabah brunch",
      "terrace": "dışarıda açık hava bahçe teras bahçeli teraslı",
      "family": "çocuk çocuklu çocuklar aile aileler",
      "evening": "akşam akşamları gece dışarıda",
      "quick": "hızlı paket atıştırmalık",
      "cafes": "kahve kafe kafeler tatlı",
      "meatFree": "vejetaryen etsiz sebzeli",
      "drinks": "bar bira şarap içecek"
    }
  },
  "es": {
    "localFood": "Sabores búlgaros",
    "breakfast": "Mañanas sin prisa",
    "terrace": "Al aire libre",
    "evening": "Salir de noche",
    "occasions": "Elige un plan",
    "example": "Foto ilustrativa",
    "exampleNote": "Las fotos muestran ejemplos de platos y bebidas. Consulta la carta de cada local para ver qué ofrece.",
    "edit": "Foto recortada",
    "queries": ["restaurantes", "dónde comer"],
    "terms": {
      "meals": "restaurante restaurantes comer almuerzo cenar cena",
      "localFood": "tradicional típica local cocina búlgara búlgaro búlgaros",
      "breakfast": "desayuno desayunar brunch mañana",
      "terrace": "terraza jardín fuera aire libre",
      "family": "familia familias familiar niños niñas",
      "evening": "noche nocturno salir",
      "quick": "rápido rápida llevar paso",
      "cafes": "café cafetería cafeterías pastelería postres",
      "meatFree": "vegetariano vegetarianos vegetariana vegetarianas sin carne",
      "drinks": "bar bares cerveza vino bebidas"
    }
  },
  "el": {
    "localFood": "Βουλγαρικές γεύσεις",
    "breakfast": "Χαλαρά πρωινά",
    "terrace": "Έξω για φαγητό",
    "evening": "Βραδινή έξοδος",
    "occasions": "Επιλέξτε περίσταση",
    "example": "Ενδεικτική φωτογραφία",
    "exampleNote": "Οι φωτογραφίες δείχνουν ενδεικτικά πιάτα και ποτά. Δείτε το μενού κάθε καταστήματος για τις διαθέσιμες επιλογές.",
    "edit": "Περικοπή εικόνας",
    "queries": ["εστιατόρια", "πού να φάμε", "ταβέρνες"],
    "terms": {
      "meals": "εστιατόριο εστιατόρια ταβέρνα ταβέρνες φαγητό μεσημεριανό δείπνο",
      "localFood": "παραδοσιακή παραδοσιακό τοπική βουλγαρική βουλγαρικά κουζίνα",
      "breakfast": "πρωινό πρωί μπραντς",
      "terrace": "αυλή βεράντα κήπος έξω υπαίθρια τραπεζάκια κήπο",
      "family": "παιδιά παιδί οικογένεια οικογένειες",
      "evening": "βράδυ βραδινό έξοδος",
      "quick": "γρήγορο πακέτο",
      "cafes": "καφέ καφετέρια γλυκά",
      "meatFree": "χορτοφαγικό χορτοφαγικά χορτοφαγική χορτοφάγους χωρίς κρέας",
      "drinks": "μπαρ κρασί μπύρα ποτά"
    }
  },
  "ja": {
    "localFood": "ブルガリアの味",
    "breakfast": "のんびり朝ごはん",
    "terrace": "テラスで食事",
    "evening": "夜のお出かけ",
    "occasions": "気分で選ぶ",
    "example": "参考写真",
    "exampleNote": "写真は料理や飲み物の一例です。実際の提供内容は各店のメニューでご確認ください。",
    "edit": "トリミング済み",
    "queries": ["レストラン", "食事", "どこで食べる", "グルメ"],
    "terms": {
      "meals": "レストラン 食事 飲食店 ランチ 昼食 ディナー 夕食 プロヴディフのレストラン プロヴディフレストラン",
      "localFood": "ブルガリア料理 郷土料理 伝統料理 地元",
      "breakfast": "朝ごはん 朝食 ブランチ モーニング",
      "terrace": "テラス 中庭 屋外 オープンテラス",
      "family": "子連れ 家族 子供 子ども ファミリー キッズ",
      "evening": "夜 夜ごはん ナイトライフ",
      "quick": "軽食 テイクアウト 持ち帰り",
      "cafes": "カフェ 喫茶店 コーヒー スイーツ デザート",
      "meatFree": "ベジタリアン 菜食 肉なし",
      "drinks": "バー ワイン ビール お酒"
    }
  },
  "zh": {
    "localFood": "保加利亚风味",
    "breakfast": "悠闲早餐",
    "terrace": "露天用餐",
    "evening": "夜晚好去处",
    "occasions": "按场合选择",
    "example": "示例图片",
    "exampleNote": "图片仅展示菜品和饮料示例，实际供应请查看各店菜单。",
    "edit": "已裁剪",
    "queries": ["餐厅", "餐馆", "美食", "在哪里吃饭", "去哪吃"],
    "terms": {
      "meals": "餐厅 餐馆 饭店 吃饭 午餐 晚餐 餐廳 餐館 普罗夫迪夫餐厅 普罗夫迪夫餐馆",
      "localFood": "保加利亚菜 保加利亚美食 当地菜 传统菜 本地 特色",
      "breakfast": "早餐 早饭 早午餐",
      "terrace": "露台 露天 花园 户外 室外",
      "family": "亲子 家庭 孩子 儿童 带娃",
      "evening": "夜晚 晚上 夜生活",
      "quick": "快餐 外带 打包 小吃",
      "cafes": "咖啡 咖啡馆 甜品 甜点 蛋糕",
      "meatFree": "素食 素菜 不吃肉 无肉",
      "drinks": "酒吧 葡萄酒 啤酒 饮料"
    }
  },
  "tl": {
    "localFood": "Lasang Bulgaria",
    "breakfast": "Almusal nang dahan-dahan",
    "terrace": "Kain sa labas",
    "evening": "Gala sa gabi",
    "occasions": "Pumili ayon sa okasyon",
    "example": "Halimbawang larawan",
    "exampleNote": "Mga halimbawa ng pagkain at inumin ang mga larawan. Tingnan ang menu ng bawat lugar para sa mga inihahain nito.",
    "edit": "Ginupit na larawan",
    "queries": ["mga restawran", "saan kakain", "kainan"],
    "terms": {
      "meals": "restawran mga restoran kainan tanghalian hapunan kumain",
      "localFood": "lokal tradisyonal lutong Bulgarian pagkaing Bulgaro",
      "breakfast": "umaga agahan almusal brunch",
      "terrace": "hardin terasa labas bukas",
      "family": "pamilya pampamilya bata mga anak",
      "evening": "gabi lakad pasyal",
      "quick": "mabilis meryenda pabaon",
      "cafes": "kape kapihan keyk matamis panghimagas",
      "meatFree": "vegetarian behetaryano gulay walang karne",
      "drinks": "bar serbesa alak inumin"
    }
  },
  "uk": {
    "localFood": "Смак Болгарії",
    "breakfast": "Неквапливі ранки",
    "terrace": "Просто неба",
    "evening": "Вечір у місті",
    "occasions": "Виберіть нагоду",
    "example": "Фото для прикладу",
    "exampleNote": "На фото приклади страв і напоїв. Актуальну пропозицію дивіться в меню закладу.",
    "edit": "Фрагмент фото",
    "queries": ["ресторани", "де поїсти", "заклади харчування"],
    "terms": {
      "meals": "ресторан ресторани заклад заклади обід вечеря поїсти",
      "localFood": "місцева традиційна болгарська кухня болгарські",
      "breakfast": "сніданок сніданки бранч ранок",
      "terrace": "тераса сад дворик надворі просто неба",
      "family": "діти дітей дитиною родина сімейні сім'я з дітьми",
      "evening": "вечір ввечері вночі",
      "quick": "швидко перекус із собою",
      "cafes": "кава кафе кав'ярня десерти",
      "meatFree": "вегетаріанські вегетаріанська вегетаріанський без м'яса",
      "drinks": "бар бари пиво вино напої"
    }
  },
  "ru": {
    "localFood": "Вкусы Болгарии",
    "breakfast": "Неспешное утро",
    "terrace": "На свежем воздухе",
    "evening": "Вечер в городе",
    "occasions": "Выберите повод",
    "example": "Пример подачи",
    "exampleNote": "На фотографиях примеры блюд и напитков. Актуальный выбор смотрите в меню заведения.",
    "edit": "Фрагмент фото",
    "queries": ["рестораны", "где поесть", "где пообедать"],
    "terms": {
      "meals": "ресторан рестораны заведение заведения обед ужин поесть",
      "localFood": "местная традиционная болгарская болгарские болгарский кухня",
      "breakfast": "завтрак завтраки бранч утро",
      "terrace": "сад терраса веранда на улице воздухе",
      "family": "дети детей с детьми ребёнком семья семейный семейные",
      "evening": "вечер вечером ночь",
      "quick": "быстро перекус навынос",
      "cafes": "кафе кофе кофейня десерты",
      "meatFree": "вегетарианский вегетарианская вегетарианские без мяса",
      "drinks": "бар бары пиво вино напитки"
    }
  },
  "pl": {
    "localFood": "Smaki Bułgarii",
    "breakfast": "Spokojne poranki",
    "terrace": "Pod gołym niebem",
    "evening": "Wieczór w mieście",
    "occasions": "Wybierz okazję",
    "example": "Zdjęcie poglądowe",
    "exampleNote": "Zdjęcia pokazują przykłady dań i napojów. Aktualną ofertę sprawdzisz w menu lokalu.",
    "edit": "Zdjęcie wykadrowane",
    "queries": ["restauracje", "gdzie zjeść"],
    "terms": {
      "meals": "restauracja restauracje lokale obiad kolacja zjeść",
      "localFood": "tradycyjne lokalne bułgarskie bułgarska kuchnia",
      "breakfast": "śniadanie śniadania brunch rano",
      "terrace": "taras ogród ogródek na powietrzu",
      "family": "dzieci z dziećmi rodzinne rodzina rodziną",
      "evening": "wieczór wieczorem noc",
      "quick": "szybko przekąska wynos",
      "cafes": "kawiarnia kawa ciasta desery",
      "meatFree": "wegetariańskie wegetariańska wegetariański bez mięsa",
      "drinks": "bar bary wino piwo napoje"
    }
  },
  "pt": {
    "localFood": "Sabores da Bulgária",
    "breakfast": "Manhãs sem pressa",
    "terrace": "Ao ar livre",
    "evening": "Sair à noite",
    "occasions": "Escolha a ocasião",
    "example": "Foto ilustrativa",
    "exampleNote": "As fotos mostram exemplos de pratos e bebidas. Consulte a ementa de cada espaço para ver a oferta atual.",
    "edit": "Fotografia recortada",
    "queries": ["restaurantes", "onde comer"],
    "terms": {
      "meals": "restaurante restaurantes comer almoço jantar",
      "localFood": "tradicional típica local búlgara búlgaro búlgaros cozinha",
      "breakfast": "manhã pequeno almoço brunch café da",
      "terrace": "esplanada jardim terraço ar livre",
      "family": "crianças criança família famílias miúdos",
      "evening": "noite sair à",
      "quick": "rápido rápida levar petisco",
      "cafes": "café pastelaria sobremesas doces",
      "meatFree": "vegetariano vegetariana vegetarianos vegetarianas sem carne",
      "drinks": "bar bares vinho cerveja bebidas"
    }
  }
} satisfies Record<Lang, Dining>;
