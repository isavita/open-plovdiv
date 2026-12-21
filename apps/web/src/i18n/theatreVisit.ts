import type { Lang } from "./ui";

type TheatreVisitText = {
  addressLabel: string;
  address: string;
  daily: string;
  winter: string;
  summer: string;
  lunch: string;
  buy: string;
  operator: string;
  holidays: string;
  early: string;
  weather: string;
  parking: string;
  hoursSource: string;
  parkingSource: string;
};

export const theatreVisitText: Record<Lang, TheatreVisitText> = {
  bg: {
    addressLabel: "Адрес за посетители",
    address: "ул. „Цар Ивайло“ № 4, Пловдив",
    daily: "Всеки ден",
    winter: "Зима · ноември – март",
    summer: "Лято · април – октомври",
    lunch: "Обедна почивка",
    buy: "Купете билети",
    operator: "ОИ „Старинен Пловдив“",
    holidays: "Празнично работно време",
    early: "На 24 и 31 декември обектите на ОИ „Старинен Пловдив“ затварят в 14:00 ч.",
    weather: "На 25 декември и 1 януари Античният театър приема посетители, ако времето позволява.",
    parking: "Паркирането в „Синя зона“ е безплатно от 24 до 28 декември включително и на 1 януари. На 2 януари се заплаща.",
    hoursSource: "График на института",
    parkingSource: "Съобщение за паркирането"
  },
  en: {
    addressLabel: "Visitor address",
    address: "4 Tsar Ivaylo Street, Plovdiv",
    daily: "Open daily",
    winter: "Winter · November–March",
    summer: "Summer · April–October",
    lunch: "Lunch break",
    buy: "Official tickets",
    operator: "Old Plovdiv Institute",
    holidays: "Christmas and New Year",
    early: "All Old Plovdiv Institute sites close at 14:00 on 24 and 31 December.",
    weather: "The Ancient Theatre opens on 25 December and 1 January, weather permitting.",
    parking: "Blue Zone parking is free from 24 to 28 December inclusive and on 1 January. Normal charges apply on 2 January.",
    hoursSource: "Holiday hours",
    parkingSource: "City parking notice"
  },
  de: {
    addressLabel: "Besucheradresse",
    address: "Tsar-Ivaylo-Straße 4, Plovdiv",
    daily: "Täglich geöffnet",
    winter: "Winter · November bis März",
    summer: "Sommer · April bis Oktober",
    lunch: "Mittagspause",
    buy: "Offizielle Tickets",
    operator: "Institut Alt-Plovdiv",
    holidays: "Weihnachten und Neujahr",
    early: "Am 24. und 31. Dezember schließen alle Einrichtungen des Instituts Alt-Plovdiv um 14:00 Uhr.",
    weather: "Am 25. Dezember und 1. Januar öffnet das Antike Theater, sofern das Wetter es zulässt.",
    parking: "In der Blauen Zone ist das Parken vom 24. bis einschließlich 28. Dezember und am 1. Januar kostenlos. Am 2. Januar fallen die üblichen Gebühren an.",
    hoursSource: "Feiertagsöffnungszeiten",
    parkingSource: "Parkhinweise der Stadt"
  },
  fr: {
    addressLabel: "Adresse pour les visites",
    address: "4, rue Tsar Ivaylo, Plovdiv",
    daily: "Ouvert tous les jours",
    winter: "Hiver · novembre à mars",
    summer: "Été · avril à octobre",
    lunch: "Pause déjeuner",
    buy: "Billetterie officielle",
    operator: "Institut du Vieux Plovdiv",
    holidays: "Noël et Nouvel An",
    early: "Les 24 et 31 décembre, tous les sites de l’Institut du Vieux Plovdiv ferment à 14:00.",
    weather: "Les 25 décembre et 1er janvier, le théâtre antique ouvre si la météo le permet.",
    parking: "Le stationnement en zone bleue est gratuit du 24 au 28 décembre inclus et le 1er janvier. Il est payant le 2 janvier.",
    hoursSource: "Horaires des fêtes",
    parkingSource: "Stationnement en ville"
  },
  it: {
    addressLabel: "Indirizzo per le visite",
    address: "Via Tsar Ivaylo 4, Plovdiv",
    daily: "Aperto tutti i giorni",
    winter: "Inverno · da novembre a marzo",
    summer: "Estate · da aprile a ottobre",
    lunch: "Pausa pranzo",
    buy: "Biglietteria ufficiale",
    operator: "Istituto della Città Vecchia di Plovdiv",
    holidays: "Natale e Capodanno",
    early: "Il 24 e il 31 dicembre tutti i siti dell’Istituto della Città Vecchia di Plovdiv chiudono alle 14:00.",
    weather: "Il 25 dicembre e il 1º gennaio il Teatro antico apre se le condizioni meteorologiche lo consentono.",
    parking: "Nella zona blu il parcheggio è gratuito dal 24 al 28 dicembre compresi e il 1º gennaio. Il 2 gennaio è a pagamento.",
    hoursSource: "Orari festivi",
    parkingSource: "Avviso comunale sui parcheggi"
  },
  tr: {
    addressLabel: "Ziyaretçi adresi",
    address: "Tsar Ivaylo Caddesi 4, Filibe",
    daily: "Her gün açık",
    winter: "Kış · kasım–mart",
    summer: "Yaz · nisan–ekim",
    lunch: "Öğle arası",
    buy: "Resmî bilet satışı",
    operator: "Eski Filibe Enstitüsü",
    holidays: "Noel ve yılbaşı",
    early: "Eski Filibe Enstitüsüne bağlı tüm ziyaret yerleri 24 ve 31 Aralık’ta saat 14:00’te kapanır.",
    weather: "25 Aralık ve 1 Ocak’ta hava koşulları uygunsa Antik Tiyatro ziyarete açılır.",
    parking: "Mavi Bölge’de park yeri 24–28 Aralık tarihlerinde ve 1 Ocak’ta ücretsizdir. 2 Ocak’ta normal ücret alınır.",
    hoursSource: "Tatil saatleri",
    parkingSource: "Belediyenin otopark duyurusu"
  },
  es: {
    addressLabel: "Dirección para visitantes",
    address: "Calle Tsar Ivaylo, 4, Plovdiv",
    daily: "Abierto todos los días",
    winter: "Invierno · de noviembre a marzo",
    summer: "Verano · de abril a octubre",
    lunch: "Pausa de mediodía",
    buy: "Entradas oficiales",
    operator: "Instituto del Casco Antiguo de Plovdiv",
    holidays: "Navidad y Año Nuevo",
    early: "El 24 y el 31 de diciembre, todos los recintos del Instituto del Casco Antiguo de Plovdiv cierran a las 14:00.",
    weather: "El 25 de diciembre y el 1 de enero el Teatro Antiguo abre si el tiempo lo permite.",
    parking: "El aparcamiento en la zona azul es gratuito del 24 al 28 de diciembre, ambos incluidos, y el 1 de enero. El 2 de enero es de pago.",
    hoursSource: "Horarios festivos",
    parkingSource: "Aviso municipal de aparcamiento"
  },
  el: {
    addressLabel: "Διεύθυνση για επισκέπτες",
    address: "Οδός Τσαρ Ιβάιλο 4, Φιλιππούπολη",
    daily: "Ανοιχτά καθημερινά",
    winter: "Χειμώνας · Νοέμβριος–Μάρτιος",
    summer: "Καλοκαίρι · Απρίλιος–Οκτώβριος",
    lunch: "Μεσημεριανό διάλειμμα",
    buy: "Επίσημα εισιτήρια",
    operator: "Ινστιτούτο Παλιάς Πόλης Φιλιππούπολης",
    holidays: "Χριστούγεννα και Πρωτοχρονιά",
    early: "Στις 24 και 31 Δεκεμβρίου όλοι οι χώροι του Ινστιτούτου Παλιάς Πόλης Φιλιππούπολης κλείνουν στις 14:00.",
    weather: "Στις 25 Δεκεμβρίου και την 1η Ιανουαρίου το Αρχαίο Θέατρο ανοίγει εφόσον το επιτρέπει ο καιρός.",
    parking: "Η στάθμευση στην Μπλε Ζώνη είναι δωρεάν από τις 24 έως και τις 28 Δεκεμβρίου και την 1η Ιανουαρίου. Στις 2 Ιανουαρίου ισχύει η κανονική χρέωση.",
    hoursSource: "Εορταστικό ωράριο",
    parkingSource: "Ανακοίνωση του δήμου για τη στάθμευση"
  },
  ja: {
    addressLabel: "見学者向けの住所",
    address: "プロヴディフ市ツァル・イヴァイロ通り4番地",
    daily: "毎日の見学時間",
    winter: "冬季 · 11月～3月",
    summer: "夏季 · 4月～10月",
    lunch: "昼休み",
    buy: "公式チケット購入",
    operator: "プロヴディフ旧市街管理局",
    holidays: "クリスマスと年末年始",
    early: "12月24日と31日は、プロヴディフ旧市街管理局の全施設が14:00に閉まります。",
    weather: "12月25日と1月1日は、天候が良ければ古代劇場を見学できます。",
    parking: "ブルーゾーンの駐車料金は12月24日から28日までと1月1日が無料です。1月2日は有料です。",
    hoursSource: "年末年始の見学時間",
    parkingSource: "市の駐車案内"
  },
  zh: {
    addressLabel: "参观地址",
    address: "普罗夫迪夫市沙皇伊瓦伊洛街4号",
    daily: "每日开放",
    winter: "冬季 · 11月至次年3月",
    summer: "夏季 · 4月至10月",
    lunch: "午休",
    buy: "官方购票",
    operator: "普罗夫迪夫老城管理处",
    holidays: "圣诞节和新年",
    early: "12月24日和31日，普罗夫迪夫老城管理处下辖的所有景点均于14:00关闭。",
    weather: "12月25日和1月1日，天气允许时古剧场开放参观。",
    parking: "12月24日至28日（含首尾两日）及1月1日，蓝区停车免费。1月2日正常收费。",
    hoursSource: "节日开放时间",
    parkingSource: "市政府停车公告"
  },
  tl: {
    addressLabel: "Adres para sa mga bisita",
    address: "4 Kalye Tsar Ivaylo, Plovdiv",
    daily: "Bukas araw-araw",
    winter: "Taglamig · Nobyembre–Marso",
    summer: "Tag-init · Abril–Oktubre",
    lunch: "Pahinga sa tanghali",
    buy: "Opisyal na bilihan ng tiket",
    operator: "Instituto ng Lumang Plovdiv",
    holidays: "Pasko at Bagong Taon",
    early: "Sa Disyembre 24 at 31, magsasara nang 14:00 ang lahat ng pook na pinamamahalaan ng Instituto ng Lumang Plovdiv.",
    weather: "Sa Disyembre 25 at Enero 1, magbubukas ang Sinaunang Teatro kung maganda ang panahon.",
    parking: "Libre ang paradahan sa Blue Zone mula Disyembre 24 hanggang 28 at sa Enero 1. May bayad sa Enero 2.",
    hoursSource: "Oras ng pagbubukas sa mga pista opisyal",
    parkingSource: "Pabatid ng lungsod sa paradahan"
  },
  uk: {
    addressLabel: "Адреса для відвідувачів",
    address: "вул. «Цар Івайло», 4, Пловдив",
    daily: "Щодня",
    winter: "Зима · листопад–березень",
    summer: "Літо · квітень–жовтень",
    lunch: "Обідня перерва",
    buy: "Офіційні квитки",
    operator: "Інститут «Стародавній Пловдив»",
    holidays: "Різдво та Новий рік",
    early: "24 і 31 грудня всі об’єкти Інституту «Стародавній Пловдив» зачиняються о 14:00.",
    weather: "25 грудня та 1 січня Античний театр буде відкритий для відвідувачів, якщо дозволить погода.",
    parking: "Паркування в «Синій зоні» безплатне з 24 до 28 грудня включно та 1 січня. 2 січня паркування платне.",
    hoursSource: "Святковий графік",
    parkingSource: "Повідомлення міста про паркування"
  },
  ru: {
    addressLabel: "Адрес для посетителей",
    address: "ул. «Цар Ивайло», 4, Пловдив",
    daily: "Ежедневно",
    winter: "Зима · ноябрь–март",
    summer: "Лето · апрель–октябрь",
    lunch: "Обеденный перерыв",
    buy: "Официальные билеты",
    operator: "Институт «Старинный Пловдив»",
    holidays: "Рождество и Новый год",
    early: "24 и 31 декабря все объекты Института «Старинный Пловдив» закрываются в 14:00.",
    weather: "25 декабря и 1 января Античный театр открыт для посетителей, если позволит погода.",
    parking: "Парковка в «Синей зоне» бесплатна с 24 по 28 декабря включительно и 1 января. 2 января парковка платная.",
    hoursSource: "Праздничный график",
    parkingSource: "Сообщение города о парковке"
  },
  pl: {
    addressLabel: "Adres dla zwiedzających",
    address: "ul. Tsar Ivaylo 4, Płowdiw",
    daily: "Codziennie",
    winter: "Zima · listopad–marzec",
    summer: "Lato · kwiecień–październik",
    lunch: "Przerwa obiadowa",
    buy: "Oficjalna sprzedaż biletów",
    operator: "Instytut „Stary Płowdiw”",
    holidays: "Boże Narodzenie i Nowy Rok",
    early: "24 i 31 grudnia wszystkie obiekty Instytutu „Stary Płowdiw” są czynne do 14:00.",
    weather: "25 grudnia i 1 stycznia Teatr Antyczny będzie otwarty, jeśli pozwoli na to pogoda.",
    parking: "Parkowanie w niebieskiej strefie jest bezpłatne od 24 do 28 grudnia włącznie oraz 1 stycznia. 2 stycznia obowiązują opłaty.",
    hoursSource: "Godziny otwarcia w święta",
    parkingSource: "Komunikat miasta o parkowaniu"
  },
  pt: {
    addressLabel: "Morada para visitantes",
    address: "Rua Tsar Ivaylo, 4, Plovdiv",
    daily: "Aberto todos os dias",
    winter: "Inverno · novembro a março",
    summer: "Verão · abril a outubro",
    lunch: "Pausa para almoço",
    buy: "Bilheteira oficial",
    operator: "Instituto da Cidade Velha de Plovdiv",
    holidays: "Natal e Ano Novo",
    early: "A 24 e 31 de dezembro, todos os espaços do Instituto da Cidade Velha de Plovdiv encerram às 14:00.",
    weather: "A 25 de dezembro e 1 de janeiro, o Teatro Antigo abre se as condições meteorológicas o permitirem.",
    parking: "O estacionamento na zona azul é gratuito de 24 a 28 de dezembro, inclusive, e a 1 de janeiro. A 2 de janeiro é pago.",
    hoursSource: "Horário festivo",
    parkingSource: "Aviso municipal sobre estacionamento"
  }
};
