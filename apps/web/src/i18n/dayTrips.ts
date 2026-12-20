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
        travel: "С влак до Асеновград се стига за около 30 минути. От гарата вземете такси до крепостта и уговорете връщането, преди да се качите по стъпалата.",
        alt: "Каменната църква „Св. Богородица Петричка“ на скалния ръб"
      },
      bachkovo: {
        title: "Бачковски манастир",
        see: "Потърсете изрисуваното литийно шествие върху външната стена на старата трапезария. Сравнете манастира от стенописа с дворовете, през които минавате днес.",
        travel: "Пътуването с автобус е около 40 минути. На автогара „Родопи“ попитайте за автобус към Смолян, който спира на отбивката за манастира. Уточнете спирката и часа за връщане, после тръгнете нагоре покрай сергиите.",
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
        travel: "Предвидете около два часа в посока. Карайте през Асеновград към Смолян. Преди Чепеларе завийте към Забърдо и следвайте табелите за мостовете. Последният участък е тесен.",
        alt: "Иглолистна гора, видяна през мраморния свод на Чудните мостове"
      },
      karlovo: {
        title: "Карлово",
        see: "Започнете от малкия двор на родната къща на Васил Левски. Минете през стария квартал до Бухаловия хан, където днес се помещават занаятчийски работилници.",
        travel: "С директен влак до Карлово се стига за около 1 ч. и 20 мин. От гарата тръгнете на север към центъра, после на запад към музея „Васил Левски“.",
        alt: "Сенчестият двор на Бухаловия хан в Карлово"
      },
      starosel: {
        title: "Старосел",
        see: "Изкачете каменните стъпала към храма в Четиньова могила. На връщане спрете при храм „Хоризонт“, за да видите колоните, които някога са ограждали входа.",
        travel: "До храма предвидете около 1 ч. и 15 мин. с кола. Тръгнете по път 64 към Карлово. При Калояново завийте към Хисаря, после следвайте табелите за Старосел. Главният храм е на около 4 км след селото.",
        alt: "Каменните колони на храм „Хоризонт“ край Старосел"
      },
      velingrad: {
        title: "С теснолинейката до Велинград",
        see: "Проследете как релсите се провират през дефилето на Чепинска река. От спирка Велинград юг е съвсем близо до извора, който захранва двете езера в парк „Клептуза“.",
        travel: "Вземете влак до Септември и се прекачете на теснолинейката. Предвидете поне 2 ч. и 15 мин. в посока. Слезте на Велинград юг, следващата спирка след гара Велинград.",
        alt: "Червен локомотив на теснолинейката край Клептуза във Велинград",
        pin: "Велинград"
      },
      koprivshtitsa: {
        title: "Копривщица",
        see: "Пребройте трите дървени колони пред изписаната фасада на Ослековата къща. По калдъръма стигнете до Калъчевия мост, където през 1876 г. гръмва първата пушка на Априлското въстание.",
        travel: "Карайте до Карлово, после на запад по път 6 към София. Отбийте по път 606 за Копривщица. Предвидете около два часа в посока и разгледайте града пеша.",
        alt: "Изписаната фасада и трите арки на Ослековата къща"
      },
      kazanlak: {
        title: "Казанлък",
        see: "В копието на Тракийската гробница в парк „Тюлбето“ вдигнете поглед към надбягването с колесници на купола. После вижте как се извлича розово масло в Музея на розата в парк „Розариум“.",
        travel: "Предвидете около два часа с кола през Карлово. Поемете на изток по път 6 към Казанлък. От Тюлбето тръгнете пеша на запад през града до Музея на розата.",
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
        travel: "Take the train to Asenovgrad (about 30 min), then a taxi up to the fortress. Arrange the return pickup before you climb the steps.",
        alt: "The stone church of the Holy Mother of God of Petrich on a rocky spur"
      },
      bachkovo: {
        title: "Bachkovo Monastery",
        see: "Find the painted procession on the outside wall of the old refectory. Compare the monastery in the mural with the courtyards you can walk through today.",
        travel: "The bus ride takes about 40 min. At Rodopi bus station ask for a bus towards Smolyan that stops at the monastery turn-off. Confirm the return stop and time, then walk uphill past the stalls.",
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
        travel: "Allow about two hours each way. Drive through Asenovgrad towards Smolyan. Before Chepelare turn towards Zabardo and follow the signs to the bridges. The last stretch is narrow.",
        alt: "Conifers framed by a natural marble arch in the Rhodopes",
        pin: "Wonderful Bridges"
      },
      karlovo: {
        title: "Karlovo",
        see: "Start in the small courtyard of revolutionary Vasil Levski’s childhood home. Walk through the old quarter to Buhalov Han, a former inn that now houses craft workshops.",
        travel: "Take a direct train to Karlovo (about 1 hr 20 min). Walk north from the station towards the centre, then west to the Vasil Levski Museum.",
        alt: "The shaded courtyard of Buhalov Han in Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Follow the stone steps into the mound at Chetinyova Mogila. On the way back, stop at the Horizont temple to see the columns that once framed the entrance.",
        travel: "Allow about 1 hr 15 min by car. Drive north on road 64 towards Karlovo. Turn towards Hisarya at Kaloyanovo, then follow signs to Starosel. The main temple is about 4 km beyond the village.",
        alt: "Stone columns at the Horizont temple near Starosel"
      },
      velingrad: {
        title: "Velingrad by narrow-gauge train",
        see: "Watch the railway squeeze through the Chepinska gorge. Get off at Velingrad-Jug for a short walk to the spring that feeds the two lakes in Kleptuza Park.",
        travel: "Take a train to Septemvri and change to the narrow-gauge line. Allow at least 2 hr 15 min each way. Velingrad-Jug is the stop after Velingrad.",
        alt: "A red narrow-gauge locomotive near Kleptuza in Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Count the three wooden columns on the painted façade of Oslekov House. Follow the cobbles to Kalachev Bridge, where the first shot of the April Uprising was fired in 1876.",
        travel: "Drive north to Karlovo, then west on road 6 towards Sofia. Turn onto road 606 for Koprivshtitsa. Allow about two hours each way and explore on foot.",
        alt: "The painted façade and three arches of Oslekov House"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "In the replica of the Thracian tomb in Tyulbeto Park, look up for the chariot race painted high in the dome. Then visit the Rose Museum in Rosarium Park to see how rose oil is distilled.",
        travel: "Allow about two hours by car via Karlovo. Follow road 6 east to Kazanlak. Start at Tyulbeto and walk west through town to the Rose Museum.",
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
        travel: "Fahren Sie mit dem Zug nach Assenowgrad (etwa 30 Min.), dann mit dem Taxi zur Festung. Vereinbaren Sie die Abholung vor dem Aufstieg.",
        alt: "Die steinerne Muttergotteskirche von Petritsch auf einem Felsvorsprung"
      },
      bachkovo: {
        title: "Kloster Batschkowo",
        see: "Suchen Sie die gemalte Prozession an der Außenwand des alten Speisesaals. Vergleichen Sie das Kloster auf dem Wandbild mit den heutigen Höfen.",
        travel: "Die Busfahrt dauert etwa 40 Min. Fragen Sie am Busbahnhof Rodopi nach einem Bus Richtung Smoljan, der am Abzweig zum Kloster hält. Klären Sie Haltestelle und Uhrzeit der Rückfahrt und gehen Sie an den Verkaufsständen bergauf.",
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
        travel: "Rechnen Sie mit etwa zwei Stunden pro Strecke. Fahren Sie über Assenowgrad Richtung Smoljan. Biegen Sie vor Tschepelare Richtung Zabardo ab und folgen Sie den Schildern zu den Brücken. Das letzte Stück ist schmal.",
        alt: "Nadelbäume im Rahmen eines natürlichen Marmorbogens in den Rhodopen",
        pin: "Wunderbrücken"
      },
      karlovo: {
        title: "Karlowo",
        see: "Beginnen Sie im kleinen Hof des Geburtshauses des Revolutionärs Wassil Lewski. Gehen Sie durch die Altstadt zum einstigen Gasthof Buhalov Han mit seinen Handwerksstätten.",
        travel: "Nehmen Sie den direkten Zug nach Karlowo (etwa 1 Std. 20 Min.). Gehen Sie vom Bahnhof nach Norden Richtung Zentrum, dann nach Westen zum Wassil-Lewski-Museum.",
        alt: "Der schattige Hof des Buhalov Han in Karlowo"
      },
      starosel: {
        title: "Starosel",
        see: "Über Steinstufen gelangen Sie in den Hügel Tschetinjowa Mogila. Besichtigen Sie auf dem Rückweg die Säulen, die einst den Eingang des Tempels Horizont einrahmten.",
        travel: "Planen Sie für die Autofahrt etwa 1 Std. 15 Min. ein. Nehmen Sie die Straße 64 nach Norden Richtung Karlowo. Biegen Sie bei Kalojanowo Richtung Chissarja ab und folgen Sie den Schildern nach Starosel. Der Haupttempel liegt etwa 4 km hinter dem Dorf.",
        alt: "Steinsäulen des Tempels Horizont bei Starosel"
      },
      velingrad: {
        title: "Mit der Schmalspurbahn nach Welingrad",
        see: "Beobachten Sie, wie sich der Zug durch die enge Tschepinska-Schlucht schlängelt. Von Velingrad-Jug führt ein kurzer Spaziergang zur Quelle, die die beiden Seen im Kleptuza-Park speist.",
        travel: "Fahren Sie mit dem Zug nach Septemvri und steigen Sie dort in die Schmalspurbahn um. Planen Sie mindestens 2 Std. 15 Min. pro Strecke ein. Velingrad-Jug ist der Halt nach Velingrad.",
        alt: "Rote Schmalspurlok bei Kleptuza in Welingrad",
        pin: "Welingrad"
      },
      koprivshtitsa: {
        title: "Kopriwschtiza",
        see: "Zählen Sie die drei Holzsäulen vor der bemalten Fassade des Oslekow-Hauses. Über das Kopfsteinpflaster geht es zur Kalatschew-Brücke, wo 1876 der erste Schuss des Aprilaufstands fiel.",
        travel: "Fahren Sie nach Norden bis Karlowo, dann auf der Straße 6 westwärts Richtung Sofia. Biegen Sie auf die 606 nach Kopriwschtiza ab. Rechnen Sie mit etwa zwei Stunden pro Strecke und erkunden Sie den Ort zu Fuß.",
        alt: "Bemalte Fassade und drei Bögen des Oslekow-Hauses"
      },
      kazanlak: {
        title: "Kasanlak",
        see: "Schauen Sie in der Nachbildung des thrakischen Grabmals im Tjulbeto-Park zur Kuppel hinauf. Dort ist ein Wagenrennen gemalt. Im Rosenmuseum im Rosarium-Park erfahren Sie, wie Rosenöl destilliert wird.",
        travel: "Mit dem Auto über Karlowo sind es rund zwei Stunden. Folgen Sie der Straße 6 nach Osten bis Kasanlak. Gehen Sie vom Tjulbeto-Park westwärts durch die Stadt zum Rosenmuseum.",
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
        travel: "Prenez le train pour Asenovgrad (environ 30 min), puis un taxi jusqu’à la forteresse. Fixez le rendez-vous du retour avant de gravir les marches.",
        alt: "L’église en pierre de la Sainte-Mère-de-Dieu de Petrich sur son éperon rocheux"
      },
      bachkovo: {
        title: "Monastère de Batchkovo",
        see: "Cherchez la procession peinte sur le mur extérieur de l’ancien réfectoire. Comparez le monastère de la fresque avec les cours que vous traversez aujourd’hui.",
        travel: "Le trajet en bus dure environ 40 min. À la gare routière Rodopi, demandez quel bus pour Smolyan s’arrête à l’embranchement du monastère. Confirmez l’arrêt et l’heure du retour, puis montez à pied le long des étals.",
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
        travel: "Comptez environ deux heures par trajet. Passez par Asenovgrad en direction de Smolyan. Avant Chepelare, tournez vers Zabardo et suivez les panneaux des ponts. La dernière portion est étroite.",
        alt: "Des conifères encadrés par une arche naturelle en marbre dans les Rhodopes",
        pin: "Ponts merveilleux"
      },
      karlovo: {
        title: "Karlovo",
        see: "Commencez par la petite cour de la maison natale du révolutionnaire Vasil Levski. Traversez le vieux quartier jusqu’à Bouhalov Han, une ancienne auberge qui abrite des ateliers d’artisans.",
        travel: "Prenez un train direct pour Karlovo (environ 1 h 20). De la gare, marchez vers le nord en direction du centre, puis vers l’ouest jusqu’au musée Vasil Levski.",
        alt: "La cour ombragée de Bouhalov Han à Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Gravissez les marches en pierre du tumulus de Chetinyova Mogila. Sur le chemin du retour, arrêtez-vous au temple Horizont pour voir les colonnes qui encadraient jadis l’entrée.",
        travel: "Comptez environ 1 h 15 en voiture. Suivez la route 64 vers le nord en direction de Karlovo. À Kaloyanovo, tournez vers Hisarya, puis suivez les panneaux de Starosel. Le temple principal est à environ 4 km après le village.",
        alt: "Les colonnes en pierre du temple Horizont près de Starosel"
      },
      velingrad: {
        title: "Velingrad en train à voie étroite",
        see: "Regardez la voie se faufiler dans les gorges de la Chepinska. Depuis Velingrad-Jug, quelques minutes à pied suffisent pour rejoindre la source qui alimente les deux lacs du parc Kleptuza.",
        travel: "Prenez le train pour Septemvri et changez pour le train à voie étroite. Comptez au moins 2 h 15 par trajet. Velingrad-Jug est l’arrêt après Velingrad.",
        alt: "Locomotive rouge à voie étroite près de Kleptuza à Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivchtitsa",
        see: "Comptez les trois colonnes en bois de la façade peinte de la maison Oslekov. Suivez les ruelles pavées jusqu’au pont Kalatchev, où fut tiré le premier coup de feu de l’insurrection d’avril 1876.",
        travel: "Roulez vers le nord jusqu’à Karlovo, puis vers l’ouest sur la route 6 en direction de Sofia. Prenez la 606 pour Koprivchtitsa. Comptez environ deux heures par trajet et visitez le village à pied.",
        alt: "La façade peinte et les trois arches de la maison Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "Dans la réplique du tombeau thrace du parc Tyulbeto, levez les yeux vers la course de chars peinte dans la coupole. Découvrez ensuite la distillation de l’huile de rose au musée de la Rose, dans le parc Rosarium.",
        travel: "Comptez deux heures en voiture par Karlovo. Suivez la route 6 vers l’est jusqu’à Kazanlak. Depuis Tyulbeto, traversez la ville à pied vers l’ouest jusqu’au musée de la Rose.",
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
        travel: "Prendi il treno per Asenovgrad (circa 30 min), poi un taxi fino alla fortezza. Concorda dove e quando farti riprendere prima di salire i gradini.",
        alt: "La chiesa in pietra della Santa Madre di Dio di Petrich su uno sperone roccioso"
      },
      bachkovo: {
        title: "Monastero di Bachkovo",
        see: "Cerca la processione dipinta sul muro esterno dell’antico refettorio. Confronta il monastero dell’affresco con i cortili che attraversi oggi.",
        travel: "Il viaggio in autobus dura circa 40 min. All’autostazione Rodopi chiedi quale autobus diretto a Smolyan ferma al bivio per il monastero. Verifica la fermata e l’orario di ritorno, poi sali a piedi tra le bancarelle.",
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
        travel: "Calcola circa due ore a tratta. Passa da Asenovgrad in direzione di Smolyan. Prima di Chepelare svolta verso Zabardo e segui le indicazioni per i ponti. L’ultimo tratto è stretto.",
        alt: "Conifere incorniciate da un arco naturale di marmo nei Rodopi",
        pin: "Ponti Meravigliosi"
      },
      karlovo: {
        title: "Karlovo",
        see: "Parti dal piccolo cortile della casa natale del rivoluzionario Vasil Levski. Attraversa il quartiere antico fino al Buhalov Han, un’ex locanda che oggi ospita botteghe artigiane.",
        travel: "Prendi un treno diretto per Karlovo (circa 1 ora e 20 min). Dalla stazione cammina verso nord in direzione del centro, poi verso ovest fino al museo Vasil Levski.",
        alt: "Il cortile ombreggiato del Buhalov Han a Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Sali i gradini di pietra del tumulo di Chetinyova Mogila. Al ritorno fermati al tempio Horizont per vedere le colonne che un tempo incorniciavano l’ingresso.",
        travel: "Calcola circa 1 ora e 15 min in auto. Prendi la strada 64 verso nord in direzione di Karlovo. A Kaloyanovo svolta verso Hisarya, poi segui i cartelli per Starosel. Il tempio principale si trova circa 4 km oltre il paese.",
        alt: "Colonne di pietra del tempio Horizont vicino a Starosel"
      },
      velingrad: {
        title: "A Velingrad in treno a scartamento ridotto",
        see: "Osserva i binari che si insinuano nella gola del fiume Chepinska. Da Velingrad-Jug una breve passeggiata porta alla sorgente che alimenta i due laghi del parco Kleptuza.",
        travel: "Prendi il treno per Septemvri e cambia per la linea a scartamento ridotto. Calcola almeno 2 ore e 15 min a tratta. Velingrad-Jug è la fermata dopo Velingrad.",
        alt: "Locomotiva rossa a scartamento ridotto vicino a Kleptuza, a Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Conta le tre colonne in legno sulla facciata dipinta della casa Oslekov. Segui le stradine acciottolate fino al ponte Kalachev, dove fu sparato il primo colpo della rivolta dell’aprile 1876.",
        travel: "Guida verso nord fino a Karlovo, poi a ovest sulla strada 6 verso Sofia. Imbocca la 606 per Koprivshtitsa. Calcola circa due ore a tratta e visita il paese a piedi.",
        alt: "La facciata dipinta e i tre archi della casa Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "Nella replica della tomba tracia nel parco Tyulbeto, alza gli occhi verso la corsa delle bighe dipinta sulla cupola. Al Museo della Rosa, nel parco Rosarium, scopri come si distilla l’olio di rosa.",
        travel: "Calcola circa due ore d’auto via Karlovo. Segui la strada 6 verso est fino a Kazanlak. Dal parco Tyulbeto attraversa il centro a piedi verso ovest fino al Museo della Rosa.",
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
        travel: "Asenovgrad’a trenle gidin (yaklaşık 30 dk). İstasyondan kaleye taksiyle çıkın. Merdivenleri tırmanmadan önce dönüş için şoförle saat ve yer belirleyin.",
        alt: "Kayalık bir çıkıntı üzerindeki taş Petriç Meryem Ana Kilisesi"
      },
      bachkovo: {
        title: "Baçkovo Manastırı",
        see: "Eski yemekhanenin dış duvarındaki resimde dini tören alayını bulun. Resimdeki manastırı bugün gezebildiğiniz avlularla karşılaştırın.",
        travel: "Otobüs yolculuğu yaklaşık 40 dakika sürer. Rodopi Otogarı’nda Smolyan yönüne gidip manastır kavşağında duran otobüsü sorun. Dönüş durağını ve saatini öğrenip tezgâhların arasından yokuş yukarı yürüyün.",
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
        travel: "Her yön için yaklaşık iki saat ayırın. Asenovgrad üzerinden Smolyan’a doğru gidin. Çepelare’ye varmadan Zabardo’ya dönüp köprü tabelalarını izleyin. Yolun son bölümü dardır.",
        alt: "Rodoplarda doğal bir mermer kemerin içinden görünen orman"
      },
      karlovo: {
        title: "Karlovo",
        see: "Devrimci Vasil Levski’nin doğduğu evin küçük avlusundan başlayın. Eski mahalleden geçerek bugün el sanatları atölyelerine ev sahipliği yapan Buhalov Han’a yürüyün.",
        travel: "Karlovo’ya doğrudan trenle yaklaşık 1 saat 20 dakikada varabilirsiniz. İstasyondan kuzeye, merkeze doğru yürüyün, ardından batıya dönüp Vasil Levski Müzesi’ne gidin.",
        alt: "Karlovo’daki Buhalov Han’ın gölgeli avlusu"
      },
      starosel: {
        title: "Starosel",
        see: "Taş basamaklardan çıkarak Çetinyova Mogila tümülüsüne girin. Dönüşte Horizont Tapınağı’na uğrayıp bir zamanlar girişi çevreleyen sütunlara bakın.",
        travel: "Arabayla yolculuk yaklaşık 1 saat 15 dakika sürer. 64 numaralı yoldan kuzeye, Karlovo yönüne gidin. Kaloyanovo’da Hisarya’ya dönüp Starosel tabelalarını izleyin. Ana tapınak köyün yaklaşık 4 km ilerisinde.",
        alt: "Starosel yakınındaki Horizont Tapınağı’nın taş sütunları"
      },
      velingrad: {
        title: "Dar hatlı trenle Velingrad",
        see: "Trenin Çepinska Boğazı’ndan kıvrılarak geçişini izleyin. Velingrad-Jug durağından kısa bir yürüyüşle Kleptuza Parkı’ndaki iki gölü besleyen kaynağa varırsınız.",
        travel: "Septemvri’ye trenle gidip dar hatlı trene aktarma yapın. Her yön için en az 2 saat 15 dakika ayırın. Velingrad-Jug, Velingrad’dan sonraki duraktır.",
        alt: "Velingrad’da Kleptuza yakınındaki kırmızı dar hat lokomotifi",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivştitsa",
        see: "Oslekov Evi’nin resimli cephesindeki üç ahşap sütunu sayın. Arnavut kaldırımlı sokaklardan, 1876 Nisan Ayaklanması’nın ilk kurşununun atıldığı Kalaçev Köprüsü’ne yürüyün.",
        travel: "Önce kuzeye, Karlovo’ya gidin. Sonra 6 numaralı yoldan batıya, Sofya yönüne ilerleyip Koprivştitsa için 606’ya dönün. Her yön için yaklaşık iki saat ayırın ve kasabayı yürüyerek gezin.",
        alt: "Oslekov Evi’nin resimli cephesi ve üç kemeri"
      },
      kazanlak: {
        title: "Kazanlık",
        see: "Tyulbeto Parkı’ndaki Trak mezarının kopyasına girin. Kubbeye resmedilen atlı araba yarışını görmek için başınızı kaldırın. Ardından Rozarium Parkı’ndaki Gül Müzesi’nde gül yağının nasıl damıtıldığını keşfedin.",
        travel: "Karlovo üzerinden arabayla yaklaşık iki saat sürer. 6 numaralı yoldan doğuya, Kazanlık’a gidin. Tyulbeto’dan batıya doğru şehir merkezinden geçerek Gül Müzesi’ne yürüyün.",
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
        travel: "Toma el tren a Asenovgrad (unos 30 min) y después un taxi hasta la fortaleza. Acuerda la hora de recogida para la vuelta antes de subir las escaleras.",
        alt: "La iglesia de piedra de la Santa Madre de Dios de Petrich en un saliente rocoso"
      },
      bachkovo: {
        title: "Monasterio de Bachkovo",
        see: "Busca la procesión pintada en el muro exterior del antiguo refectorio. Compara el monasterio que aparece en el mural con los patios que puedes recorrer hoy.",
        travel: "El trayecto en autobús dura unos 40 min. En la estación de autobuses de Ródope, pregunta por un autobús hacia Smolyan que pare en el desvío al monasterio. Confirma la parada y la hora de vuelta y sube a pie entre los puestos.",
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
        travel: "Calcula unas dos horas por trayecto. Pasa por Asenovgrad en dirección a Smolyan. Antes de Chepelare, toma el desvío a Zabardo y sigue las señales hacia los puentes. El último tramo es estrecho.",
        alt: "Coníferas enmarcadas por un arco natural de mármol en los Ródope",
        pin: "Puentes Maravillosos"
      },
      karlovo: {
        title: "Karlovo",
        see: "Empieza en el pequeño patio de la casa donde creció el revolucionario Vasil Levski. Cruza el casco antiguo hasta Buhalov Han, una antigua posada que hoy alberga talleres de artesanía.",
        travel: "Toma un tren directo a Karlovo (alrededor de 1 h y 20 min). Desde la estación, camina hacia el norte en dirección al centro y gira al oeste para llegar al Museo Vasil Levski.",
        alt: "El patio a la sombra de Buhalov Han en Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Sube por los escalones de piedra hasta el interior del túmulo de Chetinyova Mogila. A la vuelta, detente en el templo de Horizont para ver las columnas que flanqueaban la entrada.",
        travel: "Calcula 1 h y 15 min en coche. Toma la carretera 64 hacia el norte en dirección a Karlovo. En Kaloyanovo gira hacia Hisarya y sigue las señales a Starosel. El templo principal está unos 4 km después de pasar el pueblo.",
        alt: "Columnas de piedra del templo de Horizont, cerca de Starosel"
      },
      velingrad: {
        title: "A Velingrad en tren de vía estrecha",
        see: "Fíjate en el poco espacio que le queda a la vía en la garganta del río Chepinska. Bájate en Velingrad-Jug y da un corto paseo hasta el manantial que alimenta los dos lagos del parque Kleptuza.",
        travel: "Ve en tren hasta Septemvri y cambia allí al tren de vía estrecha. Reserva al menos 2 h y 15 min por trayecto. Velingrad-Jug es la parada siguiente a Velingrad.",
        alt: "Una locomotora roja de vía estrecha cerca de Kleptuza, en Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Cuenta las tres columnas de madera de la fachada pintada de la casa Oslekov. Sigue las calles empedradas hasta el puente de Kalachev, donde sonó el primer disparo del Levantamiento de Abril de 1876.",
        travel: "Ve al norte hasta Karlovo y luego al oeste por la carretera 6 en dirección a Sofía. Toma el desvío de la 606 hacia Koprivshtitsa. Calcula unas dos horas por trayecto y recorre el pueblo a pie.",
        alt: "La fachada pintada y los tres arcos de la casa Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "En la réplica de la tumba tracia del parque Tyulbeto, levanta la vista para ver la carrera de carros pintada en lo alto de la cúpula. En el Museo de la Rosa, en el parque Rosarium, descubre cómo se destila el aceite de rosas.",
        travel: "Calcula unas dos horas en coche por Karlovo. Sigue la carretera 6 hacia el este hasta Kazanlak. Empieza en Tyulbeto y cruza la ciudad a pie hacia el oeste hasta el Museo de la Rosa.",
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
        travel: "Πάρτε το τρένο για το Ασένοβγκραντ (περίπου 30 λεπτά) και μετά ταξί μέχρι το φρούριο. Πριν ανεβείτε τα σκαλιά, συνεννοηθείτε με τον οδηγό για την επιστροφή.",
        alt: "Η πέτρινη εκκλησία της Παναγίας Πετριτσιώτισσας πάνω στον βράχο"
      },
      bachkovo: {
        title: "Μονή Μπάτσκοβο",
        see: "Αναζητήστε τη λιτανεία που είναι ζωγραφισμένη στον εξωτερικό τοίχο της παλιάς τράπεζας. Συγκρίνετε τη μονή της τοιχογραφίας με τις αυλές που μπορείτε να διασχίσετε σήμερα.",
        travel: "Η διαδρομή με το λεωφορείο διαρκεί περίπου 40 λεπτά. Στον σταθμό Ροντόπι ρωτήστε ποιο λεωφορείο προς Σμόλιαν σταματά στη διασταύρωση για τη μονή. Επιβεβαιώστε τη στάση και την ώρα επιστροφής και ανηφορίστε με τα πόδια ανάμεσα στους πάγκους.",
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
        travel: "Υπολογίστε περίπου δύο ώρες ανά διαδρομή. Περάστε από το Ασένοβγκραντ με κατεύθυνση το Σμόλιαν. Πριν από το Τσεπελάρε στρίψτε προς Ζαμπάρντο και ακολουθήστε τις πινακίδες για τις γέφυρες. Το τελευταίο τμήμα είναι στενό.",
        alt: "Κωνοφόρα μέσα από μια φυσική μαρμάρινη αψίδα στη Ροδόπη"
      },
      karlovo: {
        title: "Κάρλοβο",
        see: "Ξεκινήστε από τη μικρή αυλή του σπιτιού όπου μεγάλωσε ο επαναστάτης Βασίλ Λέβσκι. Διασχίστε την παλιά συνοικία μέχρι το Μπουχάλοβ Χαν, ένα παλιό χάνι που σήμερα στεγάζει εργαστήρια χειροτεχνίας.",
        travel: "Πάρτε απευθείας τρένο για το Κάρλοβο (περίπου 1 ώρα και 20 λεπτά). Από τον σταθμό κινηθείτε βόρεια προς το κέντρο και μετά δυτικά προς το Μουσείο Βασίλ Λέβσκι.",
        alt: "Η σκιερή αυλή του Μπουχάλοβ Χαν στο Κάρλοβο"
      },
      starosel: {
        title: "Σταροσέλ",
        see: "Ανεβείτε τα πέτρινα σκαλιά και μπείτε στον τύμβο Τσετίνοβα Μογκίλα. Στην επιστροφή σταματήστε στον ναό Χοριζόντ για να δείτε τους κίονες που πλαισίωναν την είσοδο.",
        travel: "Υπολογίστε περίπου 1 ώρα και 15 λεπτά με αυτοκίνητο. Πάρτε τον δρόμο 64 βόρεια προς Κάρλοβο. Στο Καλογιάνοβο στρίψτε προς Χισάρια και ακολουθήστε τις πινακίδες για Σταροσέλ. Ο κύριος ναός βρίσκεται περίπου 4 χλμ. μετά το χωριό.",
        alt: "Πέτρινοι κίονες στον ναό Χοριζόντ κοντά στο Σταροσέλ"
      },
      velingrad: {
        title: "Με το τρένο στενής γραμμής στο Βέλινγκραντ",
        see: "Παρατηρήστε πώς οι γραμμές στριμώχνονται στο φαράγγι του ποταμού Τσέπινσκα. Κατεβείτε στο Βέλινγκραντ Γιουγκ και περπατήστε λίγο μέχρι την πηγή που τροφοδοτεί τις δύο λίμνες του πάρκου Κλεπτούζα.",
        travel: "Πάρτε το τρένο μέχρι το Σεπτέμβρι και αλλάξτε εκεί για τη στενή γραμμή. Υπολογίστε τουλάχιστον 2 ώρες και 15 λεπτά ανά διαδρομή. Το Βέλινγκραντ Γιουγκ είναι η στάση μετά το Βέλινγκραντ.",
        alt: "Κόκκινη μηχανή τρένου στενής γραμμής κοντά στην Κλεπτούζα στο Βέλινγκραντ",
        pin: "Βέλινγκραντ"
      },
      koprivshtitsa: {
        title: "Κοπρίβστιτσα",
        see: "Μετρήστε τις τρεις ξύλινες κολόνες στη ζωγραφισμένη πρόσοψη του σπιτιού του Οσλέκοβ. Ακολουθήστε τα καλντερίμια μέχρι τη γέφυρα Καλάτσεβ, όπου έπεσε ο πρώτος πυροβολισμός της Εξέγερσης του Απριλίου το 1876.",
        travel: "Οδηγήστε βόρεια ως το Κάρλοβο και μετά δυτικά στον δρόμο 6 προς Σόφια. Στρίψτε στον δρόμο 606 για Κοπρίβστιτσα. Υπολογίστε περίπου δύο ώρες ανά διαδρομή και εξερευνήστε την πόλη με τα πόδια.",
        alt: "Η ζωγραφισμένη πρόσοψη και οι τρεις καμάρες του σπιτιού του Οσλέκοβ"
      },
      kazanlak: {
        title: "Καζανλάκ",
        see: "Στο αντίγραφο του θρακικού τάφου στο πάρκο Τιουλμπέτο κοιτάξτε ψηλά στον θόλο για να δείτε την αρματοδρομία. Στη συνέχεια επισκεφθείτε το Μουσείο του Ρόδου στο πάρκο Ροζάριουμ για να μάθετε πώς αποστάζεται το ροδέλαιο.",
        travel: "Υπολογίστε περίπου δύο ώρες με αυτοκίνητο μέσω Κάρλοβο. Ακολουθήστε τον δρόμο 6 ανατολικά ως το Καζανλάκ. Ξεκινήστε από το Τιουλμπέτο και περπατήστε δυτικά μέσα στην πόλη ως το Μουσείο του Ρόδου.",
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
        travel: "列車でアセノヴグラトまで約30分。駅から要塞まではタクシーを利用します。階段を登る前に、帰りの迎えの時間を運転手と決めておきましょう。",
        alt: "岩の上に立つ石造りのペトリチ聖母教会"
      },
      bachkovo: {
        title: "バチコヴォ修道院",
        see: "かつての食堂の外壁に描かれた宗教行列を探してみましょう。壁画の中の修道院と、今歩いている中庭を見比べてみてください。",
        travel: "バスの乗車時間は約40分です。ロドピ・バスターミナルで、修道院への分岐点に停まるスモリャン方面のバスを尋ねます。帰りの乗り場と時刻を確かめてから、露店の並ぶ坂道を歩いて上ります。",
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
        travel: "車で片道約2時間。アセノヴグラトを通ってスモリャン方面へ進み、チェペラレの手前でザバルド方面に曲がります。橋への標識に従ってください。最後は道幅が狭くなります。",
        alt: "ロドピ山脈の天然の大理石のアーチ越しに見える針葉樹林",
        pin: "奇岩の橋"
      },
      karlovo: {
        title: "カルロヴォ",
        see: "革命家ヴァシル・レフスキが育った家の小さな中庭から出発。旧市街を抜け、今は手工芸の工房が入るかつての宿屋、ブハロフ・ハンへ向かいましょう。",
        travel: "カルロヴォまで直通列車で約1時間20分。駅から市街中心部に向かって北へ歩き、その後西へ進むとヴァシル・レフスキ博物館です。",
        alt: "カルロヴォのブハロフ・ハンの木陰の中庭"
      },
      starosel: {
        title: "スタロセル",
        see: "石段を上ってチェティニョヴァ・モギラの墳丘の中へ。帰りはホリゾント神殿に立ち寄り、かつて入口の両側を飾っていた石柱を見てみましょう。",
        travel: "車で約1時間15分です。国道64号をカルロヴォ方面へ北上します。カロヤノヴォでヒサリャ方面へ曲がり、スタロセルの標識に従います。主な神殿は村を抜けて約4km先です。",
        alt: "スタロセル近郊のホリゾント神殿の石柱"
      },
      velingrad: {
        title: "狭軌鉄道でヴェリングラトへ",
        see: "チェピンスカ川の狭い峡谷を縫う線路に注目。ヴェリングラト南駅で降りて少し歩くと、クレプトゥザ公園の2つの湖を潤す泉があります。",
        travel: "列車でセプテムヴリへ行き、狭軌鉄道に乗り換えます。片道少なくとも2時間15分はみてください。ヴェリングラト南駅（Velingrad-Jug）はヴェリングラト駅の次です。",
        alt: "ヴェリングラトのクレプトゥザ付近を走る狭軌鉄道の赤い機関車",
        pin: "ヴェリングラト"
      },
      koprivshtitsa: {
        title: "コプリフシティツァ",
        see: "オスレコフ邸の彩色された正面に並ぶ3本の木の柱を探してみましょう。石畳をたどると、1876年の四月蜂起で最初の銃声が響いたカラチェフ橋に着きます。",
        travel: "車でカルロヴォまで北上し、国道6号をソフィア方面へ西に進みます。606号線に曲がってコプリフシティツァへ。片道約2時間で、町は歩いて巡れます。",
        alt: "オスレコフ邸の色鮮やかな正面と3つのアーチ"
      },
      kazanlak: {
        title: "カザンラク",
        see: "テュルベト公園にあるトラキア人の墓のレプリカでは、ドームを見上げて戦車競走の絵を探してみましょう。次はロザリウム公園のバラ博物館で、バラ油を蒸留する方法を見学できます。",
        travel: "車でカルロヴォ経由で約2時間。国道6号を東に進んでカザンラクへ。テュルベト公園から町を西に歩くとバラ博物館に着きます。",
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
        travel: "乘火车到阿塞诺夫格勒，约需30分钟，再打车上山前往要塞。上台阶前，先和司机约好返程接你的时间。",
        alt: "矗立在岩石上的石砌佩特里奇圣母教堂"
      },
      bachkovo: {
        title: "巴奇科沃修道院",
        see: "在旧食堂外墙上找一找描绘宗教游行的壁画。画中的修道院和你今天走过的庭院有哪些不同？",
        travel: "巴士车程约40分钟。在罗多彼汽车站询问哪班开往斯莫梁方向的巴士会在通往修道院的岔路口停车。确认返程的上车地点和时间后，沿着两旁摆满摊位的坡道步行上山。",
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
        travel: "自驾单程约两小时。经阿塞诺夫格勒向斯莫梁方向行驶，在到达切佩拉雷之前转向扎巴尔多，再按石桥指示牌前行。最后一段路较窄。",
        alt: "透过罗多彼山脉天然大理石拱桥看到的针叶林"
      },
      karlovo: {
        title: "卡尔洛沃",
        see: "从革命家瓦西尔·列夫斯基童年故居的小院出发，穿过老城区，走到布哈洛夫客栈。这座昔日的客栈如今是手工艺人的工作坊。",
        travel: "乘直达列车到卡尔洛沃，约需1小时20分钟。从车站向北步行至市中心，再向西走到瓦西尔·列夫斯基博物馆。",
        alt: "卡尔洛沃布哈洛夫客栈内树荫下的庭院"
      },
      starosel: {
        title: "斯塔罗塞尔",
        see: "沿着石阶走进切蒂尼奥瓦墓丘。回程时到霍里宗特神庙停一停，看看曾经矗立在入口两侧的石柱。",
        travel: "自驾约需1小时15分钟。沿64号公路向北往卡尔洛沃方向行驶。在卡洛亚诺沃转向希萨里亚，再按指示牌前往斯塔罗塞尔。穿过村庄后约4公里就到主神庙。",
        alt: "斯塔罗塞尔附近霍里宗特神庙的石柱"
      },
      velingrad: {
        title: "坐窄轨火车去韦林格勒",
        see: "留意铁轨如何穿过狭窄的切平斯卡河峡谷。在韦林格勒南站下车，步行不远就能找到为克莱普图扎公园两座湖泊供水的泉眼。",
        travel: "先乘火车到塞普泰姆弗里，再换乘窄轨火车。单程至少预留2小时15分钟。韦林格勒南站（Velingrad-Jug）是韦林格勒站的下一站。",
        alt: "韦林格勒克莱普图扎附近的红色窄轨机车",
        pin: "韦林格勒"
      },
      koprivshtitsa: {
        title: "科普里夫什蒂察",
        see: "在奥斯莱科夫故居彩绘的外墙前数一数那三根木柱。沿石板路走到卡拉切夫桥，1876年四月起义的第一枪就在这里打响。",
        travel: "向北开到卡尔洛沃，再沿6号公路向西往索非亚方向行驶，转入606号公路前往科普里夫什蒂察。单程约两小时，到了小镇可以步行游览。",
        alt: "奥斯莱科夫故居的彩绘外墙和三道拱门"
      },
      kazanlak: {
        title: "卡赞勒克",
        see: "走进秋尔贝托公园里的色雷斯古墓复制馆，抬头找找穹顶高处的战车竞赛壁画。接着前往罗扎里乌姆公园的玫瑰博物馆，了解玫瑰精油的蒸馏过程。",
        travel: "自驾经卡尔洛沃，沿6号公路向东到卡赞勒克，约需两小时。从秋尔贝托公园出发，向西步行穿过市区即可到达玫瑰博物馆。",
        alt: "卡赞勒克古墓复制馆穹顶上绘制的人物和马匹"
      }
    }
  },
  tl: {
    nav: "Mga day trip",
    title: "Mga day trip mula sa Plovdiv",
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
        travel: "Sumakay ng tren papuntang Asenovgrad (mga 30 minuto), saka mag-taxi paakyat sa kuta. Bago umakyat sa hagdan, kausapin ang drayber kung anong oras ka susunduin pabalik.",
        alt: "Ang batong simbahan ng Banal na Ina ng Diyos ng Petrich sa nakausling bato"
      },
      bachkovo: {
        title: "Monasteryo ng Bachkovo",
        see: "Hanapin ang prusisyong ipininta sa panlabas na pader ng dating kainan ng mga monghe. Ihambing ang monasteryo sa larawan sa mga patyong malalakaran mo ngayon.",
        travel: "Mga 40 minuto ang biyahe sa bus. Sa terminal ng Rodopi, magtanong kung aling bus papuntang Smolyan ang humihinto sa likuan patungo sa monasteryo. Alamin kung saan at kailan sasakay pabalik, saka maglakad paakyat sa mga hanay ng tindahan.",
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
        travel: "Maglaan ng mga dalawang oras bawat direksiyon. Dumaan sa Asenovgrad patungong Smolyan. Bago makarating sa Chepelare, lumiko patungong Zabardo at sundan ang mga karatula papunta sa mga tulay. Makitid ang huling bahagi ng daan.",
        alt: "Mga punong konipero na tanaw sa loob ng likas na arko ng marmol sa Rhodope",
        pin: "Mga tulay"
      },
      karlovo: {
        title: "Karlovo",
        see: "Magsimula sa maliit na patyo ng bahay na kinalakhan ng rebolusyonaryong si Vasil Levski. Lakarin ang lumang bahagi ng bayan hanggang sa Buhalov Han, isang dating tuluyan na ngayon ay pagawaan ng mga likhang-kamay.",
        travel: "Sumakay ng tren na diretsong papuntang Karlovo (mga 1 oras at 20 minuto). Mula sa estasyon, maglakad pahilaga patungo sa sentro, saka pakanluran papunta sa Museo ni Vasil Levski.",
        alt: "Ang malilim na patyo ng Buhalov Han sa Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Akyatin ang mga batong baitang papasok sa burol ng Chetinyova Mogila. Sa pagbabalik, dumaan sa templo ng Horizont para makita ang mga haliging dating nasa magkabilang panig ng pasukan.",
        travel: "Maglaan ng mga 1 oras at 15 minuto sa kotse. Maneho pahilaga sa kalsada 64 papuntang Karlovo. Sa Kaloyanovo, lumiko patungong Hisarya at sundan ang mga karatula papuntang Starosel. Mga 4 na km pa mula sa dulo ng nayon ang pangunahing templo.",
        alt: "Mga haliging bato sa templo ng Horizont malapit sa Starosel"
      },
      velingrad: {
        title: "Velingrad sakay ng tren sa makitid na riles",
        see: "Pansinin kung paano sumisingit ang riles sa bangin ng ilog Chepinska. Bumaba sa Velingrad-Jug at maglakad nang kaunti papunta sa bukal na pinagmumulan ng tubig ng dalawang lawa sa parke ng Kleptuza.",
        travel: "Sumakay ng tren papuntang Septemvri at lumipat sa tren na tumatakbo sa makitid na riles. Maglaan ng hindi bababa sa 2 oras at 15 minuto bawat direksiyon. Ang Velingrad-Jug ang kasunod na hintuan ng Velingrad.",
        alt: "Pulang lokomotiba sa makitid na riles malapit sa Kleptuza sa Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Bilangin ang tatlong haliging kahoy sa pinintahang harapan ng Bahay Oslekov. Sundan ang daang bato hanggang sa Tulay Kalachev, kung saan umalingawngaw ang unang putok ng Pag-aalsa ng Abril noong 1876.",
        travel: "Maneho pahilaga hanggang Karlovo, saka pakanluran sa kalsada 6 patungong Sofia. Lumiko sa kalsada 606 papuntang Koprivshtitsa. Maglaan ng mga dalawang oras bawat direksiyon at maglibot sa bayan nang naglalakad.",
        alt: "Pinintahang harapan at tatlong arko ng Bahay Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "Sa replika ng libingang Thracian sa parke ng Tyulbeto, tumingala para makita ang karera ng mga karwaheng ipininta sa tuktok ng simboryo. Dumaan din sa Museo ng Rosas sa parke ng Rosarium para malaman kung paano kinukuha ang langis ng rosas sa pamamagitan ng destilasyon.",
        travel: "Mga dalawang oras ang biyahe sa kotse kung dadaan sa Karlovo. Sundan ang kalsada 6 pasilangan hanggang Kazanlak. Mula sa Tyulbeto, maglakad pakanluran sa bayan papunta sa Museo ng Rosas.",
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
        travel: "Їдьте поїздом до Асеновграда (близько 30 хв), а звідти візьміть таксі до фортеці. Перш ніж підніматися сходами, домовтеся з водієм, коли вас забрати.",
        alt: "Кам’яна церква Святої Богородиці Петричської на скелястому виступі"
      },
      bachkovo: {
        title: "Бачковський монастир",
        see: "Знайдіть зображення хресної ходи на зовнішній стіні старої трапезної. Порівняйте монастир на розписі з подвір’ями, якими можна пройтися сьогодні.",
        travel: "Дорога автобусом займає близько 40 хв. На автостанції Родопи запитайте, який автобус у напрямку Смоляна зупиняється біля повороту до монастиря. Уточніть місце й час посадки на зворотний рейс, а тоді йдіть угору повз ятки.",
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
        travel: "Закладіть близько двох годин на дорогу в кожен бік. Їдьте через Асеновград у напрямку Смоляна. Перед Чепеларе поверніть на Забирдо й далі рухайтеся за вказівниками до мостів. Остання ділянка дороги вузька.",
        alt: "Хвойні дерева в обрамленні природної мармурової арки в Родопах"
      },
      karlovo: {
        title: "Карлово",
        see: "Почніть із маленького подвір’я будинку, де виріс революціонер Васил Левський. Пройдіть старим кварталом до Бухалового хану, колишнього заїзду, в якому тепер працюють ремісничі майстерні.",
        travel: "Їдьте прямим поїздом до Карлово (близько 1 год 20 хв). Від вокзалу пройдіть на північ у бік центру, а тоді на захід до музею Васила Левського.",
        alt: "Затінене подвір’я Бухалового хану в Карлово"
      },
      starosel: {
        title: "Старосел",
        see: "Підніміться кам’яними сходами всередину кургану Четиньова Могила. На зворотному шляху зупиніться біля храму Горизонт, щоб роздивитися колони, які колись обрамляли вхід.",
        travel: "Автомобілем їхати близько 1 год 15 хв. Їдьте дорогою 64 на північ у бік Карлово. У Калояново поверніть у напрямку Хісарі й далі рухайтеся за вказівниками до Старосела. Головний храм розташований приблизно за 4 км від села, якщо їхати далі.",
        alt: "Кам’яні колони храму Горизонт біля Старосела"
      },
      velingrad: {
        title: "Вузькоколійкою до Велінграда",
        see: "Придивіться, як колія звивається у вузькій ущелині річки Чепинська. Вийдіть на зупинці Велінград Юг і пройдіть трохи до джерела, що живить два озера парку Клептуза.",
        travel: "Доїдьте поїздом до Септемврі й пересядьте на вузькоколійку. Закладіть щонайменше 2 год 15 хв на дорогу в кожен бік. Велінград Юг — наступна зупинка після Велінграда.",
        alt: "Червоний локомотив вузькоколійки біля парку Клептуза у Велінграді",
        pin: "Велінград"
      },
      koprivshtitsa: {
        title: "Копривштиця",
        see: "Полічіть три дерев’яні колони на розписаному фасаді будинку Ослекова. Бруковані вулички приведуть до Калачевого мосту, де 1876 року пролунав перший постріл Квітневого повстання.",
        travel: "Їдьте на північ до Карлово, потім дорогою 6 на захід у бік Софії. Поверніть на дорогу 606 до Копривштиці. Відведіть близько двох годин на дорогу в кожен бік, а містечком прогуляйтеся пішки.",
        alt: "Розписаний фасад і три арки будинку Ослекова"
      },
      kazanlak: {
        title: "Казанлик",
        see: "У копії фракійської гробниці в парку Тюльбето підведіть очі й знайдіть перегони колісниць, зображені вгорі купола. Потім завітайте до Музею троянди в парку Розаріум, щоб дізнатися, як переганяють трояндову олію.",
        travel: "Дорога автомобілем через Карлово займе близько двох годин. Їдьте дорогою 6 на схід до Казанлика. Від парку Тюльбето пройдіть містом на захід до Музею троянди.",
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
        travel: "Доезжайте на поезде до Асеновграда (около 30 мин), а оттуда возьмите такси до крепости. Прежде чем подниматься по ступеням, договоритесь с водителем, когда вас забрать.",
        alt: "Каменная церковь Святой Богородицы Петричской на скальном выступе"
      },
      bachkovo: {
        title: "Бачковский монастырь",
        see: "На наружной стене старой трапезной найдите роспись с крестным ходом. Сравните монастырь на ней с дворами, по которым можно пройти сегодня.",
        travel: "Поездка на автобусе занимает около 40 мин. На автовокзале Родопи спросите, какой автобус в сторону Смоляна останавливается у поворота к монастырю. Уточните место и время отправления обратного автобуса, затем поднимитесь пешком мимо торговых рядов.",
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
        travel: "Отведите около двух часов на дорогу в каждую сторону. Езжайте через Асеновград в сторону Смоляна. Перед Чепеларе поверните на Забырдо и следуйте указателям к мостам. Последний участок дороги узкий.",
        alt: "Хвойный лес в обрамлении природной мраморной арки в Родопах"
      },
      karlovo: {
        title: "Карлово",
        see: "Начните с маленького двора дома, в котором вырос революционер Васил Левский. Пройдите через старый квартал к Бухалову хану, бывшему постоялому двору, где теперь работают ремесленные мастерские.",
        travel: "Сядьте на прямой поезд до Карлово (около 1 ч 20 мин). От вокзала идите на север в сторону центра, а затем на запад к музею Васила Левского.",
        alt: "Тенистый двор Бухалова хана в Карлово"
      },
      starosel: {
        title: "Старосел",
        see: "Поднимитесь по каменным ступеням внутрь кургана Четиньова Могила. На обратном пути остановитесь у храма Горизонт, чтобы рассмотреть колонны, которые когда-то обрамляли вход.",
        travel: "На машине ехать около 1 ч 15 мин. Езжайте по дороге 64 на север в сторону Карлово. В Калояново сверните на Хисарю и следуйте указателям на Старосел. Главный храм находится примерно в 4 км за селом.",
        alt: "Каменные колонны храма Горизонт у Старосела"
      },
      velingrad: {
        title: "По узкоколейке в Велинград",
        see: "Посмотрите, как железная дорога петляет в узком ущелье реки Чепинской. От остановки Велинград Юг совсем недалеко до источника, который питает два озера в парке Клептуза.",
        travel: "Доезжайте на поезде до Септември и там пересядьте на узкоколейку. На дорогу нужно не менее 2 ч 15 мин в каждую сторону. Велинград Юг — следующая остановка после Велинграда.",
        alt: "Красный локомотив узкоколейки у парка Клептуза в Велинграде",
        pin: "Велинград"
      },
      koprivshtitsa: {
        title: "Копривштица",
        see: "Сосчитайте три деревянные колонны на расписном фасаде дома Ослекова. Мощёные улочки приведут к Калачеву мосту, где в 1876 году прозвучал первый выстрел Апрельского восстания.",
        travel: "Езжайте на север до Карлово, затем по дороге 6 на запад в сторону Софии. Сверните на дорогу 606 в сторону Копривштицы. Отведите около двух часов на дорогу в каждую сторону, а по городу прогуляйтесь пешком.",
        alt: "Расписной фасад и три арки дома Ослекова"
      },
      kazanlak: {
        title: "Казанлык",
        see: "В копии фракийской гробницы в парке Тюльбето поднимите голову и найдите гонку колесниц на росписи в верхней части купола. Затем загляните в Музей розы в парке Розариум, чтобы узнать, как перегоняют розовое масло.",
        travel: "Дорога на машине через Карлово занимает около двух часов. Следуйте по дороге 6 на восток до Казанлыка. От парка Тюльбето пройдите через город на запад к Музею розы.",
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
        travel: "Pojedź pociągiem do Asenowgradu (ok. 30 min), a potem taksówką do twierdzy. Zanim wejdziesz na schody, umów się z kierowcą na powrót.",
        alt: "Kamienna cerkiew Matki Bożej Petriczkiej na skalnym występie"
      },
      bachkovo: {
        title: "Monastyr Baczkowski",
        see: "Znajdź procesję namalowaną na zewnętrznej ścianie dawnego refektarza. Porównaj klasztor widoczny na malowidle z dziedzińcami, po których można dziś spacerować.",
        travel: "Podróż autobusem trwa ok. 40 min. Na dworcu Rodopi zapytaj o autobus w stronę Smolanu, który zatrzymuje się przy skręcie do klasztoru. Ustal, skąd i o której odjeżdża autobus powrotny, a potem idź pod górę obok straganów.",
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
        travel: "Zaplanuj ok. dwóch godzin w każdą stronę. Jedź przez Asenowgrad w kierunku Smolanu. Przed Czepełare skręć na Zabyrdo i kieruj się znakami do mostów. Ostatni odcinek drogi jest wąski.",
        alt: "Las iglasty widziany przez naturalny marmurowy łuk w Rodopach"
      },
      karlovo: {
        title: "Karłowo",
        see: "Zacznij od małego podwórka domu, w którym dorastał rewolucjonista Wasił Lewski. Przejdź przez starą dzielnicę do Buchałow Chanu, dawnego zajazdu, w którym dziś działają pracownie rzemieślników.",
        travel: "Pojedź bezpośrednim pociągiem do Karłowa (ok. 1 godz. 20 min). Z dworca idź na północ w stronę centrum, a potem na zachód do Muzeum Wasiła Lewskiego.",
        alt: "Zacienione podwórko Buchałow Chanu w Karłowie"
      },
      starosel: {
        title: "Staroseł",
        see: "Wejdź po kamiennych schodach do wnętrza kurhanu Czetiniowa Mogiła. W drodze powrotnej zatrzymaj się przy świątyni Horizont i obejrzyj kolumny, które niegdyś otaczały wejście.",
        travel: "Dojazd samochodem zajmuje ok. 1 godz. 15 min. Jedź drogą 64 na północ w stronę Karłowa. W Kałojanowie skręć w stronę Chisarii i dalej kieruj się znakami na Staroseł. Główna świątynia leży ok. 4 km za wsią.",
        alt: "Kamienne kolumny świątyni Horizont w pobliżu Starosełu"
      },
      velingrad: {
        title: "Kolejką wąskotorową do Welingradu",
        see: "Zobacz, jak tory przeciskają się przez wąwóz rzeki Czepinskiej. Wysiądź na przystanku Welingrad Jug. Krótki spacer doprowadzi cię do źródła zasilającego dwa jeziora w parku Kleptuza.",
        travel: "Pojedź pociągiem do miasta Septemwri i tam przesiądź się na kolejkę wąskotorową. Zarezerwuj co najmniej 2 godz. 15 min w każdą stronę. Welingrad Jug to następny przystanek po stacji Welingrad.",
        alt: "Czerwona lokomotywa kolejki wąskotorowej koło parku Kleptuza w Welingradzie",
        pin: "Welingrad"
      },
      koprivshtitsa: {
        title: "Kopriwsztica",
        see: "Policz trzy drewniane kolumny na malowanej fasadzie domu Oslekowa. Brukowanymi uliczkami dojdziesz do mostu Kałaczewa, gdzie w 1876 roku padł pierwszy strzał powstania kwietniowego.",
        travel: "Jedź na północ do Karłowa, potem drogą 6 na zachód w stronę Sofii. Skręć w drogę 606 do Kopriwszticy. Zaplanuj ok. dwóch godzin w każdą stronę, a miasteczko zwiedź pieszo.",
        alt: "Malowana fasada i trzy łuki domu Oslekowa"
      },
      kazanlak: {
        title: "Kazanłyk",
        see: "W replice trackiego grobowca w parku Tiulbeto spójrz w górę i znajdź wyścig rydwanów namalowany wysoko na kopule. W Muzeum Róży w parku Rozarium zobaczysz, jak destyluje się olejek różany.",
        travel: "Przejazd samochodem przez Karłowo zajmuje ok. dwóch godzin. Jedź drogą 6 na wschód do Kazanłyku. Zacznij od parku Tiulbeto i przejdź przez miasto na zachód do Muzeum Róży.",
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
        travel: "Apanhe o comboio para Asenovgrad (cerca de 30 min) e depois um táxi até à fortaleza. Antes de subir as escadas, combine com o motorista a hora de regresso.",
        alt: "A igreja de pedra da Santa Mãe de Deus de Petrich num esporão rochoso"
      },
      bachkovo: {
        title: "Mosteiro de Bachkovo",
        see: "Procure a procissão pintada na parede exterior do antigo refeitório. Compare o mosteiro representado no mural com os pátios que pode percorrer hoje.",
        travel: "A viagem de autocarro dura cerca de 40 min. No terminal de Rodopi, pergunte por um autocarro com destino a Smolyan que pare no desvio para o mosteiro. Confirme a paragem e a hora de regresso e suba a pé por entre as bancas.",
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
        travel: "Conte com cerca de duas horas em cada sentido. Passe por Asenovgrad em direção a Smolyan. Antes de Chepelare, vire para Zabardo e siga as indicações para as pontes. O troço final é estreito.",
        alt: "Coníferas vistas através de um arco natural de mármore nos montes Ródope",
        pin: "Pontes Maravilhosas"
      },
      karlovo: {
        title: "Karlovo",
        see: "Comece no pequeno pátio da casa onde cresceu o revolucionário Vasil Levski. Atravesse o bairro antigo até Buhalov Han, uma antiga estalagem que hoje acolhe oficinas de artesanato.",
        travel: "Apanhe um comboio direto para Karlovo (cerca de 1 h e 20 min). Da estação, caminhe para norte em direção ao centro, depois para oeste até ao Museu Vasil Levski.",
        alt: "O pátio à sombra de Buhalov Han em Karlovo"
      },
      starosel: {
        title: "Starosel",
        see: "Suba os degraus de pedra para entrar no túmulo de Chetinyova Mogila. No regresso, pare no templo de Horizont para ver as colunas que ladeavam a entrada.",
        travel: "Conte com cerca de 1 h e 15 min de carro. Siga para norte pela estrada 64 em direção a Karlovo. Em Kaloyanovo vire para Hisarya e siga as indicações para Starosel. O templo principal fica cerca de 4 km depois da aldeia.",
        alt: "Colunas de pedra no templo de Horizont, perto de Starosel"
      },
      velingrad: {
        title: "De comboio de via estreita até Velingrad",
        see: "Veja como a linha férrea se esgueira pela garganta do rio Chepinska. Saia em Velingrad-Jug e caminhe um pouco até à nascente que alimenta os dois lagos do parque Kleptuza.",
        travel: "Vá de comboio até Septemvri e mude para o comboio de via estreita. Reserve pelo menos 2 h e 15 min em cada sentido. Velingrad-Jug é a paragem a seguir a Velingrad.",
        alt: "Uma locomotiva vermelha de via estreita perto de Kleptuza, em Velingrad",
        pin: "Velingrad"
      },
      koprivshtitsa: {
        title: "Koprivshtitsa",
        see: "Conte as três colunas de madeira da fachada pintada da Casa Oslekov. Siga pelas ruas empedradas até à ponte de Kalachev, onde se ouviu o primeiro tiro da Revolta de Abril de 1876.",
        travel: "Siga para norte até Karlovo e depois para oeste pela estrada 6 em direção a Sófia. Vire para a estrada 606 em direção a Koprivshtitsa. Conte com cerca de duas horas em cada sentido e explore a vila a pé.",
        alt: "A fachada pintada e os três arcos da Casa Oslekov"
      },
      kazanlak: {
        title: "Kazanlak",
        see: "Na réplica do túmulo trácio no parque Tyulbeto, olhe para o alto da cúpula e procure a pintura da corrida de carros de cavalos. Visite depois o Museu da Rosa, no parque Rosarium, para descobrir como se destila o óleo de rosas.",
        travel: "Conte com cerca de duas horas de carro via Karlovo. Siga a estrada 6 para leste até Kazanlak. Comece em Tyulbeto e atravesse a cidade a pé para oeste até ao Museu da Rosa.",
        alt: "Figuras e cavalos pintados na cúpula da réplica do túmulo de Kazanlak"
      }
    }
  }
};
