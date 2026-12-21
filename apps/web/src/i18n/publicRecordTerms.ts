import type { Lang } from "./ui";

// Visitor-facing equivalents for the terms used in imported public records.
export const recordTerms: Record<string, Record<Lang, string>> = {
  "11-metre reinforced concrete statue of a Soviet soldier on Bunardzhik Hill": {
    en: "11-metre reinforced concrete statue of a Soviet soldier on Bunardzhik Hill",
    bg: "11-метрова стоманобетонна статуя на съветски войник на хълма Бунарджик",
    de: "Elf Meter hohe Stahlbetonstatue eines sowjetischen Soldaten auf dem Bunardschik-Hügel",
    fr: "Statue de soldat soviétique en béton armé de 11 m sur la colline de Bounardjik",
    it: "Statua in cemento armato di un soldato sovietico, alta 11 metri, sulla collina di Bunardzhik",
    tr: "Bunarcık Tepesi’nde 11 metrelik betonarme Sovyet askeri heykeli",
    es: "Estatua de hormigón armado de 11 metros de un soldado soviético en la colina de Bunardzhik",
    el: "Άγαλμα Σοβιετικού στρατιώτη από οπλισμένο σκυρόδεμα, ύψους 11 μέτρων, στον λόφο Μπουναρτζίκ",
    ja: "ブナルジクの丘に立つ高さ11メートルの鉄筋コンクリート製のソ連兵像", zh: "布纳尔吉克山上高11米的苏联士兵钢筋混凝土雕像",
    tl: "Labing-isang metrong rebulto ng sundalong Sobyet sa Burol ng Bunardzhik na yari sa pinatibay na kongkreto",
    uk: "11-метрова залізобетонна статуя радянського солдата на пагорбі Бунарджик",
    ru: "Железобетонная статуя советского солдата высотой 11 метров на холме Бунарджик",
    pl: "Żelbetowy posąg żołnierza radzieckiego o wysokości 11 m na wzgórzu Bunardżik",
    pt: "Estátua de um soldado soviético em betão armado com 11 metros de altura na colina de Bunardzhik"
  },
  "Armenian Apostolic church": {
    en: "Armenian Apostolic church", bg: "Арменска апостолическа църква", de: "Armenisch-apostolische Kirche",
    fr: "Église apostolique arménienne", it: "Chiesa apostolica armena", tr: "Ermeni Apostolik Kilisesi",
    es: "Iglesia apostólica armenia", el: "Αρμενική Αποστολική Εκκλησία", ja: "アルメニア使徒教会", zh: "亚美尼亚使徒教会教堂",
    tl: "Simbahang Apostoliko ng Armenia", uk: "Вірменська апостольська церква", ru: "Армянская апостольская церковь",
    pl: "Ormiański kościół apostolski", pt: "Igreja Apostólica Arménia"
  },
  "Bulgaria": {
    en: "Bulgaria", bg: "България", de: "Bulgarien", fr: "Bulgarie", it: "Bulgaria", tr: "Bulgaristan", es: "Bulgaria",
    el: "Βουλγαρία", ja: "ブルガリア", zh: "保加利亚", tl: "Bulgaria", uk: "Болгарія", ru: "Болгария", pl: "Bułgaria",
    pt: "Bulgária"
  },
  "Bulgarian Revival house": {
    en: "Bulgarian Revival house", bg: "Възрожденска къща", de: "Haus der Bulgarischen Wiedergeburt",
    fr: "Maison du Réveil national bulgare", it: "Casa del Risorgimento bulgaro", tr: "Bulgar Uyanışı dönemi evi",
    es: "Casa del Renacimiento nacional búlgaro", el: "Οικία της Βουλγαρικής Εθνικής Αναγέννησης", ja: "ブルガリア民族復興期の邸宅",
    zh: "保加利亚民族复兴时期民居", tl: "Bahay mula sa panahon ng Pambansang Pagkamulat ng Bulgaria",
    uk: "Будинок доби Болгарського національного відродження", ru: "Дом эпохи Болгарского национального возрождения",
    pl: "Dom z czasów bułgarskiego odrodzenia narodowego", pt: "Casa do Renascimento Nacional Búlgaro"
  },
  "Bulgarian State Railways": {
    en: "Bulgarian State Railways", bg: "Български държавни железници", de: "Bulgarische Staatsbahnen",
    fr: "Chemins de fer de l’État bulgare", it: "Ferrovie statali bulgare", tr: "Bulgaristan Devlet Demiryolları",
    es: "Ferrocarriles Estatales de Bulgaria", el: "Βουλγαρικοί Κρατικοί Σιδηρόδρομοι", ja: "ブルガリア国鉄", zh: "保加利亚国家铁路",
    tl: "Pambansang Kompanya ng Tren ng Bulgaria", uk: "Болгарська державна залізниця",
    ru: "Болгарские государственные железные дороги", pl: "Bułgarskie Koleje Państwowe",
    pt: "Caminhos de Ferro do Estado Búlgaro"
  },
  "Bulgaria’s oldest and largest international trade fair": {
    en: "Bulgaria’s oldest and largest international trade fair",
    bg: "Най-старият и най-голям международен панаир в България", de: "Älteste und größte internationale Messe Bulgariens",
    fr: "La plus ancienne et la plus grande foire internationale de Bulgarie",
    it: "La più antica e grande fiera internazionale della Bulgaria",
    tr: "Bulgaristan’ın en eski ve en büyük uluslararası ticaret fuarı",
    es: "La feria internacional más antigua y más grande de Bulgaria",
    el: "Η παλαιότερη και μεγαλύτερη διεθνής εμπορική έκθεση της Βουλγαρίας", ja: "ブルガリア最古で最大の国際見本市",
    zh: "保加利亚历史最悠久、规模最大的国际贸易博览会", tl: "Pinakamatanda at pinakamalaking pandaigdigang perya ng kalakalan sa Bulgaria",
    uk: "Найстаріший і найбільший міжнародний ярмарок Болгарії",
    ru: "Старейшая и крупнейшая международная ярмарка Болгарии",
    pl: "Najstarsze i największe międzynarodowe targi w Bułgarii",
    pt: "A maior e mais antiga feira internacional da Bulgária"
  },
  "Central Cemetery park": {
    en: "Central Cemetery park", bg: "Централен гробищен парк", de: "Zentralfriedhof", fr: "Cimetière central",
    it: "Cimitero centrale", tr: "Merkez Mezarlığı", es: "Cementerio central", el: "Κεντρικό Κοιμητήριο", ja: "中央墓地公園",
    zh: "中央公墓", tl: "Sentrong Sementeryo", uk: "Центральне кладовище", ru: "Центральное кладбище", pl: "Cmentarz Centralny",
    pt: "Cemitério Central"
  },
  "Early Christian church": {
    en: "Early Christian church", bg: "Раннохристиянски храм", de: "Frühchristliche Kirche", fr: "Église paléochrétienne",
    it: "Chiesa paleocristiana", tr: "Erken Hristiyanlık dönemi kilisesi", es: "Iglesia paleocristiana",
    el: "Παλαιοχριστιανικός ναός", ja: "初期キリスト教の聖堂", zh: "早期基督教堂", tl: "Simbahan ng unang panahon ng Kristiyanismo",
    uk: "Ранньохристиянський храм", ru: "Раннехристианский храм", pl: "Świątynia wczesnochrześcijańska",
    pt: "Igreja paleocristã"
  },
  "Eastern Orthodox cathedral": {
    en: "Eastern Orthodox cathedral", bg: "Православна катедрала", de: "Orthodoxe Kathedrale", fr: "Cathédrale orthodoxe",
    it: "Cattedrale ortodossa", tr: "Ortodoks katedrali", es: "Catedral ortodoxa", el: "Ορθόδοξος καθεδρικός ναός",
    ja: "正教会の大聖堂", zh: "东正教主教座堂", tl: "Katedral na Ortodokso", uk: "Православний собор", ru: "Православный собор",
    pl: "Sobór prawosławny", pt: "Catedral ortodoxa"
  },
  "Eastern Orthodox church building": {
    en: "Eastern Orthodox church building", bg: "Православен храм", de: "Orthodoxe Kirche", fr: "Église orthodoxe",
    it: "Chiesa ortodossa", tr: "Ortodoks kilisesi", es: "Iglesia ortodoxa", el: "Ορθόδοξος ναός", ja: "正教会の聖堂", zh: "东正教堂",
    tl: "Simbahang Ortodokso", uk: "Православний храм", ru: "Православный храм", pl: "Cerkiew prawosławna",
    pt: "Igreja ortodoxa"
  },
  "House of Konstantin Stoilov": {
    en: "House of Konstantin Stoilov", bg: "Къща на Константин Стоилов", de: "Haus von Konstantin Stoilov",
    fr: "Maison de Konstantin Stoilov", it: "Casa di Konstantin Stoilov", tr: "Konstantin Stoilov Evi",
    es: "Casa de Konstantin Stoilov", el: "Οικία Κονσταντίν Στοΐλοφ", ja: "コンスタンティン・ストイロフの家", zh: "康斯坦丁·斯托伊洛夫故居",
    tl: "Bahay ni Konstantin Stoilov", uk: "Будинок Константина Стоїлова", ru: "Дом Константина Стоилова",
    pl: "Dom Konstantina Stoiłowa", pt: "Casa de Konstantin Stoilov"
  },
  "House of the architect Stefan Djakov, early 20th century": {
    en: "House of the architect Stefan Djakov, early 20th century",
    bg: "Къщата на арх. Стефан Джаков от началото на XX век",
    de: "Haus des Architekten Stefan Djakov aus dem frühen 20. Jahrhundert",
    fr: "Maison de l’architecte Stefan Djakov du début du XXe siècle",
    it: "Casa dell’architetto Stefan Djakov dei primi del Novecento",
    tr: "Mimar Stefan Cakov’un 20. yüzyıl başlarına ait evi",
    es: "Casa del arquitecto Stefan Djakov de principios del siglo XX",
    el: "Οικία του αρχιτέκτονα Στέφαν Τζάκοφ των αρχών του 20ού αιώνα", ja: "20世紀初頭の建築家ステファン・ジャコフの邸宅",
    zh: "建筑师斯特凡·贾科夫于20世纪初建造的住宅", tl: "Bahay ng arkitektong si Stefan Djakov mula sa unang bahagi ng ika-20 siglo",
    uk: "Будинок архітектора Стефана Джакова початку XX століття", ru: "Дом архитектора Стефана Джакова начала XX века",
    pl: "Dom architekta Stefana Dżakowa z początku XX wieku", pt: "Casa do arquiteto Stefan Djakov do início do século XX"
  },
  "Jewish cemetery": {
    en: "Jewish cemetery", bg: "Еврейско гробище", de: "Jüdischer Friedhof", fr: "Cimetière juif", it: "Cimitero ebraico",
    tr: "Yahudi mezarlığı", es: "Cementerio judío", el: "Εβραϊκό κοιμητήριο", ja: "ユダヤ人墓地", zh: "犹太公墓",
    tl: "Sementeryong Hudyo", uk: "Єврейське кладовище", ru: "Еврейское кладбище", pl: "Cmentarz żydowski",
    pt: "Cemitério judaico"
  },
  "Kervansaray": {
    en: "Kervansaray", bg: "Кервансарай", de: "Karawanserei", fr: "Caravansérail", it: "Caravanserraglio",
    tr: "Kervansaray", es: "Caravasar", el: "Καραβανσεράι", ja: "隊商宿", zh: "商队旅馆", tl: "Tuluyan ng mga mangangalakal",
    uk: "Караван-сарай", ru: "Караван-сарай", pl: "Karawanseraj", pt: "Caravançarai"
  },
  "National Railway Infrastructure Company": {
    en: "National Railway Infrastructure Company", bg: "Национална компания „Железопътна инфраструктура“",
    de: "Nationale Eisenbahninfrastrukturgesellschaft", fr: "Société nationale des infrastructures ferroviaires",
    it: "Società nazionale per le infrastrutture ferroviarie", tr: "Ulusal Demiryolu Altyapı Şirketi",
    es: "Empresa Nacional de Infraestructuras Ferroviarias", el: "Εθνική Εταιρεία Σιδηροδρομικών Υποδομών",
    ja: "国立鉄道インフラ会社", zh: "国家铁路基础设施公司", tl: "Pambansang Kompanya ng Imprastraktura ng Riles",
    uk: "Національна компанія залізничної інфраструктури", ru: "Национальная компания железнодорожной инфраструктуры",
    pl: "Krajowa Spółka Infrastruktury Kolejowej", pt: "Companhia Nacional de Infraestruturas Ferroviárias"
  },
  "One of Plovdiv’s syenite hills": {
    en: "One of Plovdiv’s syenite hills", bg: "Един от сиенитните хълмове на Пловдив",
    de: "Einer der Syenithügel von Plovdiv", fr: "L’une des collines de syénite de Plovdiv",
    it: "Una delle colline di sienite di Plovdiv", tr: "Filibe’nin siyenit tepelerinden biri",
    es: "Una de las colinas de sienita de Plovdiv", el: "Ένας από τους συηνιτικούς λόφους του Πλόβντιβ",
    ja: "プロヴディフの閃長岩の丘の一つ", zh: "普罗夫迪夫的正长岩山丘之一", tl: "Isa sa mga burol na batong siyenita sa Plovdiv",
    uk: "Один із сієнітових пагорбів Пловдива", ru: "Один из сиенитовых холмов Пловдива",
    pl: "Jedno ze sjenitowych wzgórz Płowdiwu", pt: "Uma das colinas de sienito de Plovdiv"
  },
  "Plovdiv": {
    en: "Plovdiv", bg: "Пловдив", de: "Plovdiv", fr: "Plovdiv", it: "Plovdiv", tr: "Filibe", es: "Plovdiv", el: "Πλόβντιβ",
    ja: "プロヴディフ", zh: "普罗夫迪夫", tl: "Plovdiv", uk: "Пловдив", ru: "Пловдив", pl: "Płowdiw", pt: "Plovdiv"
  },
  "Plovdiv old town": {
    en: "Plovdiv old town", bg: "Старинен Пловдив", de: "Altstadt von Plovdiv", fr: "Vieille ville de Plovdiv",
    it: "Città vecchia di Plovdiv", tr: "Eski Filibe", es: "Casco antiguo de Plovdiv", el: "Παλιά Πόλη του Πλόβντιβ",
    ja: "プロヴディフ旧市街", zh: "普罗夫迪夫老城", tl: "Lumang Bayan ng Plovdiv", uk: "Старе місто Пловдива", ru: "Старый город Пловдива",
    pl: "Stare Miasto w Płowdiwie", pt: "Cidade Velha de Plovdiv"
  },
  "Plovdiv’s highest hill": {
    en: "Plovdiv’s highest hill", bg: "Най-високият хълм в Пловдив", de: "Höchster Hügel Plovdivs",
    fr: "La plus haute colline de Plovdiv", it: "La collina più alta di Plovdiv", tr: "Filibe’nin en yüksek tepesi",
    es: "La colina más alta de Plovdiv", el: "Ο ψηλότερος λόφος του Πλόβντιβ", ja: "プロヴディフで最も高い丘", zh: "普罗夫迪夫最高的山丘",
    tl: "Pinakamataas na burol sa Plovdiv", uk: "Найвищий пагорб Пловдива", ru: "Самый высокий холм Пловдива",
    pl: "Najwyższe wzgórze Płowdiwu", pt: "A colina mais alta de Plovdiv"
  },
  "Roman forum": {
    en: "Roman forum", bg: "Римски форум", de: "Römisches Forum", fr: "Forum romain", it: "Foro romano", tr: "Roma forumu",
    es: "Foro romano", el: "Ρωμαϊκή αγορά", ja: "ローマ広場", zh: "罗马广场", tl: "Pampublikong liwasang Romano",
    uk: "Римський форум", ru: "Римский форум", pl: "Forum rzymskie", pt: "Fórum romano"
  },
  "Roman odeon": {
    en: "Roman odeon", bg: "Римски одеон", de: "Römisches Odeon", fr: "Odéon romain", it: "Odeon romano", tr: "Roma odeonu",
    es: "Odeón romano", el: "Ρωμαϊκό ωδείο", ja: "ローマ時代のオデオン", zh: "罗马小剧场", tl: "Odeong Romano", uk: "Римський одеон",
    ru: "Римский одеон", pl: "Rzymski odeon", pt: "Odeão romano"
  },
  "Roman stadium": {
    en: "Roman stadium", bg: "Римски стадион", de: "Römisches Stadion", fr: "Stade romain", it: "Stadio romano",
    tr: "Roma stadyumu", es: "Estadio romano", el: "Ρωμαϊκό στάδιο", ja: "ローマ時代の競技場", zh: "罗马体育场", tl: "Estadyum na Romano",
    uk: "Римський стадіон", ru: "Римский стадион", pl: "Stadion rzymski", pt: "Estádio romano"
  },
  "Roman theatre": {
    en: "Roman theatre", bg: "Римски театър", de: "Römisches Theater", fr: "Théâtre romain", it: "Teatro romano",
    tr: "Roma tiyatrosu", es: "Teatro romano", el: "Ρωμαϊκό θέατρο", ja: "ローマ劇場", zh: "罗马剧场", tl: "Teatrong Romano",
    uk: "Римський театр", ru: "Римский театр", pl: "Teatr rzymski", pt: "Teatro romano"
  },
  "Tentative World Heritage Site": {
    en: "Tentative World Heritage Site", bg: "В индикативния списък на ЮНЕСКО за световно наследство",
    de: "Auf der Vorschlagsliste für das UNESCO-Welterbe", fr: "Sur la liste indicative du patrimoine mondial de l’UNESCO",
    it: "Nella lista propositiva del patrimonio mondiale UNESCO", tr: "UNESCO Dünya Mirası Geçici Listesi’nde",
    es: "En la lista indicativa del Patrimonio Mundial de la UNESCO",
    el: "Στον ενδεικτικό κατάλογο παγκόσμιας κληρονομιάς της UNESCO", ja: "ユネスコ世界遺産暫定一覧表に記載", zh: "列入联合国教科文组织世界遗产预备名单",
    tl: "Nasa pansamantalang talaan ng UNESCO para sa Pamanang Pandaigdig",
    uk: "У попередньому списку Світової спадщини ЮНЕСКО", ru: "В предварительном списке Всемирного наследия ЮНЕСКО",
    pl: "Na liście informacyjnej światowego dziedzictwa UNESCO", pt: "Na lista indicativa do Património Mundial da UNESCO"
  },
  "The ancient city on the site of modern Plovdiv": {
    en: "The ancient city on the site of modern Plovdiv", bg: "Античният град на мястото на днешния Пловдив",
    de: "Die antike Stadt an der Stelle des heutigen Plovdiv", fr: "La ville antique à l’emplacement de l’actuelle Plovdiv",
    it: "La città antica sul sito dell’odierna Plovdiv", tr: "Bugünkü Filibe’nin bulunduğu yerdeki antik kent",
    es: "La ciudad antigua en el emplazamiento del actual Plovdiv", el: "Η αρχαία πόλη στη θέση του σημερινού Πλόβντιβ",
    ja: "現在のプロヴディフにあった古代都市", zh: "位于今天普罗夫迪夫的古城", tl: "Ang sinaunang lungsod na kinatatayuan ng Plovdiv ngayon",
    uk: "Античне місто на місці сучасного Пловдива", ru: "Античный город на месте современного Пловдива",
    pl: "Starożytne miasto na terenie dzisiejszego Płowdiwu", pt: "A cidade antiga no local da atual Plovdiv"
  },
  "academy": {
    en: "Academy", bg: "Академия", de: "Akademie", fr: "Académie", it: "Accademia", tr: "Akademi", es: "Academia",
    el: "Ακαδημία", ja: "アカデミー", zh: "学院", tl: "Akademya", uk: "Академія", ru: "Академия", pl: "Akademia", pt: "Academia"
  },
  "agora": {
    en: "Agora", bg: "Агора", de: "Agora", fr: "Agora", it: "Agorà", tr: "Agora", es: "Ágora", el: "Αγορά", ja: "アゴラ",
    zh: "古希腊广场", tl: "Agora", uk: "Агора", ru: "Агора", pl: "Agora", pt: "Ágora"
  },
  "ancient building": {
    en: "Ancient building", bg: "Антична сграда", de: "Antikes Bauwerk", fr: "Édifice antique", it: "Edificio antico",
    tr: "Antik yapı", es: "Edificio de la Antigüedad", el: "Αρχαίο κτίριο", ja: "古代建築", zh: "古代建筑", tl: "Sinaunang gusali",
    uk: "Антична споруда", ru: "Античное сооружение", pl: "Starożytna budowla", pt: "Edifício da Antiguidade"
  },
  "ancient city": {
    en: "Ancient city", bg: "Античен град", de: "Antike Stadt", fr: "Ville antique", it: "Città antica", tr: "Antik kent",
    es: "Ciudad antigua", el: "Αρχαία πόλη", ja: "古代都市", zh: "古城", tl: "Sinaunang lungsod", uk: "Античне місто",
    ru: "Античный город", pl: "Starożytne miasto", pt: "Cidade antiga"
  },
  "ancient stadium": {
    en: "Ancient stadium", bg: "Античен стадион", de: "Antikes Stadion", fr: "Stade antique", it: "Stadio antico",
    tr: "Antik stadyum", es: "Estadio antiguo", el: "Αρχαίο στάδιο", ja: "古代競技場", zh: "古代体育场", tl: "Sinaunang estadyum",
    uk: "Античний стадіон", ru: "Античный стадион", pl: "Starożytny stadion", pt: "Estádio antigo"
  },
  "archaeological site": {
    en: "Archaeological site", bg: "Археологически обект", de: "Archäologische Stätte", fr: "Site archéologique",
    it: "Sito archeologico", tr: "Arkeolojik alan", es: "Yacimiento arqueológico", el: "Αρχαιολογικός χώρος", ja: "考古遺跡",
    zh: "考古遗址", tl: "Pook arkeolohiko", uk: "Археологічна пам’ятка", ru: "Археологический памятник",
    pl: "Stanowisko archeologiczne", pt: "Sítio arqueológico"
  },
  "architectural landmark": {
    en: "Architectural landmark", bg: "Архитектурна забележителност", de: "Baudenkmal", fr: "Monument architectural",
    it: "Monumento architettonico", tr: "Mimari eser", es: "Monumento arquitectónico", el: "Αρχιτεκτονικό μνημείο",
    ja: "歴史的建造物", zh: "建筑地标", tl: "Gusaling tampok sa arkitektura", uk: "Пам’ятка архітектури", ru: "Памятник архитектуры",
    pl: "Zabytek architektury", pt: "Monumento arquitetónico"
  },
  "art gallery": {
    en: "Art gallery", bg: "Художествена галерия", de: "Kunstgalerie", fr: "Galerie d’art", it: "Galleria d’arte",
    tr: "Sanat galerisi", es: "Galería de arte", el: "Πινακοθήκη", ja: "美術ギャラリー", zh: "美术馆", tl: "Galerya ng sining",
    uk: "Художня галерея", ru: "Художественная галерея", pl: "Galeria sztuki", pt: "Galeria de arte"
  },
  "art museum": {
    en: "Art museum", bg: "Художествен музей", de: "Kunstmuseum", fr: "Musée d’art", it: "Museo d’arte", tr: "Sanat müzesi",
    es: "Museo de arte", el: "Μουσείο τέχνης", ja: "美術館", zh: "美术馆", tl: "Museo ng sining", uk: "Художній музей",
    ru: "Художественный музей", pl: "Muzeum sztuki", pt: "Museu de arte"
  },
  "association football venue": {
    en: "Association football venue", bg: "Футболно игрище", de: "Fußballplatz", fr: "Terrain de football",
    it: "Campo da calcio", tr: "Futbol sahası", es: "Campo de fútbol", el: "Γήπεδο ποδοσφαίρου", ja: "サッカー場", zh: "足球场",
    tl: "Palaruan ng futbol", uk: "Футбольне поле", ru: "Футбольное поле", pl: "Boisko piłkarskie", pt: "Campo de futebol"
  },
  "basilica": {
    en: "Basilica", bg: "Базилика", de: "Basilika", fr: "Basilique", it: "Basilica", tr: "Bazilika", es: "Basílica",
    el: "Βασιλική", ja: "バシリカ", zh: "巴西利卡教堂", tl: "Basilika", uk: "Базиліка", ru: "Базилика", pl: "Bazylika",
    pt: "Basílica"
  },
  "bathhouse": {
    en: "Bathhouse", bg: "Баня", de: "Badehaus", fr: "Bains publics", it: "Bagni pubblici", tr: "Hamam",
    es: "Baños públicos", el: "Δημόσια λουτρά", ja: "公衆浴場", zh: "公共浴场", tl: "Pampublikong paliguan", uk: "Лазня",
    ru: "Баня", pl: "Łaźnia", pt: "Balneário público"
  },
  "boulevard": {
    en: "Boulevard", bg: "Булевард", de: "Boulevard", fr: "Boulevard", it: "Viale", tr: "Bulvar", es: "Bulevar",
    el: "Λεωφόρος", ja: "大通り", zh: "大道", tl: "Bulebar", uk: "Бульвар", ru: "Бульвар", pl: "Bulwar", pt: "Avenida"
  },
  "brewery": {
    en: "Brewery", bg: "Пивоварна", de: "Brauerei", fr: "Brasserie", it: "Birrificio", tr: "Bira fabrikası",
    es: "Fábrica de cerveza", el: "Ζυθοποιία", ja: "ビール醸造所", zh: "啤酒厂", tl: "Pagawaan ng serbesa", uk: "Броварня",
    ru: "Пивоварня", pl: "Browar", pt: "Fábrica de cerveja"
  },
  "bridge": {
    en: "Bridge", bg: "Мост", de: "Brücke", fr: "Pont", it: "Ponte", tr: "Köprü", es: "Puente", el: "Γέφυρα", ja: "橋",
    zh: "桥梁", tl: "Tulay", uk: "Міст", ru: "Мост", pl: "Most", pt: "Ponte"
  },
  "building": {
    en: "Building", bg: "Сграда", de: "Gebäude", fr: "Bâtiment", it: "Edificio", tr: "Bina", es: "Edificio", el: "Κτίριο",
    ja: "建物", zh: "建筑", tl: "Gusali", uk: "Будівля", ru: "Здание", pl: "Budynek", pt: "Edifício"
  },
  "cathedral": {
    en: "Cathedral", bg: "Катедрала", de: "Kathedrale", fr: "Cathédrale", it: "Cattedrale", tr: "Katedral", es: "Catedral",
    el: "Καθεδρικός ναός", ja: "大聖堂", zh: "主教座堂", tl: "Katedral", uk: "Собор", ru: "Кафедральный собор", pl: "Katedra",
    pt: "Catedral"
  },
  "cemetery": {
    en: "Cemetery", bg: "Гробище", de: "Friedhof", fr: "Cimetière", it: "Cimitero", tr: "Mezarlık", es: "Cementerio",
    el: "Κοιμητήριο", ja: "墓地", zh: "墓地", tl: "Sementeryo", uk: "Кладовище", ru: "Кладбище", pl: "Cmentarz",
    pt: "Cemitério"
  },
  "church building": {
    en: "Church building", bg: "Църква", de: "Kirche", fr: "Église", it: "Chiesa", tr: "Kilise", es: "Iglesia",
    el: "Εκκλησία", ja: "教会", zh: "教堂", tl: "Simbahan", uk: "Церква", ru: "Церковь", pl: "Kościół", pt: "Igreja"
  },
  "city in Bulgaria": {
    en: "City in Bulgaria", bg: "Град в България", de: "Stadt in Bulgarien", fr: "Ville de Bulgarie",
    it: "Città della Bulgaria", tr: "Bulgaristan’da şehir", es: "Ciudad de Bulgaria", el: "Πόλη της Βουλγαρίας",
    ja: "ブルガリアの都市", zh: "保加利亚城市", tl: "Lungsod sa Bulgaria", uk: "Місто в Болгарії", ru: "Город в Болгарии",
    pl: "Miasto w Bułgarii", pt: "Cidade da Bulgária"
  },
  "city in Plovdiv municipality, Plovdiv oblast, Bulgaria": {
    en: "City in Plovdiv municipality, Plovdiv oblast, Bulgaria", bg: "Град в община Пловдив, област Пловдив, България",
    de: "Stadt in der gleichnamigen Gemeinde und Region Plovdiv, Bulgarien",
    fr: "Ville de la commune et de la région de Plovdiv, en Bulgarie",
    it: "Città del comune e della regione di Plovdiv, Bulgaria",
    tr: "Bulgaristan’ın Filibe ilinde, Filibe belediyesine bağlı şehir",
    es: "Ciudad del municipio y de la provincia de Plovdiv, Bulgaria",
    el: "Πόλη του δήμου και της περιφέρειας του Πλόβντιβ στη Βουλγαρία", ja: "ブルガリアのプロヴディフ州プロヴディフ市に属する都市",
    zh: "保加利亚普罗夫迪夫州普罗夫迪夫市的城市", tl: "Lungsod sa munisipalidad at lalawigan ng Plovdiv sa Bulgaria",
    uk: "Місто в громаді Пловдив Пловдивської області, Болгарія",
    ru: "Город в общине Пловдив Пловдивской области, Болгария", pl: "Miasto w gminie i obwodzie Płowdiw w Bułgarii",
    pt: "Cidade do município e da província de Plovdiv, na Bulgária"
  },
  "cultural center": {
    en: "Cultural center", bg: "Културен център", de: "Kulturzentrum", fr: "Centre culturel", it: "Centro culturale",
    tr: "Kültür merkezi", es: "Centro cultural", el: "Πολιτιστικό κέντρο", ja: "文化センター", zh: "文化中心",
    tl: "Sentrong pangkultura", uk: "Культурний центр", ru: "Культурный центр", pl: "Centrum kultury",
    pt: "Centro cultural"
  },
  "district": {
    en: "District", bg: "Район", de: "Stadtbezirk", fr: "Arrondissement", it: "Circoscrizione", tr: "İlçe", es: "Distrito",
    el: "Δημοτικό διαμέρισμα", ja: "行政区", zh: "行政区", tl: "Distrito", uk: "Район", ru: "Район", pl: "Dzielnica",
    pt: "Distrito"
  },
  "dwelling": {
    en: "Dwelling", bg: "Жилище", de: "Wohnhaus", fr: "Habitation", it: "Abitazione", tr: "Konut", es: "Vivienda",
    el: "Κατοικία", ja: "住居", zh: "住宅", tl: "Tirahan", uk: "Житло", ru: "Жильё", pl: "Dom mieszkalny", pt: "Habitação"
  },
  "educational institution": {
    en: "Educational institution", bg: "Учебно заведение", de: "Bildungseinrichtung", fr: "Établissement d’enseignement",
    it: "Istituto scolastico", tr: "Eğitim kurumu", es: "Centro educativo", el: "Εκπαιδευτικό ίδρυμα", ja: "教育機関",
    zh: "教育机构", tl: "Paaralan", uk: "Навчальний заклад", ru: "Учебное заведение", pl: "Placówka oświatowa",
    pt: "Estabelecimento de ensino"
  },
  "enterprise": {
    en: "Enterprise", bg: "Предприятие", de: "Unternehmen", fr: "Entreprise", it: "Impresa", tr: "İşletme", es: "Empresa",
    el: "Επιχείρηση", ja: "企業", zh: "企业", tl: "Kompanya", uk: "Підприємство", ru: "Предприятие", pl: "Przedsiębiorstwo",
    pt: "Empresa"
  },
  "ethnographic museum": {
    en: "Ethnographic museum", bg: "Етнографски музей", de: "Ethnografisches Museum", fr: "Musée ethnographique",
    it: "Museo etnografico", tr: "Etnografya müzesi", es: "Museo etnográfico", el: "Εθνογραφικό μουσείο", ja: "民族誌博物館",
    zh: "民族志博物馆", tl: "Museong etnograpiko", uk: "Етнографічний музей", ru: "Этнографический музей",
    pl: "Muzeum etnograficzne", pt: "Museu etnográfico"
  },
  "football complex": {
    en: "Football complex", bg: "Футболен комплекс", de: "Fußballanlage", fr: "Complexe de football",
    it: "Centro calcistico", tr: "Futbol kompleksi", es: "Complejo de fútbol", el: "Ποδοσφαιρικό συγκρότημα", ja: "サッカー施設",
    zh: "足球综合设施", tl: "Kompleks para sa futbol", uk: "Футбольний комплекс", ru: "Футбольный комплекс",
    pl: "Kompleks piłkarski", pt: "Complexo de futebol"
  },
  "football stadium": {
    en: "Football stadium", bg: "Футболен стадион", de: "Fußballstadion", fr: "Stade de football", it: "Stadio di calcio",
    tr: "Futbol stadyumu", es: "Estadio de fútbol", el: "Ποδοσφαιρικό στάδιο", ja: "サッカー競技場", zh: "足球场",
    tl: "Estadyum ng futbol", uk: "Футбольний стадіон", ru: "Футбольный стадион", pl: "Stadion piłkarski",
    pt: "Estádio de futebol"
  },
  "fortress": {
    en: "Fortress", bg: "Крепост", de: "Festung", fr: "Forteresse", it: "Fortezza", tr: "Kale", es: "Fortaleza",
    el: "Φρούριο", ja: "要塞", zh: "要塞", tl: "Kuta", uk: "Фортеця", ru: "Крепость", pl: "Twierdza", pt: "Fortaleza"
  },
  "gate": {
    en: "Gate", bg: "Порта", de: "Stadttor", fr: "Porte de ville", it: "Porta della città", tr: "Şehir kapısı",
    es: "Puerta de la ciudad", el: "Πύλη", ja: "城門", zh: "城门", tl: "Pintuan ng lungsod", uk: "Міська брама",
    ru: "Городские ворота", pl: "Brama miejska", pt: "Porta da cidade"
  },
  "hall": {
    en: "Hall", bg: "Зала", de: "Halle", fr: "Salle", it: "Sala", tr: "Salon", es: "Sala", el: "Αίθουσα", ja: "ホール",
    zh: "大厅", tl: "Bulwagan", uk: "Зала", ru: "Зал", pl: "Hala", pt: "Sala"
  },
  "hammam": {
    en: "Hammam", bg: "Хамам", de: "Hammam", fr: "Hammam", it: "Hammam", tr: "Hamam", es: "Baño turco", el: "Χαμάμ",
    ja: "ハマム", zh: "土耳其浴室", tl: "Paliguang Turko", uk: "Хамам", ru: "Хаммам", pl: "Hammam", pt: "Banhos turcos"
  },
  "high school": {
    en: "High school", bg: "Гимназия", de: "Gymnasium", fr: "Lycée", it: "Scuola superiore", tr: "Lise",
    es: "Instituto de secundaria", el: "Λύκειο", ja: "高等学校", zh: "中学", tl: "Paaralang sekundarya", uk: "Середня школа",
    ru: "Средняя школа", pl: "Szkoła średnia", pt: "Escola secundária"
  },
  "higher education institution": {
    en: "Higher education institution", bg: "Висше училище", de: "Hochschule", fr: "Établissement d’enseignement supérieur",
    it: "Istituto di istruzione superiore", tr: "Yükseköğretim kurumu", es: "Centro de enseñanza superior",
    el: "Ίδρυμα ανώτατης εκπαίδευσης", ja: "高等教育機関", zh: "高等院校", tl: "Institusyon ng mas mataas na edukasyon",
    uk: "Заклад вищої освіти", ru: "Высшее учебное заведение", pl: "Uczelnia wyższa", pt: "Instituição de ensino superior"
  },
  "hill": {
    en: "Hill", bg: "Хълм", de: "Hügel", fr: "Colline", it: "Collina", tr: "Tepe", es: "Colina", el: "Λόφος", ja: "丘",
    zh: "山丘", tl: "Burol", uk: "Пагорб", ru: "Холм", pl: "Wzgórze", pt: "Colina"
  },
  "historic building": {
    en: "Historic building", bg: "Историческа сграда", de: "Historisches Gebäude", fr: "Bâtiment historique",
    it: "Edificio storico", tr: "Tarihî bina", es: "Edificio histórico", el: "Ιστορικό κτίριο", ja: "歴史的建造物", zh: "历史建筑",
    tl: "Makasaysayang gusali", uk: "Історична будівля", ru: "Историческое здание", pl: "Budynek zabytkowy",
    pt: "Edifício histórico"
  },
  "historic site": {
    en: "Historic site", bg: "Историческо място", de: "Historische Stätte", fr: "Site historique", it: "Luogo storico",
    tr: "Tarihî yer", es: "Sitio histórico", el: "Ιστορικός τόπος", ja: "史跡", zh: "历史遗址", tl: "Makasaysayang pook",
    uk: "Історична пам’ятка", ru: "Историческое место", pl: "Miejsce historyczne", pt: "Local histórico"
  },
  "history museum": {
    en: "History museum", bg: "Исторически музей", de: "Historisches Museum", fr: "Musée d’histoire", it: "Museo storico",
    tr: "Tarih müzesi", es: "Museo de historia", el: "Ιστορικό μουσείο", ja: "歴史博物館", zh: "历史博物馆",
    tl: "Museo ng kasaysayan", uk: "Історичний музей", ru: "Исторический музей", pl: "Muzeum historyczne",
    pt: "Museu de história"
  },
  "hospital": {
    en: "Hospital", bg: "Болница", de: "Krankenhaus", fr: "Hôpital", it: "Ospedale", tr: "Hastane", es: "Hospital",
    el: "Νοσοκομείο", ja: "病院", zh: "医院", tl: "Ospital", uk: "Лікарня", ru: "Больница", pl: "Szpital", pt: "Hospital"
  },
  "hotel": {
    en: "Hotel", bg: "Хотел", de: "Hotel", fr: "Hôtel", it: "Hotel", tr: "Otel", es: "Hotel", el: "Ξενοδοχείο", ja: "ホテル",
    zh: "酒店", tl: "Otel", uk: "Готель", ru: "Гостиница", pl: "Hotel", pt: "Hotel"
  },
  "house": {
    en: "House", bg: "Къща", de: "Haus", fr: "Maison", it: "Casa", tr: "Ev", es: "Casa", el: "Οικία", ja: "住宅", zh: "宅邸",
    tl: "Bahay", uk: "Будинок", ru: "Дом", pl: "Dom", pt: "Casa"
  },
  "house of culture": {
    en: "House of culture", bg: "Дом на културата", de: "Kulturhaus", fr: "Maison de la culture", it: "Casa della cultura",
    tr: "Kültür evi", es: "Casa de la cultura", el: "Στέγη πολιτισμού", ja: "文化会館", zh: "文化宫", tl: "Bahay ng kultura",
    uk: "Будинок культури", ru: "Дом культуры", pl: "Dom kultury", pt: "Casa da cultura"
  },
  "inn": {
    en: "Inn", bg: "Странноприемница", de: "Gasthof", fr: "Auberge", it: "Locanda", tr: "Han", es: "Posada", el: "Χάνι",
    ja: "旅籠", zh: "客栈", tl: "Bahay-panuluyan", uk: "Заїжджий двір", ru: "Постоялый двор", pl: "Zajazd", pt: "Estalagem"
  },
  "large city": {
    en: "Large city", bg: "Голям град", de: "Großstadt", fr: "Grande ville", it: "Grande città", tr: "Büyük şehir",
    es: "Gran ciudad", el: "Μεγάλη πόλη", ja: "大都市", zh: "大城市", tl: "Malaking lungsod", uk: "Велике місто",
    ru: "Крупный город", pl: "Duże miasto", pt: "Grande cidade"
  },
  "library": {
    en: "Library", bg: "Библиотека", de: "Bibliothek", fr: "Bibliothèque", it: "Biblioteca", tr: "Kütüphane",
    es: "Biblioteca", el: "Βιβλιοθήκη", ja: "図書館", zh: "图书馆", tl: "Aklatan", uk: "Бібліотека", ru: "Библиотека",
    pl: "Biblioteka", pt: "Biblioteca"
  },
  "medical school": {
    en: "Medical school", bg: "Медицинско училище", de: "Medizinische Hochschule", fr: "Faculté de médecine",
    it: "Facoltà di medicina", tr: "Tıp fakültesi", es: "Facultad de Medicina", el: "Ιατρική σχολή", ja: "医科大学", zh: "医学院",
    tl: "Paaralan ng medisina", uk: "Медичний навчальний заклад", ru: "Медицинское учебное заведение",
    pl: "Uczelnia medyczna", pt: "Faculdade de medicina"
  },
  "monument": {
    en: "Monument", bg: "Паметник", de: "Denkmal", fr: "Monument", it: "Monumento", tr: "Anıt", es: "Monumento",
    el: "Μνημείο", ja: "記念碑", zh: "纪念碑", tl: "Bantayog", uk: "Пам’ятник", ru: "Памятник", pl: "Pomnik", pt: "Monumento"
  },
  "mosque": {
    en: "Mosque", bg: "Джамия", de: "Moschee", fr: "Mosquée", it: "Moschea", tr: "Cami", es: "Mezquita", el: "Τζαμί",
    ja: "モスク", zh: "清真寺", tl: "Moske", uk: "Мечеть", ru: "Мечеть", pl: "Meczet", pt: "Mesquita"
  },
  "movie theater": {
    en: "Movie theater", bg: "Кино", de: "Kino", fr: "Cinéma", it: "Cinema", tr: "Sinema", es: "Cine", el: "Κινηματογράφος",
    ja: "映画館", zh: "电影院", tl: "Sinehan", uk: "Кінотеатр", ru: "Кинотеатр", pl: "Kino", pt: "Cinema"
  },
  "multi-purpose stadium": {
    en: "Multi-purpose stadium", bg: "Многофункционален стадион", de: "Mehrzweckstadion", fr: "Stade polyvalent",
    it: "Stadio polivalente", tr: "Çok amaçlı stadyum", es: "Estadio polideportivo", el: "Στάδιο πολλαπλών χρήσεων",
    ja: "多目的競技場", zh: "多功能体育场", tl: "Estadyum para sa iba’t ibang palakasan", uk: "Багатофункціональний стадіон",
    ru: "Многофункциональный стадион", pl: "Stadion wielofunkcyjny", pt: "Estádio multiusos"
  },
  "municipal district of Bulgaria": {
    en: "Municipal district of Bulgaria", bg: "Градски район в България", de: "Stadtbezirk in Bulgarien",
    fr: "Arrondissement municipal en Bulgarie", it: "Circoscrizione urbana in Bulgaria",
    tr: "Bulgaristan’da belediye bölgesi", es: "Distrito municipal de Bulgaria", el: "Δημοτικό διαμέρισμα στη Βουλγαρία",
    ja: "ブルガリアの行政区", zh: "保加利亚市辖区", tl: "Distrito ng munisipalidad sa Bulgaria", uk: "Міський район у Болгарії",
    ru: "Городской район в Болгарии", pl: "Dzielnica administracyjna w Bułgarii", pt: "Freguesia urbana na Bulgária"
  },
  "municipality seat": {
    en: "Municipality seat", bg: "Общински център", de: "Sitz der Gemeindeverwaltung", fr: "Chef-lieu de commune",
    it: "Sede comunale", tr: "Belediye merkezi", es: "Sede municipal", el: "Έδρα δήμου", ja: "自治体の中心地", zh: "市政府所在地",
    tl: "Sentro ng munisipalidad", uk: "Центр громади", ru: "Административный центр муниципалитета",
    pl: "Siedziba władz gminy", pt: "Sede de município"
  },
  "museum": {
    en: "Museum", bg: "Музей", de: "Museum", fr: "Musée", it: "Museo", tr: "Müze", es: "Museo", el: "Μουσείο", ja: "博物館",
    zh: "博物馆", tl: "Museo", uk: "Музей", ru: "Музей", pl: "Muzeum", pt: "Museu"
  },
  "music school": {
    en: "Music school", bg: "Музикално училище", de: "Musikschule", fr: "École de musique", it: "Scuola di musica",
    tr: "Müzik okulu", es: "Escuela de música", el: "Μουσική σχολή", ja: "音楽学校", zh: "音乐学校", tl: "Paaralan ng musika",
    uk: "Музична школа", ru: "Музыкальная школа", pl: "Szkoła muzyczna", pt: "Escola de música"
  },
  "national library": {
    en: "National library", bg: "Национална библиотека", de: "Nationalbibliothek", fr: "Bibliothèque nationale",
    it: "Biblioteca nazionale", tr: "Millî kütüphane", es: "Biblioteca nacional", el: "Εθνική βιβλιοθήκη", ja: "国立図書館",
    zh: "国家图书馆", tl: "Pambansang aklatan", uk: "Національна бібліотека", ru: "Национальная библиотека",
    pl: "Biblioteka narodowa", pt: "Biblioteca nacional"
  },
  "natural monument": {
    en: "Natural monument", bg: "Природна забележителност", de: "Naturdenkmal", fr: "Monument naturel",
    it: "Monumento naturale", tr: "Tabiat anıtı", es: "Monumento natural", el: "Μνημείο της φύσης", ja: "天然記念物", zh: "自然遗迹",
    tl: "Likas na pook na protektado", uk: "Пам’ятка природи", ru: "Памятник природы", pl: "Pomnik przyrody",
    pt: "Monumento natural"
  },
  "neighborhood": {
    en: "Neighborhood", bg: "Квартал", de: "Stadtviertel", fr: "Quartier", it: "Quartiere", tr: "Mahalle", es: "Barrio",
    el: "Συνοικία", ja: "街区", zh: "街区", tl: "Pamayanan", uk: "Квартал", ru: "Район", pl: "Dzielnica", pt: "Bairro"
  },
  "oblast seat": {
    en: "Oblast seat", bg: "Областен център", de: "Verwaltungssitz der Region", fr: "Chef-lieu de région",
    it: "Capoluogo regionale", tr: "İl merkezi", es: "Capital de la región", el: "Έδρα περιφέρειας", ja: "州都", zh: "州府",
    tl: "Kabisera ng lalawigan", uk: "Обласний центр", ru: "Областной центр", pl: "Stolica obwodu", pt: "Capital regional"
  },
  "odeon": {
    en: "Odeon", bg: "Одеон", de: "Odeon", fr: "Odéon", it: "Odeon", tr: "Odeon", es: "Odeón", el: "Ωδείο", ja: "オデオン",
    zh: "小剧场", tl: "Odeon", uk: "Одеон", ru: "Одеон", pl: "Odeon", pt: "Odeão"
  },
  "open market": {
    en: "Open market", bg: "Пазар на открито", de: "Freiluftmarkt", fr: "Marché en plein air", it: "Mercato all’aperto",
    tr: "Açık hava pazarı", es: "Mercado al aire libre", el: "Υπαίθρια αγορά", ja: "青空市場", zh: "露天市场",
    tl: "Pamilihan sa labas", uk: "Ринок просто неба", ru: "Открытый рынок", pl: "Targ pod gołym niebem",
    pt: "Mercado ao ar livre"
  },
  "open-access publisher": {
    en: "Open-access publisher", bg: "Издател с отворен достъп", de: "Open-Access-Verlag", fr: "Éditeur en libre accès",
    it: "Editore ad accesso aperto", tr: "Açık erişimli yayıncı", es: "Editorial de acceso abierto",
    el: "Εκδότης ανοικτής πρόσβασης", ja: "オープンアクセス出版社", zh: "开放获取出版机构", tl: "Tagapaglathala na may malayang akses",
    uk: "Видавець відкритого доступу", ru: "Издательство открытого доступа", pl: "Wydawnictwo z otwartym dostępem",
    pt: "Editora de acesso aberto"
  },
  "organization": {
    en: "Organization", bg: "Организация", de: "Organisation", fr: "Organisation", it: "Organizzazione", tr: "Kuruluş",
    es: "Organización", el: "Οργανισμός", ja: "団体", zh: "组织", tl: "Organisasyon", uk: "Організація", ru: "Организация",
    pl: "Organizacja", pt: "Organização"
  },
  "overpass": {
    en: "Overpass", bg: "Надлез", de: "Überführung", fr: "Passage supérieur", it: "Cavalcavia", tr: "Üst geçit",
    es: "Paso elevado", el: "Ανισόπεδη διάβαση", ja: "高架橋", zh: "立交桥", tl: "Tulay sa ibabaw ng kalsada", uk: "Шляхопровід",
    ru: "Путепровод", pl: "Wiadukt", pt: "Viaduto"
  },
  "performing arts center": {
    en: "Performing arts center", bg: "Център за сценични изкуства", de: "Zentrum für darstellende Künste",
    fr: "Centre des arts de la scène", it: "Centro per le arti dello spettacolo", tr: "Sahne sanatları merkezi",
    es: "Centro de artes escénicas", el: "Κέντρο παραστατικών τεχνών", ja: "舞台芸術センター", zh: "表演艺术中心",
    tl: "Sentro ng sining sa pagtatanghal", uk: "Центр сценічних мистецтв", ru: "Центр исполнительских искусств",
    pl: "Centrum sztuk scenicznych", pt: "Centro de artes performativas"
  },
  "polis": {
    en: "Polis", bg: "Полис", de: "Polis", fr: "Cité grecque", it: "Polis", tr: "Antik şehir devleti", es: "Polis",
    el: "Πόλις", ja: "ポリス", zh: "城邦", tl: "Lungsod-estado", uk: "Поліс", ru: "Полис", pl: "Polis", pt: "Pólis"
  },
  "primary school": {
    en: "Primary school", bg: "Начално училище", de: "Grundschule", fr: "École primaire", it: "Scuola primaria",
    tr: "İlkokul", es: "Escuela primaria", el: "Δημοτικό σχολείο", ja: "小学校", zh: "小学", tl: "Paaralang elementarya",
    uk: "Початкова школа", ru: "Начальная школа", pl: "Szkoła podstawowa", pt: "Escola primária"
  },
  "public school": {
    en: "Public school", bg: "Държавно училище", de: "Öffentliche Schule", fr: "École publique", it: "Scuola pubblica",
    tr: "Devlet okulu", es: "Escuela pública", el: "Δημόσιο σχολείο", ja: "公立学校", zh: "公立学校", tl: "Pampublikong paaralan",
    uk: "Державна школа", ru: "Государственная школа", pl: "Szkoła publiczna", pt: "Escola pública"
  },
  "railway station": {
    en: "Railway station", bg: "Железопътна гара", de: "Bahnhof", fr: "Gare ferroviaire", it: "Stazione ferroviaria",
    tr: "Tren istasyonu", es: "Estación de tren", el: "Σιδηροδρομικός σταθμός", ja: "鉄道駅", zh: "火车站",
    tl: "Estasyon ng tren", uk: "Залізничний вокзал", ru: "Железнодорожный вокзал", pl: "Dworzec kolejowy",
    pt: "Estação ferroviária"
  },
  "road tunnel": {
    en: "Road tunnel", bg: "Пътен тунел", de: "Straßentunnel", fr: "Tunnel routier", it: "Galleria stradale",
    tr: "Karayolu tüneli", es: "Túnel de carretera", el: "Οδική σήραγγα", ja: "道路トンネル", zh: "公路隧道",
    tl: "Lagusan ng sasakyan", uk: "Автодорожній тунель", ru: "Автодорожный тоннель", pl: "Tunel drogowy",
    pt: "Túnel rodoviário"
  },
  "ruins": {
    en: "Ruins", bg: "Руини", de: "Ruinen", fr: "Ruines", it: "Rovine", tr: "Kalıntılar", es: "Ruinas", el: "Ερείπια",
    ja: "遺跡", zh: "遗迹", tl: "Mga guho", uk: "Руїни", ru: "Руины", pl: "Ruiny", pt: "Ruínas"
  },
  "school": {
    en: "School", bg: "Училище", de: "Schule", fr: "École", it: "Scuola", tr: "Okul", es: "Escuela", el: "Σχολείο",
    ja: "学校", zh: "学校", tl: "Paaralan", uk: "Школа", ru: "Школа", pl: "Szkoła", pt: "Escola"
  },
  "school building": {
    en: "School building", bg: "Училищна сграда", de: "Schulgebäude", fr: "Bâtiment scolaire", it: "Edificio scolastico",
    tr: "Okul binası", es: "Edificio escolar", el: "Σχολικό κτίριο", ja: "校舎", zh: "校舍", tl: "Gusali ng paaralan",
    uk: "Шкільна будівля", ru: "Школьное здание", pl: "Budynek szkolny", pt: "Edifício escolar"
  },
  "sports hall": {
    en: "Sports hall", bg: "Спортна зала", de: "Sporthalle", fr: "Salle de sport", it: "Palazzetto dello sport",
    tr: "Spor salonu", es: "Pabellón deportivo", el: "Κλειστό γυμναστήριο", ja: "体育館", zh: "体育馆",
    tl: "Bulwagang pampalakasan", uk: "Спортивна зала", ru: "Спортивный зал", pl: "Hala sportowa",
    pt: "Pavilhão desportivo"
  },
  "square": {
    en: "Square", bg: "Площад", de: "Platz", fr: "Place", it: "Piazza", tr: "Meydan", es: "Plaza", el: "Πλατεία", ja: "広場",
    zh: "广场", tl: "Liwasan", uk: "Площа", ru: "Площадь", pl: "Plac", pt: "Praça"
  },
  "stadium": {
    en: "Stadium", bg: "Стадион", de: "Stadion", fr: "Stade", it: "Stadio", tr: "Stadyum", es: "Estadio", el: "Στάδιο",
    ja: "競技場", zh: "体育场", tl: "Estadyum", uk: "Стадіон", ru: "Стадион", pl: "Stadion", pt: "Estádio"
  },
  "station located on surface": {
    en: "Station located on surface", bg: "Наземна гара", de: "Oberirdischer Bahnhof", fr: "Gare en surface",
    it: "Stazione in superficie", tr: "Yer üstü istasyonu", es: "Estación en superficie", el: "Επίγειος σταθμός", ja: "地上駅",
    zh: "地面车站", tl: "Estasyon sa ibabaw ng lupa", uk: "Наземна станція", ru: "Наземная станция", pl: "Stacja naziemna",
    pt: "Estação à superfície"
  },
  "street": {
    en: "Street", bg: "Улица", de: "Straße", fr: "Rue", it: "Via", tr: "Sokak", es: "Calle", el: "Οδός", ja: "通り", zh: "街道",
    tl: "Kalye", uk: "Вулиця", ru: "Улица", pl: "Ulica", pt: "Rua"
  },
  "synagogue": {
    en: "Synagogue", bg: "Синагога", de: "Synagoge", fr: "Synagogue", it: "Sinagoga", tr: "Sinagog", es: "Sinagoga",
    el: "Συναγωγή", ja: "シナゴーグ", zh: "犹太会堂", tl: "Sinagoga", uk: "Синагога", ru: "Синагога", pl: "Synagoga", pt: "Sinagoga"
  },
  "theatre building": {
    en: "Theatre building", bg: "Театрална сграда", de: "Theatergebäude", fr: "Bâtiment de théâtre",
    it: "Edificio teatrale", tr: "Tiyatro binası", es: "Edificio teatral", el: "Κτίριο θεάτρου", ja: "劇場", zh: "剧院建筑",
    tl: "Gusali ng teatro", uk: "Будівля театру", ru: "Здание театра", pl: "Budynek teatru", pt: "Edifício de teatro"
  },
  "trade fair": {
    en: "Trade fair", bg: "Търговски панаир", de: "Handelsmesse", fr: "Foire commerciale", it: "Fiera commerciale",
    tr: "Ticaret fuarı", es: "Feria comercial", el: "Εμπορική έκθεση", ja: "見本市", zh: "贸易博览会", tl: "Peryang pangkalakalan",
    uk: "Торговельний ярмарок", ru: "Торговая ярмарка", pl: "Targi handlowe", pt: "Feira comercial"
  },
  "tunnel": {
    en: "Tunnel", bg: "Тунел", de: "Tunnel", fr: "Tunnel", it: "Galleria", tr: "Tünel", es: "Túnel", el: "Σήραγγα",
    ja: "トンネル", zh: "隧道", tl: "Lagusan", uk: "Тунель", ru: "Тоннель", pl: "Tunel", pt: "Túnel"
  },
  "university": {
    en: "University", bg: "Университет", de: "Universität", fr: "Université", it: "Università", tr: "Üniversite",
    es: "Universidad", el: "Πανεπιστήμιο", ja: "大学", zh: "大学", tl: "Pamantasan", uk: "Університет", ru: "Университет",
    pl: "Uniwersytet", pt: "Universidade"
  },
  "urban park": {
    en: "Urban park", bg: "Градски парк", de: "Stadtpark", fr: "Parc urbain", it: "Parco urbano", tr: "Şehir parkı",
    es: "Parque urbano", el: "Δημοτικό πάρκο", ja: "都市公園", zh: "城市公园", tl: "Pampublikong parke", uk: "Міський парк",
    ru: "Городской парк", pl: "Park miejski", pt: "Parque urbano"
  }
};
