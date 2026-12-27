import type { Lang } from "./ui";

type TripCopy = { title: string; pin?: string; see: string; travel: string; alt: string };
type GuideCopy = {
  nav: string;
  title: string;
  intro: string;
  plan: string;
  any: string;
  train: string;
  trainTaxi: string;
  bus: string;
  car: string;
  getting: string;
  outbound: string;
  returnTrain: string;
  busStation: string;
  combine: string;
  mapLabel: string;
  empty: string;
  walk: string;
  trips: Record<string, TripCopy>;
};

// Keep the original Bulgarian names available for signs and station lookups.
export const dayTripText: Record<Lang, GuideCopy> = {
  bg: {
    nav: "Екскурзии",
    title: "Еднодневни екскурзии от Пловдив",
    intro: "Качете се на теснолинейката в Родопите, разходете се край римска крепостна стена или застанете под мраморен свод, издълбан от река.",
    plan: "Влаковете тръгват от Централна гара Пловдив. Преди да потеглите, проверете разписанията за отиване и връщане за избраната дата.",
    any: "Всякакъв транспорт",
    train: "Влак",
    trainTaxi: "Влак и такси",
    bus: "Автобус",
    car: "Кола",
    getting: "Как да стигнете",
    outbound: "Влак на отиване",
    returnTrain: "Влак на връщане",
    busStation: "Автогара „Родопи“",
    combine: "С кола съчетайте с",
    mapLabel: "Изберете място на картата",
    empty: "Няма екскурзии с тези условия. Променете продължителността или транспорта.",
    walk: "Пеша от гарата",
    trips: {
      "asens-fortress": {
        title: "Асенова крепост",
        see: "Изкачете се до горната част на крепостта и се обърнете назад. Оттук се вижда как двуетажната църква се побира на тесния скален ръб над пролома на Асеница.",
        travel: "С влак до Асеновград се стига за около 30 минути, после такси до крепостта (уговорете връщането предварително). Каменните стъпала са стръмни и хлъзгави при дъжд или лед, а през зимата работното време е по-кратко.",
        alt: "Каменната църква „Св. Богородица Петричка“ на скалния ръб"
      },
      bachkovo: {
        title: "Бачковски манастир",
        see: "Потърсете изрисуваното литийно шествие върху външната стена на старата трапезария. Сравнете манастира от стенописа с дворовете, през които минавате днес.",
        travel: "Пътуването с автобус е около 40 минути от автогара „Родопи“ (от южната страна на жп релсите през подлеза, отделно от автогара „Юг“). Попитайте за автобус към Смолян, който спира на отбивката (~500 м под манастира); обратните курсове се пълнят през уикенда и спират рано вечер.",
        alt: "Изрисувани арки и каменни стени в двора на Бачковския манастир",
        pin: "Бачково"
      },
      hisarya: {
        title: "Хисаря",
        see: "Някога двете части на южната порта приличали на две камили една срещу друга. От „Камилите“ тръгнете покрай римската стена към термите и чешмата на „Топлица“.",
        travel: "В разписанието търсете гара Хисар. Пътят е около 1 ч. и 15 мин. Проверете дали се прекачвате на гара Долна махала. От Хисар продължете пеша до южната порта.",
        alt: "Тухлената арка на южната крепостна порта „Камилите“"
      },
      "wonderful-bridges": {
        title: "Чудните мостове",
        see: "Погледнете през големия мраморен свод към иглолистната гора отсреща. Реката под него е издълбала пещера, а след частичното срутване на тавана ѝ останали естествените мостове.",
        travel: "Предвидете около два часа в посока (надморската височина е ~1450 м). Карайте през Асеновград към Смолян, отбийте след Хвойна преди Чепеларе към Забърдо и следвайте табелите. Последният планински участък е тесен — от ноември до април са нужни зимни гуми или вериги, а пътеките под сводовете се заледяват.",
        alt: "Иглолистна гора, видяна през мраморния свод на Чудните мостове"
      },
      karlovo: {
        title: "Карлово",
        see: "Започнете от малкия двор на родната къща на Васил Левски. Минете през стария квартал до Бухаловия хан, където днес се помещават занаятчийски работилници.",
        travel: "С директен влак до Карлово се стига за около 1 ч. и 20 мин. От гарата до музея „Васил Левски“ се върви около 1,5 км (~20 мин.) на север през центъра и после на запад.",
        alt: "Сенчестият двор на Бухаловия хан в Карлово"
      },
      starosel: {
        title: "Старосел",
        see: "Изкачете каменните стъпала към храма в Четиньова могила. На връщане спрете при храм „Хоризонт“, за да видите колоните, които някога са ограждали входа.",
        travel: "С кола е най-удобно (~1 ч. и 15 мин. по път 64, Калояново и Хисаря), защото селският автобус спира на около 4 км преди Четиньова могила. Проверете сезонното работно време преди тръгване.",
        alt: "Каменните колони на храм „Хоризонт“ край Старосел"
      },
      velingrad: {
        title: "С теснолинейката до Велинград",
        see: "Проследете как релсите се провират през дефилето на Чепинска река. От спирка Велинград юг е съвсем близо до извора, който захранва двете езера в парк „Клептуза“.",
        travel: "Вземете влак до Септември и се прекачете на теснолинейката (общо 2,5–3,5 ч. в посока според връзката; оставете си буфер на Септември). Теснолинейката има около 5–6 курса дневно, а за бързите влакове е добре да запазите място. Слезте на Велинград юг.",
        alt: "Червен локомотив на теснолинейката край Клептуза във Велинград",
        pin: "Велинград"
      },
      koprivshtitsa: {
        title: "Копривщица",
        see: "Пребройте трите дървени колони пред изписаната фасада на Ослековата къща. По калдъръма стигнете до Калъчевия мост, където през 1876 г. гръмва първата пушка на Априлското въстание.",
        travel: "Колата през Карлово и път 6 (отбивка по път 606, ~2 ч. в посока) е по-плавна от преките планински пътища и по-удобна от влака — гара Копривщица е на ~9–10 км от града с редки маршрутки. Разгледайте града пеша.",
        alt: "Изписаната фасада и трите арки на Ослековата къща"
      },
      kazanlak: {
        title: "Казанлък",
        see: "Оригиналната гробница под закрилата на ЮНЕСКО е затворена за опазване — в съседното копие в парк „Тюлбето“ вдигнете поглед към колесниците на купола. В Музея на розата изложбите са целогодишни, а розоберът и розоваренето на живо са само през май–юни.",
        travel: "Около два часа с кола през Карлово и път 6 на изток (има и автобуси от автогара „Родопи“, преместени след закриването на автогара „Север“ през декември 2026 г.). От Тюлбето вървете на запад през града до Музея на розата.",
        alt: "Фигури и коне под купола на копието на Казанлъшката гробница"
      }
    }
  },
  en: {
    nav: "Day trips",
    title: "Day trips from Plovdiv",
    intro: "Ride a narrow-gauge train through the Rhodopes, follow a Roman city wall or stand beneath a natural marble arch.",
    plan: "Trains leave from Plovdiv Central. Check departures in both directions for your travel date before setting out.",
    any: "Any transport",
    train: "Train",
    trainTaxi: "Train + taxi",
    bus: "Bus",
    car: "Car",
    getting: "Getting there",
    outbound: "Train out",
    returnTrain: "Train back",
    busStation: "Rodopi bus station",
    combine: "Pair by car with",
    mapLabel: "Choose a destination on the map",
    empty: "No trips match both filters. Change the trip length or transport.",
    walk: "Walk from station",
    trips: {
      "asens-fortress": {
        title: "Asen’s Fortress",
        see: "Climb to the upper ruins and look back. From here you can see how the two-storey church fits onto a narrow ledge above the Asenitsa gorge.",
        travel: "Take the train to Asenovgrad (~30 min), then a taxi up to the fortress (arrange return pickup in advance). The stone steps are steep and slippery in rain or ice, and winter opening hours are shorter.",
        alt: "The stone church of the Holy Mother of God of Petrich on a rocky spur"
      },
      bachkovo: {
        title: "Bachkovo Monastery",
        see: "Find the painted procession on the outside wall of the old refectory. Compare the monastery in the mural with the courtyards you can walk through today.",
        travel: "About 40 min by bus from Rodopi station (south side of the railway tracks via the station underpass, separate from Yug station). Ask for a Smolyan bus stopping at the turn-off (~500 m downhill); return buses fill up on weekends and stop in early evening.",
        alt: "Painted arches and stone walls around a courtyard at Bachkovo Monastery",
        pin: "Bachkovo"
      },
      hisarya: {
        title: "Hisarya",
        see: "The two halves of the south gate once looked like camels facing each other. Walk from the gate along the Roman walls to the baths and the Toplitsa fountain.",
        travel: "Look for Hisar on the rail timetable. Allow about 1 hr 15 min and check whether you change at Dolna Mahala. Walk from the station to the south gate.",
        alt: "The brick arch of the Roman south gate, known as the Camels"
      },
      "wonderful-bridges": {
        title: "The Wonderful Bridges",
        see: "Look through the great marble arch to the conifers beyond. The stream below carved a cave whose roof partly collapsed, leaving these natural bridges.",
        travel: "Allow ~2 hours each way (1,450 m altitude). Drive via Asenovgrad towards Smolyan, turning off after Hvoyna before Chepelare towards Zabardo. The final mountain spur is narrow — Nov–Apr may require winter tyres or chains, and paths under the arches get icy.",
        alt: "Conifers framed by a natural marble arch in the Rhodopes",
        pin: "Wonderful Bridges"
      },
      karlovo: {
        title: "Karlovo",
        see: "Start in the small courtyard of revolutionary Vasil Levski’s childhood home. Walk through the old quarter to Buhalov Han, a former inn that now houses craft workshops.",
        travel: "Take a direct train to Karlovo (~1 hr 20 min). From the station, it is roughly a 1.5 km (~20 min) walk north through the centre and west to the Vasil Levski Museum.",
        alt: "The shaded courtyard of Buhalov Han in Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Follow the stone steps into the mound at Chetinyova Mogila. On the way back, stop at the Horizont temple to see the columns that once framed the entrance.",
        travel: "A car (~1 hr 15 min via road 64, Kaloyanovo and Hisarya) is the practical choice, as village buses stop ~4 km short of Chetinyova Mogila. Check seasonal opening hours before setting out.",
        alt: "Stone columns at the Horizont temple near Starosel"
      },
      velingrad: {
        title: "Velingrad by narrow-gauge train",
        see: "Watch the railway squeeze through the Chepinska gorge. Get off at Velingrad-Jug for a short walk to the spring that feeds the two lakes in Kleptuza Park.",
        travel: "Take a train to Septemvri and change to the narrow-gauge line (allow 2.5–3.5 hours each way depending on the connection, with a transfer buffer at Septemvri). There are only ~5–6 narrow-gauge departures daily, and express trains benefit from seat reservations; get off at Velingrad-Jug.",
        alt: "A red narrow-gauge locomotive near Kleptuza in Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Count the three wooden columns on the painted façade of Oslekov House. Follow the cobbles to Kalachev Bridge, where the first shot of the April Uprising was fired in 1876.",
        travel: "Driving via Karlovo and road 6 (turning onto road 606, ~2 hours each way) is smoother than narrow mountain shortcuts or the train — Koprivshtitsa station sits ~9–10 km from town with sparse shuttles. Explore on foot.",
        alt: "The painted façade and three arches of Oslekov House"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "The original UNESCO tomb is closed for preservation; inside the adjacent replica in Tyulbeto Park, look up at the painted chariot race. The Rose Museum is open year-round, while live rose picking and distillation happen in May–June only.",
        travel: "About two hours by car via Karlovo and road 6 east (intercity buses also run from Rodopi bus station, relocated after Sever closed in Dec 2026). Walk west from Tyulbeto through town to the Rose Museum.",
        alt: "Painted figures and horses under the dome of the Kazanlak tomb replica"
      }
    }
  },
  de: {
    nav: "Tagesausflüge",
    title: "Tagesausflüge ab Plovdiv",
    intro: "Fahren Sie mit der Schmalspurbahn durch die Rhodopen, folgen Sie einer römischen Stadtmauer oder blicken Sie durch einen natürlichen Marmorbogen.",
    plan: "Die Züge fahren am Hauptbahnhof Plovdiv ab. Prüfen Sie vor der Abfahrt die Hin- und Rückverbindungen für Ihren Reisetag.",
    any: "Alle Verkehrsmittel",
    train: "Zug",
    trainTaxi: "Zug und Taxi",
    bus: "Bus",
    car: "Auto",
    getting: "Anreise",
    outbound: "Hinfahrt",
    returnTrain: "Rückfahrt",
    busStation: "Busbahnhof Rodopi",
    combine: "Mit dem Auto kombinierbar mit",
    mapLabel: "Ziel auf der Karte wählen",
    empty: "Kein Ausflug passt zu beiden Filtern. Ändern Sie die Dauer oder das Verkehrsmittel.",
    walk: "Fußweg ab Bahnhof",
    trips: {
      "asens-fortress": {
        title: "Festung Assen",
        see: "Steigen Sie zur oberen Ruine hinauf und schauen Sie zurück. Von hier aus sehen Sie, wie die zweigeschossige Kirche auf dem schmalen Felsvorsprung über der Asseniza-Schlucht Platz findet.",
        travel: "Mit dem Zug nach Assenowgrad (~30 Min.), dann per Taxi zur Festung (Rückfahrt vorab absprechen). Die Steinstufen sind steil und bei Regen oder Eis rutschig; im Winter gelten kürzere Öffnungszeiten.",
        alt: "Die steinerne Muttergotteskirche von Petritsch auf einem Felsvorsprung"
      },
      bachkovo: {
        title: "Kloster Batschkowo",
        see: "Suchen Sie die gemalte Prozession an der Außenwand des alten Speisesaals. Vergleichen Sie das Kloster auf dem Wandbild mit den heutigen Höfen.",
        travel: "Etwa 40 Min. ab Busbahnhof Rodopi (südlich der Gleise durch die Unterführung, getrennt vom Busbahnhof Jug). Fragen Sie nach einem Smoljan-Bus zum Abzweig (~500 m bergab); Rückbusse werden am Wochenende voll und fahren ab frühem Abend nicht mehr.",
        alt: "Bemalte Bögen und Steinmauern im Klosterhof von Batschkowo",
        pin: "Batschkowo"
      },
      hisarya: {
        title: "Chissarja",
        see: "Die beiden Hälften des Südtors sahen einst wie zwei einander zugewandte Kamele aus. Folgen Sie der römischen Mauer zu den Thermen und zum Topliza-Brunnen.",
        travel: "Der Bahnhof heißt im Fahrplan Hisar. Planen Sie etwa 1 Std. 15 Min. ein und prüfen Sie, ob Sie in Dolna Mahala umsteigen müssen. Gehen Sie vom Bahnhof zu Fuß zum Südtor.",
        alt: "Ziegelbogen am römischen Südtor, den sogenannten Kamelen"
      },
      "wonderful-bridges": {
        title: "Die Wunderbrücken",
        see: "Durch den großen Marmorbogen sehen Sie die Nadelbäume am anderen Ufer. Der Bach formte hier einst eine Höhle. Als Teile der Decke einstürzten, blieben die natürlichen Brücken stehen.",
        travel: "Etwa 2 Std. pro Strecke (1.450 m Höhe). Über Assenowgrad Richtung Smoljan, nach Chwojna vor Tschepelare Richtung Zabardo abbiegen. Der schmale Bergstich kann von Nov.–Apr. Winterreifen/Ketten erfordern; die Wege unter den Bögen vereisen.",
        alt: "Nadelbäume im Rahmen eines natürlichen Marmorbogens in den Rhodopen",
        pin: "Wunderbrücken"
      },
      karlovo: {
        title: "Karlowo",
        see: "Beginnen Sie im kleinen Hof des Geburtshauses des Revolutionärs Wassil Lewski. Gehen Sie durch die Altstadt zum einstigen Gasthof Buhalov Han mit seinen Handwerksstätten.",
        travel: "Direktzug nach Karlowo (~1 Std. 20 Min.). Vom Bahnhof sind es etwa 1,5 km (~20 Min.) zu Fuß nordwärts durchs Zentrum und nach Westen zum Wassil-Lewski-Museum.",
        alt: "Der schattige Hof des Buhalov Han in Karlowo"
      },
      starosel: {
        title: "Starosel",
        see: "Über Steinstufen gelangen Sie in den Hügel Tschetinjowa Mogila. Besichtigen Sie auf dem Rückweg die Säulen, die einst den Eingang des Tempels Horizont einrahmten.",
        travel: "Das Auto (~1 Std. 15 Min. über Straße 64, Kalojanowo und Chissarja) ist am praktischsten, da Dorfbusse rund 4 km vor Tschetinjowa Mogila enden. Prüfen Sie vorab die saisonalen Öffnungszeiten.",
        alt: "Steinsäulen des Tempels Horizont bei Starosel"
      },
      velingrad: {
        title: "Mit der Schmalspurbahn nach Welingrad",
        see: "Beobachten Sie, wie sich der Zug durch die enge Tschepinska-Schlucht schlängelt. Von Velingrad-Jug führt ein kurzer Spaziergang zur Quelle, die die beiden Seen im Kleptuza-Park speist.",
        travel: "Per Zug nach Septemvri und umsteigen in die Schmalspurbahn (2,5–3,5 Std. pro Strecke je nach Anschluss; Puffer einplanen). Es fahren nur ~5–6 Schmalspurzüge täglich, für Schnellzüge lohnt eine Platzreservierung; Ausstieg Velingrad-Jug.",
        alt: "Rote Schmalspurlok bei Kleptuza in Welingrad",
        pin: "Welingrad"
      },
      koprivshtitsa: {
        title: "Kopriwschtiza",
        see: "Zählen Sie die drei Holzsäulen vor der bemalten Fassade des Oslekow-Hauses. Über das Kopfsteinpflaster geht es zur Kalatschew-Brücke, wo 1876 der erste Schuss des Aprilaufstands fiel.",
        travel: "Die Fahrt über Karlowo und Straße 6 (Abzweig 606, ~2 Std.) ist entspannter als enge Gebirgsstraßen oder die Bahn — der Bahnhof Kopriwschtiza liegt ~9–10 km außerhalb mit seltenen Bussen. Den Ort zu Fuß erkunden.",
        alt: "Bemalte Fassade und drei Bögen des Oslekow-Hauses"
      },
      kazanlak: {
        title: "Kasanlak",
        see: "Das originale UNESCO-Grabmal ist zum Schutz geschlossen; in der Nachbildung im Tjulbeto-Park ist oben das Wagenrennen gemalt. Das Rosenmuseum öffnet ganzjährig, doch Rosenernte und Destillation finden nur im Mai–Juni statt.",
        travel: "Rund zwei Stunden per Auto über Karlowo und Straße 6 (Busse fahren auch ab Busbahnhof Rodopi, verlegt nach der Schließung von Sever im Dez. 2026). Vom Tjulbeto-Park zu Fuß westwärts zum Rosenmuseum.",
        alt: "Gemalte Figuren und Pferde unter der Kuppel der Grabnachbildung in Kasanlak"
      }
    }
  },
  fr: {
    nav: "Excursions",
    title: "Excursions à la journée depuis Plovdiv",
    intro: "Traversez les Rhodopes en train à voie étroite, longez des remparts romains ou passez sous une arche naturelle en marbre.",
    plan: "Les trains partent de la gare centrale de Plovdiv. Vérifiez les horaires aller et retour pour le jour de votre visite avant de partir.",
    any: "Tous les transports",
    train: "Train",
    trainTaxi: "Train et taxi",
    bus: "Bus",
    car: "Voiture",
    getting: "Comment s’y rendre",
    outbound: "Train aller",
    returnTrain: "Train retour",
    busStation: "Gare routière Rodopi",
    combine: "En voiture, à combiner avec",
    mapLabel: "Choisir une destination sur la carte",
    empty: "Aucune excursion ne correspond aux deux critères. Modifiez la durée ou le moyen de transport.",
    walk: "À pied depuis la gare",
    trips: {
      "asens-fortress": {
        title: "Forteresse d’Asen",
        see: "Montez jusqu’aux ruines du sommet et retournez-vous. D’ici, on voit comment l’église à deux niveaux tient sur l’étroite corniche qui domine les gorges de l’Asenitsa.",
        travel: "Train jusqu’à Asenovgrad (~30 min), puis taxi jusqu’à la forteresse (fixez le retour à l’avance). Les marches de pierre sont raides et glissantes par pluie ou gel, et les horaires d’hiver sont réduits.",
        alt: "L’église en pierre de la Sainte-Mère-de-Dieu de Petrich sur son éperon rocheux"
      },
      bachkovo: {
        title: "Monastère de Batchkovo",
        see: "Cherchez la procession peinte sur le mur extérieur de l’ancien réfectoire. Comparez le monastère de la fresque avec les cours que vous traversez aujourd’hui.",
        travel: "Environ 40 min en bus depuis la gare Rodopi (au sud des voies par le passage souterrain, distincte de la gare Yug). Demandez un bus pour Smolyan s’arrêtant à l’embranchement (~500 m plus bas) ; les retours se remplissent le week-end et cessent tôt en soirée.",
        alt: "Arcades peintes et murs en pierre dans une cour du monastère de Batchkovo",
        pin: "Batchkovo"
      },
      hisarya: {
        title: "Hisarya",
        see: "Les deux moitiés de la porte sud ressemblaient autrefois à deux chameaux face à face. De là, longez les remparts romains jusqu’aux thermes et à la fontaine Toplitsa.",
        travel: "La gare figure sous le nom de Hisar dans les horaires. Comptez environ 1 h 15 et vérifiez s’il faut changer à Dolna Mahala. Rejoignez la porte sud à pied depuis la gare.",
        alt: "L’arche en briques de la porte sud romaine, surnommée les Chameaux"
      },
      "wonderful-bridges": {
        title: "Les Ponts merveilleux",
        see: "À travers la grande arche de marbre, on aperçoit les conifères d’en face. Le torrent a creusé une grotte dont la voûte s’est en partie effondrée, laissant ces ponts naturels.",
        travel: "Comptez ~2 h par trajet (1 450 m d’altitude). Par Asenovgrad vers Smolyan, tournez après Hvoyna avant Chepelare vers Zabardo. Le dernier tronçon étroit peut exiger pneus hiver/chaînes de nov. à avril, et les sentiers sous les arches gèlent.",
        alt: "Des conifères encadrés par une arche naturelle en marbre dans les Rhodopes",
        pin: "Ponts merveilleux"
      },
      karlovo: {
        title: "Karlovo",
        see: "Commencez par la petite cour de la maison natale du révolutionnaire Vasil Levski. Traversez le vieux quartier jusqu’à Bouhalov Han, une ancienne auberge qui abrite des ateliers d’artisans.",
        travel: "Train direct pour Karlovo (~1 h 20). De la gare, comptez environ 1,5 km (~20 min) à pied vers le nord par le centre puis vers l’ouest jusqu’au musée Vasil Levski.",
        alt: "La cour ombragée de Bouhalov Han à Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Gravissez les marches en pierre du tumulus de Chetinyova Mogila. Sur le chemin du retour, arrêtez-vous au temple Horizont pour voir les colonnes qui encadraient jadis l’entrée.",
        travel: "La voiture (~1 h 15 par la route 64, Kaloyanovo et Hisarya) reste la plus pratique, les bus s’arrêtant ~4 km avant Chetinyova Mogila. Vérifiez les horaires saisonniers avant de partir.",
        alt: "Les colonnes en pierre du temple Horizont près de Starosel"
      },
      velingrad: {
        title: "Velingrad en train à voie étroite",
        see: "Regardez la voie se faufiler dans les gorges de la Chepinska. Depuis Velingrad-Jug, quelques minutes à pied suffisent pour rejoindre la source qui alimente les deux lacs du parc Kleptuza.",
        travel: "Train jusqu’à Septemvri puis correspondance en voie étroite (2 h 30 à 3 h 30 par trajet selon l’horaire ; prévoyez une marge). Il n’y a que ~5–6 départs par jour et les express gagnent à être réservés ; descendez à Velingrad-Jug.",
        alt: "Locomotive rouge à voie étroite près de Kleptuza à Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivchtitsa",
        see: "Comptez les trois colonnes en bois de la façade peinte de la maison Oslekov. Suivez les ruelles pavées jusqu’au pont Kalatchev, où fut tiré le premier coup de feu de l’insurrection d’avril 1876.",
        travel: "La voiture via Karlovo et la route 6 (puis 606, ~2 h par trajet) est plus confortable que les routes de montagne ou le train — la gare de Koprivchtitsa est à ~9–10 km du bourg avec peu de navettes. Visite à pied.",
        alt: "La façade peinte et les trois arches de la maison Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "Le tombeau UNESCO original est fermé pour conservation ; dans la réplique voisine du parc Tyulbeto, levez les yeux vers la course de chars. Le musée de la Rose ouvre toute l’année, mais la cueillette et la distillation en direct n’ont lieu qu’en mai–juin.",
        travel: "Environ deux heures en voiture par Karlovo et la route 6 est (des bus partent aussi de la gare Rodopi, déplacés après la fermeture de Sever en déc. 2026). De Tyulbeto, marchez vers l’ouest jusqu’au musée de la Rose.",
        alt: "Personnages et chevaux peints sous la coupole de la réplique du tombeau de Kazanlak"
      }
    }
  },
  it: {
    nav: "Gite in giornata",
    title: "Gite di un giorno da Plovdiv",
    intro: "Attraversa i Rodopi su un treno a scartamento ridotto, segui le mura romane o passa sotto un arco naturale di marmo.",
    plan: "I treni partono dalla stazione centrale di Plovdiv. Prima di partire controlla gli orari di andata e ritorno per il giorno scelto.",
    any: "Tutti i mezzi",
    train: "Treno",
    trainTaxi: "Treno e taxi",
    bus: "Autobus",
    car: "Auto",
    getting: "Come arrivare",
    outbound: "Treno di andata",
    returnTrain: "Treno di ritorno",
    busStation: "Autostazione Rodopi",
    combine: "In auto abbina a",
    mapLabel: "Scegli una meta sulla mappa",
    empty: "Nessuna gita soddisfa entrambi i criteri. Cambia la durata o il mezzo di trasporto.",
    walk: "A piedi dalla stazione",
    trips: {
      "asens-fortress": {
        title: "Fortezza di Asen",
        see: "Sali fino alle rovine più alte e voltati. Da qui si vede come la chiesa a due piani trovi spazio sulla stretta sporgenza rocciosa sopra la gola dell’Asenitsa.",
        travel: "Treno per Asenovgrad (~30 min), poi taxi fino alla fortezza (concorda prima il ritorno). I gradini di pietra sono ripidi e scivolosi con pioggia o ghiaccio; in inverno l’orario è ridotto.",
        alt: "La chiesa in pietra della Santa Madre di Dio di Petrich su uno sperone roccioso"
      },
      bachkovo: {
        title: "Monastero di Bachkovo",
        see: "Cerca la processione dipinta sul muro esterno dell’antico refettorio. Confronta il monastero dell’affresco con i cortili che attraversi oggi.",
        travel: "Circa 40 min in autobus dall’autostazione Rodopi (lato sud dei binari tramite il sottopasso, distinta da Yug). Chiedi un autobus per Smolyan con fermata al bivio (~500 m più in basso); i rientri si riempiono nel weekend e terminano in prima serata.",
        alt: "Archi dipinti e muri in pietra in un cortile del monastero di Bachkovo",
        pin: "Bachkovo"
      },
      hisarya: {
        title: "Hisarya",
        see: "Le due metà della porta sud un tempo sembravano due cammelli uno di fronte all’altro. Dalla porta segui le mura romane fino alle terme e alla fontana Toplitsa.",
        travel: "Nell’orario ferroviario cerca Hisar. Calcola circa 1 ora e 15 min e verifica se devi cambiare a Dolna Mahala. Dalla stazione raggiungi a piedi la porta sud.",
        alt: "L’arco in mattoni della porta romana meridionale, detta dei Cammelli"
      },
      "wonderful-bridges": {
        title: "I Ponti Meravigliosi",
        see: "Guarda le conifere oltre il grande arco di marmo. Il torrente ha scavato una grotta, il cui soffitto è crollato in parte lasciando questi ponti naturali.",
        travel: "Calcola ~2 ore a tratta (1.450 m di quota). Via Asenovgrad verso Smolyan, svolta dopo Hvoyna prima di Chepelare per Zabardo. L’ultimo tratto stretto può richiedere gomme invernali o catene da nov. ad apr. e i sentieri sotto gli archi ghiacciano.",
        alt: "Conifere incorniciate da un arco naturale di marmo nei Rodopi",
        pin: "Ponti Meravigliosi"
      },
      karlovo: {
        title: "Karlovo",
        see: "Parti dal piccolo cortile della casa natale del rivoluzionario Vasil Levski. Attraversa il quartiere antico fino al Buhalov Han, un’ex locanda che oggi ospita botteghe artigiane.",
        travel: "Treno diretto per Karlovo (~1 ora e 20 min). Dalla stazione sono circa 1,5 km (~20 min) a piedi verso nord per il centro e poi a ovest fino al museo Vasil Levski.",
        alt: "Il cortile ombreggiato del Buhalov Han a Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Sali i gradini di pietra del tumulo di Chetinyova Mogila. Al ritorno fermati al tempio Horizont per vedere le colonne che un tempo incorniciavano l’ingresso.",
        travel: "L’auto (~1 ora e 15 min via strada 64, Kaloyanovo e Hisarya) è la scelta più pratica perché i bus del villaggio fermano ~4 km prima di Chetinyova Mogila. Controlla gli orari stagionali prima di partire.",
        alt: "Colonne di pietra del tempio Horizont vicino a Starosel"
      },
      velingrad: {
        title: "A Velingrad in treno a scartamento ridotto",
        see: "Osserva i binari che si insinuano nella gola del fiume Chepinska. Da Velingrad-Jug una breve passeggiata porta alla sorgente che alimenta i due laghi del parco Kleptuza.",
        travel: "Treno fino a Septemvri e cambio sulla linea a scartamento ridotto (2,5–3,5 ore a tratta secondo la coincidenza; lascia margine a Septemvri). Le corse giornaliere sono ~5–6 e sui treni espressi conviene prenotare il posto; scendi a Velingrad-Jug.",
        alt: "Locomotiva rossa a scartamento ridotto vicino a Kleptuza, a Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Conta le tre colonne in legno sulla facciata dipinta della casa Oslekov. Segui le stradine acciottolate fino al ponte Kalachev, dove fu sparato il primo colpo della rivolta dell’aprile 1876.",
        travel: "L’auto via Karlovo e strada 6 (poi 606, ~2 ore a tratta) è più agevole delle strade di montagna o del treno: la stazione di Koprivshtitsa dista ~9–10 km dal paese con navette rare. Visita a piedi.",
        alt: "La facciata dipinta e i tre archi della casa Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "La tomba UNESCO originale è chiusa per conservazione; nella replica vicina nel parco Tyulbeto guarda la corsa delle bighe sulla cupola. Il Museo della Rosa è aperto tutto l’anno, ma raccolta e distillazione dal vivo avvengono solo a maggio–giugno.",
        travel: "Circa due ore d’auto via Karlovo e strada 6 est (ci sono anche autobus dall’autostazione Rodopi, spostati dopo la chiusura di Sever nel dic. 2026). Da Tyulbeto cammina a ovest fino al Museo della Rosa.",
        alt: "Figure e cavalli dipinti sotto la cupola della replica della tomba di Kazanlak"
      }
    }
  },
  tr: {
    nav: "Günübirlik geziler",
    title: "Filibe’den günübirlik geziler",
    intro: "Dar hatlı trenle Rodopları aşın, Roma surları boyunca yürüyün ya da doğal bir mermer kemerin altından bakın.",
    plan: "Trenler Filibe Merkez İstasyonu’ndan (Plovdiv) kalkar. Yola çıkmadan önce gezi gününüzün gidiş ve dönüş saatlerini kontrol edin.",
    any: "Tüm ulaşım türleri",
    train: "Tren",
    trainTaxi: "Tren ve taksi",
    bus: "Otobüs",
    car: "Otomobil",
    getting: "Nasıl gidilir?",
    outbound: "Gidiş treni",
    returnTrain: "Dönüş treni",
    busStation: "Rodopi Otogarı",
    combine: "Arabayla aynı gün gezebileceğiniz bir diğer yer",
    mapLabel: "Haritadan bir yer seçin",
    empty: "İki filtreye de uyan bir gezi yok. Süreyi veya ulaşım şeklini değiştirin.",
    walk: "İstasyondan yürüyüş",
    trips: {
      "asens-fortress": {
        title: "Asen Kalesi",
        see: "Üstteki kalıntılara çıkıp arkanıza bakın. İki katlı kilisenin Asenitsa Boğazı’nın üzerindeki dar kaya çıkıntısına nasıl sığdığını buradan görebilirsiniz.",
        travel: "Asenovgrad’a trenle (~30 dk), oradan kaleye taksiyle çıkın (dönüşü önceden ayarlayın). Taş basamaklar dik olup yağmur ve buzda kaygandır; kışın ziyaret saatleri kısalır.",
        alt: "Kayalık bir çıkıntı üzerindeki taş Petriç Meryem Ana Kilisesi"
      },
      bachkovo: {
        title: "Baçkovo Manastırı",
        see: "Eski yemekhanenin dış duvarındaki resimde dini tören alayını bulun. Resimdeki manastırı bugün gezebildiğiniz avlularla karşılaştırın.",
        travel: "Rodopi Otogarı’ndan (rayların güneyinde, alt geçitten ulaşılır; Yug Otogarı’ndan ayrıdır) yaklaşık 40 dk sürer. Manastır kavşağında (~500 m aşağıda) duran Smolyan otobüsünü sorun; dönüşler hafta sonu dolar ve akşam erken biter.",
        alt: "Baçkovo Manastırı’nın avlusundaki resimli kemerler ve taş duvarlar",
        pin: "Baçkovo"
      },
      hisarya: {
        title: "Hisarya",
        see: "Güney kapısının iki yanı eskiden karşılıklı duran iki deveye benzermiş. Kapıdan Roma surlarını takip ederek hamamlara ve Toplitsa Çeşmesi’ne yürüyün.",
        travel: "Tren tarifesinde Hisar’ı arayın. Yolculuk yaklaşık 1 saat 15 dakika sürer. Dolna Mahala’da aktarma gerekip gerekmediğini kontrol edin. İstasyondan güney kapısına yürüyün.",
        alt: "Develer adıyla bilinen Roma döneminden kalma güney kapısının tuğla kemeri"
      },
      "wonderful-bridges": {
        title: "Harika Köprüler",
        see: "Büyük mermer kemerin içinden karşıdaki iğne yapraklı ağaçlara bakın. Aşağıdaki dere bir mağara oymuş. Tavanın bir bölümü çökünce bu doğal köprüler kalmış.",
        travel: "Her yön için ~2 saat ayırın (1.450 m rakım). Asenovgrad üzerinden Smolyan’a giderken Hvoyna’dan sonra, Çepelare’den önce Zabardo’ya sapın. Dar dağ yolunda Kas–Nis arası kış lastiği/zincir gerekebilir ve kemer altı patikalar buz tutar.",
        alt: "Rodoplarda doğal bir mermer kemerin içinden görünen orman"
      },
      karlovo: {
        title: "Karlovo",
        see: "Devrimci Vasil Levski’nin doğduğu evin küçük avlusundan başlayın. Eski mahalleden geçerek bugün el sanatları atölyelerine ev sahipliği yapan Buhalov Han’a yürüyün.",
        travel: "Karlovo’ya doğrudan tren ~1 saat 20 dk sürer. İstasyondan merkez üzerinden kuzeye, sonra batıya Vasil Levski Müzesi’ne yürüyüş yaklaşık 1,5 km (~20 dk) tutar.",
        alt: "Karlovo’daki Buhalov Han’ın gölgeli avlusu"
      },
      starosel: {
        title: "Starosel",
        see: "Taş basamaklardan çıkarak Çetinyova Mogila tümülüsüne girin. Dönüşte Horizont Tapınağı’na uğrayıp bir zamanlar girişi çevreleyen sütunlara bakın.",
        travel: "Köy otobüsleri Çetinyova Mogila’dan ~4 km önce durduğu için otomobil (~1 saat 15 dk; 64. yol, Kaloyanovo ve Hisarya üzerinden) en pratik yoldur. Yola çıkmadan sezonluk açılış saatlerini kontrol edin.",
        alt: "Starosel yakınındaki Horizont Tapınağı’nın taş sütunları"
      },
      velingrad: {
        title: "Dar hatlı trenle Velingrad",
        see: "Trenin Çepinska Boğazı’ndan kıvrılarak geçişini izleyin. Velingrad-Jug durağından kısa bir yürüyüşle Kleptuza Parkı’ndaki iki gölü besleyen kaynağa varırsınız.",
        travel: "Septemvri’ye trenle gidip dar hatlı trene geçin (bağlantıya göre tek yön 2,5–3,5 saat; Septemvri’de aktarma payı bırakın). Günde yalnızca ~5–6 dar hat seferi vardır ve ekspreslerde yer ayırtmak faydalıdır; Velingrad-Jug’da inin.",
        alt: "Velingrad’da Kleptuza yakınındaki kırmızı dar hat lokomotifi",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivştitsa",
        see: "Oslekov Evi’nin resimli cephesindeki üç ahşap sütunu sayın. Arnavut kaldırımlı sokaklardan, 1876 Nisan Ayaklanması’nın ilk kurşununun atıldığı Kalaçev Köprüsü’ne yürüyün.",
        travel: "Karlovo ve 6. yol üzerinden (606 sapak, ~2 saat) araba sürmek dar dağ yollarından ve trenden daha rahattır — Koprivştitsa garı kasabadan ~9–10 km uzaktadır ve servis seyrektir. Kasabayı yürüyerek gezin.",
        alt: "Oslekov Evi’nin resimli cephesi ve üç kemeri"
      },
      kazanlak: {
        title: "Kazanlık",
        see: "Özgün UNESCO mezarı koruma amaçlı kapalıdır; Tyulbeto Parkı’ndaki bitişik kopyada kubbedeki araba yarışını görün. Gül Müzesi yıl boyu açıktır, ancak canlı gül hasadı ve damıtma yalnızca mayıs–haziran aylarında yapılır.",
        travel: "Karlovo ve 6. yol doğu üzerinden arabayla ~2 saat (Aralık 2026’da Sever kapanınca Rodopi Otogarı’na taşınan otobüsler de vardır). Tyulbeto’dan batıya yürüyerek Gül Müzesi’ne geçin.",
        alt: "Kazanlık’taki Trak mezarının kopyasının kubbesinde at ve insan figürleri"
      }
    }
  },
  es: {
    nav: "Excursiones",
    title: "Excursiones de un día desde Plovdiv",
    intro: "Cruza los montes Ródope en tren de vía estrecha, recorre una muralla romana o pasa bajo un arco natural de mármol.",
    plan: "Los trenes salen de la estación central de Plovdiv. Antes de salir, comprueba los horarios de ida y vuelta para la fecha de tu viaje.",
    any: "Cualquier transporte",
    train: "Tren",
    trainTaxi: "Tren y taxi",
    bus: "Autobús",
    car: "Coche",
    getting: "Cómo llegar",
    outbound: "Tren de ida",
    returnTrain: "Tren de vuelta",
    busStation: "Estación de autobuses de Ródope",
    combine: "En coche, combina la visita con",
    mapLabel: "Elige un destino en el mapa",
    empty: "Ninguna excursión coincide con ambos filtros. Cambia la duración o el transporte.",
    walk: "A pie desde la estación",
    trips: {
      "asens-fortress": {
        title: "Fortaleza de Asen",
        see: "Sube hasta las ruinas de la parte alta y mira hacia atrás. Desde allí se aprecia cómo la iglesia de dos plantas se asienta en una estrecha cornisa sobre la garganta del río Asenitsa.",
        travel: "Tren a Asenovgrad (~30 min) y taxi hasta la fortaleza (acuerda antes la recogida). Los escalones de piedra son empinados y resbalan con lluvia o hielo; en invierno cierra antes.",
        alt: "La iglesia de piedra de la Santa Madre de Dios de Petrich en un saliente rocoso"
      },
      bachkovo: {
        title: "Monasterio de Bachkovo",
        see: "Busca la procesión pintada en el muro exterior del antiguo refectorio. Compara el monasterio que aparece en el mural con los patios que puedes recorrer hoy.",
        travel: "Unos 40 min en autobús desde la estación Ródope (lado sur de las vías por el paso subterráneo, distinta de Yug). Pide un bus a Smolyan que pare en el desvío (~500 m abajo); los de vuelta se llenan en fin de semana y terminan pronto por la tarde.",
        alt: "Arcos pintados y muros de piedra en un patio del monasterio de Bachkovo",
        pin: "Bachkovo"
      },
      hisarya: {
        title: "Hisarya",
        see: "Las dos mitades de la puerta sur parecían dos camellos frente a frente. Desde allí, sigue la muralla romana hasta las termas y la fuente de Toplitsa.",
        travel: "Busca Hisar en el horario ferroviario. Calcula 1 h y 15 min y comprueba si hay que cambiar de tren en Dolna Mahala. Desde la estación puedes ir a pie hasta la puerta sur.",
        alt: "Arco de ladrillo de la puerta sur romana, conocida como los Camellos"
      },
      "wonderful-bridges": {
        title: "Los Puentes Maravillosos",
        see: "Asómate al gran arco de mármol para ver las coníferas al otro lado. El arroyo que pasa por debajo excavó una cueva. Al derrumbarse parte de la bóveda, quedaron estos puentes naturales.",
        travel: "Calcula ~2 h por trayecto (1.450 m de altitud). Por Asenovgrad hacia Smolyan, desvío tras Hvoyna antes de Chepelare hacia Zabardo. El último tramo estrecho puede exigir neumáticos de invierno o cadenas de nov. a abr., y los senderos bajo los arcos se hielan.",
        alt: "Coníferas enmarcadas por un arco natural de mármol en los Ródope",
        pin: "Puentes Maravillosos"
      },
      karlovo: {
        title: "Karlovo",
        see: "Empieza en el pequeño patio de la casa donde creció el revolucionario Vasil Levski. Cruza el casco antiguo hasta Buhalov Han, una antigua posada que hoy alberga talleres de artesanía.",
        travel: "Tren directo a Karlovo (~1 h 20 min). Desde la estación hay unos 1,5 km (~20 min) a pie hacia el norte por el centro y luego al oeste hasta el Museo Vasil Levski.",
        alt: "El patio a la sombra de Buhalov Han en Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Sube por los escalones de piedra hasta el interior del túmulo de Chetinyova Mogila. A la vuelta, detente en el templo de Horizont para ver las columnas que flanqueaban la entrada.",
        travel: "El coche (~1 h 15 min por la carretera 64, Kaloyanovo e Hisarya) es lo más práctico, ya que los autobuses rurales paran ~4 km antes de Chetinyova Mogila. Comprueba los horarios estacionales antes de salir.",
        alt: "Columnas de piedra del templo de Horizont, cerca de Starosel"
      },
      velingrad: {
        title: "A Velingrad en tren de vía estrecha",
        see: "Fíjate en el poco espacio que le queda a la vía en la garganta del río Chepinska. Bájate en Velingrad-Jug y da un corto paseo hasta el manantial que alimenta los dos lagos del parque Kleptuza.",
        travel: "Tren a Septemvri y transbordo a la vía estrecha (2,5–3,5 h por trayecto según el enlace; deja margen en Septemvri). Hay solo ~5–6 salidas diarias y conviene reservar asiento en los expresos; bájate en Velingrad-Jug.",
        alt: "Una locomotora roja de vía estrecha cerca de Kleptuza, en Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Cuenta las tres columnas de madera de la fachada pintada de la casa Oslekov. Sigue las calles empedradas hasta el puente de Kalachev, donde sonó el primer disparo del Levantamiento de Abril de 1876.",
        travel: "Ir en coche por Karlovo y la carretera 6 (desvío 606, ~2 h) es más cómodo que las carreteras de montaña o el tren: la estación de Koprivshtitsa está a ~9–10 km con pocos enlaces. Recorre el pueblo a pie.",
        alt: "La fachada pintada y los tres arcos de la casa Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "La tumba original de la UNESCO está cerrada para su conservación; en la réplica contigua del parque Tyulbeto mira la carrera de carros en la cúpula. El Museo de la Rosa abre todo el año, pero la cosecha y destilación en vivo son solo en mayo–junio.",
        travel: "Unas dos horas en coche por Karlovo y la carretera 6 hacia el este (también salen autobuses de la estación Ródope tras el cierre de Sever en dic. 2026). Camina al oeste desde Tyulbeto hasta el Museo de la Rosa.",
        alt: "Figuras y caballos pintados bajo la cúpula de la réplica de la tumba de Kazanlak"
      }
    }
  },
  el: {
    nav: "Εκδρομές",
    title: "Ημερήσιες εκδρομές από το Πλόβντιβ",
    intro: "Διασχίστε τη Ροδόπη με τρένο στενής γραμμής, περπατήστε δίπλα σε ρωμαϊκά τείχη ή σταθείτε κάτω από μια φυσική αψίδα από μάρμαρο.",
    plan: "Τα τρένα αναχωρούν από τον κεντρικό σταθμό του Πλόβντιβ. Ελέγξτε τα δρομολόγια μετάβασης και επιστροφής για την ημέρα του ταξιδιού σας.",
    any: "Όλα τα μέσα",
    train: "Τρένο",
    trainTaxi: "Τρένο και ταξί",
    bus: "Λεωφορείο",
    car: "Αυτοκίνητο",
    getting: "Πώς θα φτάσετε",
    outbound: "Τρένο μετάβασης",
    returnTrain: "Τρένο επιστροφής",
    busStation: "Σταθμός λεωφορείων Ροντόπι",
    combine: "Με αυτοκίνητο, συνδυάστε την επίσκεψη με",
    mapLabel: "Επιλέξτε προορισμό στον χάρτη",
    empty: "Δεν βρέθηκε εκδρομή με αυτά τα κριτήρια. Αλλάξτε τη διάρκεια ή το μέσο μεταφοράς.",
    walk: "Με τα πόδια από τον σταθμό",
    trips: {
      "asens-fortress": {
        title: "Φρούριο του Ασέν",
        see: "Ανεβείτε στα ερείπια στην κορυφή και κοιτάξτε πίσω. Από εδώ φαίνεται πώς η διώροφη εκκλησία χωράει σε μια στενή προεξοχή του βράχου πάνω από το φαράγγι του Ασένιτσα.",
        travel: "Τρένο για Ασένοβγκραντ (~30 λεπτά) και ταξί ως το φρούριο (συμφωνήστε πριν για την επιστροφή). Τα πέτρινα σκαλιά είναι απότομα και γλιστρούν σε βροχή ή πάγο· τον χειμώνα το ωράριο είναι συντομότερο.",
        alt: "Η πέτρινη εκκλησία της Παναγίας Πετριτσιώτισσας πάνω στον βράχο"
      },
      bachkovo: {
        title: "Μονή Μπάτσκοβο",
        see: "Αναζητήστε τη λιτανεία που είναι ζωγραφισμένη στον εξωτερικό τοίχο της παλιάς τράπεζας. Συγκρίνετε τη μονή της τοιχογραφίας με τις αυλές που μπορείτε να διασχίσετε σήμερα.",
        travel: "Περίπου 40 λεπτά από τον σταθμό Ροντόπι (νότια των γραμμών μέσω υπόγειας διάβασης, ξεχωριστός από τον σταθμό Γιουγκ). Ρωτήστε για λεωφορείο προς Σμόλιαν που σταματά στη διασταύρωση (~500 μ. χαμηλότερα)· οι επιστροφές γεμίζουν τα Σαββατοκύριακα και σταματούν νωρίς το βράδυ.",
        alt: "Ζωγραφισμένες καμάρες και πέτρινοι τοίχοι σε αυλή της Μονής Μπάτσκοβο",
        pin: "Μπάτσκοβο"
      },
      hisarya: {
        title: "Χισάρια",
        see: "Τα δύο τμήματα της νότιας πύλης έμοιαζαν κάποτε με αντικριστές καμήλες. Από την πύλη ακολουθήστε τα ρωμαϊκά τείχη ως τα λουτρά και την κρήνη Τόπλιτσα.",
        travel: "Αναζητήστε τον σταθμό Hisar στα δρομολόγια. Υπολογίστε περίπου 1 ώρα και 15 λεπτά και δείτε αν χρειάζεται αλλαγή στην Ντόλνα Μαχαλά. Από τον σταθμό περπατήστε μέχρι τη νότια πύλη.",
        alt: "Η πλίνθινη αψίδα της νότιας ρωμαϊκής πύλης, γνωστής ως Καμήλες"
      },
      "wonderful-bridges": {
        title: "Θαυμαστές Γέφυρες",
        see: "Κοιτάξτε μέσα από τη μεγάλη μαρμάρινη αψίδα τα κωνοφόρα στην απέναντι πλαγιά. Το ρέμα έσκαψε μια σπηλιά και όταν κατέρρευσε μέρος της οροφής της έμειναν αυτές οι φυσικές γέφυρες.",
        travel: "Υπολογίστε ~2 ώρες ανά διαδρομή (υψόμετρο 1.450 μ.). Μέσω Ασένοβγκραντ προς Σμόλιαν, στρίψτε μετά τη Χβόινα πριν το Τσεπελάρε προς Ζαμπάρντο. Το στενό ορεινό τμήμα Νοέμ.–Απρ. μπορεί να απαιτεί χειμερινά ελαστικά/αλυσίδες και τα μονοπάτια παγώνουν.",
        alt: "Κωνοφόρα μέσα από μια φυσική μαρμάρινη αψίδα στη Ροδόπη"
      },
      karlovo: {
        title: "Κάρλοβο",
        see: "Ξεκινήστε από τη μικρή αυλή του σπιτιού όπου μεγάλωσε ο επαναστάτης Βασίλ Λέβσκι. Διασχίστε την παλιά συνοικία μέχρι το Μπουχάλοβ Χαν, ένα παλιό χάνι που σήμερα στεγάζει εργαστήρια χειροτεχνίας.",
        travel: "Απευθείας τρένο για Κάρλοβο (~1 ώρα και 20 λεπτά). Από τον σταθμό είναι περίπου 1,5 χλμ. (~20 λεπτά) περπάτημα βόρεια μέσα από το κέντρο και δυτικά προς το Μουσείο Βασίλ Λέβσκι.",
        alt: "Η σκιερή αυλή του Μπουχάλοβ Χαν στο Κάρλοβο"
      },
      starosel: {
        title: "Σταροσέλ",
        see: "Ανεβείτε τα πέτρινα σκαλιά και μπείτε στον τύμβο Τσετίνοβα Μογκίλα. Στην επιστροφή σταματήστε στον ναό Χοριζόντ για να δείτε τους κίονες που πλαισίωναν την είσοδο.",
        travel: "Το αυτοκίνητο (~1 ώρα και 15 λεπτά μέσω δρόμου 64, Καλογιάνοβο και Χισάρια) είναι πρακτικότερο, καθώς το λεωφορείο σταματά ~4 χλμ. πριν την Τσετίνοβα Μογκίλα. Ελέγξτε το εποχικό ωράριο.",
        alt: "Πέτρινοι κίονες στον ναό Χοριζόντ κοντά στο Σταροσέλ"
      },
      velingrad: {
        title: "Με το τρένο στενής γραμμής στο Βέλινγκραντ",
        see: "Παρατηρήστε πώς οι γραμμές στριμώχνονται στο φαράγγι του ποταμού Τσέπινσκα. Κατεβείτε στο Βέλινγκραντ Γιουγκ και περπατήστε λίγο μέχρι την πηγή που τροφοδοτεί τις δύο λίμνες του πάρκου Κλεπτούζα.",
        travel: "Τρένο ως το Σεπτέμβρι και αλλαγή στη στενή γραμμή (2,5–3,5 ώρες ανά διαδρομή ανάλογα με την ανταπόκριση· αφήστε περιθώριο). Υπάρχουν μόνο ~5–6 δρομολόγια τη μέρα και στα εξπρές συμφέρει η κράτηση θέσης· κατεβείτε στο Βέλινγκραντ Γιουγκ.",
        alt: "Κόκκινη μηχανή τρένου στενής γραμμής κοντά στην Κλεπτούζα στο Βέλινγκραντ",
        pin: "Βέλινγκραντ"
      },
      koprivshtitsa: {
        title: "Κοπρίβστιτσα",
        see: "Μετρήστε τις τρεις ξύλινες κολόνες στη ζωγραφισμένη πρόσοψη του σπιτιού του Οσλέκοβ. Ακολουθήστε τα καλντερίμια μέχρι τη γέφυρα Καλάτσεβ, όπου έπεσε ο πρώτος πυροβολισμός της Εξέγερσης του Απριλίου το 1876.",
        travel: "Με αυτοκίνητο μέσω Κάρλοβο και δρόμου 6 (στροφή 606, ~2 ώρες) είναι πιο άνετα από τους στενούς ορεινούς δρόμους ή το τρένο — ο σταθμός της Κοπρίβστιτσα απέχει ~9–10 χλμ. με αραιές συνδέσεις. Εξερευνήστε την πόλη πεζή.",
        alt: "Η ζωγραφισμένη πρόσοψη και οι τρεις καμάρες του σπιτιού του Οσλέκοβ"
      },
      kazanlak: {
        title: "Καζανλάκ",
        see: "Ο αυθεντικός τάφος UNESCO παραμένει κλειστός για προστασία· στο διπλανό αντίγραφο στο πάρκο Τιουλμπέτο δείτε την αρματοδρομία στον θόλο. Το Μουσείο του Ρόδου λειτουργεί όλο τον χρόνο, αλλά η συγκομιδή και η απόσταξη γίνονται μόνο Μάιο–Ιούνιο.",
        travel: "Περίπου δύο ώρες με αυτοκίνητο μέσω Κάρλοβο και δρόμου 6 ανατολικά (υπάρχουν και λεωφορεία από τον σταθμό Ροντόπι μετά το κλείσιμο του Σέβερ τον Δεκ. 2026). Από το Τιουλμπέτο περπατήστε δυτικά ως το Μουσείο του Ρόδου.",
        alt: "Μορφές και άλογα ζωγραφισμένα στον θόλο του αντιγράφου του τάφου του Καζανλάκ"
      }
    }
  },
  ja: {
    nav: "日帰り旅行",
    title: "プロヴディフ発の日帰り旅行",
    intro: "狭軌鉄道でロドピ山脈を抜けたり、古代ローマの城壁をたどったり、天然の大理石のアーチをくぐったり。少し足を延ばしてみませんか。",
    plan: "列車はプロヴディフ中央駅から出発します。出かける前に、旅行当日の往きと帰りの時刻をご確認ください。",
    any: "すべての交通手段",
    train: "列車",
    trainTaxi: "列車とタクシー",
    bus: "バス",
    car: "車",
    getting: "行き方",
    outbound: "行きの列車",
    returnTrain: "帰りの列車",
    busStation: "ロドピ・バスターミナル",
    combine: "車ならこちらにも",
    mapLabel: "地図から行き先を選ぶ",
    empty: "両方の条件に合う行き先がありません。所要時間または交通手段を変更してください。",
    walk: "駅からの徒歩ルート",
    trips: {
      "asens-fortress": {
        title: "アセン要塞",
        see: "上の方にある遺跡まで登り、振り返ってみましょう。アセニツァ川の渓谷に張り出したわずかな岩棚に、2階建ての教会が立っていることがよくわかります。",
        travel: "列車でアセノヴグラトまで約30分、そこからタクシーで要塞へ（帰りの迎えを事前に手配）。石段は急で雨や凍結時は滑りやすく、冬期は開館時間が短くなります。",
        alt: "岩の上に立つ石造りのペトリチ聖母教会"
      },
      bachkovo: {
        title: "バチコヴォ修道院",
        see: "かつての食堂の外壁に描かれた宗教行列を探してみましょう。壁画の中の修道院と、今歩いている中庭を見比べてみてください。",
        travel: "ロドピ・バスターミナル（鉄道線路の南側・地下道経由、ユグとは別）からバスで約40分。修道院分岐（坂下約500m）に停まるスモリャン行きに乗ります。帰りのバスは週末に混み合い、夕方早めに終了します。",
        alt: "バチコヴォ修道院の中庭を囲む彩色されたアーチと石壁",
        pin: "バチコヴォ"
      },
      hisarya: {
        title: "ヒサリャ",
        see: "南門はかつて、左右の部分が向かい合う2頭のラクダのように見えたそうです。門からローマ時代の城壁に沿って、浴場跡とトプリツァの泉へ歩きましょう。",
        travel: "鉄道の時刻表では「Hisar」で検索します。所要時間は約1時間15分。ドルナ・マハラで乗り換えが必要かどうか確認しましょう。駅から南門までは徒歩で行けます。",
        alt: "「ラクダ」の名で親しまれるローマ時代の南門のれんが造りのアーチ"
      },
      "wonderful-bridges": {
        title: "奇岩の橋チュドニテ・モストヴェ",
        see: "大きな大理石のアーチから、向こう側の針葉樹林をのぞいてみましょう。下を流れる小川が岩を削って洞窟をつくり、天井の一部が崩れて天然の橋が残りました。",
        travel: "車で片道約2時間（標高約1,450m）。アセノヴグラト経由でスモリャン方面へ進み、フヴォイナ通過後チェペラレ手前でザバルドへ曲がります。狭い山道のため11〜4月は冬用タイヤやチェーンが必要になることがあり、アーチ下の遊歩道も凍結します。",
        alt: "ロドピ山脈の天然の大理石のアーチ越しに見える針葉樹林",
        pin: "奇岩の橋"
      },
      karlovo: {
        title: "カルロヴォ",
        see: "革命家ヴァシル・レフスキが育った家の小さな中庭から出発。旧市街を抜け、今は手工芸の工房が入るかつての宿屋、ブハロフ・ハンへ向かいましょう。",
        travel: "カルロヴォまで直通列車で約1時間20分。駅からヴァシル・レフスキ博物館までは中心部を通って約1.5km（徒歩約20分）です。",
        alt: "カルロヴォのブハロフ・ハンの木陰の中庭"
      },
      starosel: {
        title: "スタロセル",
        see: "石段を上ってチェティニョヴァ・モギラの墳丘の中へ。帰りはホリゾント神殿に立ち寄り、かつて入口の両側を飾っていた石柱を見てみましょう。",
        travel: "村行きバスはチェティニョヴァ・モギラの約4km手前止まりのため車（国道64号・カロヤノヴォ・ヒサリャ経由で約1時間15分）が現実的です。出発前に季節ごとの開館時間を確認してください。",
        alt: "スタロセル近郊のホリゾント神殿の石柱"
      },
      velingrad: {
        title: "狭軌鉄道でヴェリングラトへ",
        see: "チェピンスカ川の狭い峡谷を縫う線路に注目。ヴェリングラト南駅で降りて少し歩くと、クレプトゥザ公園の2つの湖を潤す泉があります。",
        travel: "列車でセプテムヴリへ行き狭軌鉄道に乗り換えます（接続により片道2.5〜3.5時間、乗換に余裕を確保）。狭軌線は1日5〜6本程度で、急行列車は座席指定が安心です。ヴェリングラト南駅（Velingrad-Jug）下車。",
        alt: "ヴェリングラトのクレプトゥザ付近を走る狭軌鉄道の赤い機関車",
        pin: "ヴェリングラト"
      },
      koprivshtitsa: {
        title: "コプリフシティツァ",
        see: "オスレコフ邸の彩色された正面に並ぶ3本の木の柱を探してみましょう。石畳をたどると、1876年の四月蜂起で最初の銃声が響いたカラチェフ橋に着きます。",
        travel: "カルロヴォと国道6号経由の車（606号線へ分岐、片道約2時間）が狭い山道や列車より快適です。コプリフシティツァ駅は町から約9〜10km離れ送迎も少ないため注意。町歩きで巡れます。",
        alt: "オスレコフ邸の色鮮やかな正面と3つのアーチ"
      },
      kazanlak: {
        title: "カザンラク",
        see: "ユネスコ登録の原本古墳は保存のため非公開で、テュルベト公園の隣接レプリカでドームの戦車競走画を見学します。バラ博物館は通年開館ですが、実際のバラ摘みと蒸留は5〜6月のみです。",
        travel: "カルロヴォと国道6号東経由で車約2時間（2026年12月のセヴェル閉鎖後に移設されたロドピ・バスターミナル発のバスもあります）。テュルベト公園から西へ歩いてバラ博物館へ。",
        alt: "カザンラクの墓のレプリカのドームに描かれた人物と馬"
      }
    }
  },
  zh: {
    nav: "一日游",
    title: "从普罗夫迪夫出发的一日游",
    intro: "坐窄轨火车穿越罗多彼山脉，沿着古罗马城墙散步，或是到天然的大理石拱桥下仰望山林。",
    plan: "列车从普罗夫迪夫中央火车站出发。出行前请查好当天的往返班次。",
    any: "全部交通方式",
    train: "火车",
    trainTaxi: "火车和出租车",
    bus: "长途巴士",
    car: "自驾",
    getting: "怎么去",
    outbound: "去程列车",
    returnTrain: "返程列车",
    busStation: "罗多彼汽车站",
    combine: "自驾还可以顺路去",
    mapLabel: "在地图上选择目的地",
    empty: "没有同时符合这两个条件的行程。请更改游玩时长或交通方式。",
    walk: "从车站步行",
    trips: {
      "asens-fortress": {
        title: "阿森要塞",
        see: "登上高处的遗址，回头看看。站在这里，才看得清那座两层的教堂是如何建在阿塞尼察河峡谷上方狭窄的岩台上的。",
        travel: "乘火车到阿塞诺夫格勒（约30分钟），再打车上山（提前约好返程）。石阶陡峭且雨雪结冰时很滑，冬季开放时间较短。",
        alt: "矗立在岩石上的石砌佩特里奇圣母教堂"
      },
      bachkovo: {
        title: "巴奇科沃修道院",
        see: "在旧食堂外墙上找一找描绘宗教游行的壁画。画中的修道院和你今天走过的庭院有哪些不同？",
        travel: "从罗多彼汽车站（位于铁轨南侧，经车站地下通道前往，与南站不同）乘巴士约40分钟。询问停靠修道院岔路口（下坡约500米）的斯莫梁方向班车；周末返程容易满座且傍晚较早收班。",
        alt: "巴奇科沃修道院庭院四周的彩绘拱廊和石墙",
        pin: "巴奇科沃"
      },
      hisarya: {
        title: "希萨里亚",
        see: "南城门两侧的残墙曾经看起来像两头面对面的骆驼。从这里沿着古罗马城墙走到浴场遗址和托普利察泉。",
        travel: "查火车时刻表时请输入 Hisar。全程约1小时15分钟，出发前请确认是否要在多尔纳马哈拉换车。从车站步行即可到南城门。",
        alt: "有“骆驼”之称的古罗马南城门砖拱"
      },
      "wonderful-bridges": {
        title: "奇妙石桥",
        see: "透过巨大的大理石拱门，可以望见另一侧的针叶林。下方的溪流曾在岩石中冲出洞穴，洞顶部分坍塌后，留下了这几座天然石桥。",
        travel: "自驾单程约2小时（海拔约1450米）。经阿塞诺夫格勒往斯莫梁方向，过赫沃伊纳、在切佩拉雷前转向扎巴尔多。末段山路较窄，11月至4月可能需冬季胎或防滑链，石拱下步道易结冰。",
        alt: "透过罗多彼山脉天然大理石拱桥看到的针叶林"
      },
      karlovo: {
        title: "卡尔洛沃",
        see: "从革命家瓦西尔·列夫斯基童年故居的小院出发，穿过老城区，走到布哈洛夫客栈。这座昔日的客栈如今是手工艺人的工作坊。",
        travel: "乘直达列车到卡尔洛沃约1小时20分钟。从车站穿过市中心向北再向西至瓦西尔·列夫斯基博物馆约1.5公里（步行约20分钟）。",
        alt: "卡尔洛沃布哈洛夫客栈内树荫下的庭院"
      },
      starosel: {
        title: "斯塔罗塞尔",
        see: "沿着石阶走进切蒂尼奥瓦墓丘。回程时到霍里宗特神庙停一停，看看曾经矗立在入口两侧的石柱。",
        travel: "村镇巴士停在切蒂尼奥瓦墓丘前约4公里处，自驾更实用（经64号公路、卡洛亚诺沃和希萨里亚约1小时15分钟）。出发前请确认季节开放时间。",
        alt: "斯塔罗塞尔附近霍里宗特神庙的石柱"
      },
      velingrad: {
        title: "坐窄轨火车去韦林格勒",
        see: "留意铁轨如何穿过狭窄的切平斯卡河峡谷。在韦林格勒南站下车，步行不远就能找到为克莱普图扎公园两座湖泊供水的泉眼。",
        travel: "先乘火车到塞普泰姆弗里换乘窄轨火车（视衔接情况单程需2.5–3.5小时，换乘请留出缓冲）。窄轨线每天仅约5–6班，快车建议提前订座；在韦林格勒南站（Velingrad-Jug）下车。",
        alt: "韦林格勒克莱普图扎附近的红色窄轨机车",
        pin: "韦林格勒"
      },
      koprivshtitsa: {
        title: "科普里夫什蒂察",
        see: "在奥斯莱科夫故居彩绘的外墙前数一数那三根木柱。沿石板路走到卡拉切夫桥，1876年四月起义的第一枪就在这里打响。",
        travel: "经卡尔洛沃和6号公路（转606号公路，单程约2小时）自驾比山间小路或火车更顺畅——科普里夫什蒂察火车站距镇中心约9–10公里且接驳车很少。镇内适合步行游览。",
        alt: "奥斯莱科夫故居的彩绘外墙和三道拱门"
      },
      kazanlak: {
        title: "卡赞勒克",
        see: "列入联合国教科文组织名录的原墓因保护需要不对公众开放，参观位于秋尔贝托公园旁的复制墓并仰望穹顶战车壁画。玫瑰博物馆全年开放，但现场采摘与蒸馏仅在5–6月举行。",
        travel: "经卡尔洛沃和6号公路向东自驾约2小时（2026年12月北站关闭后，前往卡赞勒克的巴士也改由罗多彼汽车站发车）。从秋尔贝托向西步行至玫瑰博物馆。",
        alt: "卡赞勒克古墓复制馆穹顶上绘制的人物和马匹"
      }
    }
  },
  tl: {
    nav: "Mga lakbay-araw",
    title: "Mga lakbay-araw mula sa Plovdiv",
    intro: "Tumawid sa kabundukan ng Rhodope sakay ng tren sa makitid na riles, sundan ang pader ng isang sinaunang lungsod ng Roma, o dumaan sa ilalim ng likas na arko ng marmol.",
    plan: "Sa sentrong estasyon ng Plovdiv umaalis ang mga tren. Bago umalis, tingnan ang mga biyahe papunta at pabalik para sa araw ng lakad mo.",
    any: "Lahat ng sasakyan",
    train: "Tren",
    trainTaxi: "Tren at taxi",
    bus: "Bus",
    car: "Kotse",
    getting: "Paano pumunta",
    outbound: "Tren papunta",
    returnTrain: "Tren pabalik",
    busStation: "Terminal ng bus sa Rodopi",
    combine: "Kung may kotse, isabay ang pagpunta sa",
    mapLabel: "Pumili ng destinasyon sa mapa",
    empty: "Walang biyaheng tugma sa parehong filter. Baguhin ang tagal ng biyahe o ang sasakyan.",
    walk: "Lakad mula sa estasyon",
    trips: {
      "asens-fortress": {
        title: "Kuta ni Asen",
        see: "Umakyat sa mga guho sa itaas at lumingon. Mula rito, makikita kung paano nagkasya ang dalawang palapag na simbahan sa makitid na gilid ng bato sa ibabaw ng bangin ng Asenitsa.",
        travel: "Sumakay ng tren papuntang Asenovgrad (~30 min) at mag-taxi paakyat sa kuta (ipaayos muna ang sundo). Matarik at madulas ang batong hagdan kapag umuulan o may yelo, at mas maikli ang oras sa taglamig.",
        alt: "Ang batong simbahan ng Banal na Ina ng Diyos ng Petrich sa nakausling bato"
      },
      bachkovo: {
        title: "Monasteryo ng Bachkovo",
        see: "Hanapin ang prusisyong ipininta sa panlabas na pader ng dating kainan ng mga monghe. Ihambing ang monasteryo sa larawan sa mga patyong malalakaran mo ngayon.",
        travel: "Mga 40 min sa bus mula sa terminal ng Rodopi (timog ng riles sa underpass, iba sa Yug). Magtanong ng bus pa-Smolyan na hihinto sa likuan (~500 m pababa); napupuno ang bus pabalik sa weekend at maagang natatapos sa gabi.",
        alt: "Mga arkong may pinta at batong pader sa paligid ng isang patyo sa Monasteryo ng Bachkovo",
        pin: "Bachkovo"
      },
      hisarya: {
        title: "Hisarya",
        see: "Dati, parang dalawang kamelyong magkaharap ang dalawang bahagi ng tarangkahan sa timog. Mula rito, sundan ang pader na itinayo ng mga Romano hanggang sa mga paliguan at sa bukal ng Toplitsa.",
        travel: "Hisar ang hanapin sa iskedyul ng tren. Mga 1 oras at 15 minuto ang biyahe. Tingnan kung kailangan mong lumipat ng tren sa Dolna Mahala. Mula sa estasyon, lakarin ang daan papunta sa tarangkahan sa timog.",
        alt: "Arkong ladrilyo ng tarangkahan sa timog na kilala sa tawag na Mga Kamelyo"
      },
      "wonderful-bridges": {
        title: "Mga Kahanga-hangang Tulay",
        see: "Sumilip sa malaking arko ng marmol para makita ang mga puno sa kabilang panig. Inukit ng agos ng sapa ang isang kuweba. Nang gumuho ang bahagi ng bubong nito, ang mga likas na tulay na ito ang naiwan.",
        travel: "Maglaan ng ~2 oras bawat direksiyon (1,450 m ang taas). Dumaan sa Asenovgrad pa-Smolyan at lumiko pagkatapos ng Hvoyna bago ang Chepelare pa-Zabardo. Makitid ang dulo at maaaring kailanganin ng winter tyres/kadena sa Nob–Abr dahil sa yelo.",
        alt: "Mga punong konipero na tanaw sa loob ng likas na arko ng marmol sa Rhodope",
        pin: "Mga tulay"
      },
      karlovo: {
        title: "Karlovo",
        see: "Magsimula sa maliit na patyo ng bahay na kinalakhan ng rebolusyonaryong si Vasil Levski. Lakarin ang lumang bahagi ng bayan hanggang sa Buhalov Han, isang dating tuluyan na ngayon ay pagawaan ng mga likhang-kamay.",
        travel: "Sumakay ng direktang tren pa-Karlovo (~1 oras at 20 min). Mga 1.5 km (~20 min) ang lakad mula sa estasyon pahilaga sa sentro at pakanluran papunta sa Museo ni Vasil Levski.",
        alt: "Ang malilim na patyo ng Buhalov Han sa Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Akyatin ang mga batong baitang papasok sa burol ng Chetinyova Mogila. Sa pagbabalik, dumaan sa templo ng Horizont para makita ang mga haliging dating nasa magkabilang panig ng pasukan.",
        travel: "Mas praktikal ang kotse (~1 oras at 15 min sa kalsada 64, Kaloyanovo at Hisarya) dahil ~4 km bago ang Chetinyova Mogila humihinto ang bus. Tingnan muna ang oras ng pagbubukas ayon sa panahon.",
        alt: "Mga haliging bato sa templo ng Horizont malapit sa Starosel"
      },
      velingrad: {
        title: "Velingrad sakay ng tren sa makitid na riles",
        see: "Pansinin kung paano sumisingit ang riles sa bangin ng ilog Chepinska. Bumaba sa Velingrad-Jug at maglakad nang kaunti papunta sa bukal na pinagmumulan ng tubig ng dalawang lawa sa parke ng Kleptuza.",
        travel: "Sumakay ng tren pa-Septemvri at lumipat sa makitid na riles (2.5–3.5 oras bawat direksiyon depende sa koneksiyon; maglaan ng palugit). Mga 5–6 na biyahe lang bawat araw at magpareserba ng upuan sa express; bumaba sa Velingrad-Jug.",
        alt: "Pulang lokomotiba sa makitid na riles malapit sa Kleptuza sa Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Bilangin ang tatlong haliging kahoy sa pinintahang harapan ng Bahay Oslekov. Sundan ang daang bato hanggang sa Tulay Kalachev, kung saan umalingawngaw ang unang putok ng Pag-aalsa ng Abril noong 1876.",
        travel: "Mas banayad ang kotse sa Karlovo at kalsada 6 (liko sa 606, ~2 oras) kaysa sa makitid na daang bundok o tren — ~9–10 km ang layo ng estasyon sa bayan at bihira ang shuttle. Libutin ang bayan nang naglalakad.",
        alt: "Pinintahang harapan at tatlong arko ng Bahay Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "Sarado ang orihinal na libingang UNESCO para sa pangangalaga; sa katabing replika sa Tyulbeto, tingnan ang karera ng karwahe sa simboryo. Bukas buong taon ang Museo ng Rosas, ngunit Mayo–Hunyo lang ang aktwal na ani at destilasyon.",
        travel: "Mga 2 oras sa kotse sa Karlovo at kalsada 6 pasilangan (may mga bus din mula sa Rodopi na inilipat matapos magsara ang Sever noong Dis. 2026). Maglakad pakanluran mula Tyulbeto hanggang Museo ng Rosas.",
        alt: "Mga tao at kabayong ipininta sa simboryo ng replika ng libingan sa Kazanlak"
      }
    }
  },
  uk: {
    nav: "Екскурсії",
    title: "Подорожі на день із Пловдива",
    intro: "Проїдьте вузькоколійкою крізь Родопи, прогуляйтеся вздовж мурів римського міста або станьте під природною мармуровою аркою.",
    plan: "Поїзди вирушають із центрального вокзалу Пловдива. Перед поїздкою перевірте розклад в обидва боки на обрану дату.",
    any: "Усі види транспорту",
    train: "Поїзд",
    trainTaxi: "Поїзд і таксі",
    bus: "Автобус",
    car: "Автомобіль",
    getting: "Як дістатися",
    outbound: "Поїзд туди",
    returnTrain: "Поїзд назад",
    busStation: "Автостанція Родопи",
    combine: "Автомобілем можна також відвідати",
    mapLabel: "Виберіть місце на карті",
    empty: "Немає поїздок за обома фільтрами. Змініть тривалість або вид транспорту.",
    walk: "Пішки від вокзалу",
    trips: {
      "asens-fortress": {
        title: "Асенова фортеця",
        see: "Підніміться до руїн нагорі й озирніться. Звідси видно, як двоповерхова церква вмістилася на вузькому виступі скелі над ущелиною річки Асениця.",
        travel: "Поїздом до Асеновграда (~30 хв), далі таксі до фортеці (домовтеся про повернення заздалегідь). Кам’яні сходи круті й слизькі в дощ чи ожеледь, а взимку години роботи коротші.",
        alt: "Кам’яна церква Святої Богородиці Петричської на скелястому виступі"
      },
      bachkovo: {
        title: "Бачковський монастир",
        see: "Знайдіть зображення хресної ходи на зовнішній стіні старої трапезної. Порівняйте монастир на розписі з подвір’ями, якими можна пройтися сьогодні.",
        travel: "Близько 40 хв автобусом від автостанції Родопи (південний бік колій через підземний перехід, окремо від «Юг»). Запитайте автобус на Смолян із зупинкою на повороті (~500 м унизу); зворотні рейси на вихідних переповнені й закінчуються рано ввечері.",
        alt: "Розписані арки й кам’яні стіни навколо подвір’я Бачковського монастиря",
        pin: "Бачково"
      },
      hisarya: {
        title: "Хісаря",
        see: "Дві частини південної брами колись нагадували верблюдів, що стоять один навпроти одного. Від брами пройдіть уздовж римських мурів до терм і джерела Топлиця.",
        travel: "У розкладі поїздів шукайте станцію Hisar. Дорога займає близько 1 год 15 хв. Перевірте, чи потрібна пересадка на станції Долна Махала. Від вокзалу до південної брами можна дійти пішки.",
        alt: "Цегляна арка південної римської брами, відомої як Верблюди"
      },
      "wonderful-bridges": {
        title: "Дивовижні мости",
        see: "Погляньте крізь велику мармурову арку на хвойний ліс по той бік. Струмок унизу вимив у скелі печеру. Коли частина її склепіння обвалилася, залишилися ці природні мости.",
        travel: "Закладіть ~2 год в один бік (висота 1450 м). Через Асеновград до Смоляна, після Хвойни перед Чепеларе поворот на Забирдо. Вузький гірський відрізок із лист. по квіт. може потребувати зимових шин або ланцюгів, а стежки під арками обмерзають.",
        alt: "Хвойні дерева в обрамленні природної мармурової арки в Родопах"
      },
      karlovo: {
        title: "Карлово",
        see: "Почніть із маленького подвір’я будинку, де виріс революціонер Васил Левський. Пройдіть старим кварталом до Бухалового хану, колишнього заїзду, в якому тепер працюють ремісничі майстерні.",
        travel: "Прямий поїзд до Карлово (~1 год 20 хв). Від вокзалу до музею Васила Левського — приблизно 1,5 км (~20 хв) пішки на північ через центр і далі на захід.",
        alt: "Затінене подвір’я Бухалового хану в Карлово"
      },
      starosel: {
        title: "Старосел",
        see: "Підніміться кам’яними сходами всередину кургану Четиньова Могила. На зворотному шляху зупиніться біля храму Горизонт, щоб роздивитися колони, які колись обрамляли вхід.",
        travel: "Найзручніше їхати авто (~1 год 15 хв дорогою 64 через Калояново й Хісарю), бо сільський автобус зупиняється за ~4 км до Четиньової Могили. Перед поїздкою перевірте сезонний графік роботи.",
        alt: "Кам’яні колони храму Горизонт біля Старосела"
      },
      velingrad: {
        title: "Вузькоколійкою до Велінграда",
        see: "Придивіться, як колія звивається у вузькій ущелині річки Чепинська. Вийдіть на зупинці Велінград Юг і пройдіть трохи до джерела, що живить два озера парку Клептуза.",
        travel: "Поїздом до Септемврі й пересадка на вузькоколійку (2,5–3,5 год в один бік залежно від стиковки; залиште запас часу). Щодня курсує лише ~5–6 рейсів вузькоколійки, а на швидкі поїзди краще бронювати місця; виходьте на Велінград Юг.",
        alt: "Червоний локомотив вузькоколійки біля парку Клептуза у Велінграді",
        pin: "Велінград"
      },
      koprivshtitsa: {
        title: "Копривштиця",
        see: "Полічіть три дерев’яні колони на розписаному фасаді будинку Ослекова. Бруковані вулички приведуть до Калачевого мосту, де 1876 року пролунав перший постріл Квітневого повстання.",
        travel: "Авто через Карлово й дорогу 6 (поворот на 606, ~2 год) плавніше за гірські дороги й зручніше за поїзд: станція Копривштиця лежить за ~9–10 км від міста з рідкісними маршрутками. Містечком гуляйте пішки.",
        alt: "Розписаний фасад і три арки будинку Ослекова"
      },
      kazanlak: {
        title: "Казанлик",
        see: "Оригінальну гробницю ЮНЕСКО закрито для збереження; у сусідній копії в парку Тюльбето огляньте перегони колісниць на куполі. Музей троянди відкритий цілий рік, а збирання й дистиляція наживо тривають лише у травні–червні.",
        travel: "Близько двох годин авто через Карлово й дорогу 6 на схід (автобуси також курсують з автостанції Родопи після закриття «Север» у грудні 2026 р.). Від Тюльбето йдіть на захід до Музею троянди.",
        alt: "Люди й коні, зображені під куполом копії гробниці в Казанлику"
      }
    }
  },
  ru: {
    nav: "Поездки на день",
    title: "Куда съездить на день из Пловдива",
    intro: "Прокатитесь по узкоколейке через Родопы, пройдите вдоль стен римского города или постойте под природной мраморной аркой.",
    plan: "Поезда отправляются с центрального вокзала Пловдива. Перед поездкой проверьте расписание в обе стороны на выбранную дату.",
    any: "Любой транспорт",
    train: "Поезд",
    trainTaxi: "Поезд и такси",
    bus: "Автобус",
    car: "Автомобиль",
    getting: "Как добраться",
    outbound: "Поезд туда",
    returnTrain: "Поезд обратно",
    busStation: "Автовокзал Родопи",
    combine: "На машине можно также посетить",
    mapLabel: "Выберите место на карте",
    empty: "Нет поездок, подходящих под оба фильтра. Измените длительность или вид транспорта.",
    walk: "Пешком от вокзала",
    trips: {
      "asens-fortress": {
        title: "Асенова крепость",
        see: "Поднимитесь к верхним руинам и оглянитесь. Отсюда хорошо видно, как двухэтажная церковь уместилась на узком уступе скалы над ущельем реки Асеницы.",
        travel: "Поездом до Асеновграда (~30 мин), далее такси до крепости (договоритесь об обратном рейсе заранее). Каменные ступени крутые и скользкие в дождь и гололёд, а зимой часы работы короче.",
        alt: "Каменная церковь Святой Богородицы Петричской на скальном выступе"
      },
      bachkovo: {
        title: "Бачковский монастырь",
        see: "На наружной стене старой трапезной найдите роспись с крестным ходом. Сравните монастырь на ней с дворами, по которым можно пройти сегодня.",
        travel: "Около 40 мин от автовокзала Родопи (южная сторона ж/д путей через подземный переход, отдельно от «Юга»). Спросите автобус на Смолян с остановкой у поворота (~500 м ниже); обратные рейсы по выходным переполнены и заканчиваются рано вечером.",
        alt: "Расписные арки и каменные стены во дворе Бачковского монастыря",
        pin: "Бачково"
      },
      hisarya: {
        title: "Хисаря",
        see: "Когда-то две половины южных ворот напоминали стоящих друг напротив друга верблюдов. От ворот пройдите вдоль римских стен до терм и источника Топлица.",
        travel: "В расписании поездов ищите станцию Hisar. Дорога занимает около 1 ч 15 мин. Уточните, нужна ли пересадка на станции Долна Махала. От вокзала до южных ворот можно дойти пешком.",
        alt: "Кирпичная арка южных римских ворот, известных как Верблюды"
      },
      "wonderful-bridges": {
        title: "Чудные мосты",
        see: "Посмотрите сквозь огромную мраморную арку на хвойный лес по ту сторону. Ручей внизу вымыл в скале пещеру. Когда часть свода обрушилась, остались эти природные мосты.",
        travel: "Закладывайте ~2 ч в одну сторону (высота 1450 м). Через Асеновград на Смолян, после Хвойны перед Чепеларе поворот на Забырдо. Узкий горный участок с нояб. по апр. может требовать зимних шин или цепей, а тропы под арками обледеневают.",
        alt: "Хвойный лес в обрамлении природной мраморной арки в Родопах"
      },
      karlovo: {
        title: "Карлово",
        see: "Начните с маленького двора дома, в котором вырос революционер Васил Левский. Пройдите через старый квартал к Бухалову хану, бывшему постоялому двору, где теперь работают ремесленные мастерские.",
        travel: "Прямой поезд до Карлово (~1 ч 20 мин). От вокзала до музея Васила Левского около 1,5 км (~20 мин) пешком на север через центр и затем на запад.",
        alt: "Тенистый двор Бухалова хана в Карлово"
      },
      starosel: {
        title: "Старосел",
        see: "Поднимитесь по каменным ступеням внутрь кургана Четиньова Могила. На обратном пути остановитесь у храма Горизонт, чтобы рассмотреть колонны, которые когда-то обрамляли вход.",
        travel: "Практичнее ехать на машине (~1 ч 15 мин по дороге 64 через Калояново и Хисарю), так как сельский автобус останавливается в ~4 км от Четиньовой Могилы. Перед поездкой проверьте сезонный режим работы.",
        alt: "Каменные колонны храма Горизонт у Старосела"
      },
      velingrad: {
        title: "По узкоколейке в Велинград",
        see: "Посмотрите, как железная дорога петляет в узком ущелье реки Чепинской. От остановки Велинград Юг совсем недалеко до источника, который питает два озера в парке Клептуза.",
        travel: "Поездом до Септември и пересадка на узкоколейку (2,5–3,5 ч в одну сторону в зависимости от стыковки; оставьте запас времени). В день всего ~5–6 рейсов узкоколейки, а на скорые поезда лучше бронировать места; выходите на Велинград Юг.",
        alt: "Красный локомотив узкоколейки у парка Клептуза в Велинграде",
        pin: "Велинград"
      },
      koprivshtitsa: {
        title: "Копривштица",
        see: "Сосчитайте три деревянные колонны на расписном фасаде дома Ослекова. Мощёные улочки приведут к Калачеву мосту, где в 1876 году прозвучал первый выстрел Апрельского восстания.",
        travel: "На машине через Карлово и дорогу 6 (поворот на 606, ~2 ч) комфортнее, чем по узким горным дорогам или на поезде: станция Копривштица находится в ~9–10 км от города с редкими маршрутками. Город осматривайте пешком.",
        alt: "Расписной фасад и три арки дома Ослекова"
      },
      kazanlak: {
        title: "Казанлык",
        see: "Оригинальная гробница ЮНЕСКО закрыта для сохранения; в соседней копии в парке Тюльбето рассмотрите гонку колесниц под куполом. Музей розы открыт круглый год, но живой сбор роз и дистилляция проходят только в мае–июне.",
        travel: "Около двух часов на машине через Карлово и дорогу 6 на восток (автобусы также отправляются с автовокзала Родопи после закрытия «Севера» в дек. 2026 г.). От Тюльбето идите на запад к Музею розы.",
        alt: "Люди и лошади на росписи купола в копии Казанлыкской гробницы"
      }
    }
  },
  pl: {
    nav: "Wycieczki",
    title: "Jednodniowe wycieczki z Płowdiwu",
    intro: "Przejedź kolejką wąskotorową przez Rodopy, przespaceruj się wzdłuż rzymskich murów miejskich albo stań pod naturalnym łukiem z marmuru.",
    plan: "Pociągi odjeżdżają z dworca głównego w Płowdiwie. Przed wyjazdem sprawdź połączenia w obie strony na wybrany dzień.",
    any: "Dowolny środek transportu",
    train: "Pociąg",
    trainTaxi: "Pociąg i taksówka",
    bus: "Autobus",
    car: "Samochód",
    getting: "Jak dojechać",
    outbound: "Pociąg tam",
    returnTrain: "Pociąg z powrotem",
    busStation: "Dworzec autobusowy Rodopi",
    combine: "Samochodem warto też odwiedzić",
    mapLabel: "Wybierz cel na mapie",
    empty: "Żadna wycieczka nie spełnia obu warunków. Zmień czas trwania lub środek transportu.",
    walk: "Pieszo z dworca",
    trips: {
      "asens-fortress": {
        title: "Twierdza Asena",
        see: "Wejdź na górę do ruin i obejrzyj się za siebie. Stąd dobrze widać, jak dwukondygnacyjna cerkiew mieści się na wąskiej półce skalnej nad wąwozem Asenicy.",
        travel: "Pociągiem do Asenowgradu (~30 min), potem taksówką do twierdzy (umów odbiór wcześniej). Kamienne schody są strome i śliskie podczas deszczu lub mrozu, a zimą godziny otwarcia są krótsze.",
        alt: "Kamienna cerkiew Matki Bożej Petriczkiej na skalnym występie"
      },
      bachkovo: {
        title: "Monastyr Baczkowski",
        see: "Znajdź procesję namalowaną na zewnętrznej ścianie dawnego refektarza. Porównaj klasztor widoczny na malowidle z dziedzińcami, po których można dziś spacerować.",
        travel: "Ok. 40 min autobusem z dworca Rodopi (po południowej stronie torów przez przejście podziemne, osobno od dworca Jug). Zapytaj o autobus na Smolan zatrzymujący się przy zjeździe (~500 m niżej); kursy powrotne w weekendy bywają pełne i kończą się wczesnym wieczorem.",
        alt: "Malowane łuki i kamienne mury wokół dziedzińca Monastyru Baczkowskiego",
        pin: "Baczkowo"
      },
      hisarya: {
        title: "Chisaria",
        see: "Dwie części południowej bramy przypominały niegdyś stojące naprzeciw siebie wielbłądy. Od bramy idź wzdłuż rzymskich murów do term i źródła Toplica.",
        travel: "W rozkładzie jazdy szukaj stacji Hisar. Podróż trwa ok. 1 godz. 15 min. Sprawdź, czy trzeba się przesiąść na stacji Dolna Machala. Z dworca dojdziesz pieszo do południowej bramy.",
        alt: "Ceglany łuk południowej bramy rzymskiej zwanej Wielbłądami"
      },
      "wonderful-bridges": {
        title: "Cudowne Mosty",
        see: "Spójrz przez wielki marmurowy łuk na las iglasty po drugiej stronie. Płynący dołem potok wydrążył jaskinię. Gdy część sklepienia się zawaliła, pozostały te naturalne mosty.",
        travel: "Zaplanuj ~2 godz. w jedną stronę (wysokość 1450 m). Przez Asenowgrad na Smolan, za Chwojną przed Czepełare skręć na Zabyrdo. Wąski górski dojazd w XI–IV może wymagać opon zimowych lub łańcuchów, a ścieżki pod łukami bywają oblodzone.",
        alt: "Las iglasty widziany przez naturalny marmurowy łuk w Rodopach"
      },
      karlovo: {
        title: "Karłowo",
        see: "Zacznij od małego podwórka domu, w którym dorastał rewolucjonista Wasił Lewski. Przejdź przez starą dzielnicę do Buchałow Chanu, dawnego zajazdu, w którym dziś działają pracownie rzemieślników.",
        travel: "Bezpośredni pociąg do Karłowa (~1 godz. 20 min). Z dworca do Muzeum Wasiła Lewskiego jest ok. 1,5 km (~20 min) pieszo na północ przez centrum i dalej na zachód.",
        alt: "Zacienione podwórko Buchałow Chanu w Karłowie"
      },
      starosel: {
        title: "Staroseł",
        see: "Wejdź po kamiennych schodach do wnętrza kurhanu Czetiniowa Mogiła. W drodze powrotnej zatrzymaj się przy świątyni Horizont i obejrzyj kolumny, które niegdyś otaczały wejście.",
        travel: "Najpraktyczniejszy jest samochód (~1 godz. 15 min drogą 64 przez Kałojanowo i Chisarię), bo wiejskie autobusy stają ok. 4 km przed Czetiniową Mogiłą. Przed wyjazdem sprawdź sezonowe godziny otwarcia.",
        alt: "Kamienne kolumny świątyni Horizont w pobliżu Starosełu"
      },
      velingrad: {
        title: "Kolejką wąskotorową do Welingradu",
        see: "Zobacz, jak tory przeciskają się przez wąwóz rzeki Czepinskiej. Wysiądź na przystanku Welingrad Jug. Krótki spacer doprowadzi cię do źródła zasilającego dwa jeziora w parku Kleptuza.",
        travel: "Pociągiem do Septemwri i przesiadka na wąskotorówkę (2,5–3,5 godz. w jedną stronę zależnie od skomunikowania; zostaw zapas czasu). Kursuje tylko ~5–6 pociągów dziennie, a na ekspresy warto mieć miejscówkę; wysiądź w Welingrad Jug.",
        alt: "Czerwona lokomotywa kolejki wąskotorowej koło parku Kleptuza w Welingradzie",
        pin: "Welingrad"
      },
      koprivshtitsa: {
        title: "Kopriwsztica",
        see: "Policz trzy drewniane kolumny na malowanej fasadzie domu Oslekowa. Brukowanymi uliczkami dojdziesz do mostu Kałaczewa, gdzie w 1876 roku padł pierwszy strzał powstania kwietniowego.",
        travel: "Samochód przez Karłowo i drogę 6 (zjazd 606, ~2 godz.) jest wygodniejszy niż kręte drogi górskie lub pociąg — stacja Kopriwsztica leży ~9–10 km od miasta ze skąpymi busami. Miasteczko zwiedź pieszo.",
        alt: "Malowana fasada i trzy łuki domu Oslekowa"
      },
      kazanlak: {
        title: "Kazanłyk",
        see: "Oryginalny grobowiec UNESCO jest zamknięty ze względów konserwatorskich; w sąsiedniej replice w parku Tiulbeto spójrz na wyścig rydwanów na kopule. Muzeum Róży działa cały rok, ale zbiory i destylacja na żywo odbywają się tylko w maju i czerwcu.",
        travel: "Ok. dwóch godzin samochodem przez Karłowo i drogę 6 na wschód (autobusy kursują też z dworca Rodopi po zamknięciu dworca Sever w grudniu 2026 r.). Z Tiulbeto przejdź na zachód do Muzeum Róży.",
        alt: "Postacie i konie namalowane na kopule repliki grobowca w Kazanłyku"
      }
    }
  },
  pt: {
    nav: "Passeios de um dia",
    title: "Passeios de um dia a partir de Plovdiv",
    intro: "Atravesse os montes Ródope num comboio de via estreita, siga a muralha de uma cidade romana ou passe por baixo de um arco natural de mármore.",
    plan: "Os comboios partem da estação central de Plovdiv. Antes de sair, consulte os horários de ida e volta para a data da viagem.",
    any: "Qualquer transporte",
    train: "Comboio",
    trainTaxi: "Comboio e táxi",
    bus: "Autocarro",
    car: "Carro",
    getting: "Como chegar",
    outbound: "Comboio de ida",
    returnTrain: "Comboio de volta",
    busStation: "Terminal rodoviário de Rodopi",
    combine: "De carro, combine a visita com",
    mapLabel: "Escolha um destino no mapa",
    empty: "Nenhum passeio corresponde aos dois filtros. Altere a duração ou o meio de transporte.",
    walk: "A pé desde a estação",
    trips: {
      "asens-fortress": {
        title: "Fortaleza de Asen",
        see: "Suba às ruínas no topo e olhe para trás. Daqui percebe-se como a igreja de dois pisos se encaixa numa estreita plataforma rochosa sobre a garganta do rio Asenitsa.",
        travel: "Apanhe o comboio para Asenovgrad (~30 min) e depois táxi até à fortaleza (combine antes o regresso). Os degraus de pedra são íngremes e escorregadios com chuva ou gelo, e no inverno o horário é mais curto.",
        alt: "A igreja de pedra da Santa Mãe de Deus de Petrich num esporão rochoso"
      },
      bachkovo: {
        title: "Mosteiro de Bachkovo",
        see: "Procure a procissão pintada na parede exterior do antigo refeitório. Compare o mosteiro representado no mural com os pátios que pode percorrer hoje.",
        travel: "Cerca de 40 min de autocarro a partir do terminal Rodopi (lado sul da linha férrea pela passagem inferior, distinto de Yug). Peça um autocarro para Smolyan que pare no desvio (~500 m abaixo); os regressos enchem ao fim de semana e terminam cedo à noite.",
        alt: "Arcos pintados e muros de pedra num pátio do mosteiro de Bachkovo",
        pin: "Bachkovo"
      },
      hisarya: {
        title: "Hisarya",
        see: "As duas metades da porta sul pareciam dois camelos frente a frente. A partir da porta, siga a muralha romana até às termas e à fonte de Toplitsa.",
        travel: "Procure Hisar nos horários dos comboios. Conte com cerca de 1 h e 15 min e confirme se tem de mudar em Dolna Mahala. Da estação pode ir a pé até à porta sul.",
        alt: "Arco de tijolo da porta sul romana, conhecida como os Camelos"
      },
      "wonderful-bridges": {
        title: "As Pontes Maravilhosas",
        see: "Espreite pelo grande arco de mármore para ver as coníferas do outro lado. O ribeiro escavou uma gruta e, quando parte do teto ruiu, ficaram estas pontes naturais.",
        travel: "Conte com ~2 h em cada sentido (1 450 m de altitude). Via Asenovgrad para Smolyan, vire após Hvoyna antes de Chepelare para Zabardo. O ramal estreito de nov. a abr. pode exigir pneus de inverno ou correntes, e os trilhos sob os arcos congelam.",
        alt: "Coníferas vistas através de um arco natural de mármore nos montes Ródope",
        pin: "Pontes Maravilhosas"
      },
      karlovo: {
        title: "Karlovo",
        see: "Comece no pequeno pátio da casa onde cresceu o revolucionário Vasil Levski. Atravesse o bairro antigo até Buhalov Han, uma antiga estalagem que hoje acolhe oficinas de artesanato.",
        travel: "Comboio direto para Karlovo (~1 h 20 min). Da estação até ao Museu Vasil Levski são cerca de 1,5 km (~20 min) a pé para norte pelo centro e depois para oeste.",
        alt: "O pátio à sombra de Buhalov Han em Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Suba os degraus de pedra para entrar no túmulo de Chetinyova Mogila. No regresso, pare no templo de Horizont para ver as colunas que ladeavam a entrada.",
        travel: "O carro (~1 h 15 min pela estrada 64, Kaloyanovo e Hisarya) é o mais prático, já que os autocarros param ~4 km antes de Chetinyova Mogila. Confirme os horários sazonais antes de partir.",
        alt: "Colunas de pedra no templo de Horizont, perto de Starosel"
      },
      velingrad: {
        title: "De comboio de via estreita até Velingrad",
        see: "Veja como a linha férrea se esgueira pela garganta do rio Chepinska. Saia em Velingrad-Jug e caminhe um pouco até à nascente que alimenta os dois lagos do parque Kleptuza.",
        travel: "Comboio até Septemvri e transbordo para a via estreita (2,5–3,5 h por sentido consoante a ligação; deixe margem em Septemvri). Há apenas ~5–6 partidas diárias e convém reservar lugar nos expressos; saia em Velingrad-Jug.",
        alt: "Uma locomotiva vermelha de via estreita perto de Kleptuza, em Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Conte as três colunas de madeira da fachada pintada da Casa Oslekov. Siga pelas ruas empedradas até à ponte de Kalachev, onde se ouviu o primeiro tiro da Revolta de Abril de 1876.",
        travel: "De carro via Karlovo e estrada 6 (desvio 606, ~2 h) é mais suave do que estradas de montanha ou o comboio — a estação de Koprivshtitsa fica a ~9–10 km da vila com ligações raras. Explore a pé.",
        alt: "A fachada pintada e os três arcos da Casa Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "O túmulo original da UNESCO está fechado para preservação; na réplica vizinha no parque Tyulbeto observe a corrida de carros na cúpula. O Museu da Rosa abre todo o ano, mas a apanha e destilação ao vivo decorrem apenas em maio–junho.",
        travel: "Cerca de duas horas de carro via Karlovo e estrada 6 para leste (também há autocarros do terminal Rodopi, transferidos após o encerramento de Sever em dez. 2026). De Tyulbeto caminhe para oeste até ao Museu da Rosa.",
        alt: "Figuras e cavalos pintados na cúpula da réplica do túmulo de Kazanlak"
      }
    }
  }
};
