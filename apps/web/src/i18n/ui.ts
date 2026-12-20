import { jaUiTranslations } from "./jaUiTranslations";
import { translatePtUi } from "./ptUiTranslations";
import { zhText } from "./zhUiTranslations";

// Central multilingual string dictionary for Open Plovdiv. `bg` is the source
// of truth for the shape; every other locale is typed against it (`typeof bg`)
// so the locales can never drift out of sync.

export const languages = {
  bg: "Български",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  tr: "Türkçe",
  es: "Español",
  el: "Ελληνικά",
  ja: "日本語",
  zh: "简体中文",
  tl: "Filipino",
  uk: "Українська",
  ru: "Русский",
  pl: "Polski",
  pt: "Português"
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "bg";

const bg = {
  site: {
    name: "Отворен Пловдив",
    short: "ОП",
    tagline:
      "Обществени проекти, публични средства и градски проблеми — представени ясно.",
    skip: "Към съдържанието",
    menu: "Меню",
    close: "Затвори",
    theme: "Светла / тъмна тема",
    langName: "Език",
    langSwitch: "Избор на език"
  },
  nav: {
    home: "Начало",
    history: "История",
    mayors: "Кметове",
    people: "Хора",
    places: "Места",
    stories: "Разкази",
    education: "Образование",
    overview: "Преглед",
    fixMap: "Карта",
    projects: "Проекти",
    community: "Доброволци",
    archive: "Архив",
    sources: "Източници"
  },
  overview: {
    eyebrow: "Графичен преглед",
    title: "Преглед в графики",
    lead:
      "Обобщен поглед върху проследяваните проекти и публичните средства за Пловдив — по статус, категория и година, с източници.",
    asOf: "Данни към юни 2026 г.",
    statProjects: "проследявани проекта",
    statPostponed: "отложени проекта",
    statCapital2025: "капиталова програма 2025",
    statCapital2026: "капиталова програма 2026 (прогнозна)",
    unitProjects: "Брой проследявани проекти",
    unitSharePercent: "Дял от капиталовата програма (%)",
    unitEur: "Суми в евро (€)",
    byStatusTitle: "Проекти по статус",
    byCategoryTitle: "Проекти по категория",
    byYearTitle: "Проекти по бюджетна година",
    sector2025Title: "Капиталова програма 2025 по сектори",
    funding2026Title: "Финансиране на капиталовата програма за 2026 г.",
    capitalTrendTitle: "Капиталова програма по години",
    capitalTrendNote:
      "Капиталова програма по години (в лева). Данните за 2013-2018 г. са от решения на Общинския съвет, а по-новите години са от официални страници и публични публикации. 2026 г. е прогнозна и е преизчислена от около 87 млн. евро по курс 1,95583 лв.",
    totalTrendTitle: "Общ бюджет на Пловдив по години",
    totalTrendNote:
      "Общ годишен бюджет на Община Пловдив (в лева). Архивът включва отчетено изпълнение за 2010 г. и приети бюджети за 2011-2018 г.; стойностите за 2020, 2022 и 2024 г. остават приблизителни/закръглени. Всяка година сочи към публичен източник.",
    historyNote:
      "Числата са от публични източници (бюджети на общината и медийни публикации). Сверявайте с оригиналните документи, преди да цитирате конкретна стойност.",
    year2025: "2025 г.",
    year2026: "2026 г. (прогнозно)",
    sourcesNote: "Всички стойности са с публични източници.",
    viewProjects: "Към проектите"
  },
  footer: {
    blurb:
      "Нестопански проект с обществени данни за Пловдив. Без профили, без коментари, без база данни.",
    explore: "Разглеждане",
    civic: "Граждански данни",
    about: "За проекта",
    privacy: "Поверителност",
    moderation: "Модерация",
    community: "Доброволци",
    methodology: "Методология",
    sources: "Източници",
    note: "Open Plovdiv · обществени данни за Пловдив",
    dataNote: "Данни от публични източници · проверявайте източника и датата за всеки запис.",
    rights: "Обществени данни"
  },
  common: {
    all: "Всички",
    accessed: "достъп",
    source: "Източник",
    loading: "Зареждане…",
    error: "Възникна грешка.",
    backHome: "Към началото",
    noSource: "Няма публичен източник.",
    breadcrumb: "Навигационна пътека",
    zoomIn: "Приближи",
    zoomOut: "Отдалечи"
  },
  home: {
    eyebrow: "Един от най-старите градове в света",
    lead:
      "Пловдив е обитаван без прекъсване повече от 8000 години. Тракийска Евмолпия, Филипопол на Филип II Македонски, римски Тримонциум, османско Филибе — и градът на Съединението.",
    ctaHistory: "Разгледай хронологията",
    ctaMayors: "Кметовете на Пловдив",
    statYearsValue: "8000+",
    statYears: "години история",
    statEras: "епохи",
    statMayors: "кметове",
    statLandmarks: "забележителности",
    featuredTitle: "Моменти от историята",
    civicTitle: "Граждански данни за днешния град",
    civicLead:
      "Освен историята, Open Plovdiv поддържа и обществени данни за съвременния Пловдив — бюджет, проекти, граждански сигнали и доброволци, всяко с публичен източник.",
    ctaMap: "Виж картата на проблемите",
    statsLabel: "Проследявани данни",
    statProjects: "проследявани проекта",
    statReportsValue: "На живо",
    statReports: "модерирани сигнали",
    statCommunity: "доброволчески инициативи",
    exploreTitle: "Откъде да започнете",
    cardMapEyebrow: "Карта",
    cardMapTitle: "Карта на проблемите",
    cardMapText:
      "Вижте публикувани граждански сигнали по категория и статус, с близки публични проекти.",
    cardProjectsEyebrow: "Проекти",
    cardProjectsTitle: "Публични проекти",
    cardProjectsText:
      "Търсене и филтриране на проектни записи с бюджет, статус и източници.",
    cardCommunityEyebrow: "Доброволци",
    cardCommunityTitle: "Граждански инициативи",
    cardCommunityText:
      "Групи и кампании, които организират почиствания, грижа за спирки, паркове и квартали.",
    cardArchiveEyebrow: "Архив",
    cardArchiveTitle: "Кметове и исторически данни",
    cardArchiveText:
      "Пълна вътрешна хронология на кметските мандати, стари финансови записи и градски програми.",
    cardMayorsEyebrow: "Кметове",
    cardMayorsTitle: "Всички кметове на Пловдив",
    cardMayorsText:
      "Подробна хронология от 1878 г. до действащия мандат, с търсене, векове и източници.",
    latestProjects: "Последно обновени проекти",
    latestReports: "Последно добавени сигнали",
    liveReportsTitle: "Реални сигнали след модерация",
    liveReportsText:
      "Картата вече показва само граждански сигнали, които са подадени през формата и одобрени от модератор.",
    viewAll: "Виж всички",
    noticeTitle: "Данни и източници",
    notice:
      "Данните са актуални към юни 2026 г. Бюджетът за 2025 г. е приет, а капиталовата програма за 2026 г. е прогнозна. Всеки запис сочи към публичен източник.",
    noticeSources: "Вижте източниците",
    noticeMethodology: "методологията"
  },
  history: {
    eyebrow: "Хронология на града",
    title: "Историята на Пловдив",
    lead:
      "От праисторическите селища в района през тракийския, римския и османския град до Съединението и днешен Пловдив.",
    timelineTitle: "Хронология",
    timelineLead:
      "Ключови моменти от историята на града, подредени по епохи. Всеки запис сочи към публичен източник.",
    erasTitle: "Епохите на Пловдив",
    erasNav: "Епохи",
    landmarksTitle: "Забележителности",
    landmarksLead:
      "Паметници, които разказват историята на града — от тракийската крепост до възрожденския Стар град.",
    mayorsTitle: "Кметовете на Пловдив",
    mayorsLead:
      "68 мандата от Освобождението до днес — подробна хронология с биографии и публични източници.",
    mayorsCta: "Виж всички кметове",
    sourceNote:
      "Историческите данни са обобщени от публични източници (Уикипедия и официални страници). Сверявайте с първоизточника, преди да цитирате конкретен факт.",
    statYears: "години история",
    statEras: "епохи",
    statLandmarks: "забележителности",
    eraLabels: {
      prehistory: "Праистория",
      thracian: "Тракийска епоха",
      roman: "Римски период",
      medieval: "Средновековие",
      ottoman: "Османски период",
      revival: "Възраждане",
      liberation: "Освобождение и Съединение",
      modern: "Нова история"
    },
    eraBlurbs: {
      prehistory: "Неолитни селища в по-широкия район на Пловдив.",
      thracian: "Тракийската Евмолпия и Филипопол на Филип II Македонски.",
      roman: "Тримонциум — блестящ римски град с театър и стадион.",
      medieval: "Векове на сменящо се владение между България и Византия.",
      ottoman: "Пет века като Филибе — кръстопът на Балканите.",
      revival: "Българското просветно и църковно пробуждане.",
      liberation: "Освобождението, столица на Източна Румелия и Съединението.",
      modern: "Панаирният град и Европейска столица на културата."
    }
  },
  archive: {
    eyebrow: "Исторически архив",
    title: "Кметове, бюджети и градски програми",
    lead:
      "Вътрешен архив на управлението на Пловдив: кметски мандати, исторически финансови записи, културни и социални програми, с видими източници.",
    statMayors: "кметски мандата",
    statFinance: "финансови исторически записи",
    statProgrammes: "програми и събития",
    statDocuments: "първични документа",
    currentMayor: "Действащ кмет",
    financeTitle: "Исторически финансови стойности",
    financeLead:
      "Номинални стойности от исторически източници. Старите левове не са директно сравними със съвременния BGN и са показани като архивни ориентири.",
    programmesTitle: "Какво е организирала общината",
    programmesLead:
      "Подбрани записи за социални, културни и управленски действия, които свързват хората начело на града с реални публични програми.",
    documentsTitle: "Първични документи",
    documentsLead:
      "Начален слой с кратки транскрибирани откъси от общински актове и Държавен вестник. Всеки откъс сочи към пълния публичен документ и свързани записи.",
    transcriptLabel: "Транскрибиран откъс",
    linkedRecords: "Свързани записи",
    documentTypes: {
      municipal_decision: "общинско решение",
      state_gazette_decree: "държавен акт",
      municipal_rule: "общински правилник",
      council_minutes: "протокол",
      period_press: "периодичен печат",
      other: "документ"
    },
    transcriptionTypes: {
      excerpt: "откъс",
      full: "пълен текст",
      diplomatic_excerpt: "дипломатичен откъс"
    },
    mayorsTitle: "Пълна хронология на кметовете",
    mayorsLead:
      "Списъкът е вътрешно копие на официалния архив на Община Пловдив, допълнен с текущия мандат от Административния регистър.",
    amountLabel: "Сума",
    yearLabel: "Година",
    sourceLabel: "Източник",
    noAmount: "без публикувана сума"
  },
  mayors: {
    eyebrow: "Управление на града",
    title: "Всички кметове на Пловдив",
    lead:
      "Пълна хронология на кметските мандати от първия кмет след Освобождението през 1878 г. до действащия кмет през 2026 г.",
    sourceNote:
      "Основата е официалната страница „Кметове на Пловдив“ на Община Пловдив. Действащият мандат е добавен от Административния регистър, защото общинският исторически списък все още спира при мандата 2019-2023.",
    statTerms: "кметски мандата",
    statPeople: "различни личности",
    statYears: "години хронология",
    statCurrent: "действащ кмет",
    search: "Търсене",
    searchPlaceholder: "Име, година или период",
    century: "Век",
    status: "Статус",
    allCenturies: "Всички векове",
    allStatuses: "Всички",
    currentOnly: "Само действащ",
    actingOnly: "Само и.д. кметове",
    reset: "Изчисти филтрите",
    count: (n: number) => `${n} ${plural(n, "мандат", "мандата")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} от ${total} ${plural(total, "мандат", "мандата")}`,
    empty: "Няма мандати с избраните филтри.",
    timelineTitle: "Времева линия на мандатите",
    timelineLead:
      "Мандатите групирани по политическа епоха. Превъртете през периодите, за да проследите как се променя длъжността във времето. Подробният списък отдолу остава филтрируем.",
    detailsTitle: "Подробен списък",
    sourcesTitle: "Проверка на обхвата",
    sourcesText:
      "В локалния архив има всички 65 мандата от официалния общински списък плюс действащия мандат на Костадин Димитров.",
    termNumber: "Мандат",
    years: "Години",
    duration: "Прибл. продължителност",
    source: "Източник / повече информация",
    currentBadge: "Действащ",
    actingBadge: "и.д. кмет",
    officialArchive: "Официален списък",
    currentRegistry: "Административен регистър",
    yearsApprox: (n: number) => `${n} ${plural(n, "година", "години")}`,
    centuryLabel: (century: number) => `${century} век`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Отвори източника",
    profile: "Профил",
    backToAll: "Към всички кметове",
    otherTerms: "Други мандати на същата личност",
    moreInfo: "Повече информация",
    biography: "Биография",
    imageCredit: "Кредит за изображение",
    officialProfile: "Официален източник",
    referenceSource: "Допълнителен източник",
    moreInfoLink: "Повече информация",
    wikipediaArticle: "Статия в Уикипедия",
    wikipediaSearch: "Търсене в Уикипедия",
    birthplaceLabel: "Месторождение",
    educationLabel: "Образование",
    rolesLabel: "Други длъжности",
    profileLinks: "Профил и връзки",
    connectionsTitle: "Връзки между кметовете",
    connectionsLead:
      "Кои кметове са управлявали по няколко пъти и кои са свързани роднински.",
    multiTermTitle: "Многомандатни кметове",
    familyTitle: "Родове и семейства",
    legendSame: "Същият кмет (повторен мандат)",
    legendFamily: "Роднинска връзка",
    legendKilled: "Убит",
    legendCurrent: "Действащ",
    fateHeading: "Съдба",
    fateLabels: {
      killed: "Убит",
      executed: "Екзекутиран",
      assassinated: "Убит при атентат",
      died_in_office: "Починал в длъжност"
    },
    portraitNote: "Историческите портрети са в обществено достояние.",
    portraitAlt: (name: string) => `Портрет на ${name}`,
    birthTitle: "Къде са родени кметовете",
    birthLead:
      "Родните места на проучените кметове, нанесени на картата. Щракнете върху точка, за да видите имената.",
    birthByTown: "Родни места по брой кметове",
    birthStatTowns: "населени места",
    birthStatCountries: "държави",
    birthPopupMayors: "Кметове",
    prevTerm: "Предишен",
    nextTerm: "Следващ"
  },
  projects: {
    eyebrow: "Публични проекти",
    title: "Проекти",
    lead:
      "Търсете по заглавие и филтрирайте по категория, статус и година. Всеки проект има отделна страница.",
    dataNotice:
      "Няма публикуван единен официален списък „завършени през 2025 г.“. Затова проектите са означени само според източника: започнал/очаква финансиране през 2026 г., нов за 2026 г. или отложен с 0 лв. за 2025-2026 г.",
    search: "Търсене",
    searchPlaceholder: "Напр. тротоар, парк, спирка",
    category: "Категория",
    status: "Статус",
    year: "Година",
    reset: "Изчисти филтрите",
    count: (n: number) => `${n} ${plural(n, "проект", "проекта")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} от ${total} ${plural(total, "проект", "проекта")}`,
    empty: "Няма проекти с избраните филтри."
  },
  community: {
    eyebrow: "Гражданско участие",
    title: "Доброволчески инициативи",
    lead:
      "Реални пловдивски групи и кампании, които организират доброволци за почистване, обновяване и грижа за публични места.",
    dataNotice:
      "Записите са открити чрез AI търсене в публични източници или са добавени от администратор. Всяка инициатива трябва да има видими линкове към група, сайт или публикация, за да не изглежда като официален общински проект без източник.",
    search: "Търсене",
    searchPlaceholder: "Напр. спирки, Марица, Лаута",
    category: "Категория",
    status: "Статус",
    organizer: "Организатор",
    links: "Връзки",
    sources: "Източници",
    relatedProjects: "Свързани публични проекти",
    noRelatedProjects: "Няма свързан публичен проект.",
    discovered: "Намерено чрез",
    lastChecked: "Последна проверка",
    viewSource: "Източник",
    contact: "Контакт / група",
    reset: "Изчисти филтрите",
    count: (n: number) => `${n} ${plural(n, "инициатива", "инициативи")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} от ${total} ${plural(total, "инициатива", "инициативи")}`,
    empty: "Няма инициативи с избраните филтри.",
    adminCta: "Админ: добави или провери инициатива",
    seeProblems: "Виж проблеми, с които можеш да помогнеш",
    donate: "Дарете на организацията",
    acceptsDonations: "Приема дарения",
    donationsFilter: "Само приемащи дарения",
    donationDisclaimer: "Open Plovdiv не приема и не обработва дарения. Връзките „Дарете“ водят директно към сайтовете на самите организации."
  },
  project: {
    breadcrumb: "Проекти",
    keyFacts: "Основни данни",
    budget: "Бюджет",
    year: "Година",
    funding: "Финансиране",
    status: "Статус",
    district: "Район",
    location: "Локация",
    notSpecified: "Не е посочен",
    sources: "Източници",
    sourcesNote:
      "Данните за проекта са събрани от публични източници. За официални детайли проверете първоизточника.",
    noteLabel: "Бележка",
    noAmount: "Сумата не е публикувана.",
    approxLocation: "Приблизително местоположение (по район).",
    provisional: "Прогнозни данни",
    relatedBudget: "Свързан бюджетен ред",
    noRelatedBudget: "Няма свързан бюджетен ред.",
    communityInitiatives: "Доброволчески инициативи",
    communityInitiativesText:
      "Граждански групи или кампании, които са свързани с тази зона или тема. Това не е официален статус на проекта.",
    noCommunityInitiatives: "Няма свързана доброволческа инициатива.",
    nearbyReports: "Близки сигнали",
    noNearby: "Няма публикувани сигнали в радиус 1 км.",
    nearbyReportsText:
      "Публичната карта показва само модерирани граждански сигнали. Отворете картата, за да видите текущите публикувани сигнали около този район.",
    timeline: "Хронология",
    noTimeline: "Няма добавена хронология.",
    updated: "Обновено",
    mapLabel: "Карта на проекта"
  },
  fixMap: {
    eyebrow: "Карта на проблемите",
    title: "Карта на градски проблеми",
    lead:
      "Публикувани граждански сигнали без лични данни. Филтрирайте по категория и статус, вижте детайли и близки публични проекти.",
    notice:
      "Картата показва само сигнали, които са подадени през формата и одобрени от модератор. Статусът показва дали записът е проверен, изпратен, в процес или затворен.",
    category: "Категория",
    allCategories: "Всички категории",
    status: "Статус",
    allStatuses: "Всички статуси",
    radius: "Близки проекти",
    radius500: "до 500 м",
    radius1: "до 1 км",
    radius2: "до 2 км",
    visible: "Видими записи",
    selectTitle: "Изберете сигнал",
    selectHint:
      "Кликнете върху маркер, за да видите детайли, статус и близки проекти.",
    emptyTitle: "Все още няма публикувани сигнали",
    emptyText:
      "Подадените сигнали се появяват тук след преглед и одобрение от модератор.",
    noFilterResults: "Няма сигнали с тези филтри",
    legend: "Легенда",
    statusesTitle: "Какво означават статусите",
    officialTitle: "Официално подаване",
    officialText:
      "За реални сигнали използвайте официалните канали на общината или районната администрация. Open Plovdiv приема граждански сигнали, които се преглеждат преди публикуване, но не заменя официалното подаване.",
    officialLink: "Община Пловдив",
    statusLabel: "Статус",
    nearbyProjects: "Близки проекти",
    noNearbyRadius: "Няма проект в избрания радиус.",
    loadErrorTitle: "Данните не се заредиха",
    loadErrorText:
      "Проверете дали публичните JSON файлове са генерирани с make data.",
    reportCta: "Подай сигнал",
    communityBadge: "Граждански сигнал",
    lastUpdated: "Обновено",
    justNow: "току-що",
    liveNote: "Картата се обновява автоматично на всеки 30 секунди.",
    newReports: "Нови сигнали: {count}",
    downloadCommunityData: "Изтегли гражданските сигнали"
  },
  civic: {
    title: "Как можете да помогнете",
    lead:
      "Различните проблеми изискват различни действия. Някои са отговорност на общината, други могат да бъдат подобрени и от граждани и доброволци.",
    trackOfficial: "Изисква официална намеса",
    trackOfficialText:
      "Опасни пътища, осветление, отводняване и инфраструктурни ремонти трябва да се поемат от общината или съответната институция.",
    trackCivic: "Подходящо за гражданско участие",
    trackCivicText:
      "Почистване на отпадъци, малки зелени подобрения, картографиране на пречки за достъпност и документиране могат да се организират от граждани и групи.",
    trackBoth: "Споделена отговорност",
    whatYouCanDo: "Какво можете да направите",
    actReportOfficial: "Подайте сигнал до общината",
    actJoinGroup: "Включете се в гражданска група",
    actAddReport: "Отбележете проблема на картата",
    actDocument: "Помогнете с документиране и снимки",
    actFollow: "Следете развитието",
    groupsTitle: "Групи, които могат да помогнат",
    noGroups: "Все още няма вписана група за тази категория.",
    seeAllGroups: "Вижте всички доброволчески групи"
  },
  sources: {
    eyebrow: "Проверимост",
    title: "Източници на данни",
    lead:
      "Всеки запис на сайта сочи към публичен източник. По-долу са основните използвани източници и за какво служат.",
    colSource: "Източник",
    colUsedFor: "Използва се за",
    colLimits: "Ограничения",
    colAccessed: "Достъп"
  },
  methodology: {
    eyebrow: "Как работи",
    title: "Методология",
    lead:
      "AI търси публични източници, извлича проектни и бюджетни записи и ги проверява срещу схеми, URL адреси, суми и координати преди публикуване. Източниците остават видими, защото AI може да сгреши.",
    collectTitle: "AI търсене",
    collectText:
      "AI намира и сравнява публични източници — бюджета и решенията на Община Пловдив, капиталовата програма и местни медии — и добавя към всеки запис линк към използвания източник.",
    verifyTitle: "AI проверка",
    verifyText:
      "AI извлича и сверява полета, статуси, URL адреси, суми, години, координати и липса на лични данни в сигналите. След това JSON схемите валидират структурата преди билд.",
    aiTitle: "AI",
    aiText:
      "Търсенето, обобщаването и проверката се извършват от AI. Когато източникът не публикува сума, статус или завършване, сайтът трябва да го показва като липсващи или прогнозни данни, а не да го измисля.",
    correctTitle: "Корекции",
    correctText:
      "Корекцията трябва да добави или смени публичен източник, да обнови curated JSON и да мине през автоматична валидация и билд."
  },
  privacy: {
    eyebrow: "Без лични данни",
    title: "Поверителност",
    lead:
      "Първата версия работи без потребителски профили, коментари, гласуване и публично събиране на лични данни.",
    notCollectTitle: "Какво не събираме",
    notCollectText:
      "Няма имена, имейли, телефони, акаунти или точни частни адреси в сигналите.",
    beforeTitle: "Граждански сигнали",
    beforeText:
      "Сигналите събират категория, кратък текст, приблизителна точка на картата и по избор снимки. IP адресите се използват само като временен хеш за ограничаване на честотата и не се съхраняват в явен вид."
  },
  moderation: {
    eyebrow: "Граждански сигнали с преглед",
    title: "Модерация",
    lead:
      "Гражданите могат да подават сигнали за градски проблеми. Всеки сигнал се преглежда от редактор и се публикува само ако е безопасен и от обществен интерес.",
    notice:
      "Модерацията е консервативна: публикуват се проверими градски проблеми без лични данни — не обиди, обвинения или политическа кампания. Снимките се публикуват само след преглед и могат да бъдат скрити."
  },
  notFound: {
    eyebrow: "Грешка 404",
    title: "Страницата не е намерена",
    text: "Връзката може да е остаряла или сгрешена. Върнете се към началото или изберете секция."
  },
  reportForm: {
    eyebrow: "Граждански сигнал",
    title: "Подаване на сигнал",
    lead:
      "Опишете публичен градски проблем и посочете мястото на картата. Сигналът се преглежда от редактор, преди да се появи на картата.",
    notice:
      "Не въвеждайте лични данни — имена, телефони, имейли или точни частни адреси. Снимките се преглеждат ръчно и не се публикуват преди одобрение.",
    category: "Категория",
    titleLabel: "Кратко заглавие",
    titlePlaceholder: "Напр. неравна настилка до спирка",
    description: "Описание",
    descriptionPlaceholder: "Опишете проблема накратко и обективно.",
    photos: "Снимки",
    photoHint:
      "По избор, до 3 снимки, максимум 5 MB всяка. EXIF/GPS данните се премахват и снимките се конвертират преди преглед.",
    location: "Локация",
    locationHint: "Кликнете върху картата, за да отбележите мястото.",
    selected: "Избрана точка",
    noLocation: "Все още не е избрана точка",
    confirmNoPersonal: "Потвърждавам, че сигналът не съдържа лични данни.",
    confirmPublicInterest: "Потвърждавам, че това е въпрос от обществен интерес.",
    submit: "Изпрати сигнала",
    submitting: "Изпращане…",
    successTitle: "Благодарим!",
    successText:
      "Сигналът е получен и ще бъде прегледан преди публикуване. Номер за справка:",
    submitAnother: "Подай нов сигнал",
    backToMap: "Към картата",
    errorGeneric: "Сигналът не можа да бъде изпратен. Опитайте отново.",
    errRateLimited: "Твърде много сигнали за кратко време. Опитайте по-късно.",
    errCategory: "Изберете валидна категория.",
    errTitle: "Заглавието трябва да е между 3 и 120 знака.",
    errDescription: "Описанието трябва да е между 10 и 1000 знака.",
    errPersonalData: "Текстът съдържа нещо, което прилича на лични данни.",
    errLocation: "Изберете точка в рамките на Пловдив.",
    errConfirmation: "Моля, отметнете двете потвърждения.",
    errTooManyPhotos: "Качете най-много 3 снимки.",
    errPhotoLarge: "Всяка снимка трябва да е до 5 MB.",
    errPhotoType: "Позволени са само JPEG, PNG или WebP снимки.",
    errPhotoInvalid: "Снимката не може да бъде обработена."
  },
  admin: {
    title: "Модерация на сигнали",
    lead: "Преглед на граждански сигнали преди публикуване. Достъпът е защитен.",
    tokenLabel: "Администраторски ключ",
    tokenPlaceholder: "Въведете ключ",
    signIn: "Вход",
    signOut: "Изход",
    authError: "Невалиден ключ.",
    refresh: "Опресни",
    pendingTitle: "Чакащи преглед",
    noPending: "Няма чакащи сигнали.",
    publicStatus: "Публичен статус",
    rejectReason: "Причина за отхвърляне (по избор)",
    approve: "Одобри и публикувай",
    reject: "Отхвърли",
    publishedTitle: "Публикувани сигнали",
    noPublished: "Няма публикувани граждански сигнали.",
    saveStatus: "Запази статус",
    editDetails: "Данни за сигнала",
    kind: "Тип запис",
    kindFix: "Градски сигнал",
    kindHistory: "Исторически принос",
    saveDetails: "Запази данни",
    titleBg: "Заглавие (BG)",
    titleEn: "Заглавие (EN, по избор)",
    descriptionBg: "Описание (BG)",
    descriptionEn: "Описание (EN, по избор)",
    category: "Категория",
    latitude: "Ширина",
    longitude: "Дължина",
    addressBg: "Адрес/ориентир (BG, по избор)",
    addressEn: "Адрес/ориентир (EN, по избор)",
    photos: "Снимки",
    hidePhoto: "Скрий снимка",
    hiddenPhoto: "Скрита снимка",
    moderationWarning:
      "Публикувайте снимки само ако не съдържат лица, деца, регистрационни номера, документи, частни интериори или лична информация.",
    submitted: "Подаден",
    loading: "Зареждане…",
    actionError: "Действието не бе успешно."
  },
  adminCommunity: {
    title: "Доброволчески инициативи",
    lead:
      "Добавяне и обновяване на реални граждански групи и доброволчески кампании с публични линкове.",
    tokenLabel: "Администраторски ключ",
    tokenPlaceholder: "Въведете ключ",
    signIn: "Вход",
    signOut: "Изход",
    authError: "Невалиден ключ.",
    refresh: "Опресни",
    discoveryTitle: "AI/онлайн търсене",
    discoveryLead:
      "Потърсете публични страници и публикации. Резултатът само предлага източници; администраторът избира какво да запази.",
    queryLabel: "Търсене",
    queryPlaceholder: "Напр. доброволци почистване спирки Пловдив",
    find: "Намери онлайн",
    sourceUrl: "URL на източник",
    inspectUrl: "Провери URL",
    noCandidates: "Няма намерени резултати.",
    useCandidate: "Използвай като източник",
    formTitle: "Добави или обнови инициатива",
    id: "ID (по избор)",
    titleBg: "Заглавие (BG)",
    titleEn: "Заглавие (EN)",
    summaryBg: "Описание (BG)",
    summaryEn: "Описание (EN, по избор)",
    category: "Категория",
    status: "Статус",
    organizerBg: "Организатор (BG)",
    organizerEn: "Организатор (EN, по избор)",
    organizerType: "Тип организатор",
    website: "Уебсайт",
    facebook: "Facebook",
    donationUrl: "Връзка за дарение (по избор)",
    callToActionBg: "Призив (BG, по избор)",
    callToActionEn: "Призив (EN, по избор)",
    addressBg: "Адрес/район (BG)",
    addressEn: "Адрес/район (EN, по избор)",
    latitude: "Ширина",
    longitude: "Дължина",
    relatedProjects: "Свързани project ID-та (разделени със запетая)",
    tags: "Тагове (разделени със запетая)",
    sourceTitle: "Заглавие на източник",
    sourceUrlLabel: "Линк към източник",
    save: "Запази инициатива",
    saved: "Инициативата е запазена.",
    existingTitle: "Записани инициативи",
    noExisting: "Няма записани инициативи.",
    edit: "Редактирай",
    loading: "Зареждане…",
    actionError: "Действието не бе успешно."
  }
};

function plural(n: number, one: string, many: string): string {
  return n === 1 ? one : many;
}

function polishPlural(n: number, one: string, few: string, many: string): string {
  const absolute = Math.abs(n);
  const lastDigit = absolute % 10;
  const lastTwoDigits = absolute % 100;
  if (absolute === 1) return one;
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return few;
  }
  return many;
}

function eastSlavicPlural(n: number, one: string, few: string, many: string): string {
  const absolute = Math.abs(Math.trunc(n));
  const lastDigit = absolute % 10;
  const lastTwoDigits = absolute % 100;
  if (lastDigit === 1 && lastTwoDigits !== 11) return one;
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
    return few;
  }
  return many;
}

function eastSlavicAfterOf(n: number, genitiveOne: string, genitiveMany: string): string {
  const absolute = Math.abs(Math.trunc(n));
  return absolute % 10 === 1 && absolute % 100 !== 11 ? genitiveOne : genitiveMany;
}

const romanNumerals = [
  "",
  "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
  "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
  "XXI", "XXII"
];

/** Roman numeral for a century, used by locales that write centuries that way. */
function romanNumeral(value: number): string {
  return romanNumerals[value] ?? String(value);
}

const en: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Public projects, public money, public problems — made easier to understand.",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    theme: "Light / dark theme",
    langName: "Language",
    langSwitch: "Choose language"
  },
  nav: {
    home: "Home",
    history: "History",
    mayors: "Mayors",
    people: "People",
    places: "Places",
    stories: "Stories",
    education: "Education",
    overview: "Overview",
    fixMap: "Map",
    projects: "Projects",
    community: "Volunteers",
    archive: "Archive",
    sources: "Sources"
  },
  overview: {
    eyebrow: "Visual overview",
    title: "Overview in charts",
    lead:
      "A summary view of the tracked projects and public money for Plovdiv — by status, category and year, with sources.",
    asOf: "Data as of June 2026",
    statProjects: "tracked projects",
    statPostponed: "postponed projects",
    statCapital2025: "2025 capital programme",
    statCapital2026: "2026 capital programme (provisional)",
    unitProjects: "Number of tracked projects",
    unitSharePercent: "Share of the capital programme (%)",
    unitEur: "Amounts in euro (€)",
    byStatusTitle: "Projects by status",
    byCategoryTitle: "Projects by category",
    byYearTitle: "Projects by budget year",
    sector2025Title: "2025 capital programme by sector",
    funding2026Title: "2026 capital programme funding",
    capitalTrendTitle: "Capital programme by year",
    capitalTrendNote:
      "Capital programme by year (in BGN). The 2013-2018 figures come from Municipal Council decisions; newer years use official pages and public reports. 2026 is provisional and converted from about EUR 87M at 1.95583.",
    totalTrendTitle: "Plovdiv total budget by year",
    totalTrendNote:
      "Plovdiv Municipality's total annual budget (in BGN). The archive includes executed 2010 figures and adopted budgets for 2011-2018; 2020, 2022 and 2024 remain approximate/rounded. Every year links to a public source.",
    historyNote:
      "Figures come from public sources (municipal budgets and media reports). Verify against the original documents before quoting a specific value.",
    year2025: "2025",
    year2026: "2026 (provisional)",
    sourcesNote: "All values have public sources.",
    viewProjects: "Go to projects"
  },
  footer: {
    blurb:
      "A non-profit public-data project for Plovdiv. No accounts, no comments, no database.",
    explore: "Explore",
    civic: "Civic data",
    about: "About",
    privacy: "Privacy",
    moderation: "Moderation",
    community: "Volunteers",
    methodology: "Methodology",
    sources: "Sources",
    note: "Open Plovdiv · public data for Plovdiv",
    dataNote: "Data from public sources · check the source and date for each record.",
    rights: "Public data"
  },
  common: {
    all: "All",
    accessed: "accessed",
    source: "Source",
    loading: "Loading…",
    error: "Something went wrong.",
    backHome: "Back to home",
    noSource: "No public source.",
    breadcrumb: "Breadcrumb",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out"
  },
  home: {
    eyebrow: "One of the oldest cities in the world",
    lead:
      "Plovdiv has been continuously inhabited for more than 8,000 years. Its old names mark different rulers and cultures — Thracian Eumolpias, Roman Philippopolis/Trimontium and Ottoman Filibe. In 1885 the city became central to Bulgaria's Unification, when Eastern Rumelia joined the Principality of Bulgaria.",
    ctaHistory: "Explore the timeline",
    ctaMayors: "The mayors of Plovdiv",
    statYearsValue: "8000+",
    statYears: "years of history",
    statEras: "eras",
    statMayors: "mayors",
    statLandmarks: "landmarks",
    featuredTitle: "Moments from history",
    civicTitle: "Civic data on the city today",
    civicLead:
      "Beyond history, Open Plovdiv also keeps public data on the modern city — budget, projects, citizen reports and volunteers, each with a public source.",
    ctaMap: "Open the problem map",
    statsLabel: "Tracked data",
    statProjects: "tracked projects",
    statReportsValue: "Live",
    statReports: "moderated reports",
    statCommunity: "volunteer initiatives",
    exploreTitle: "Where to start",
    cardMapEyebrow: "Map",
    cardMapTitle: "Problem map",
    cardMapText:
      "See published citizen reports by category and status, with nearby public projects.",
    cardProjectsEyebrow: "Projects",
    cardProjectsTitle: "Public projects",
    cardProjectsText:
      "Search and filter project records with budget, status and sources.",
    cardCommunityEyebrow: "Volunteers",
    cardCommunityTitle: "Civic initiatives",
    cardCommunityText:
      "Groups and campaigns organising cleanups, bus-stop care, parks and neighbourhood work.",
    cardArchiveEyebrow: "Archive",
    cardArchiveTitle: "Mayors and historical data",
    cardArchiveText:
      "A full internal timeline of mayoral terms, old finance records and city programmes.",
    cardMayorsEyebrow: "Mayors",
    cardMayorsTitle: "Every mayor of Plovdiv",
    cardMayorsText:
      "Detailed chronology from 1878 to the incumbent term, with search, centuries and sources.",
    latestProjects: "Recently updated projects",
    latestReports: "Recently added reports",
    liveReportsTitle: "Real reports after moderation",
    liveReportsText:
      "The map now shows only citizen reports submitted through the form and approved by a moderator.",
    viewAll: "View all",
    noticeTitle: "Data and sources",
    notice:
      "Data is current as of June 2026. The 2025 budget is adopted, while the 2026 capital programme is provisional. Every record links to a public source.",
    noticeSources: "See the sources",
    noticeMethodology: "the methodology"
  },
  history: {
    eyebrow: "The city's timeline",
    title: "The history of Plovdiv",
    lead:
      "From prehistoric settlements in the surrounding area through Thracian, Roman and Ottoman eras to the Unification and present-day Plovdiv.",
    timelineTitle: "Timeline",
    timelineLead:
      "Key moments in the city's history, arranged by era. Every entry links to a public source.",
    erasTitle: "The eras of Plovdiv",
    erasNav: "Eras",
    landmarksTitle: "Landmarks",
    landmarksLead:
      "Monuments that tell the city's story — from the Thracian citadel to the Revival-era Old Town.",
    mayorsTitle: "The mayors of Plovdiv",
    mayorsLead:
      "68 terms from the Liberation to today — a detailed chronology with biographies and public sources.",
    mayorsCta: "See all mayors",
    sourceNote:
      "The historical data is summarised from public sources (Wikipedia and official pages). Check the original source before quoting a specific fact.",
    statYears: "years of history",
    statEras: "eras",
    statLandmarks: "landmarks",
    eraLabels: {
      prehistory: "Prehistory",
      thracian: "Thracian era",
      roman: "Roman period",
      medieval: "Middle Ages",
      ottoman: "Ottoman period",
      revival: "National Revival",
      liberation: "Liberation & Unification",
      modern: "Modern era"
    },
    eraBlurbs: {
      prehistory: "Neolithic settlements in the wider Plovdiv area.",
      thracian: "Thracian Eumolpias and Philip II of Macedon's Philippopolis.",
      roman: "Trimontium — a brilliant Roman city with a theatre and stadium.",
      medieval: "Centuries of control alternating between Bulgaria and Byzantium.",
      ottoman: "Five centuries as Filibe — a crossroads of the Balkans.",
      revival: "The Bulgarian educational and church awakening.",
      liberation: "Liberation, the capital of Eastern Rumelia and the Unification.",
      modern: "The fair city and a European Capital of Culture."
    }
  },
  archive: {
    eyebrow: "Historical archive",
    title: "Mayors, budgets and city programmes",
    lead:
      "An internal archive of Plovdiv governance: mayoral terms, historical finance records, cultural and social programmes, with visible sources.",
    statMayors: "mayoral terms",
    statFinance: "historical finance records",
    statProgrammes: "programmes and events",
    statDocuments: "primary documents",
    currentMayor: "Incumbent mayor",
    financeTitle: "Historical financial figures",
    financeLead:
      "Nominal values from historical sources. Old lev amounts are not directly comparable with modern BGN and are shown as archival markers.",
    programmesTitle: "What the municipality organised",
    programmesLead:
      "Selected records for social, cultural and governance actions that connect city leaders with real public programmes.",
    documentsTitle: "Primary documents",
    documentsLead:
      "A starter layer of short transcribed excerpts from municipal acts and the State Gazette. Each excerpt points to the full public document and linked records.",
    transcriptLabel: "Transcribed excerpt",
    linkedRecords: "Linked records",
    documentTypes: {
      municipal_decision: "municipal decision",
      state_gazette_decree: "state decree",
      municipal_rule: "municipal rule",
      council_minutes: "minutes",
      period_press: "period press",
      other: "document"
    },
    transcriptionTypes: {
      excerpt: "excerpt",
      full: "full text",
      diplomatic_excerpt: "diplomatic excerpt"
    },
    mayorsTitle: "Full mayoral chronology",
    mayorsLead:
      "This is an internal copy of Plovdiv Municipality's official archive, supplemented with the incumbent term from the Administrative Register.",
    amountLabel: "Amount",
    yearLabel: "Year",
    sourceLabel: "Source",
    noAmount: "no published amount"
  },
  mayors: {
    eyebrow: "City governance",
    title: "Every mayor of Plovdiv",
    lead:
      "A complete chronology of mayoral terms from the first post-Liberation mayor in 1878 to the incumbent mayor in 2026.",
    sourceNote:
      "The base is Plovdiv Municipality's official “Mayors of Plovdiv” page. The incumbent term is added from Bulgaria's Administrative Register because the municipal historical list still stops at the 2019-2023 term.",
    statTerms: "mayoral terms",
    statPeople: "different people",
    statYears: "years covered",
    statCurrent: "incumbent mayor",
    search: "Search",
    searchPlaceholder: "Name, year or period",
    century: "Century",
    status: "Status",
    allCenturies: "All centuries",
    allStatuses: "All",
    currentOnly: "Incumbent only",
    actingOnly: "Acting mayors only",
    reset: "Clear filters",
    count: (n: number) => `${n} ${plural(n, "term", "terms")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} of ${total} ${plural(total, "term", "terms")}`,
    empty: "No terms match the selected filters.",
    timelineTitle: "Timeline of mandates",
    timelineLead:
      "Mayoral terms grouped by political era. Scroll through the periods to follow how the office changed over time; the detailed list below stays filterable.",
    detailsTitle: "Detailed list",
    sourcesTitle: "Coverage check",
    sourcesText:
      "The local archive contains all 65 terms from the official municipal list plus the incumbent term of Kostadin Dimitrov.",
    termNumber: "Term",
    years: "Years",
    duration: "Approx. duration",
    source: "Source / more information",
    currentBadge: "Incumbent",
    actingBadge: "Acting mayor",
    officialArchive: "Official list",
    currentRegistry: "Administrative Register",
    yearsApprox: (n: number) => `${n} ${plural(n, "year", "years")}`,
    centuryLabel: (century: number) => {
      const mod10 = century % 10;
      const mod100 = century % 100;
      const suffix = mod10 === 1 && mod100 !== 11 ? "st" : mod10 === 2 && mod100 !== 12 ? "nd" : mod10 === 3 && mod100 !== 13 ? "rd" : "th";
      return `${century}${suffix} century`;
    },
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Open source",
    profile: "Profile",
    backToAll: "Back to all mayors",
    otherTerms: "Other terms by the same person",
    moreInfo: "More information",
    biography: "Biography",
    imageCredit: "Image credit",
    officialProfile: "Official source",
    referenceSource: "Additional source",
    moreInfoLink: "More information",
    wikipediaArticle: "Wikipedia article",
    wikipediaSearch: "Search Wikipedia",
    birthplaceLabel: "Birthplace",
    educationLabel: "Education",
    rolesLabel: "Other roles held",
    profileLinks: "Profile and links",
    connectionsTitle: "Connections between the mayors",
    connectionsLead:
      "Which mayors served more than once and which are related by family.",
    multiTermTitle: "Multi-term mayors",
    familyTitle: "Families & dynasties",
    legendSame: "Same mayor (repeat term)",
    legendFamily: "Family tie",
    legendKilled: "Killed",
    legendCurrent: "Incumbent",
    fateHeading: "Fate",
    fateLabels: {
      killed: "Killed",
      executed: "Executed",
      assassinated: "Assassinated",
      died_in_office: "Died in office"
    },
    portraitNote: "The historical portraits are in the public domain.",
    portraitAlt: (name: string) => `Portrait of ${name}`,
    birthTitle: "Where the mayors were born",
    birthLead:
      "The birthplaces of the documented mayors, mapped. Click a point to see the names.",
    birthByTown: "Birthplaces by number of mayors",
    birthStatTowns: "birth towns",
    birthStatCountries: "countries",
    birthPopupMayors: "Mayors",
    prevTerm: "Previous",
    nextTerm: "Next"
  },
  projects: {
    eyebrow: "Public projects",
    title: "Projects",
    lead:
      "Search by title and filter by category, status and year. Each project has its own page.",
    dataNotice:
      "There is no single official public list of projects completed in 2025. Projects are therefore labelled only according to the available source: started/expected 2026 funding, new for 2026, or postponed with BGN 0 for 2025-2026.",
    search: "Search",
    searchPlaceholder: "e.g. pavement, park, stop",
    category: "Category",
    status: "Status",
    year: "Year",
    reset: "Clear filters",
    count: (n: number) => `${n} ${plural(n, "project", "projects")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} of ${total} ${plural(total, "project", "projects")}`,
    empty: "No projects match the selected filters."
  },
  community: {
    eyebrow: "Civic participation",
    title: "Volunteer initiatives",
    lead:
      "Real Plovdiv groups and campaigns organising volunteers for cleaning, renewal and care of public places.",
    dataNotice:
      "Records are discovered through AI search of public sources or added by an admin. Every initiative must keep visible links to a group, website or public post so it is not mistaken for an unsourced official municipal project.",
    search: "Search",
    searchPlaceholder: "e.g. stops, Maritsa, Lauta",
    category: "Category",
    status: "Status",
    organizer: "Organizer",
    links: "Links",
    sources: "Sources",
    relatedProjects: "Related public projects",
    noRelatedProjects: "No related public project.",
    discovered: "Discovered by",
    lastChecked: "Last checked",
    viewSource: "Source",
    contact: "Contact / group",
    reset: "Clear filters",
    count: (n: number) => `${n} ${plural(n, "initiative", "initiatives")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} of ${total} ${plural(total, "initiative", "initiatives")}`,
    empty: "No initiatives match the selected filters.",
    adminCta: "Admin: add or verify initiative",
    seeProblems: "See problems you can help with",
    donate: "Donate to the organisation",
    acceptsDonations: "Accepts donations",
    donationsFilter: "Only accepting donations",
    donationDisclaimer: "Open Plovdiv does not accept or process donations. The “Donate” links go directly to the organisations' own pages."
  },
  project: {
    breadcrumb: "Projects",
    keyFacts: "Key facts",
    budget: "Budget",
    year: "Year",
    funding: "Funding",
    status: "Status",
    district: "District",
    location: "Location",
    notSpecified: "Not specified",
    sources: "Sources",
    sourcesNote:
      "The project data is collected from public sources. For official details, check the original source.",
    noteLabel: "Note",
    noAmount: "Amount not published.",
    approxLocation: "Approximate location (by district).",
    provisional: "Provisional data",
    relatedBudget: "Related budget line",
    noRelatedBudget: "No related budget line.",
    communityInitiatives: "Volunteer initiatives",
    communityInitiativesText:
      "Civic groups or campaigns related to this area or theme. This is not an official project status.",
    noCommunityInitiatives: "No related volunteer initiative.",
    nearbyReports: "Nearby reports",
    noNearby: "No published reports within 1 km.",
    nearbyReportsText:
      "The public map shows only moderated citizen reports. Open the map to see currently published reports around this area.",
    timeline: "Timeline",
    noTimeline: "No timeline added.",
    updated: "Updated",
    mapLabel: "Project map"
  },
  fixMap: {
    eyebrow: "Problem map",
    title: "City problem map",
    lead:
      "Published citizen reports with no personal data. Filter by category and status, see details and nearby public projects.",
    notice:
      "The map shows only reports submitted through the form and approved by a moderator. The status shows whether a record is verified, sent, in progress or closed.",
    category: "Category",
    allCategories: "All categories",
    status: "Status",
    allStatuses: "All statuses",
    radius: "Nearby projects",
    radius500: "within 500 m",
    radius1: "within 1 km",
    radius2: "within 2 km",
    visible: "Visible records",
    selectTitle: "Select a report",
    selectHint:
      "Click a marker to see details, status and nearby projects.",
    emptyTitle: "No published reports yet",
    emptyText:
      "Submitted reports appear here after review and approval by a moderator.",
    noFilterResults: "No reports match these filters",
    legend: "Legend",
    statusesTitle: "What the statuses mean",
    officialTitle: "Official reporting",
    officialText:
      "For real issues, use the official channels of the municipality or district administration. Open Plovdiv accepts citizen reports that are reviewed before publishing, but does not replace official reporting.",
    officialLink: "Plovdiv Municipality",
    statusLabel: "Status",
    nearbyProjects: "Nearby projects",
    noNearbyRadius: "No project within the selected radius.",
    loadErrorTitle: "Data failed to load",
    loadErrorText:
      "Check that the public JSON files were generated with make data.",
    reportCta: "Report a problem",
    communityBadge: "Citizen report",
    lastUpdated: "Updated",
    justNow: "just now",
    liveNote: "The map refreshes automatically every 30 seconds.",
    newReports: "New reports: {count}",
    downloadCommunityData: "Download citizen report data"
  },
  civic: {
    title: "How you can help",
    lead:
      "Different problems need different actions. Some are the municipality's responsibility; others can also be improved by citizens and volunteers.",
    trackOfficial: "Requires official action",
    trackOfficialText:
      "Dangerous roads, lighting, drainage and infrastructure repairs must be handled by the municipality or the responsible institution.",
    trackCivic: "Open to civic participation",
    trackCivicText:
      "Litter clean-ups, small green improvements, mapping accessibility barriers and documenting can be organised by citizens and groups.",
    trackBoth: "Shared responsibility",
    whatYouCanDo: "What you can do",
    actReportOfficial: "Report it to the municipality",
    actJoinGroup: "Join a citizen group",
    actAddReport: "Mark the problem on the map",
    actDocument: "Help document it with photos",
    actFollow: "Follow progress",
    groupsTitle: "Groups that can help",
    noGroups: "No group is listed for this category yet.",
    seeAllGroups: "See all volunteer groups"
  },
  sources: {
    eyebrow: "Verifiability",
    title: "Data sources",
    lead:
      "Every record on the site links to a public source. Below are the main sources used and what they are for.",
    colSource: "Source",
    colUsedFor: "Used for",
    colLimits: "Limitations",
    colAccessed: "Accessed"
  },
  methodology: {
    eyebrow: "How it works",
    title: "Methodology",
    lead:
      "AI searches public sources, extracts project and budget records, and checks them against schemas, URLs, amounts and coordinates before publication. Sources stay visible because AI can still be wrong.",
    collectTitle: "AI search",
    collectText:
      "AI finds and compares public sources — Plovdiv Municipality's budget and decisions, the capital programme and local media — and each record includes a link to the source used.",
    verifyTitle: "AI verification",
    verifyText:
      "AI extracts and checks fields, statuses, URLs, amounts, years, coordinates and the absence of personal data in reports. JSON schemas then validate structure before the build.",
    aiTitle: "AI",
    aiText:
      "Search, summarisation and verification are performed by AI. When a source does not publish an amount, status or completion record, the site must show that as missing or provisional data instead of inventing it.",
    correctTitle: "Corrections",
    correctText:
      "A correction must add or change a public source, update the curated JSON and pass automated validation and build."
  },
  privacy: {
    eyebrow: "No personal data",
    title: "Privacy",
    lead:
      "The first version works without user accounts, comments, voting or public collection of personal data.",
    notCollectTitle: "What we don't collect",
    notCollectText:
      "No names, emails, phone numbers, accounts or exact private addresses in reports.",
    beforeTitle: "Citizen reports",
    beforeText:
      "Reports collect a category, short text, an approximate point on the map and optional photos. IP addresses are used only as a temporary hash for rate limiting and are never stored in clear text."
  },
  moderation: {
    eyebrow: "Reviewed citizen reports",
    title: "Moderation",
    lead:
      "Citizens can submit reports about city problems. Each report is reviewed by an editor and published only if it is safe and in the public interest.",
    notice:
      "Moderation is conservative: verifiable city problems with no personal data are published — not insults, accusations or political campaigning. Photos are published only after review and can be hidden."
  },
  notFound: {
    eyebrow: "Error 404",
    title: "Page not found",
    text: "The link may be outdated or mistyped. Return home or choose a section."
  },
  reportForm: {
    eyebrow: "Citizen report",
    title: "Submit a report",
    lead:
      "Describe a public city problem and mark its place on the map. An editor reviews each report before it appears on the map.",
    notice:
      "Do not enter personal data — names, phone numbers, emails or exact private addresses. Photos are reviewed manually and are not published before approval.",
    category: "Category",
    titleLabel: "Short title",
    titlePlaceholder: "e.g. uneven pavement near a stop",
    description: "Description",
    descriptionPlaceholder: "Describe the problem briefly and objectively.",
    photos: "Photos",
    photoHint:
      "Optional, up to 3 photos, maximum 5 MB each. EXIF/GPS metadata is removed and photos are converted before review.",
    location: "Location",
    locationHint: "Click on the map to mark the place.",
    selected: "Selected point",
    noLocation: "No point selected yet",
    confirmNoPersonal: "I confirm this report contains no personal data.",
    confirmPublicInterest: "I confirm this is a public-interest issue.",
    submit: "Submit report",
    submitting: "Submitting…",
    successTitle: "Thank you!",
    successText:
      "Your report was received and will be reviewed before publishing. Reference number:",
    submitAnother: "Submit another report",
    backToMap: "Back to the map",
    errorGeneric: "The report could not be sent. Please try again.",
    errRateLimited: "Too many reports in a short time. Please try later.",
    errCategory: "Choose a valid category.",
    errTitle: "The title must be between 3 and 120 characters.",
    errDescription: "The description must be between 10 and 1000 characters.",
    errPersonalData: "The text contains something that looks like personal data.",
    errLocation: "Choose a point within Plovdiv.",
    errConfirmation: "Please tick both confirmations.",
    errTooManyPhotos: "Upload at most 3 photos.",
    errPhotoLarge: "Each photo must be 5 MB or smaller.",
    errPhotoType: "Only JPEG, PNG or WebP photos are allowed.",
    errPhotoInvalid: "The photo could not be processed."
  },
  admin: {
    title: "Report moderation",
    lead: "Review citizen reports before publishing. Access is protected.",
    tokenLabel: "Admin token",
    tokenPlaceholder: "Enter token",
    signIn: "Sign in",
    signOut: "Sign out",
    authError: "Invalid token.",
    refresh: "Refresh",
    pendingTitle: "Pending review",
    noPending: "No pending reports.",
    publicStatus: "Public status",
    rejectReason: "Rejection reason (optional)",
    approve: "Approve & publish",
    reject: "Reject",
    publishedTitle: "Published reports",
    noPublished: "No published citizen reports.",
    saveStatus: "Save status",
    editDetails: "Report details",
    kind: "Record type",
    kindFix: "Fix report",
    kindHistory: "Historical contribution",
    saveDetails: "Save details",
    titleBg: "Title (BG)",
    titleEn: "Title (EN, optional)",
    descriptionBg: "Description (BG)",
    descriptionEn: "Description (EN, optional)",
    category: "Category",
    latitude: "Latitude",
    longitude: "Longitude",
    addressBg: "Address/landmark (BG, optional)",
    addressEn: "Address/landmark (EN, optional)",
    photos: "Photos",
    hidePhoto: "Hide photo",
    hiddenPhoto: "Hidden photo",
    moderationWarning:
      "Publish photos only if they contain no faces, children, license plates, documents, private interiors or personal information.",
    submitted: "Submitted",
    loading: "Loading…",
    actionError: "The action failed."
  },
  adminCommunity: {
    title: "Volunteer initiatives",
    lead:
      "Add and update real civic groups and volunteer campaigns with public links.",
    tokenLabel: "Admin token",
    tokenPlaceholder: "Enter token",
    signIn: "Sign in",
    signOut: "Sign out",
    authError: "Invalid token.",
    refresh: "Refresh",
    discoveryTitle: "AI/online search",
    discoveryLead:
      "Search public pages and posts. Results only suggest sources; an admin chooses what to save.",
    queryLabel: "Search",
    queryPlaceholder: "e.g. Plovdiv volunteers cleaning bus stops",
    find: "Find online",
    sourceUrl: "Source URL",
    inspectUrl: "Inspect URL",
    noCandidates: "No results found.",
    useCandidate: "Use as source",
    formTitle: "Add or update initiative",
    id: "ID (optional)",
    titleBg: "Title (BG)",
    titleEn: "Title (EN)",
    summaryBg: "Summary (BG)",
    summaryEn: "Summary (EN, optional)",
    category: "Category",
    status: "Status",
    organizerBg: "Organizer (BG)",
    organizerEn: "Organizer (EN, optional)",
    organizerType: "Organizer type",
    website: "Website",
    facebook: "Facebook",
    donationUrl: "Donation link (optional)",
    callToActionBg: "Call to action (BG, optional)",
    callToActionEn: "Call to action (EN, optional)",
    addressBg: "Address/area (BG)",
    addressEn: "Address/area (EN, optional)",
    latitude: "Latitude",
    longitude: "Longitude",
    relatedProjects: "Related project IDs (comma-separated)",
    tags: "Tags (comma-separated)",
    sourceTitle: "Source title",
    sourceUrlLabel: "Source link",
    save: "Save initiative",
    saved: "Initiative saved.",
    existingTitle: "Saved initiatives",
    noExisting: "No saved initiatives.",
    edit: "Edit",
    loading: "Loading…",
    actionError: "The action failed."
  }
};

const pt: typeof bg = {
  ...translatePtUi(en),
  nav: { ...translatePtUi(en.nav), home: "Início" },
  mayors: {
    ...translatePtUi(en.mayors),
    count: (n: number) => `${n} ${n === 1 ? "mandato" : "mandatos"}`,
    countFiltered: (visible: number, total: number) => `${visible} de ${total} ${total === 1 ? "mandato" : "mandatos"}`,
    yearsApprox: (n: number) => `${n} ${n === 1 ? "ano" : "anos"}`,
    centuryLabel: (century: number) => `século ${century}`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    portraitAlt: (name: string) => `Retrato de ${name}`
  },
  projects: {
    ...translatePtUi(en.projects),
    count: (n: number) => `${n} ${n === 1 ? "projeto" : "projetos"}`,
    countFiltered: (visible: number, total: number) => `${visible} de ${total} ${total === 1 ? "projeto" : "projetos"}`
  },
  community: {
    ...translatePtUi(en.community),
    count: (n: number) => `${n} ${n === 1 ? "iniciativa" : "iniciativas"}`,
    countFiltered: (visible: number, total: number) => `${visible} de ${total} ${total === 1 ? "iniciativa" : "iniciativas"}`
  }
};

function translateJaUi<T>(value: T): T {
  if (typeof value === "string") return (jaUiTranslations[value] ?? value) as T;
  if (typeof value === "function") return value;
  if (Array.isArray(value)) return value.map((item) => translateJaUi(item)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, child]) => [key, translateJaUi(child)])
    ) as T;
  }
  return value;
}

const ja: typeof bg = {
  ...translateJaUi(en),
  mayors: {
    ...translateJaUi(en.mayors),
    count: (n: number) => `${n}件の任期`,
    countFiltered: (visible: number, total: number) => `${visible} / ${total}件の任期`,
    yearsApprox: (n: number) => `約${n}年`,
    centuryLabel: (century: number) => `${century}世紀`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    portraitAlt: (name: string) => `${name}の肖像`
  },
  projects: {
    ...translateJaUi(en.projects),
    count: (n: number) => `${n}件のプロジェクト`,
    countFiltered: (visible: number, total: number) => `${visible} / ${total}件のプロジェクト`
  },
  community: {
    ...translateJaUi(en.community),
    count: (n: number) => `${n}件の取り組み`,
    countFiltered: (visible: number, total: number) => `${visible} / ${total}件の取り組み`
  }
};

const de: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Öffentliche Projekte, öffentliche Gelder, öffentliche Probleme — verständlich aufbereitet.",
    skip: "Zum Inhalt springen",
    menu: "Menü",
    close: "Schließen",
    theme: "Helles / dunkles Thema",
    langName: "Sprache",
    langSwitch: "Sprache wählen"
  },
  nav: {
    home: "Start",
    history: "Geschichte",
    mayors: "Bürgermeister",
    people: "Personen",
    places: "Orte",
    stories: "Geschichten",
    education: "Bildung",
    overview: "Überblick",
    fixMap: "Karte",
    projects: "Projekte",
    community: "Freiwillige",
    archive: "Archiv",
    sources: "Quellen"
  },
  overview: {
    eyebrow: "Visueller Überblick",
    title: "Überblick in Diagrammen",
    lead:
      "Eine zusammenfassende Ansicht der erfassten Projekte und öffentlichen Gelder für Plovdiv — nach Status, Kategorie und Jahr, mit Quellen.",
    asOf: "Daten Stand Juni 2026",
    statProjects: "erfasste Projekte",
    statPostponed: "verschobene Projekte",
    statCapital2025: "Investitionsprogramm 2025",
    statCapital2026: "Investitionsprogramm 2026 (vorläufig)",
    unitProjects: "Anzahl erfasster Projekte",
    unitSharePercent: "Anteil am Investitionsprogramm (%)",
    unitEur: "Beträge in Euro (€)",
    byStatusTitle: "Projekte nach Status",
    byCategoryTitle: "Projekte nach Kategorie",
    byYearTitle: "Projekte nach Haushaltsjahr",
    sector2025Title: "Investitionsprogramm 2025 nach Sektor",
    funding2026Title: "Finanzierung des Investitionsprogramms 2026",
    capitalTrendTitle: "Investitionsprogramm nach Jahr",
    capitalTrendNote:
      "Investitionsprogramm nach Jahr (in BGN). Die Werte für 2013-2018 stammen aus Beschlüssen des Gemeinderats; neuere Jahre nutzen offizielle Seiten und öffentliche Berichte. 2026 ist vorläufig und aus etwa 87 Mio. EUR zum Kurs 1,95583 umgerechnet.",
    totalTrendTitle: "Gesamthaushalt von Plovdiv nach Jahr",
    totalTrendNote:
      "Der jährliche Gesamthaushalt der Gemeinde Plovdiv (in BGN). Das Archiv enthält die ausgeführten Zahlen für 2010 und die beschlossenen Haushalte für 2011-2018; 2020, 2022 und 2024 bleiben näherungsweise/gerundet. Jedes Jahr verweist auf eine öffentliche Quelle.",
    historyNote:
      "Die Zahlen stammen aus öffentlichen Quellen (Gemeindehaushalte und Medienberichte). Prüfen Sie die Originaldokumente, bevor Sie einen konkreten Wert zitieren.",
    year2025: "2025",
    year2026: "2026 (vorläufig)",
    sourcesNote: "Alle Werte haben öffentliche Quellen.",
    viewProjects: "Zu den Projekten"
  },
  footer: {
    blurb:
      "Ein gemeinnütziges Projekt mit öffentlichen Daten für Plovdiv. Keine Konten, keine Kommentare, keine Datenbank.",
    explore: "Entdecken",
    civic: "Bürgerdaten",
    about: "Über das Projekt",
    privacy: "Datenschutz",
    moderation: "Moderation",
    community: "Freiwillige",
    methodology: "Methodik",
    sources: "Quellen",
    note: "Open Plovdiv · öffentliche Daten für Plovdiv",
    dataNote: "Daten aus öffentlichen Quellen · prüfen Sie Quelle und Datum bei jedem Eintrag.",
    rights: "Öffentliche Daten"
  },
  common: {
    all: "Alle",
    accessed: "abgerufen",
    source: "Quelle",
    loading: "Wird geladen…",
    error: "Etwas ist schiefgelaufen.",
    backHome: "Zurück zur Startseite",
    noSource: "Keine öffentliche Quelle.",
    breadcrumb: "Navigationspfad",
    zoomIn: "Vergrößern",
    zoomOut: "Verkleinern"
  },
  home: {
    eyebrow: "Eine der ältesten Städte der Welt",
    lead:
      "Plovdiv ist seit mehr als 8.000 Jahren durchgehend besiedelt. Seine alten Namen markieren verschiedene Herrschaften und Kulturen — das thrakische Eumolpia, das römische Philippopolis/Trimontium und das osmanische Filibe. 1885 wurde die Stadt zum Zentrum der bulgarischen Vereinigung, als Ostrumelien dem Fürstentum Bulgarien beitrat.",
    ctaHistory: "Die Zeitleiste erkunden",
    ctaMayors: "Die Bürgermeister von Plovdiv",
    statYearsValue: "8000+",
    statYears: "Jahre Geschichte",
    statEras: "Epochen",
    statMayors: "Bürgermeister",
    statLandmarks: "Wahrzeichen",
    featuredTitle: "Momente aus der Geschichte",
    civicTitle: "Bürgerdaten zur heutigen Stadt",
    civicLead:
      "Über die Geschichte hinaus führt Open Plovdiv auch öffentliche Daten zur heutigen Stadt — Haushalt, Projekte, Bürgermeldungen und Freiwillige, jeweils mit öffentlicher Quelle.",
    ctaMap: "Die Problemkarte öffnen",
    statsLabel: "Erfasste Daten",
    statProjects: "erfasste Projekte",
    statReportsValue: "Live",
    statReports: "moderierte Meldungen",
    statCommunity: "Freiwilligeninitiativen",
    exploreTitle: "Wo anfangen",
    cardMapEyebrow: "Karte",
    cardMapTitle: "Problemkarte",
    cardMapText:
      "Sehen Sie veröffentlichte Bürgermeldungen nach Kategorie und Status, mit nahegelegenen öffentlichen Projekten.",
    cardProjectsEyebrow: "Projekte",
    cardProjectsTitle: "Öffentliche Projekte",
    cardProjectsText:
      "Durchsuchen und filtern Sie Projektdatensätze mit Budget, Status und Quellen.",
    cardCommunityEyebrow: "Freiwillige",
    cardCommunityTitle: "Bürgerinitiativen",
    cardCommunityText:
      "Gruppen und Kampagnen, die Aufräumaktionen, Haltestellenpflege, Parks und Stadtteilarbeit organisieren.",
    cardArchiveEyebrow: "Archiv",
    cardArchiveTitle: "Bürgermeister und historische Daten",
    cardArchiveText:
      "Eine vollständige interne Zeitleiste der Amtszeiten, alter Finanzdaten und städtischer Programme.",
    cardMayorsEyebrow: "Bürgermeister",
    cardMayorsTitle: "Jeder Bürgermeister von Plovdiv",
    cardMayorsText:
      "Detaillierte Chronologie von 1878 bis zur aktuellen Amtszeit, mit Suche, Jahrhunderten und Quellen.",
    latestProjects: "Kürzlich aktualisierte Projekte",
    latestReports: "Kürzlich hinzugefügte Meldungen",
    liveReportsTitle: "Echte Meldungen nach Moderation",
    liveReportsText:
      "Die Karte zeigt jetzt nur Bürgermeldungen, die über das Formular eingereicht und von einem Moderator freigegeben wurden.",
    viewAll: "Alle ansehen",
    noticeTitle: "Daten und Quellen",
    notice:
      "Die Daten haben den Stand Juni 2026. Der Haushalt 2025 ist beschlossen, das Investitionsprogramm 2026 ist vorläufig. Jeder Datensatz verweist auf eine öffentliche Quelle.",
    noticeSources: "Die Quellen ansehen",
    noticeMethodology: "die Methodik"
  },
  history: {
    eyebrow: "Die Zeitleiste der Stadt",
    title: "Die Geschichte von Plovdiv",
    lead:
      "Von prähistorischen Siedlungen in der Umgebung über die thrakische, römische und osmanische Zeit bis zur Vereinigung und zum heutigen Plovdiv.",
    timelineTitle: "Zeitleiste",
    timelineLead:
      "Schlüsselmomente der Stadtgeschichte, nach Epoche geordnet. Jeder Eintrag verweist auf eine öffentliche Quelle.",
    erasTitle: "Die Epochen von Plovdiv",
    erasNav: "Epochen",
    landmarksTitle: "Wahrzeichen",
    landmarksLead:
      "Denkmäler, die die Geschichte der Stadt erzählen — von der thrakischen Zitadelle bis zur Altstadt der Wiedergeburt.",
    mayorsTitle: "Die Bürgermeister von Plovdiv",
    mayorsLead:
      "68 Amtszeiten von der Befreiung bis heute — eine detaillierte Chronologie mit Biografien und öffentlichen Quellen.",
    mayorsCta: "Alle Bürgermeister ansehen",
    sourceNote:
      "Die historischen Daten sind aus öffentlichen Quellen zusammengefasst (Wikipedia und offizielle Seiten). Prüfen Sie die Originalquelle, bevor Sie eine konkrete Tatsache zitieren.",
    statYears: "Jahre Geschichte",
    statEras: "Epochen",
    statLandmarks: "Wahrzeichen",
    eraLabels: {
      prehistory: "Vorgeschichte",
      thracian: "Thrakische Epoche",
      roman: "Römische Zeit",
      medieval: "Mittelalter",
      ottoman: "Osmanische Zeit",
      revival: "Nationale Wiedergeburt",
      liberation: "Befreiung & Vereinigung",
      modern: "Moderne"
    },
    eraBlurbs: {
      prehistory: "Jungsteinzeitliche Siedlungen im weiteren Raum Plowdiw.",
      thracian: "Das thrakische Eumolpia und das Philippopolis von Philipp II. von Makedonien.",
      roman: "Trimontium — eine glänzende römische Stadt mit Theater und Stadion.",
      medieval: "Jahrhunderte wechselnder Herrschaft zwischen Bulgarien und Byzanz.",
      ottoman: "Fünf Jahrhunderte als Filibe — eine Kreuzung des Balkans.",
      revival: "Das bulgarische Bildungs- und Kirchenerwachen.",
      liberation: "Befreiung, Hauptstadt Ostrumeliens und die Vereinigung.",
      modern: "Die Messestadt und Kulturhauptstadt Europas."
    }
  },
  archive: {
    eyebrow: "Historisches Archiv",
    title: "Bürgermeister, Haushalte und Stadtprogramme",
    lead:
      "Ein internes Archiv der Verwaltung Plovdivs: Amtszeiten, historische Finanzdaten, Kultur- und Sozialprogramme, mit sichtbaren Quellen.",
    statMayors: "Amtszeiten",
    statFinance: "historische Finanzdaten",
    statProgrammes: "Programme und Ereignisse",
    statDocuments: "Primärdokumente",
    currentMayor: "Amtierender Bürgermeister",
    financeTitle: "Historische Finanzzahlen",
    financeLead:
      "Nominalwerte aus historischen Quellen. Alte Lewa-Beträge sind nicht direkt mit modernen BGN vergleichbar und werden als Archivmarken gezeigt.",
    programmesTitle: "Was die Gemeinde organisierte",
    programmesLead:
      "Ausgewählte Aufzeichnungen zu sozialen, kulturellen und Verwaltungsmaßnahmen, die Stadtoberhäupter mit realen öffentlichen Programmen verbinden.",
    documentsTitle: "Primärdokumente",
    documentsLead:
      "Eine Ausgangsschicht kurzer transkribierter Auszüge aus Gemeindeakten und dem Staatsanzeiger. Jeder Auszug verweist auf das vollständige öffentliche Dokument und verknüpfte Datensätze.",
    transcriptLabel: "Transkribierter Auszug",
    linkedRecords: "Verknüpfte Datensätze",
    documentTypes: {
      municipal_decision: "Gemeindebeschluss",
      state_gazette_decree: "Staatsdekret",
      municipal_rule: "Gemeindeverordnung",
      council_minutes: "Protokoll",
      period_press: "zeitgenössische Presse",
      other: "Dokument"
    },
    transcriptionTypes: {
      excerpt: "Auszug",
      full: "Volltext",
      diplomatic_excerpt: "diplomatischer Auszug"
    },
    mayorsTitle: "Vollständige Bürgermeister-Chronologie",
    mayorsLead:
      "Dies ist eine interne Kopie des offiziellen Archivs der Gemeinde Plovdiv, ergänzt um die aktuelle Amtszeit aus dem Verwaltungsregister.",
    amountLabel: "Betrag",
    yearLabel: "Jahr",
    sourceLabel: "Quelle",
    noAmount: "kein veröffentlichter Betrag"
  },
  mayors: {
    eyebrow: "Stadtverwaltung",
    title: "Jeder Bürgermeister von Plovdiv",
    lead:
      "Eine vollständige Chronologie der Amtszeiten vom ersten Bürgermeister nach der Befreiung 1878 bis zum amtierenden Bürgermeister 2026.",
    sourceNote:
      "Grundlage ist die offizielle Seite „Bürgermeister von Plovdiv“ der Gemeinde Plovdiv. Die aktuelle Amtszeit wird aus dem bulgarischen Verwaltungsregister ergänzt, weil die kommunale historische Liste noch bei der Amtszeit 2019-2023 endet.",
    statTerms: "Amtszeiten",
    statPeople: "verschiedene Personen",
    statYears: "abgedeckte Jahre",
    statCurrent: "amtierender Bürgermeister",
    search: "Suche",
    searchPlaceholder: "Name, Jahr oder Zeitraum",
    century: "Jahrhundert",
    status: "Status",
    allCenturies: "Alle Jahrhunderte",
    allStatuses: "Alle",
    currentOnly: "Nur amtierende",
    actingOnly: "Nur geschäftsführende",
    reset: "Filter zurücksetzen",
    count: (n: number) => `${n} ${plural(n, "Amtszeit", "Amtszeiten")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} von ${total} ${plural(total, "Amtszeit", "Amtszeiten")}`,
    empty: "Keine Amtszeiten entsprechen den gewählten Filtern.",
    timelineTitle: "Zeitleiste der Mandate",
    timelineLead:
      "Die Mandate nach politischer Epoche gruppiert. Scrollen Sie durch die Epochen, um zu verfolgen, wie sich das Amt wandelte; die detaillierte Liste unten bleibt filterbar.",
    detailsTitle: "Detaillierte Liste",
    sourcesTitle: "Abdeckungsprüfung",
    sourcesText:
      "Das lokale Archiv enthält alle 65 Amtszeiten der offiziellen Gemeindeliste plus die Amtszeit des amtierenden Kostadin Dimitrov.",
    termNumber: "Amtszeit",
    years: "Jahre",
    duration: "Ungefähre Dauer",
    source: "Quelle / weitere Informationen",
    currentBadge: "Amtierend",
    actingBadge: "Geschäftsführender Bürgermeister",
    officialArchive: "Offizielle Liste",
    currentRegistry: "Verwaltungsregister",
    yearsApprox: (n: number) => `${n} ${plural(n, "Jahr", "Jahre")}`,
    centuryLabel: (century: number) => `${century}. Jahrhundert`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Quelle öffnen",
    profile: "Profil",
    backToAll: "Zurück zu allen Bürgermeistern",
    otherTerms: "Weitere Amtszeiten derselben Person",
    moreInfo: "Weitere Informationen",
    biography: "Biografie",
    imageCredit: "Bildnachweis",
    officialProfile: "Offizielle Quelle",
    referenceSource: "Zusätzliche Quelle",
    moreInfoLink: "Weitere Informationen",
    wikipediaArticle: "Wikipedia-Artikel",
    wikipediaSearch: "Wikipedia durchsuchen",
    birthplaceLabel: "Geburtsort",
    educationLabel: "Ausbildung",
    rolesLabel: "Weitere ausgeübte Ämter",
    profileLinks: "Profil und Links",
    connectionsTitle: "Verbindungen zwischen den Bürgermeistern",
    connectionsLead:
      "Welche Bürgermeister mehrfach amtierten und welche verwandt sind.",
    multiTermTitle: "Bürgermeister mit mehreren Amtszeiten",
    familyTitle: "Familien & Dynastien",
    legendSame: "Derselbe Bürgermeister (erneute Amtszeit)",
    legendFamily: "Verwandtschaft",
    legendKilled: "Getötet",
    legendCurrent: "Amtierend",
    fateHeading: "Schicksal",
    fateLabels: {
      killed: "Getötet",
      executed: "Hingerichtet",
      assassinated: "Ermordet",
      died_in_office: "Im Amt verstorben"
    },
    portraitNote: "Die historischen Porträts sind gemeinfrei.",
    portraitAlt: (name: string) => `Porträt von ${name}`,
    birthTitle: "Wo die Bürgermeister geboren wurden",
    birthLead:
      "Die Geburtsorte der dokumentierten Bürgermeister, kartiert. Klicken Sie auf einen Punkt, um die Namen zu sehen.",
    birthByTown: "Geburtsorte nach Anzahl der Bürgermeister",
    birthStatTowns: "Geburtsorte",
    birthStatCountries: "Länder",
    birthPopupMayors: "Bürgermeister",
    prevTerm: "Zurück",
    nextTerm: "Weiter"
  },
  projects: {
    eyebrow: "Öffentliche Projekte",
    title: "Projekte",
    lead:
      "Nach Titel suchen und nach Kategorie, Status und Jahr filtern. Jedes Projekt hat eine eigene Seite.",
    dataNotice:
      "Es gibt keine einzige offizielle öffentliche Liste der 2025 abgeschlossenen Projekte. Projekte werden daher nur nach der verfügbaren Quelle gekennzeichnet: begonnen/erwartete Finanzierung 2026, neu für 2026 oder verschoben mit 0 BGN für 2025-2026.",
    search: "Suche",
    searchPlaceholder: "z. B. Gehweg, Park, Haltestelle",
    category: "Kategorie",
    status: "Status",
    year: "Jahr",
    reset: "Filter zurücksetzen",
    count: (n: number) => `${n} ${plural(n, "Projekt", "Projekte")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} von ${total} ${plural(total, "Projekt", "Projekte")}`,
    empty: "Keine Projekte entsprechen den gewählten Filtern."
  },
  community: {
    eyebrow: "Bürgerbeteiligung",
    title: "Freiwilligeninitiativen",
    lead:
      "Echte Plovdiver Gruppen und Kampagnen, die Freiwillige für Reinigung, Erneuerung und Pflege öffentlicher Orte organisieren.",
    dataNotice:
      "Datensätze werden durch KI-Suche in öffentlichen Quellen entdeckt oder von einem Administrator hinzugefügt. Jede Initiative muss sichtbare Links zu einer Gruppe, Website oder einem öffentlichen Beitrag behalten, damit sie nicht mit einem unbelegten offiziellen Gemeindeprojekt verwechselt wird.",
    search: "Suche",
    searchPlaceholder: "z. B. Haltestellen, Mariza, Lauta",
    category: "Kategorie",
    status: "Status",
    organizer: "Organisator",
    links: "Links",
    sources: "Quellen",
    relatedProjects: "Verwandte öffentliche Projekte",
    noRelatedProjects: "Kein verwandtes öffentliches Projekt.",
    discovered: "Entdeckt von",
    lastChecked: "Zuletzt geprüft",
    viewSource: "Quelle",
    contact: "Kontakt / Gruppe",
    reset: "Filter zurücksetzen",
    count: (n: number) => `${n} ${plural(n, "Initiative", "Initiativen")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} von ${total} ${plural(total, "Initiative", "Initiativen")}`,
    empty: "Keine Initiativen entsprechen den gewählten Filtern.",
    adminCta: "Admin: Initiative hinzufügen oder prüfen",
    seeProblems: "Probleme ansehen, bei denen Sie helfen können",
    donate: "An die Organisation spenden",
    acceptsDonations: "Nimmt Spenden an",
    donationsFilter: "Nur spendenannehmende",
    donationDisclaimer: "Open Plovdiv nimmt keine Spenden an und verarbeitet keine. Die „Spenden“-Links führen direkt zu den eigenen Seiten der Organisationen."
  },
  project: {
    breadcrumb: "Projekte",
    keyFacts: "Wichtige Fakten",
    budget: "Budget",
    year: "Jahr",
    funding: "Finanzierung",
    status: "Status",
    district: "Stadtbezirk",
    location: "Standort",
    notSpecified: "Nicht angegeben",
    sources: "Quellen",
    sourcesNote:
      "Die Projektdaten stammen aus öffentlichen Quellen. Für offizielle Angaben prüfen Sie die Originalquelle.",
    noteLabel: "Hinweis",
    noAmount: "Betrag nicht veröffentlicht.",
    approxLocation: "Ungefährer Standort (nach Stadtbezirk).",
    provisional: "Vorläufige Daten",
    relatedBudget: "Zugehörige Haushaltsposition",
    noRelatedBudget: "Keine zugehörige Haushaltsposition.",
    communityInitiatives: "Freiwilligeninitiativen",
    communityInitiativesText:
      "Bürgergruppen oder Kampagnen mit Bezug zu diesem Gebiet oder Thema. Dies ist kein offizieller Projektstatus.",
    noCommunityInitiatives: "Keine zugehörige Freiwilligeninitiative.",
    nearbyReports: "Meldungen in der Nähe",
    noNearby: "Keine veröffentlichten Meldungen im Umkreis von 1 km.",
    nearbyReportsText:
      "Die öffentliche Karte zeigt nur moderierte Bürgermeldungen. Öffnen Sie die Karte, um aktuell veröffentlichte Meldungen in diesem Bereich zu sehen.",
    timeline: "Zeitleiste",
    noTimeline: "Keine Zeitleiste hinzugefügt.",
    updated: "Aktualisiert",
    mapLabel: "Projektkarte"
  },
  fixMap: {
    eyebrow: "Problemkarte",
    title: "Stadt-Problemkarte",
    lead:
      "Veröffentlichte Bürgermeldungen ohne personenbezogene Daten. Filtern Sie nach Kategorie und Status, sehen Sie Details und nahegelegene öffentliche Projekte.",
    notice:
      "Die Karte zeigt nur Meldungen, die über das Formular eingereicht und von einem Moderator freigegeben wurden. Der Status zeigt, ob ein Datensatz verifiziert, gesendet, in Bearbeitung oder geschlossen ist.",
    category: "Kategorie",
    allCategories: "Alle Kategorien",
    status: "Status",
    allStatuses: "Alle Status",
    radius: "Projekte in der Nähe",
    radius500: "im Umkreis von 500 m",
    radius1: "im Umkreis von 1 km",
    radius2: "im Umkreis von 2 km",
    visible: "Sichtbare Datensätze",
    selectTitle: "Eine Meldung auswählen",
    selectHint:
      "Klicken Sie auf eine Markierung, um Details, Status und nahegelegene Projekte zu sehen.",
    emptyTitle: "Noch keine veröffentlichten Meldungen",
    emptyText:
      "Eingereichte Meldungen erscheinen hier nach Prüfung und Freigabe durch einen Moderator.",
    noFilterResults: "Keine Meldungen entsprechen diesen Filtern",
    legend: "Legende",
    statusesTitle: "Was die Status bedeuten",
    officialTitle: "Offizielle Meldung",
    officialText:
      "Nutzen Sie für reale Probleme die offiziellen Kanäle der Gemeinde oder der Bezirksverwaltung. Open Plovdiv nimmt Bürgermeldungen an, die vor der Veröffentlichung geprüft werden, ersetzt aber keine offizielle Meldung.",
    officialLink: "Gemeinde Plovdiv",
    statusLabel: "Status",
    nearbyProjects: "Projekte in der Nähe",
    noNearbyRadius: "Kein Projekt im gewählten Umkreis.",
    loadErrorTitle: "Daten konnten nicht geladen werden",
    loadErrorText:
      "Prüfen Sie, ob die öffentlichen JSON-Dateien mit make data erzeugt wurden.",
    reportCta: "Ein Problem melden",
    communityBadge: "Bürgermeldung",
    lastUpdated: "Aktualisiert",
    justNow: "gerade eben",
    liveNote: "Die Karte aktualisiert sich automatisch alle 30 Sekunden.",
    newReports: "Neue Meldungen: {count}",
    downloadCommunityData: "Daten der Bürgermeldungen herunterladen"
  },
  civic: {
    title: "Wie Sie helfen können",
    lead:
      "Verschiedene Probleme erfordern verschiedene Maßnahmen. Manche liegen in der Verantwortung der Gemeinde; andere können auch von Bürgern und Freiwilligen verbessert werden.",
    trackOfficial: "Erfordert offizielles Handeln",
    trackOfficialText:
      "Gefährliche Straßen, Beleuchtung, Entwässerung und Infrastrukturreparaturen müssen von der Gemeinde oder der zuständigen Institution erledigt werden.",
    trackCivic: "Offen für Bürgerbeteiligung",
    trackCivicText:
      "Müllsammelaktionen, kleine Begrünungen, das Kartieren von Barrieren und das Dokumentieren können von Bürgern und Gruppen organisiert werden.",
    trackBoth: "Geteilte Verantwortung",
    whatYouCanDo: "Was Sie tun können",
    actReportOfficial: "Bei der Gemeinde melden",
    actJoinGroup: "Einer Bürgergruppe beitreten",
    actAddReport: "Das Problem auf der Karte markieren",
    actDocument: "Mit Fotos dokumentieren helfen",
    actFollow: "Den Fortschritt verfolgen",
    groupsTitle: "Gruppen, die helfen können",
    noGroups: "Für diese Kategorie ist noch keine Gruppe gelistet.",
    seeAllGroups: "Alle Freiwilligengruppen ansehen"
  },
  sources: {
    eyebrow: "Überprüfbarkeit",
    title: "Datenquellen",
    lead:
      "Jeder Datensatz auf der Seite verweist auf eine öffentliche Quelle. Unten sind die wichtigsten verwendeten Quellen und wofür sie dienen.",
    colSource: "Quelle",
    colUsedFor: "Verwendet für",
    colLimits: "Einschränkungen",
    colAccessed: "Abgerufen"
  },
  methodology: {
    eyebrow: "Wie es funktioniert",
    title: "Methodik",
    lead:
      "KI durchsucht öffentliche Quellen, extrahiert Projekt- und Haushaltsdaten und prüft sie vor der Veröffentlichung gegen Schemata, URLs, Beträge und Koordinaten. Quellen bleiben sichtbar, weil KI sich dennoch irren kann.",
    collectTitle: "KI-Suche",
    collectText:
      "KI findet und vergleicht öffentliche Quellen — Haushalt und Beschlüsse der Gemeinde Plovdiv, das Investitionsprogramm und lokale Medien — und jeder Datensatz enthält einen Link zur verwendeten Quelle.",
    verifyTitle: "KI-Überprüfung",
    verifyText:
      "KI extrahiert und prüft Felder, Status, URLs, Beträge, Jahre, Koordinaten und das Fehlen personenbezogener Daten in Meldungen. JSON-Schemata validieren dann die Struktur vor dem Build.",
    aiTitle: "KI",
    aiText:
      "Suche, Zusammenfassung und Überprüfung werden von KI durchgeführt. Wenn eine Quelle keinen Betrag, Status oder Abschluss veröffentlicht, muss die Seite dies als fehlende oder vorläufige Daten anzeigen, statt sie zu erfinden.",
    correctTitle: "Korrekturen",
    correctText:
      "Eine Korrektur muss eine öffentliche Quelle hinzufügen oder ändern, das kuratierte JSON aktualisieren und die automatische Validierung und den Build bestehen."
  },
  privacy: {
    eyebrow: "Keine personenbezogenen Daten",
    title: "Datenschutz",
    lead:
      "Die erste Version funktioniert ohne Benutzerkonten, Kommentare, Abstimmungen oder öffentliche Erfassung personenbezogener Daten.",
    notCollectTitle: "Was wir nicht erfassen",
    notCollectText:
      "Keine Namen, E-Mails, Telefonnummern, Konten oder genauen privaten Adressen in Meldungen.",
    beforeTitle: "Bürgermeldungen",
    beforeText:
      "Meldungen erfassen eine Kategorie, einen kurzen Text, einen ungefähren Punkt auf der Karte und optionale Fotos. IP-Adressen werden nur als temporärer Hash zur Ratenbegrenzung verwendet und niemals im Klartext gespeichert."
  },
  moderation: {
    eyebrow: "Geprüfte Bürgermeldungen",
    title: "Moderation",
    lead:
      "Bürger können Meldungen über Stadtprobleme einreichen. Jede Meldung wird von einem Redakteur geprüft und nur veröffentlicht, wenn sie sicher und von öffentlichem Interesse ist.",
    notice:
      "Die Moderation ist zurückhaltend: überprüfbare Stadtprobleme ohne personenbezogene Daten werden veröffentlicht — keine Beleidigungen, Anschuldigungen oder politische Wahlwerbung. Fotos werden erst nach Prüfung veröffentlicht und können ausgeblendet werden."
  },
  notFound: {
    eyebrow: "Fehler 404",
    title: "Seite nicht gefunden",
    text: "Der Link ist möglicherweise veraltet oder falsch geschrieben. Kehren Sie zur Startseite zurück oder wählen Sie einen Bereich."
  },
  reportForm: {
    eyebrow: "Bürgermeldung",
    title: "Eine Meldung einreichen",
    lead:
      "Beschreiben Sie ein öffentliches Stadtproblem und markieren Sie seinen Ort auf der Karte. Ein Redakteur prüft jede Meldung, bevor sie auf der Karte erscheint.",
    notice:
      "Geben Sie keine personenbezogenen Daten ein — Namen, Telefonnummern, E-Mails oder genaue private Adressen. Fotos werden manuell geprüft und nicht vor der Freigabe veröffentlicht.",
    category: "Kategorie",
    titleLabel: "Kurzer Titel",
    titlePlaceholder: "z. B. unebener Gehweg nahe einer Haltestelle",
    description: "Beschreibung",
    descriptionPlaceholder: "Beschreiben Sie das Problem kurz und sachlich.",
    photos: "Fotos",
    photoHint:
      "Optional, bis zu 3 Fotos, je maximal 5 MB. EXIF/GPS-Metadaten werden entfernt und Fotos vor der Prüfung konvertiert.",
    location: "Standort",
    locationHint: "Klicken Sie auf die Karte, um den Ort zu markieren.",
    selected: "Ausgewählter Punkt",
    noLocation: "Noch kein Punkt ausgewählt",
    confirmNoPersonal: "Ich bestätige, dass diese Meldung keine personenbezogenen Daten enthält.",
    confirmPublicInterest: "Ich bestätige, dass dies ein Anliegen von öffentlichem Interesse ist.",
    submit: "Meldung absenden",
    submitting: "Wird gesendet…",
    successTitle: "Vielen Dank!",
    successText:
      "Ihre Meldung ist eingegangen und wird vor der Veröffentlichung geprüft. Referenznummer:",
    submitAnother: "Eine weitere Meldung einreichen",
    backToMap: "Zurück zur Karte",
    errorGeneric: "Die Meldung konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
    errRateLimited: "Zu viele Meldungen in kurzer Zeit. Bitte später versuchen.",
    errCategory: "Wählen Sie eine gültige Kategorie.",
    errTitle: "Der Titel muss zwischen 3 und 120 Zeichen lang sein.",
    errDescription: "Die Beschreibung muss zwischen 10 und 1000 Zeichen lang sein.",
    errPersonalData: "Der Text enthält etwas, das wie personenbezogene Daten aussieht.",
    errLocation: "Wählen Sie einen Punkt innerhalb von Plovdiv.",
    errConfirmation: "Bitte beide Bestätigungen ankreuzen.",
    errTooManyPhotos: "Laden Sie höchstens 3 Fotos hoch.",
    errPhotoLarge: "Jedes Foto darf höchstens 5 MB groß sein.",
    errPhotoType: "Nur JPEG-, PNG- oder WebP-Fotos sind erlaubt.",
    errPhotoInvalid: "Das Foto konnte nicht verarbeitet werden."
  },
  admin: {
    title: "Meldungsmoderation",
    lead: "Bürgermeldungen vor der Veröffentlichung prüfen. Der Zugang ist geschützt.",
    tokenLabel: "Admin-Token",
    tokenPlaceholder: "Token eingeben",
    signIn: "Anmelden",
    signOut: "Abmelden",
    authError: "Ungültiges Token.",
    refresh: "Aktualisieren",
    pendingTitle: "Ausstehende Prüfung",
    noPending: "Keine ausstehenden Meldungen.",
    publicStatus: "Öffentlicher Status",
    rejectReason: "Ablehnungsgrund (optional)",
    approve: "Freigeben & veröffentlichen",
    reject: "Ablehnen",
    publishedTitle: "Veröffentlichte Meldungen",
    noPublished: "Keine veröffentlichten Bürgermeldungen.",
    saveStatus: "Status speichern",
    editDetails: "Meldungsdetails",
    kind: "Datensatztyp",
    kindFix: "Problemmeldung",
    kindHistory: "Historischer Beitrag",
    saveDetails: "Details speichern",
    titleBg: "Titel (BG)",
    titleEn: "Titel (EN, optional)",
    descriptionBg: "Beschreibung (BG)",
    descriptionEn: "Beschreibung (EN, optional)",
    category: "Kategorie",
    latitude: "Breitengrad",
    longitude: "Längengrad",
    addressBg: "Adresse/Wahrzeichen (BG, optional)",
    addressEn: "Adresse/Wahrzeichen (EN, optional)",
    photos: "Fotos",
    hidePhoto: "Foto ausblenden",
    hiddenPhoto: "Ausgeblendetes Foto",
    moderationWarning:
      "Veröffentlichen Sie Fotos nur, wenn sie keine Gesichter, Kinder, Kennzeichen, Dokumente, private Innenräume oder persönlichen Informationen enthalten.",
    submitted: "Eingereicht",
    loading: "Wird geladen…",
    actionError: "Die Aktion ist fehlgeschlagen."
  },
  adminCommunity: {
    title: "Freiwilligeninitiativen",
    lead:
      "Echte Bürgergruppen und Freiwilligenkampagnen mit öffentlichen Links hinzufügen und aktualisieren.",
    tokenLabel: "Admin-Token",
    tokenPlaceholder: "Token eingeben",
    signIn: "Anmelden",
    signOut: "Abmelden",
    authError: "Ungültiges Token.",
    refresh: "Aktualisieren",
    discoveryTitle: "KI-/Online-Suche",
    discoveryLead:
      "Öffentliche Seiten und Beiträge durchsuchen. Ergebnisse schlagen nur Quellen vor; ein Administrator wählt, was gespeichert wird.",
    queryLabel: "Suche",
    queryPlaceholder: "z. B. Plovdiv Freiwillige Reinigung Haltestellen",
    find: "Online finden",
    sourceUrl: "Quell-URL",
    inspectUrl: "URL prüfen",
    noCandidates: "Keine Ergebnisse gefunden.",
    useCandidate: "Als Quelle verwenden",
    formTitle: "Initiative hinzufügen oder aktualisieren",
    id: "ID (optional)",
    titleBg: "Titel (BG)",
    titleEn: "Titel (EN)",
    summaryBg: "Zusammenfassung (BG)",
    summaryEn: "Zusammenfassung (EN, optional)",
    category: "Kategorie",
    status: "Status",
    organizerBg: "Organisator (BG)",
    organizerEn: "Organisator (EN, optional)",
    organizerType: "Organisatortyp",
    website: "Website",
    facebook: "Facebook",
    donationUrl: "Spendenlink (optional)",
    callToActionBg: "Handlungsaufruf (BG, optional)",
    callToActionEn: "Handlungsaufruf (EN, optional)",
    addressBg: "Adresse/Gebiet (BG)",
    addressEn: "Adresse/Gebiet (EN, optional)",
    latitude: "Breitengrad",
    longitude: "Längengrad",
    relatedProjects: "Zugehörige Projekt-IDs (kommagetrennt)",
    tags: "Tags (kommagetrennt)",
    sourceTitle: "Quelltitel",
    sourceUrlLabel: "Quelllink",
    save: "Initiative speichern",
    saved: "Initiative gespeichert.",
    existingTitle: "Gespeicherte Initiativen",
    noExisting: "Keine gespeicherten Initiativen.",
    edit: "Bearbeiten",
    loading: "Wird geladen…",
    actionError: "Die Aktion ist fehlgeschlagen."
  }
};

const fr: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Projets publics, argent public, problèmes publics — présentés clairement.",
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    theme: "Thème clair / sombre",
    langName: "Langue",
    langSwitch: "Choisir la langue"
  },
  nav: {
    home: "Accueil",
    history: "Histoire",
    mayors: "Maires",
    people: "Personnalités",
    places: "Lieux",
    stories: "Récits",
    education: "Éducation",
    overview: "Aperçu",
    fixMap: "Carte",
    projects: "Projets",
    community: "Bénévoles",
    archive: "Archives",
    sources: "Sources"
  },
  overview: {
    eyebrow: "Aperçu visuel",
    title: "Aperçu en graphiques",
    lead:
      "Une vue d'ensemble des projets suivis et de l'argent public de Plovdiv — par statut, catégorie et année, avec sources.",
    asOf: "Données à jour en juin 2026",
    statProjects: "projets suivis",
    statPostponed: "projets reportés",
    statCapital2025: "programme d'investissement 2025",
    statCapital2026: "programme d'investissement 2026 (provisoire)",
    unitProjects: "Nombre de projets suivis",
    unitSharePercent: "Part du programme d'investissement (%)",
    unitEur: "Montants en euros (€)",
    byStatusTitle: "Projets par statut",
    byCategoryTitle: "Projets par catégorie",
    byYearTitle: "Projets par année budgétaire",
    sector2025Title: "Programme d'investissement 2025 par secteur",
    funding2026Title: "Financement du programme d'investissement 2026",
    capitalTrendTitle: "Programme d'investissement par année",
    capitalTrendNote:
      "Programme d'investissement par année (en BGN). Les chiffres 2013-2018 proviennent de décisions du Conseil municipal ; les années plus récentes utilisent des pages officielles et des publications publiques. 2026 est provisoire et convertie depuis environ 87 M€ au taux de 1,95583.",
    totalTrendTitle: "Budget total de Plovdiv par année",
    totalTrendNote:
      "Budget annuel total de la municipalité de Plovdiv (en BGN). Les archives incluent l'exécution de 2010 et les budgets adoptés pour 2011-2018 ; les valeurs de 2020, 2022 et 2024 restent approximatives/arrondies. Chaque année renvoie à une source publique.",
    historyNote:
      "Les chiffres proviennent de sources publiques (budgets municipaux et publications médiatiques). Vérifiez auprès des documents originaux avant de citer une valeur précise.",
    year2025: "2025",
    year2026: "2026 (provisoire)",
    sourcesNote: "Toutes les valeurs ont des sources publiques.",
    viewProjects: "Voir les projets"
  },
  footer: {
    blurb:
      "Un projet de données publiques à but non lucratif pour Plovdiv. Sans comptes, sans commentaires, sans base de données.",
    explore: "Explorer",
    civic: "Données citoyennes",
    about: "À propos",
    privacy: "Confidentialité",
    moderation: "Modération",
    community: "Bénévoles",
    methodology: "Méthodologie",
    sources: "Sources",
    note: "Open Plovdiv · données publiques pour Plovdiv",
    dataNote: "Données issues de sources publiques · vérifiez la source et la date de chaque fiche.",
    rights: "Données publiques"
  },
  common: {
    all: "Tous",
    accessed: "consulté",
    source: "Source",
    loading: "Chargement…",
    error: "Une erreur est survenue.",
    backHome: "Retour à l'accueil",
    noSource: "Aucune source publique.",
    breadcrumb: "Fil d’Ariane",
    zoomIn: "Agrandir",
    zoomOut: "Réduire"
  },
  home: {
    eyebrow: "L'une des plus anciennes villes du monde",
    lead:
      "Plovdiv est habitée sans interruption depuis plus de 8 000 ans. Ses anciens noms marquent différentes dominations et cultures — Eumolpias thrace, Philippopolis/Trimontium romaine et Filibe ottomane. En 1885, la ville devient centrale dans l'Unification de la Bulgarie, lorsque la Roumélie orientale rejoint la Principauté de Bulgarie.",
    ctaHistory: "Explorer la chronologie",
    ctaMayors: "Les maires de Plovdiv",
    statYearsValue: "8000+",
    statYears: "ans d'histoire",
    statEras: "époques",
    statMayors: "maires",
    statLandmarks: "monuments",
    featuredTitle: "Moments d'histoire",
    civicTitle: "Données citoyennes sur la ville d'aujourd'hui",
    civicLead:
      "Au-delà de l'histoire, Open Plovdiv tient aussi des données publiques sur la ville moderne — budget, projets, signalements citoyens et bénévoles, chacun avec une source publique.",
    ctaMap: "Ouvrir la carte des problèmes",
    statsLabel: "Données suivies",
    statProjects: "projets suivis",
    statReportsValue: "En direct",
    statReports: "signalements modérés",
    statCommunity: "initiatives bénévoles",
    exploreTitle: "Par où commencer",
    cardMapEyebrow: "Carte",
    cardMapTitle: "Carte des problèmes",
    cardMapText:
      "Consultez les signalements citoyens publiés par catégorie et statut, avec les projets publics à proximité.",
    cardProjectsEyebrow: "Projets",
    cardProjectsTitle: "Projets publics",
    cardProjectsText:
      "Recherchez et filtrez les fiches de projet avec budget, statut et sources.",
    cardCommunityEyebrow: "Bénévoles",
    cardCommunityTitle: "Initiatives citoyennes",
    cardCommunityText:
      "Groupes et campagnes organisant nettoyages, entretien des arrêts, parcs et travaux de quartier.",
    cardArchiveEyebrow: "Archives",
    cardArchiveTitle: "Maires et données historiques",
    cardArchiveText:
      "Une chronologie interne complète des mandats de maire, anciens états financiers et programmes municipaux.",
    cardMayorsEyebrow: "Maires",
    cardMayorsTitle: "Tous les maires de Plovdiv",
    cardMayorsText:
      "Chronologie détaillée de 1878 au mandat en cours, avec recherche, siècles et sources.",
    latestProjects: "Projets récemment mis à jour",
    latestReports: "Signalements récemment ajoutés",
    liveReportsTitle: "De vrais signalements après modération",
    liveReportsText:
      "La carte n'affiche désormais que les signalements citoyens soumis via le formulaire et approuvés par un modérateur.",
    viewAll: "Tout voir",
    noticeTitle: "Données et sources",
    notice:
      "Les données sont à jour en juin 2026. Le budget 2025 est adopté, tandis que le programme d'investissement 2026 est provisoire. Chaque fiche renvoie à une source publique.",
    noticeSources: "Voir les sources",
    noticeMethodology: "la méthodologie"
  },
  history: {
    eyebrow: "La chronologie de la ville",
    title: "L'histoire de Plovdiv",
    lead:
      "Des établissements préhistoriques des environs aux époques thrace, romaine et ottomane, jusqu’à l’Unification et au Plovdiv actuel.",
    timelineTitle: "Chronologie",
    timelineLead:
      "Les moments clés de l'histoire de la ville, classés par époque. Chaque entrée renvoie à une source publique.",
    erasTitle: "Les époques de Plovdiv",
    erasNav: "Époques",
    landmarksTitle: "Monuments",
    landmarksLead:
      "Des monuments qui racontent l'histoire de la ville — de la citadelle thrace à la vieille ville de la Renaissance.",
    mayorsTitle: "Les maires de Plovdiv",
    mayorsLead:
      "68 mandats de la Libération à aujourd'hui — une chronologie détaillée avec biographies et sources publiques.",
    mayorsCta: "Voir tous les maires",
    sourceNote:
      "Les données historiques sont synthétisées à partir de sources publiques (Wikipédia et pages officielles). Vérifiez la source originale avant de citer un fait précis.",
    statYears: "ans d'histoire",
    statEras: "époques",
    statLandmarks: "monuments",
    eraLabels: {
      prehistory: "Préhistoire",
      thracian: "Époque thrace",
      roman: "Époque romaine",
      medieval: "Moyen Âge",
      ottoman: "Époque ottomane",
      revival: "Renaissance nationale",
      liberation: "Libération et Unification",
      modern: "Époque moderne"
    },
    eraBlurbs: {
      prehistory: "Des habitats néolithiques dans la région de Plovdiv.",
      thracian: "L'Eumolpias thrace et la Philippopolis de Philippe II de Macédoine.",
      roman: "Trimontium — une brillante cité romaine avec théâtre et stade.",
      medieval: "Des siècles de contrôle alternant entre la Bulgarie et Byzance.",
      ottoman: "Cinq siècles sous le nom de Filibe — un carrefour des Balkans.",
      revival: "L'éveil éducatif et ecclésiastique bulgare.",
      liberation: "La Libération, la capitale de la Roumélie orientale et l'Unification.",
      modern: "La ville des foires et une capitale européenne de la culture."
    }
  },
  archive: {
    eyebrow: "Archives historiques",
    title: "Maires, budgets et programmes municipaux",
    lead:
      "Une archive interne de la gouvernance de Plovdiv : mandats de maire, états financiers historiques, programmes culturels et sociaux, avec sources visibles.",
    statMayors: "mandats de maire",
    statFinance: "états financiers historiques",
    statProgrammes: "programmes et événements",
    statDocuments: "documents primaires",
    currentMayor: "Maire en exercice",
    financeTitle: "Chiffres financiers historiques",
    financeLead:
      "Valeurs nominales issues de sources historiques. Les anciens montants en levs ne sont pas directement comparables au BGN moderne et sont présentés comme repères d'archives.",
    programmesTitle: "Ce que la municipalité a organisé",
    programmesLead:
      "Une sélection de fiches d'actions sociales, culturelles et de gouvernance reliant les dirigeants de la ville à de vrais programmes publics.",
    documentsTitle: "Documents primaires",
    documentsLead:
      "Une première couche de courts extraits transcrits d'actes municipaux et du Journal officiel. Chaque extrait renvoie au document public complet et aux fiches liées.",
    transcriptLabel: "Extrait transcrit",
    linkedRecords: "Fiches liées",
    documentTypes: {
      municipal_decision: "décision municipale",
      state_gazette_decree: "décret d'État",
      municipal_rule: "règlement municipal",
      council_minutes: "procès-verbal",
      period_press: "presse d'époque",
      other: "document"
    },
    transcriptionTypes: {
      excerpt: "extrait",
      full: "texte intégral",
      diplomatic_excerpt: "extrait diplomatique"
    },
    mayorsTitle: "Chronologie complète des maires",
    mayorsLead:
      "Il s'agit d'une copie interne des archives officielles de la municipalité de Plovdiv, complétée par le mandat en cours issu du Registre administratif.",
    amountLabel: "Montant",
    yearLabel: "Année",
    sourceLabel: "Source",
    noAmount: "montant non publié"
  },
  mayors: {
    eyebrow: "Gouvernance municipale",
    title: "Tous les maires de Plovdiv",
    lead:
      "Une chronologie complète des mandats de maire, du premier maire après la Libération en 1878 jusqu'au maire en exercice en 2026.",
    sourceNote:
      "La base est la page officielle « Maires de Plovdiv » de la municipalité de Plovdiv. Le mandat en cours est ajouté depuis le Registre administratif de Bulgarie, car la liste historique municipale s'arrête encore au mandat 2019-2023.",
    statTerms: "mandats de maire",
    statPeople: "personnes différentes",
    statYears: "années couvertes",
    statCurrent: "maire en exercice",
    search: "Rechercher",
    searchPlaceholder: "Nom, année ou période",
    century: "Siècle",
    status: "Statut",
    allCenturies: "Tous les siècles",
    allStatuses: "Tous",
    currentOnly: "Maire en exercice seulement",
    actingOnly: "Maires par intérim seulement",
    reset: "Effacer les filtres",
    count: (n: number) => `${n} ${plural(n, "mandat", "mandats")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} sur ${total} ${plural(total, "mandat", "mandats")}`,
    empty: "Aucun mandat ne correspond aux filtres sélectionnés.",
    timelineTitle: "Chronologie des mandats",
    timelineLead:
      "Les mandats regroupés par époque politique. Faites défiler les périodes pour suivre l'évolution de la charge dans le temps ; la liste détaillée ci-dessous reste filtrable.",
    detailsTitle: "Liste détaillée",
    sourcesTitle: "Vérification de la couverture",
    sourcesText:
      "Les archives locales contiennent les 65 mandats de la liste municipale officielle, plus le mandat en cours de Kostadin Dimitrov.",
    termNumber: "Mandat",
    years: "Années",
    duration: "Durée approx.",
    source: "Source / plus d'informations",
    currentBadge: "En exercice",
    actingBadge: "Maire par intérim",
    officialArchive: "Liste officielle",
    currentRegistry: "Registre administratif",
    yearsApprox: (n: number) => `${n} ${plural(n, "an", "ans")}`,
    centuryLabel: (century: number) => `${century}e siècle`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Ouvrir la source",
    profile: "Profil",
    backToAll: "Retour à tous les maires",
    otherTerms: "Autres mandats de la même personne",
    moreInfo: "Plus d'informations",
    biography: "Biographie",
    imageCredit: "Crédit photo",
    officialProfile: "Source officielle",
    referenceSource: "Source complémentaire",
    moreInfoLink: "Plus d'informations",
    wikipediaArticle: "Article Wikipédia",
    wikipediaSearch: "Rechercher sur Wikipédia",
    birthplaceLabel: "Lieu de naissance",
    educationLabel: "Formation",
    rolesLabel: "Autres fonctions exercées",
    profileLinks: "Profil et liens",
    connectionsTitle: "Liens entre les maires",
    connectionsLead:
      "Quels maires ont servi plusieurs fois et lesquels sont liés par la famille.",
    multiTermTitle: "Maires à mandats multiples",
    familyTitle: "Familles et dynasties",
    legendSame: "Même maire (mandat répété)",
    legendFamily: "Lien familial",
    legendKilled: "Tué",
    legendCurrent: "En exercice",
    fateHeading: "Destin",
    fateLabels: {
      killed: "Tué",
      executed: "Exécuté",
      assassinated: "Assassiné",
      died_in_office: "Décédé en fonction"
    },
    portraitNote: "Les portraits historiques sont dans le domaine public.",
    portraitAlt: (name: string) => `Portrait de ${name}`,
    birthTitle: "Où sont nés les maires",
    birthLead:
      "Les lieux de naissance des maires documentés, sur la carte. Cliquez sur un point pour voir les noms.",
    birthByTown: "Lieux de naissance par nombre de maires",
    birthStatTowns: "villes de naissance",
    birthStatCountries: "pays",
    birthPopupMayors: "Maires",
    prevTerm: "Précédent",
    nextTerm: "Suivant"
  },
  projects: {
    eyebrow: "Projets publics",
    title: "Projets",
    lead:
      "Recherchez par titre et filtrez par catégorie, statut et année. Chaque projet a sa propre page.",
    dataNotice:
      "Il n'existe pas de liste publique officielle unique des projets achevés en 2025. Les projets sont donc étiquetés uniquement selon la source disponible : financement démarré/attendu en 2026, nouveau pour 2026, ou reporté avec 0 BGN pour 2025-2026.",
    search: "Rechercher",
    searchPlaceholder: "ex. trottoir, parc, arrêt",
    category: "Catégorie",
    status: "Statut",
    year: "Année",
    reset: "Effacer les filtres",
    count: (n: number) => `${n} ${plural(n, "projet", "projets")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} sur ${total} ${plural(total, "projet", "projets")}`,
    empty: "Aucun projet ne correspond aux filtres sélectionnés."
  },
  community: {
    eyebrow: "Participation citoyenne",
    title: "Initiatives bénévoles",
    lead:
      "De vrais groupes et campagnes de Plovdiv qui mobilisent des bénévoles pour le nettoyage, la rénovation et l'entretien des lieux publics.",
    dataNotice:
      "Les fiches sont découvertes par recherche IA dans des sources publiques ou ajoutées par un administrateur. Chaque initiative doit conserver des liens visibles vers un groupe, un site web ou une publication publique afin de ne pas être confondue avec un projet municipal officiel sans source.",
    search: "Rechercher",
    searchPlaceholder: "ex. arrêts, Maritsa, Lauta",
    category: "Catégorie",
    status: "Statut",
    organizer: "Organisateur",
    links: "Liens",
    sources: "Sources",
    relatedProjects: "Projets publics liés",
    noRelatedProjects: "Aucun projet public lié.",
    discovered: "Découvert par",
    lastChecked: "Dernière vérification",
    viewSource: "Source",
    contact: "Contact / groupe",
    reset: "Effacer les filtres",
    count: (n: number) => `${n} ${plural(n, "initiative", "initiatives")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} sur ${total} ${plural(total, "initiative", "initiatives")}`,
    empty: "Aucune initiative ne correspond aux filtres sélectionnés.",
    adminCta: "Admin : ajouter ou vérifier une initiative",
    seeProblems: "Voir les problèmes où vous pouvez aider",
    donate: "Faire un don à l'organisation",
    acceptsDonations: "Accepte les dons",
    donationsFilter: "Seulement celles acceptant des dons",
    donationDisclaimer: "Open Plovdiv n'accepte ni ne traite aucun don. Les liens « Faire un don » mènent directement aux pages propres aux organisations."
  },
  project: {
    breadcrumb: "Projets",
    keyFacts: "Faits clés",
    budget: "Budget",
    year: "Année",
    funding: "Financement",
    status: "Statut",
    district: "Arrondissement",
    location: "Emplacement",
    notSpecified: "Non précisé",
    sources: "Sources",
    sourcesNote:
      "Les données du projet sont collectées à partir de sources publiques. Pour les détails officiels, consultez la source originale.",
    noteLabel: "Remarque",
    noAmount: "Montant non publié.",
    approxLocation: "Emplacement approximatif (par arrondissement).",
    provisional: "Données provisoires",
    relatedBudget: "Ligne budgétaire liée",
    noRelatedBudget: "Aucune ligne budgétaire liée.",
    communityInitiatives: "Initiatives bénévoles",
    communityInitiativesText:
      "Groupes ou campagnes citoyennes liés à ce secteur ou à ce thème. Ce n'est pas un statut officiel de projet.",
    noCommunityInitiatives: "Aucune initiative bénévole liée.",
    nearbyReports: "Signalements à proximité",
    noNearby: "Aucun signalement publié dans un rayon de 1 km.",
    nearbyReportsText:
      "La carte publique n'affiche que les signalements citoyens modérés. Ouvrez la carte pour voir les signalements actuellement publiés autour de cette zone.",
    timeline: "Chronologie",
    noTimeline: "Aucune chronologie ajoutée.",
    updated: "Mis à jour",
    mapLabel: "Carte du projet"
  },
  fixMap: {
    eyebrow: "Carte des problèmes",
    title: "Carte des problèmes de la ville",
    lead:
      "Signalements citoyens publiés sans données personnelles. Filtrez par catégorie et statut, consultez les détails et les projets publics à proximité.",
    notice:
      "La carte n'affiche que les signalements soumis via le formulaire et approuvés par un modérateur. Le statut indique si une fiche est vérifiée, envoyée, en cours ou close.",
    category: "Catégorie",
    allCategories: "Toutes les catégories",
    status: "Statut",
    allStatuses: "Tous les statuts",
    radius: "Projets à proximité",
    radius500: "dans un rayon de 500 m",
    radius1: "dans un rayon de 1 km",
    radius2: "dans un rayon de 2 km",
    visible: "Fiches visibles",
    selectTitle: "Sélectionnez un signalement",
    selectHint:
      "Cliquez sur un marqueur pour voir les détails, le statut et les projets à proximité.",
    emptyTitle: "Aucun signalement publié pour l'instant",
    emptyText:
      "Les signalements soumis apparaissent ici après examen et approbation par un modérateur.",
    noFilterResults: "Aucun signalement ne correspond à ces filtres",
    legend: "Légende",
    statusesTitle: "Ce que signifient les statuts",
    officialTitle: "Signalement officiel",
    officialText:
      "Pour les vrais problèmes, utilisez les canaux officiels de la municipalité ou de l'administration d'arrondissement. Open Plovdiv accepte les signalements citoyens examinés avant publication, mais ne remplace pas le signalement officiel.",
    officialLink: "Municipalité de Plovdiv",
    statusLabel: "Statut",
    nearbyProjects: "Projets à proximité",
    noNearbyRadius: "Aucun projet dans le rayon sélectionné.",
    loadErrorTitle: "Échec du chargement des données",
    loadErrorText:
      "Vérifiez que les fichiers JSON publics ont été générés avec make data.",
    reportCta: "Signaler un problème",
    communityBadge: "Signalement citoyen",
    lastUpdated: "Mis à jour",
    justNow: "à l'instant",
    liveNote: "La carte se rafraîchit automatiquement toutes les 30 secondes.",
    newReports: "Nouveaux signalements : {count}",
    downloadCommunityData: "Télécharger les données des signalements citoyens"
  },
  civic: {
    title: "Comment vous pouvez aider",
    lead:
      "Des problèmes différents appellent des actions différentes. Certains relèvent de la municipalité ; d'autres peuvent aussi être améliorés par les citoyens et les bénévoles.",
    trackOfficial: "Nécessite une action officielle",
    trackOfficialText:
      "Les routes dangereuses, l'éclairage, le drainage et les réparations d'infrastructure doivent être pris en charge par la municipalité ou l'institution responsable.",
    trackCivic: "Ouvert à la participation citoyenne",
    trackCivicText:
      "Les nettoyages de déchets, les petites améliorations vertes, le repérage des obstacles à l'accessibilité et la documentation peuvent être organisés par les citoyens et les groupes.",
    trackBoth: "Responsabilité partagée",
    whatYouCanDo: "Ce que vous pouvez faire",
    actReportOfficial: "Le signaler à la municipalité",
    actJoinGroup: "Rejoindre un groupe citoyen",
    actAddReport: "Marquer le problème sur la carte",
    actDocument: "Aider à le documenter avec des photos",
    actFollow: "Suivre les progrès",
    groupsTitle: "Groupes qui peuvent aider",
    noGroups: "Aucun groupe n'est encore répertorié pour cette catégorie.",
    seeAllGroups: "Voir tous les groupes de bénévoles"
  },
  sources: {
    eyebrow: "Vérifiabilité",
    title: "Sources des données",
    lead:
      "Chaque fiche du site renvoie à une source publique. Voici les principales sources utilisées et à quoi elles servent.",
    colSource: "Source",
    colUsedFor: "Utilisée pour",
    colLimits: "Limites",
    colAccessed: "Consultée"
  },
  methodology: {
    eyebrow: "Comment ça marche",
    title: "Méthodologie",
    lead:
      "L'IA recherche des sources publiques, extrait des fiches de projet et de budget, et les vérifie au regard des schémas, URL, montants et coordonnées avant publication. Les sources restent visibles, car l'IA peut toujours se tromper.",
    collectTitle: "Recherche par IA",
    collectText:
      "L'IA trouve et compare des sources publiques — le budget et les décisions de la municipalité de Plovdiv, le programme d'investissement et les médias locaux — et chaque fiche inclut un lien vers la source utilisée.",
    verifyTitle: "Vérification par IA",
    verifyText:
      "L'IA extrait et vérifie les champs, statuts, URL, montants, années, coordonnées et l'absence de données personnelles dans les signalements. Les schémas JSON valident ensuite la structure avant la construction.",
    aiTitle: "IA",
    aiText:
      "La recherche, la synthèse et la vérification sont effectuées par l'IA. Lorsqu'une source ne publie pas de montant, de statut ou de fiche d'achèvement, le site doit l'indiquer comme donnée manquante ou provisoire au lieu de l'inventer.",
    correctTitle: "Corrections",
    correctText:
      "Une correction doit ajouter ou modifier une source publique, mettre à jour le JSON organisé et réussir la validation automatisée et la construction."
  },
  privacy: {
    eyebrow: "Aucune donnée personnelle",
    title: "Confidentialité",
    lead:
      "La première version fonctionne sans comptes d'utilisateur, sans commentaires, sans votes ni collecte publique de données personnelles.",
    notCollectTitle: "Ce que nous ne collectons pas",
    notCollectText:
      "Aucun nom, e-mail, numéro de téléphone, compte ni adresse privée exacte dans les signalements.",
    beforeTitle: "Signalements citoyens",
    beforeText:
      "Les signalements collectent une catégorie, un court texte, un point approximatif sur la carte et des photos facultatives. Les adresses IP ne servent qu'à un hachage temporaire pour limiter le débit et ne sont jamais stockées en clair."
  },
  moderation: {
    eyebrow: "Signalements citoyens examinés",
    title: "Modération",
    lead:
      "Les citoyens peuvent soumettre des signalements sur des problèmes de la ville. Chaque signalement est examiné par un éditeur et publié uniquement s'il est sûr et d'intérêt public.",
    notice:
      "La modération est prudente : les problèmes urbains vérifiables et sans données personnelles sont publiés — pas les insultes, accusations ou campagnes politiques. Les photos ne sont publiées qu'après examen et peuvent être masquées."
  },
  notFound: {
    eyebrow: "Erreur 404",
    title: "Page introuvable",
    text: "Le lien est peut-être obsolète ou mal saisi. Revenez à l'accueil ou choisissez une section."
  },
  reportForm: {
    eyebrow: "Signalement citoyen",
    title: "Soumettre un signalement",
    lead:
      "Décrivez un problème public de la ville et marquez son emplacement sur la carte. Un éditeur examine chaque signalement avant qu'il n'apparaisse sur la carte.",
    notice:
      "N'inscrivez aucune donnée personnelle — noms, numéros de téléphone, e-mails ou adresses privées exactes. Les photos sont examinées manuellement et ne sont pas publiées avant approbation.",
    category: "Catégorie",
    titleLabel: "Titre court",
    titlePlaceholder: "ex. trottoir inégal près d'un arrêt",
    description: "Description",
    descriptionPlaceholder: "Décrivez le problème brièvement et objectivement.",
    photos: "Photos",
    photoHint:
      "Facultatif, jusqu'à 3 photos, 5 Mo maximum chacune. Les métadonnées EXIF/GPS sont supprimées et les photos converties avant examen.",
    location: "Emplacement",
    locationHint: "Cliquez sur la carte pour marquer l'emplacement.",
    selected: "Point sélectionné",
    noLocation: "Aucun point sélectionné pour l'instant",
    confirmNoPersonal: "Je confirme que ce signalement ne contient aucune donnée personnelle.",
    confirmPublicInterest: "Je confirme qu'il s'agit d'une question d'intérêt public.",
    submit: "Soumettre le signalement",
    submitting: "Envoi…",
    successTitle: "Merci !",
    successText:
      "Votre signalement a été reçu et sera examiné avant publication. Numéro de référence :",
    submitAnother: "Soumettre un autre signalement",
    backToMap: "Retour à la carte",
    errorGeneric: "Le signalement n'a pas pu être envoyé. Veuillez réessayer.",
    errRateLimited: "Trop de signalements en peu de temps. Veuillez réessayer plus tard.",
    errCategory: "Choisissez une catégorie valide.",
    errTitle: "Le titre doit comporter entre 3 et 120 caractères.",
    errDescription: "La description doit comporter entre 10 et 1000 caractères.",
    errPersonalData: "Le texte contient quelque chose qui ressemble à une donnée personnelle.",
    errLocation: "Choisissez un point situé dans Plovdiv.",
    errConfirmation: "Veuillez cocher les deux confirmations.",
    errTooManyPhotos: "Téléversez au maximum 3 photos.",
    errPhotoLarge: "Chaque photo doit faire 5 Mo ou moins.",
    errPhotoType: "Seules les photos JPEG, PNG ou WebP sont autorisées.",
    errPhotoInvalid: "La photo n'a pas pu être traitée."
  },
  admin: {
    title: "Modération des signalements",
    lead: "Examinez les signalements citoyens avant publication. L'accès est protégé.",
    tokenLabel: "Jeton administrateur",
    tokenPlaceholder: "Saisir le jeton",
    signIn: "Se connecter",
    signOut: "Se déconnecter",
    authError: "Jeton invalide.",
    refresh: "Actualiser",
    pendingTitle: "En attente d'examen",
    noPending: "Aucun signalement en attente.",
    publicStatus: "Statut public",
    rejectReason: "Motif de rejet (facultatif)",
    approve: "Approuver et publier",
    reject: "Rejeter",
    publishedTitle: "Signalements publiés",
    noPublished: "Aucun signalement citoyen publié.",
    saveStatus: "Enregistrer le statut",
    editDetails: "Détails du signalement",
    kind: "Type de fiche",
    kindFix: "Signalement de problème",
    kindHistory: "Contribution historique",
    saveDetails: "Enregistrer les détails",
    titleBg: "Titre (BG)",
    titleEn: "Titre (EN, facultatif)",
    descriptionBg: "Description (BG)",
    descriptionEn: "Description (EN, facultatif)",
    category: "Catégorie",
    latitude: "Latitude",
    longitude: "Longitude",
    addressBg: "Adresse/repère (BG, facultatif)",
    addressEn: "Adresse/repère (EN, facultatif)",
    photos: "Photos",
    hidePhoto: "Masquer la photo",
    hiddenPhoto: "Photo masquée",
    moderationWarning:
      "Ne publiez les photos que si elles ne contiennent ni visages, ni enfants, ni plaques d'immatriculation, ni documents, ni intérieurs privés, ni informations personnelles.",
    submitted: "Soumis",
    loading: "Chargement…",
    actionError: "L'action a échoué."
  },
  adminCommunity: {
    title: "Initiatives bénévoles",
    lead:
      "Ajoutez et mettez à jour de vrais groupes citoyens et campagnes de bénévoles avec des liens publics.",
    tokenLabel: "Jeton administrateur",
    tokenPlaceholder: "Saisir le jeton",
    signIn: "Se connecter",
    signOut: "Se déconnecter",
    authError: "Jeton invalide.",
    refresh: "Actualiser",
    discoveryTitle: "Recherche IA/en ligne",
    discoveryLead:
      "Recherchez des pages et publications publiques. Les résultats ne font que suggérer des sources ; un administrateur choisit ce qu'il enregistre.",
    queryLabel: "Rechercher",
    queryPlaceholder: "ex. bénévoles Plovdiv nettoyage arrêts de bus",
    find: "Rechercher en ligne",
    sourceUrl: "URL de la source",
    inspectUrl: "Inspecter l'URL",
    noCandidates: "Aucun résultat trouvé.",
    useCandidate: "Utiliser comme source",
    formTitle: "Ajouter ou mettre à jour une initiative",
    id: "ID (facultatif)",
    titleBg: "Titre (BG)",
    titleEn: "Titre (EN)",
    summaryBg: "Résumé (BG)",
    summaryEn: "Résumé (EN, facultatif)",
    category: "Catégorie",
    status: "Statut",
    organizerBg: "Organisateur (BG)",
    organizerEn: "Organisateur (EN, facultatif)",
    organizerType: "Type d'organisateur",
    website: "Site web",
    facebook: "Facebook",
    donationUrl: "Lien de don (facultatif)",
    callToActionBg: "Appel à l'action (BG, facultatif)",
    callToActionEn: "Appel à l'action (EN, facultatif)",
    addressBg: "Adresse/zone (BG)",
    addressEn: "Adresse/zone (EN, facultatif)",
    latitude: "Latitude",
    longitude: "Longitude",
    relatedProjects: "ID de projets liés (séparés par des virgules)",
    tags: "Étiquettes (séparées par des virgules)",
    sourceTitle: "Titre de la source",
    sourceUrlLabel: "Lien de la source",
    save: "Enregistrer l'initiative",
    saved: "Initiative enregistrée.",
    existingTitle: "Initiatives enregistrées",
    noExisting: "Aucune initiative enregistrée.",
    edit: "Modifier",
    loading: "Chargement…",
    actionError: "L'action a échoué."
  }
};

const it: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Progetti pubblici, denaro pubblico, problemi pubblici — presentati con chiarezza.",
    skip: "Vai al contenuto",
    menu: "Menu",
    close: "Chiudi",
    theme: "Tema chiaro / scuro",
    langName: "Lingua",
    langSwitch: "Scegli la lingua"
  },
  nav: {
    home: "Inizio",
    history: "Storia",
    mayors: "Sindaci",
    people: "Personalità",
    places: "Luoghi",
    stories: "Racconti",
    education: "Istruzione",
    overview: "Panoramica",
    fixMap: "Mappa",
    projects: "Progetti",
    community: "Volontari",
    archive: "Archivio",
    sources: "Fonti"
  },
  overview: {
    eyebrow: "Panoramica visiva",
    title: "Panoramica in grafici",
    lead:
      "Una visione d'insieme dei progetti monitorati e del denaro pubblico di Plovdiv — per stato, categoria e anno, con le fonti.",
    asOf: "Dati aggiornati a giugno 2026",
    statProjects: "progetti monitorati",
    statPostponed: "progetti rinviati",
    statCapital2025: "programma d'investimenti 2025",
    statCapital2026: "programma d'investimenti 2026 (provvisorio)",
    unitProjects: "Numero di progetti monitorati",
    unitSharePercent: "Quota del programma d'investimenti (%)",
    unitEur: "Importi in euro (€)",
    byStatusTitle: "Progetti per stato",
    byCategoryTitle: "Progetti per categoria",
    byYearTitle: "Progetti per anno di bilancio",
    sector2025Title: "Programma d'investimenti 2025 per settore",
    funding2026Title: "Finanziamento del programma d'investimenti 2026",
    capitalTrendTitle: "Programma d'investimenti per anno",
    capitalTrendNote:
      "Programma d'investimenti per anno (in BGN). I dati 2013-2018 provengono da delibere del Consiglio comunale; gli anni più recenti usano pagine ufficiali e pubblicazioni pubbliche. Il 2026 è provvisorio e convertito da circa 87 M€ al tasso di 1,95583.",
    totalTrendTitle: "Bilancio totale di Plovdiv per anno",
    totalTrendNote:
      "Bilancio annuale totale del Comune di Plovdiv (in BGN). L'archivio include l'esecuzione del 2010 e i bilanci adottati per il 2011-2018; i valori del 2020, 2022 e 2024 restano approssimativi/arrotondati. Ogni anno rimanda a una fonte pubblica.",
    historyNote:
      "Le cifre provengono da fonti pubbliche (bilanci comunali e pubblicazioni dei media). Verificate i documenti originali prima di citare un valore preciso.",
    year2025: "2025",
    year2026: "2026 (provvisorio)",
    sourcesNote: "Tutti i valori hanno fonti pubbliche.",
    viewProjects: "Vai ai progetti"
  },
  footer: {
    blurb:
      "Un progetto di dati pubblici senza scopo di lucro per Plovdiv. Senza account, senza commenti, senza database.",
    explore: "Esplora",
    civic: "Dati civici",
    about: "Informazioni",
    privacy: "Privacy",
    moderation: "Moderazione",
    community: "Volontari",
    methodology: "Metodologia",
    sources: "Fonti",
    note: "Open Plovdiv · dati pubblici per Plovdiv",
    dataNote: "Dati da fonti pubbliche · verifica la fonte e la data di ogni scheda.",
    rights: "Dati pubblici"
  },
  common: {
    all: "Tutti",
    accessed: "consultato",
    source: "Fonte",
    loading: "Caricamento…",
    error: "Si è verificato un errore.",
    backHome: "Torna alla home",
    noSource: "Nessuna fonte pubblica.",
    breadcrumb: "Percorso di navigazione",
    zoomIn: "Ingrandisci",
    zoomOut: "Riduci"
  },
  home: {
    eyebrow: "Una delle città più antiche del mondo",
    lead:
      "Plovdiv è abitata senza interruzioni da oltre 8.000 anni. I suoi antichi nomi indicano dominazioni e culture diverse — Eumolpia tracia, Philippopolis/Trimontium romana e Filibe ottomana. Nel 1885 la città divenne centrale nell'Unificazione della Bulgaria, quando la Rumelia orientale si unì al Principato di Bulgaria.",
    ctaHistory: "Esplora la cronologia",
    ctaMayors: "I sindaci di Plovdiv",
    statYearsValue: "8000+",
    statYears: "anni di storia",
    statEras: "epoche",
    statMayors: "sindaci",
    statLandmarks: "monumenti",
    featuredTitle: "Momenti di storia",
    civicTitle: "Dati civici sulla città di oggi",
    civicLead:
      "Oltre alla storia, Open Plovdiv tiene anche dati pubblici sulla città moderna — bilancio, progetti, segnalazioni dei cittadini e volontari, ognuno con una fonte pubblica.",
    ctaMap: "Apri la mappa dei problemi",
    statsLabel: "Dati monitorati",
    statProjects: "progetti monitorati",
    statReportsValue: "In diretta",
    statReports: "segnalazioni moderate",
    statCommunity: "iniziative di volontariato",
    exploreTitle: "Da dove iniziare",
    cardMapEyebrow: "Mappa",
    cardMapTitle: "Mappa dei problemi",
    cardMapText:
      "Consulta le segnalazioni dei cittadini pubblicate per categoria e stato, con i progetti pubblici nelle vicinanze.",
    cardProjectsEyebrow: "Progetti",
    cardProjectsTitle: "Progetti pubblici",
    cardProjectsText:
      "Cerca e filtra le schede dei progetti con bilancio, stato e fonti.",
    cardCommunityEyebrow: "Volontari",
    cardCommunityTitle: "Iniziative civiche",
    cardCommunityText:
      "Gruppi e campagne che organizzano pulizie, cura delle fermate, parchi e lavori di quartiere.",
    cardArchiveEyebrow: "Archivio",
    cardArchiveTitle: "Sindaci e dati storici",
    cardArchiveText:
      "Una cronologia interna completa dei mandati dei sindaci, vecchi documenti finanziari e programmi comunali.",
    cardMayorsEyebrow: "Sindaci",
    cardMayorsTitle: "Tutti i sindaci di Plovdiv",
    cardMayorsText:
      "Cronologia dettagliata dal 1878 al mandato in corso, con ricerca, secoli e fonti.",
    latestProjects: "Progetti aggiornati di recente",
    latestReports: "Segnalazioni aggiunte di recente",
    liveReportsTitle: "Segnalazioni reali dopo la moderazione",
    liveReportsText:
      "La mappa mostra ora solo le segnalazioni dei cittadini inviate tramite il modulo e approvate da un moderatore.",
    viewAll: "Vedi tutto",
    noticeTitle: "Dati e fonti",
    notice:
      "I dati sono aggiornati a giugno 2026. Il bilancio 2025 è adottato, mentre il programma d'investimenti 2026 è provvisorio. Ogni scheda rimanda a una fonte pubblica.",
    noticeSources: "Vedi le fonti",
    noticeMethodology: "la metodologia"
  },
  history: {
    eyebrow: "La cronologia della città",
    title: "La storia di Plovdiv",
    lead:
      "Dagli insediamenti preistorici della zona alle epoche tracia, romana e ottomana, fino all’Unificazione e alla Plovdiv di oggi.",
    timelineTitle: "Cronologia",
    timelineLead:
      "I momenti chiave della storia della città, ordinati per epoca. Ogni voce rimanda a una fonte pubblica.",
    erasTitle: "Le epoche di Plovdiv",
    erasNav: "Epoche",
    landmarksTitle: "Monumenti",
    landmarksLead:
      "Monumenti che raccontano la storia della città — dalla cittadella tracia alla città vecchia della Rinascita.",
    mayorsTitle: "I sindaci di Plovdiv",
    mayorsLead:
      "68 mandati dalla Liberazione a oggi — una cronologia dettagliata con biografie e fonti pubbliche.",
    mayorsCta: "Vedi tutti i sindaci",
    sourceNote:
      "I dati storici sono sintetizzati da fonti pubbliche (Wikipedia e pagine ufficiali). Verificate la fonte originale prima di citare un fatto preciso.",
    statYears: "anni di storia",
    statEras: "epoche",
    statLandmarks: "monumenti",
    eraLabels: {
      prehistory: "Preistoria",
      thracian: "Epoca tracia",
      roman: "Epoca romana",
      medieval: "Medioevo",
      ottoman: "Epoca ottomana",
      revival: "Rinascita nazionale",
      liberation: "Liberazione e Unificazione",
      modern: "Epoca moderna"
    },
    eraBlurbs: {
      prehistory: "Insediamenti neolitici nell’area più ampia di Plovdiv.",
      thracian: "L'Eumolpiade tracia e la Filippopoli di Filippo II di Macedonia.",
      roman: "Trimontium — una splendida città romana con teatro e stadio.",
      medieval: "Secoli di controllo alternato tra la Bulgaria e Bisanzio.",
      ottoman: "Cinque secoli con il nome di Filibe — un crocevia dei Balcani.",
      revival: "Il risveglio educativo ed ecclesiastico bulgaro.",
      liberation: "La Liberazione, la capitale della Rumelia orientale e l'Unificazione.",
      modern: "La città delle fiere e una capitale europea della cultura."
    }
  },
  archive: {
    eyebrow: "Archivio storico",
    title: "Sindaci, bilanci e programmi comunali",
    lead:
      "Un archivio interno del governo di Plovdiv: mandati dei sindaci, documenti finanziari storici, programmi culturali e sociali, con fonti visibili.",
    statMayors: "mandati di sindaco",
    statFinance: "documenti finanziari storici",
    statProgrammes: "programmi ed eventi",
    statDocuments: "documenti primari",
    currentMayor: "Sindaco in carica",
    financeTitle: "Cifre finanziarie storiche",
    financeLead:
      "Valori nominali da fonti storiche. I vecchi importi in lev non sono direttamente comparabili con il BGN moderno e sono mostrati come riferimenti d'archivio.",
    programmesTitle: "Cosa ha organizzato il comune",
    programmesLead:
      "Una selezione di schede di azioni sociali, culturali e di governo che collegano i leader cittadini a veri programmi pubblici.",
    documentsTitle: "Documenti primari",
    documentsLead:
      "Un primo strato di brevi estratti trascritti da atti comunali e dalla Gazzetta ufficiale. Ogni estratto rimanda al documento pubblico completo e alle schede collegate.",
    transcriptLabel: "Estratto trascritto",
    linkedRecords: "Schede collegate",
    documentTypes: {
      municipal_decision: "delibera comunale",
      state_gazette_decree: "decreto statale",
      municipal_rule: "regolamento comunale",
      council_minutes: "verbale",
      period_press: "stampa d'epoca",
      other: "documento"
    },
    transcriptionTypes: {
      excerpt: "estratto",
      full: "testo integrale",
      diplomatic_excerpt: "estratto diplomatico"
    },
    mayorsTitle: "Cronologia completa dei sindaci",
    mayorsLead:
      "È una copia interna dell'archivio ufficiale del Comune di Plovdiv, integrata con il mandato in corso dal Registro amministrativo.",
    amountLabel: "Importo",
    yearLabel: "Anno",
    sourceLabel: "Fonte",
    noAmount: "importo non pubblicato"
  },
  mayors: {
    eyebrow: "Governo cittadino",
    title: "Tutti i sindaci di Plovdiv",
    lead:
      "Una cronologia completa dei mandati dei sindaci, dal primo sindaco dopo la Liberazione nel 1878 al sindaco in carica nel 2026.",
    sourceNote:
      "La base è la pagina ufficiale « Sindaci di Plovdiv » del Comune di Plovdiv. Il mandato in corso è aggiunto dal Registro amministrativo della Bulgaria, poiché l'elenco storico comunale si ferma ancora al mandato 2019-2023.",
    statTerms: "mandati di sindaco",
    statPeople: "persone diverse",
    statYears: "anni coperti",
    statCurrent: "sindaco in carica",
    search: "Cerca",
    searchPlaceholder: "Nome, anno o periodo",
    century: "Secolo",
    status: "Stato",
    allCenturies: "Tutti i secoli",
    allStatuses: "Tutti",
    currentOnly: "Solo sindaco in carica",
    actingOnly: "Solo sindaci facenti funzione",
    reset: "Cancella i filtri",
    count: (n: number) => `${n} ${plural(n, "mandato", "mandati")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} di ${total} ${plural(total, "mandato", "mandati")}`,
    empty: "Nessun mandato corrisponde ai filtri selezionati.",
    timelineTitle: "Cronologia dei mandati",
    timelineLead:
      "I mandati raggruppati per epoca politica. Scorri i periodi per seguire come l'incarico è cambiato nel tempo; l'elenco dettagliato sotto resta filtrabile.",
    detailsTitle: "Elenco dettagliato",
    sourcesTitle: "Verifica della copertura",
    sourcesText:
      "L'archivio locale contiene tutti i 65 mandati dell'elenco comunale ufficiale, più il mandato in corso di Kostadin Dimitrov.",
    termNumber: "Mandato",
    years: "Anni",
    duration: "Durata appross.",
    source: "Fonte / maggiori informazioni",
    currentBadge: "In carica",
    actingBadge: "Sindaco facente funzione",
    officialArchive: "Elenco ufficiale",
    currentRegistry: "Registro amministrativo",
    yearsApprox: (n: number) => `${n} ${plural(n, "anno", "anni")}`,
    centuryLabel: (century: number) => `${century}° secolo`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Apri la fonte",
    profile: "Profilo",
    backToAll: "Torna a tutti i sindaci",
    otherTerms: "Altri mandati della stessa persona",
    moreInfo: "Maggiori informazioni",
    biography: "Biografia",
    imageCredit: "Crediti foto",
    officialProfile: "Fonte ufficiale",
    referenceSource: "Fonte aggiuntiva",
    moreInfoLink: "Maggiori informazioni",
    wikipediaArticle: "Articolo di Wikipedia",
    wikipediaSearch: "Cerca su Wikipedia",
    birthplaceLabel: "Luogo di nascita",
    educationLabel: "Formazione",
    rolesLabel: "Altre cariche ricoperte",
    profileLinks: "Profilo e link",
    connectionsTitle: "Legami tra i sindaci",
    connectionsLead:
      "Quali sindaci hanno governato più volte e quali sono legati da vincoli familiari.",
    multiTermTitle: "Sindaci con più mandati",
    familyTitle: "Famiglie e dinastie",
    legendSame: "Stesso sindaco (mandato ripetuto)",
    legendFamily: "Legame familiare",
    legendKilled: "Ucciso",
    legendCurrent: "In carica",
    fateHeading: "Destino",
    fateLabels: {
      killed: "Ucciso",
      executed: "Giustiziato",
      assassinated: "Assassinato",
      died_in_office: "Morto in carica"
    },
    portraitNote: "I ritratti storici sono di pubblico dominio.",
    portraitAlt: (name: string) => `Ritratto di ${name}`,
    birthTitle: "Dove sono nati i sindaci",
    birthLead:
      "I luoghi di nascita dei sindaci documentati, sulla mappa. Clicca su un punto per vedere i nomi.",
    birthByTown: "Luoghi di nascita per numero di sindaci",
    birthStatTowns: "città di nascita",
    birthStatCountries: "paesi",
    birthPopupMayors: "Sindaci",
    prevTerm: "Precedente",
    nextTerm: "Successivo"
  },
  projects: {
    eyebrow: "Progetti pubblici",
    title: "Progetti",
    lead:
      "Cerca per titolo e filtra per categoria, stato e anno. Ogni progetto ha la propria pagina.",
    dataNotice:
      "Non esiste un unico elenco pubblico ufficiale dei progetti completati nel 2025. I progetti sono quindi etichettati solo in base alla fonte disponibile: finanziamento avviato/previsto nel 2026, nuovo per il 2026, o rinviato con 0 BGN per il 2025-2026.",
    search: "Cerca",
    searchPlaceholder: "es. marciapiede, parco, fermata",
    category: "Categoria",
    status: "Stato",
    year: "Anno",
    reset: "Cancella i filtri",
    count: (n: number) => `${n} ${plural(n, "progetto", "progetti")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} di ${total} ${plural(total, "progetto", "progetti")}`,
    empty: "Nessun progetto corrisponde ai filtri selezionati."
  },
  community: {
    eyebrow: "Partecipazione civica",
    title: "Iniziative di volontariato",
    lead:
      "Veri gruppi e campagne di Plovdiv che mobilitano volontari per la pulizia, il rinnovo e la cura dei luoghi pubblici.",
    dataNotice:
      "Le schede sono individuate tramite ricerca IA di fonti pubbliche o aggiunte da un amministratore. Ogni iniziativa deve conservare link visibili a un gruppo, un sito web o un post pubblico, per non essere confusa con un progetto comunale ufficiale privo di fonte.",
    search: "Cerca",
    searchPlaceholder: "es. fermate, Maritsa, Lauta",
    category: "Categoria",
    status: "Stato",
    organizer: "Organizzatore",
    links: "Link",
    sources: "Fonti",
    relatedProjects: "Progetti pubblici collegati",
    noRelatedProjects: "Nessun progetto pubblico collegato.",
    discovered: "Individuato da",
    lastChecked: "Ultima verifica",
    viewSource: "Fonte",
    contact: "Contatto / gruppo",
    reset: "Cancella i filtri",
    count: (n: number) => `${n} ${plural(n, "iniziativa", "iniziative")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} di ${total} ${plural(total, "iniziativa", "iniziative")}`,
    empty: "Nessuna iniziativa corrisponde ai filtri selezionati.",
    adminCta: "Admin: aggiungi o verifica un'iniziativa",
    seeProblems: "Vedi i problemi in cui puoi aiutare",
    donate: "Fai una donazione all'organizzazione",
    acceptsDonations: "Accetta donazioni",
    donationsFilter: "Solo chi accetta donazioni",
    donationDisclaimer: "Open Plovdiv non accetta né elabora donazioni. I link « Fai una donazione » rimandano direttamente alle pagine proprie delle organizzazioni."
  },
  project: {
    breadcrumb: "Progetti",
    keyFacts: "Dati chiave",
    budget: "Bilancio",
    year: "Anno",
    funding: "Finanziamento",
    status: "Stato",
    district: "Distretto",
    location: "Posizione",
    notSpecified: "Non specificato",
    sources: "Fonti",
    sourcesNote:
      "I dati del progetto sono raccolti da fonti pubbliche. Per i dettagli ufficiali, consultate la fonte originale.",
    noteLabel: "Nota",
    noAmount: "Importo non pubblicato.",
    approxLocation: "Posizione approssimativa (per distretto).",
    provisional: "Dati provvisori",
    relatedBudget: "Voce di bilancio collegata",
    noRelatedBudget: "Nessuna voce di bilancio collegata.",
    communityInitiatives: "Iniziative di volontariato",
    communityInitiativesText:
      "Gruppi o campagne civiche legati a questa zona o tema. Non è uno stato ufficiale del progetto.",
    noCommunityInitiatives: "Nessuna iniziativa di volontariato collegata.",
    nearbyReports: "Segnalazioni nelle vicinanze",
    noNearby: "Nessuna segnalazione pubblicata entro 1 km.",
    nearbyReportsText:
      "La mappa pubblica mostra solo le segnalazioni dei cittadini moderate. Apri la mappa per vedere le segnalazioni attualmente pubblicate intorno a quest'area.",
    timeline: "Cronologia",
    noTimeline: "Nessuna cronologia aggiunta.",
    updated: "Aggiornato",
    mapLabel: "Mappa del progetto"
  },
  fixMap: {
    eyebrow: "Mappa dei problemi",
    title: "Mappa dei problemi della città",
    lead:
      "Segnalazioni dei cittadini pubblicate senza dati personali. Filtra per categoria e stato, consulta i dettagli e i progetti pubblici nelle vicinanze.",
    notice:
      "La mappa mostra solo le segnalazioni inviate tramite il modulo e approvate da un moderatore. Lo stato indica se una scheda è verificata, inviata, in corso o chiusa.",
    category: "Categoria",
    allCategories: "Tutte le categorie",
    status: "Stato",
    allStatuses: "Tutti gli stati",
    radius: "Progetti nelle vicinanze",
    radius500: "entro 500 m",
    radius1: "entro 1 km",
    radius2: "entro 2 km",
    visible: "Schede visibili",
    selectTitle: "Seleziona una segnalazione",
    selectHint:
      "Clicca su un indicatore per vedere dettagli, stato e progetti nelle vicinanze.",
    emptyTitle: "Ancora nessuna segnalazione pubblicata",
    emptyText:
      "Le segnalazioni inviate compaiono qui dopo l'esame e l'approvazione da parte di un moderatore.",
    noFilterResults: "Nessuna segnalazione corrisponde a questi filtri",
    legend: "Legenda",
    statusesTitle: "Cosa significano gli stati",
    officialTitle: "Segnalazione ufficiale",
    officialText:
      "Per problemi reali, usate i canali ufficiali del comune o dell'amministrazione distrettuale. Open Plovdiv accetta segnalazioni dei cittadini esaminate prima della pubblicazione, ma non sostituisce la segnalazione ufficiale.",
    officialLink: "Comune di Plovdiv",
    statusLabel: "Stato",
    nearbyProjects: "Progetti nelle vicinanze",
    noNearbyRadius: "Nessun progetto entro il raggio selezionato.",
    loadErrorTitle: "Caricamento dei dati non riuscito",
    loadErrorText:
      "Verifica che i file JSON pubblici siano stati generati con make data.",
    reportCta: "Segnala un problema",
    communityBadge: "Segnalazione cittadina",
    lastUpdated: "Aggiornato",
    justNow: "proprio ora",
    liveNote: "La mappa si aggiorna automaticamente ogni 30 secondi.",
    newReports: "Nuove segnalazioni: {count}",
    downloadCommunityData: "Scarica i dati delle segnalazioni dei cittadini"
  },
  civic: {
    title: "Come puoi aiutare",
    lead:
      "Problemi diversi richiedono azioni diverse. Alcuni sono di competenza del comune; altri possono essere migliorati anche dai cittadini e dai volontari.",
    trackOfficial: "Richiede un intervento ufficiale",
    trackOfficialText:
      "Strade pericolose, illuminazione, drenaggio e riparazioni infrastrutturali devono essere gestiti dal comune o dall'istituzione responsabile.",
    trackCivic: "Aperto alla partecipazione civica",
    trackCivicText:
      "Pulizie dai rifiuti, piccoli miglioramenti del verde, mappatura delle barriere all'accessibilità e documentazione possono essere organizzati da cittadini e gruppi.",
    trackBoth: "Responsabilità condivisa",
    whatYouCanDo: "Cosa puoi fare",
    actReportOfficial: "Segnalarlo al comune",
    actJoinGroup: "Unirti a un gruppo di cittadini",
    actAddReport: "Segnare il problema sulla mappa",
    actDocument: "Aiutare a documentarlo con foto",
    actFollow: "Seguire i progressi",
    groupsTitle: "Gruppi che possono aiutare",
    noGroups: "Nessun gruppo è ancora elencato per questa categoria.",
    seeAllGroups: "Vedi tutti i gruppi di volontari"
  },
  sources: {
    eyebrow: "Verificabilità",
    title: "Fonti dei dati",
    lead:
      "Ogni scheda del sito rimanda a una fonte pubblica. Di seguito le principali fonti usate e a cosa servono.",
    colSource: "Fonte",
    colUsedFor: "Usata per",
    colLimits: "Limiti",
    colAccessed: "Consultata"
  },
  methodology: {
    eyebrow: "Come funziona",
    title: "Metodologia",
    lead:
      "L'IA cerca fonti pubbliche, estrae schede di progetto e di bilancio e le verifica rispetto a schemi, URL, importi e coordinate prima della pubblicazione. Le fonti restano visibili, perché l'IA può comunque sbagliare.",
    collectTitle: "Ricerca con l'IA",
    collectText:
      "L'IA trova e confronta fonti pubbliche — il bilancio e le delibere del Comune di Plovdiv, il programma d'investimenti e i media locali — e ogni scheda include un link alla fonte usata.",
    verifyTitle: "Verifica con l'IA",
    verifyText:
      "L'IA estrae e verifica campi, stati, URL, importi, anni, coordinate e l'assenza di dati personali nelle segnalazioni. Gli schemi JSON validano poi la struttura prima della build.",
    aiTitle: "IA",
    aiText:
      "Ricerca, sintesi e verifica sono eseguite dall'IA. Quando una fonte non pubblica un importo, uno stato o una scheda di completamento, il sito deve indicarlo come dato mancante o provvisorio invece di inventarlo.",
    correctTitle: "Correzioni",
    correctText:
      "Una correzione deve aggiungere o modificare una fonte pubblica, aggiornare il JSON curato e superare la validazione automatica e la build."
  },
  privacy: {
    eyebrow: "Nessun dato personale",
    title: "Privacy",
    lead:
      "La prima versione funziona senza account utente, senza commenti, senza votazioni né raccolta pubblica di dati personali.",
    notCollectTitle: "Cosa non raccogliamo",
    notCollectText:
      "Nessun nome, e-mail, numero di telefono, account o indirizzo privato esatto nelle segnalazioni.",
    beforeTitle: "Segnalazioni dei cittadini",
    beforeText:
      "Le segnalazioni raccolgono una categoria, un breve testo, un punto approssimativo sulla mappa e foto facoltative. Gli indirizzi IP sono usati solo come hash temporaneo per limitare la frequenza e non sono mai memorizzati in chiaro."
  },
  moderation: {
    eyebrow: "Segnalazioni dei cittadini esaminate",
    title: "Moderazione",
    lead:
      "I cittadini possono inviare segnalazioni sui problemi della città. Ogni segnalazione è esaminata da un redattore e pubblicata solo se è sicura e di interesse pubblico.",
    notice:
      "La moderazione è prudente: si pubblicano i problemi urbani verificabili e privi di dati personali — non insulti, accuse o campagne politiche. Le foto sono pubblicate solo dopo l'esame e possono essere nascoste."
  },
  notFound: {
    eyebrow: "Errore 404",
    title: "Pagina non trovata",
    text: "Il link potrebbe essere obsoleto o digitato male. Torna alla home o scegli una sezione."
  },
  reportForm: {
    eyebrow: "Segnalazione cittadina",
    title: "Invia una segnalazione",
    lead:
      "Descrivi un problema pubblico della città e segna la sua posizione sulla mappa. Un redattore esamina ogni segnalazione prima che compaia sulla mappa.",
    notice:
      "Non inserire dati personali — nomi, numeri di telefono, e-mail o indirizzi privati esatti. Le foto sono esaminate manualmente e non sono pubblicate prima dell'approvazione.",
    category: "Categoria",
    titleLabel: "Titolo breve",
    titlePlaceholder: "es. marciapiede irregolare vicino a una fermata",
    description: "Descrizione",
    descriptionPlaceholder: "Descrivi il problema in modo breve e oggettivo.",
    photos: "Foto",
    photoHint:
      "Facoltativo, fino a 3 foto, massimo 5 MB ciascuna. I metadati EXIF/GPS sono rimossi e le foto convertite prima dell'esame.",
    location: "Posizione",
    locationHint: "Clicca sulla mappa per segnare la posizione.",
    selected: "Punto selezionato",
    noLocation: "Nessun punto ancora selezionato",
    confirmNoPersonal: "Confermo che questa segnalazione non contiene dati personali.",
    confirmPublicInterest: "Confermo che si tratta di una questione di interesse pubblico.",
    submit: "Invia la segnalazione",
    submitting: "Invio…",
    successTitle: "Grazie!",
    successText:
      "La tua segnalazione è stata ricevuta e sarà esaminata prima della pubblicazione. Numero di riferimento:",
    submitAnother: "Invia un'altra segnalazione",
    backToMap: "Torna alla mappa",
    errorGeneric: "Impossibile inviare la segnalazione. Riprova.",
    errRateLimited: "Troppe segnalazioni in poco tempo. Riprova più tardi.",
    errCategory: "Scegli una categoria valida.",
    errTitle: "Il titolo deve avere tra 3 e 120 caratteri.",
    errDescription: "La descrizione deve avere tra 10 e 1000 caratteri.",
    errPersonalData: "Il testo contiene qualcosa che sembra un dato personale.",
    errLocation: "Scegli un punto all'interno di Plovdiv.",
    errConfirmation: "Spunta entrambe le conferme.",
    errTooManyPhotos: "Carica al massimo 3 foto.",
    errPhotoLarge: "Ogni foto deve essere di 5 MB o meno.",
    errPhotoType: "Sono ammesse solo foto JPEG, PNG o WebP.",
    errPhotoInvalid: "Impossibile elaborare la foto."
  },
  admin: {
    title: "Moderazione delle segnalazioni",
    lead: "Esamina le segnalazioni dei cittadini prima della pubblicazione. L'accesso è protetto.",
    tokenLabel: "Token amministratore",
    tokenPlaceholder: "Inserisci il token",
    signIn: "Accedi",
    signOut: "Esci",
    authError: "Token non valido.",
    refresh: "Aggiorna",
    pendingTitle: "In attesa di esame",
    noPending: "Nessuna segnalazione in attesa.",
    publicStatus: "Stato pubblico",
    rejectReason: "Motivo del rifiuto (facoltativo)",
    approve: "Approva e pubblica",
    reject: "Rifiuta",
    publishedTitle: "Segnalazioni pubblicate",
    noPublished: "Nessuna segnalazione cittadina pubblicata.",
    saveStatus: "Salva lo stato",
    editDetails: "Dettagli della segnalazione",
    kind: "Tipo di scheda",
    kindFix: "Segnalazione di problema",
    kindHistory: "Contributo storico",
    saveDetails: "Salva i dettagli",
    titleBg: "Titolo (BG)",
    titleEn: "Titolo (EN, facoltativo)",
    descriptionBg: "Descrizione (BG)",
    descriptionEn: "Descrizione (EN, facoltativo)",
    category: "Categoria",
    latitude: "Latitudine",
    longitude: "Longitudine",
    addressBg: "Indirizzo/punto di riferimento (BG, facoltativo)",
    addressEn: "Indirizzo/punto di riferimento (EN, facoltativo)",
    photos: "Foto",
    hidePhoto: "Nascondi la foto",
    hiddenPhoto: "Foto nascosta",
    moderationWarning:
      "Pubblica le foto solo se non contengono volti, bambini, targhe, documenti, interni privati o informazioni personali.",
    submitted: "Inviato",
    loading: "Caricamento…",
    actionError: "L'azione non è riuscita."
  },
  adminCommunity: {
    title: "Iniziative di volontariato",
    lead:
      "Aggiungi e aggiorna veri gruppi di cittadini e campagne di volontariato con link pubblici.",
    tokenLabel: "Token amministratore",
    tokenPlaceholder: "Inserisci il token",
    signIn: "Accedi",
    signOut: "Esci",
    authError: "Token non valido.",
    refresh: "Aggiorna",
    discoveryTitle: "Ricerca IA/online",
    discoveryLead:
      "Cerca pagine e post pubblici. I risultati si limitano a suggerire fonti; un amministratore sceglie cosa salvare.",
    queryLabel: "Cerca",
    queryPlaceholder: "es. volontari Plovdiv pulizia fermate dell'autobus",
    find: "Cerca online",
    sourceUrl: "URL della fonte",
    inspectUrl: "Ispeziona l'URL",
    noCandidates: "Nessun risultato trovato.",
    useCandidate: "Usa come fonte",
    formTitle: "Aggiungi o aggiorna un'iniziativa",
    id: "ID (facoltativo)",
    titleBg: "Titolo (BG)",
    titleEn: "Titolo (EN)",
    summaryBg: "Riassunto (BG)",
    summaryEn: "Riassunto (EN, facoltativo)",
    category: "Categoria",
    status: "Stato",
    organizerBg: "Organizzatore (BG)",
    organizerEn: "Organizzatore (EN, facoltativo)",
    organizerType: "Tipo di organizzatore",
    website: "Sito web",
    facebook: "Facebook",
    donationUrl: "Link per donazioni (facoltativo)",
    callToActionBg: "Invito all'azione (BG, facoltativo)",
    callToActionEn: "Invito all'azione (EN, facoltativo)",
    addressBg: "Indirizzo/zona (BG)",
    addressEn: "Indirizzo/zona (EN, facoltativo)",
    latitude: "Latitudine",
    longitude: "Longitudine",
    relatedProjects: "ID dei progetti collegati (separati da virgole)",
    tags: "Tag (separati da virgole)",
    sourceTitle: "Titolo della fonte",
    sourceUrlLabel: "Link della fonte",
    save: "Salva l'iniziativa",
    saved: "Iniziativa salvata.",
    existingTitle: "Iniziative salvate",
    noExisting: "Nessuna iniziativa salvata.",
    edit: "Modifica",
    loading: "Caricamento…",
    actionError: "L'azione non è riuscita."
  }
};

const tr: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Kamu projeleri, kamu parası, kamu sorunları — açıkça sunuldu.",
    skip: "İçeriğe geç",
    menu: "Menü",
    close: "Kapat",
    theme: "Açık / koyu tema",
    langName: "Dil",
    langSwitch: "Dil seç"
  },
  nav: {
    home: "Ana sayfa",
    history: "Tarih",
    mayors: "Belediye başkanları",
    people: "Kişiler",
    places: "Yerler",
    stories: "Anlatılar",
    education: "Eğitim",
    overview: "Genel bakış",
    fixMap: "Harita",
    projects: "Projeler",
    community: "Gönüllüler",
    archive: "Arşiv",
    sources: "Kaynaklar"
  },
  overview: {
    eyebrow: "Görsel genel bakış",
    title: "Grafiklerle genel bakış",
    lead:
      "Plovdiv için izlenen projelere ve kamu parasına genel bir bakış — duruma, kategoriye ve yıla göre, kaynaklarıyla birlikte.",
    asOf: "Veriler Haziran 2026 itibarıyla",
    statProjects: "izlenen proje",
    statPostponed: "ertelenen proje",
    statCapital2025: "2025 yatırım programı",
    statCapital2026: "2026 yatırım programı (geçici)",
    unitProjects: "İzlenen proje sayısı",
    unitSharePercent: "Yatırım programındaki pay (%)",
    unitEur: "Avro cinsinden tutarlar (€)",
    byStatusTitle: "Duruma göre projeler",
    byCategoryTitle: "Kategoriye göre projeler",
    byYearTitle: "Bütçe yılına göre projeler",
    sector2025Title: "Sektöre göre 2025 yatırım programı",
    funding2026Title: "2026 yatırım programının finansmanı",
    capitalTrendTitle: "Yıla göre yatırım programı",
    capitalTrendNote:
      "Yıla göre yatırım programı (BGN cinsinden). 2013-2018 rakamları Belediye Meclisi kararlarından gelir; daha yeni yıllar resmî sayfaları ve kamuya açık yayınları kullanır. 2026 geçicidir ve yaklaşık 87 milyon avrodan 1,95583 kuruyla dönüştürülmüştür.",
    totalTrendTitle: "Yıla göre Plovdiv toplam bütçesi",
    totalTrendNote:
      "Plovdiv Belediyesi'nin toplam yıllık bütçesi (BGN cinsinden). Arşiv 2010 yılının gerçekleşmesini ve 2011-2018 için kabul edilen bütçeleri içerir; 2020, 2022 ve 2024 değerleri yaklaşık/yuvarlanmış kalır. Her yıl kamuya açık bir kaynağa bağlanır.",
    historyNote:
      "Rakamlar kamuya açık kaynaklardan gelir (belediye bütçeleri ve medya yayınları). Belirli bir değeri alıntılamadan önce orijinal belgelerle doğrulayın.",
    year2025: "2025",
    year2026: "2026 (geçici)",
    sourcesNote: "Tüm değerlerin kamuya açık kaynakları vardır.",
    viewProjects: "Projelere git"
  },
  footer: {
    blurb:
      "Plovdiv için kâr amacı gütmeyen bir kamu verisi projesi. Hesap yok, yorum yok, veri tabanı yok.",
    explore: "Keşfet",
    civic: "Yurttaş verileri",
    about: "Hakkında",
    privacy: "Gizlilik",
    moderation: "Moderasyon",
    community: "Gönüllüler",
    methodology: "Yöntem",
    sources: "Kaynaklar",
    note: "Open Plovdiv · Plovdiv için kamu verileri",
    dataNote: "Kamuya açık kaynaklardan veriler · her kaydın kaynağını ve tarihini kontrol edin.",
    rights: "Kamu verileri"
  },
  common: {
    all: "Tümü",
    accessed: "erişildi",
    source: "Kaynak",
    loading: "Yükleniyor…",
    error: "Bir hata oluştu.",
    backHome: "Ana sayfaya dön",
    noSource: "Kamuya açık kaynak yok.",
    breadcrumb: "İçerik yolu",
    zoomIn: "Yakınlaştır",
    zoomOut: "Uzaklaştır"
  },
  home: {
    eyebrow: "Dünyanın en eski şehirlerinden biri",
    lead:
      "Plovdiv 8.000 yılı aşkın süredir kesintisiz yerleşim görür. Eski adları farklı yönetimleri ve kültürleri gösterir — Trak Eumolpias'ı, Roma Philippopolis/Trimontium'u ve Osmanlı Filibe'si. 1885'te şehir, Doğu Rumeli'nin Bulgaristan Prensliği'ne katıldığı Bulgaristan Birleşmesi'nin merkezlerinden biri oldu.",
    ctaHistory: "Zaman çizelgesini keşfet",
    ctaMayors: "Plovdiv'in belediye başkanları",
    statYearsValue: "8000+",
    statYears: "yıllık tarih",
    statEras: "dönem",
    statMayors: "belediye başkanı",
    statLandmarks: "anıt",
    featuredTitle: "Tarihten anlar",
    civicTitle: "Bugünün şehrine dair yurttaş verileri",
    civicLead:
      "Tarihin yanı sıra Open Plovdiv modern şehre dair kamu verilerini de tutar — bütçe, projeler, yurttaş bildirimleri ve gönüllüler, her biri kamuya açık bir kaynakla.",
    ctaMap: "Sorun haritasını aç",
    statsLabel: "İzlenen veriler",
    statProjects: "izlenen proje",
    statReportsValue: "Canlı",
    statReports: "moderasyondan geçmiş bildirim",
    statCommunity: "gönüllü girişimi",
    exploreTitle: "Nereden başlamalı",
    cardMapEyebrow: "Harita",
    cardMapTitle: "Sorun haritası",
    cardMapText:
      "Yayımlanan yurttaş bildirimlerini kategoriye ve duruma göre, yakındaki kamu projeleriyle birlikte görün.",
    cardProjectsEyebrow: "Projeler",
    cardProjectsTitle: "Kamu projeleri",
    cardProjectsText:
      "Bütçe, durum ve kaynaklarla proje kayıtlarını arayın ve filtreleyin.",
    cardCommunityEyebrow: "Gönüllüler",
    cardCommunityTitle: "Yurttaş girişimleri",
    cardCommunityText:
      "Temizlik, durak bakımı, parklar ve mahalle çalışmaları düzenleyen gruplar ve kampanyalar.",
    cardArchiveEyebrow: "Arşiv",
    cardArchiveTitle: "Belediye başkanları ve tarihsel veriler",
    cardArchiveText:
      "Belediye başkanlığı görev sürelerinin, eski mali kayıtların ve şehir programlarının eksiksiz bir iç zaman çizelgesi.",
    cardMayorsEyebrow: "Belediye başkanları",
    cardMayorsTitle: "Plovdiv'in tüm belediye başkanları",
    cardMayorsText:
      "1878'den günümüzdeki göreve kadar ayrıntılı kronoloji; arama, yüzyıllar ve kaynaklarla.",
    latestProjects: "Yakın zamanda güncellenen projeler",
    latestReports: "Yakın zamanda eklenen bildirimler",
    liveReportsTitle: "Moderasyon sonrası gerçek bildirimler",
    liveReportsText:
      "Harita artık yalnızca form aracılığıyla gönderilen ve bir moderatör tarafından onaylanan yurttaş bildirimlerini gösterir.",
    viewAll: "Tümünü gör",
    noticeTitle: "Veriler ve kaynaklar",
    notice:
      "Veriler Haziran 2026 itibarıyla günceldir. 2025 bütçesi kabul edilmiştir, 2026 yatırım programı ise geçicidir. Her kayıt kamuya açık bir kaynağa bağlanır.",
    noticeSources: "Kaynaklara bakın",
    noticeMethodology: "yöntem"
  },
  history: {
    eyebrow: "Şehrin zaman çizelgesi",
    title: "Plovdiv'in tarihi",
    lead:
      "Çevredeki tarih öncesi yerleşimlerden Trak, Roma ve Osmanlı dönemlerine, Birleşme’ye ve günümüz Plovdiv’ine uzanan bir yolculuk.",
    timelineTitle: "Zaman çizelgesi",
    timelineLead:
      "Şehrin tarihindeki kilit anlar, döneme göre düzenlenmiştir. Her kayıt kamuya açık bir kaynağa bağlanır.",
    erasTitle: "Plovdiv'in dönemleri",
    erasNav: "Dönemler",
    landmarksTitle: "Anıtlar",
    landmarksLead:
      "Şehrin hikâyesini anlatan anıtlar — Trak kalesinden Uyanış dönemi Eski Şehir'e kadar.",
    mayorsTitle: "Plovdiv'in belediye başkanları",
    mayorsLead:
      "Kurtuluş'tan bugüne 68 görev süresi — biyografiler ve kamuya açık kaynaklarla ayrıntılı bir kronoloji.",
    mayorsCta: "Tüm belediye başkanlarını gör",
    sourceNote:
      "Tarihsel veriler kamuya açık kaynaklardan (Wikipedia ve resmî sayfalar) derlenmiştir. Belirli bir olguyu alıntılamadan önce orijinal kaynağı doğrulayın.",
    statYears: "yıllık tarih",
    statEras: "dönem",
    statLandmarks: "anıt",
    eraLabels: {
      prehistory: "Tarih öncesi",
      thracian: "Trak dönemi",
      roman: "Roma dönemi",
      medieval: "Orta Çağ",
      ottoman: "Osmanlı dönemi",
      revival: "Ulusal Uyanış",
      liberation: "Kurtuluş ve Birleşme",
      modern: "Modern dönem"
    },
    eraBlurbs: {
      prehistory: "Plovdiv’in daha geniş çevresinde Neolitik yerleşimler.",
      thracian: "Trak Eumolpias'ı ve Makedonyalı II. Filip'in Philippopolis'i.",
      roman: "Trimontium — tiyatrosu ve stadyumuyla görkemli bir Roma şehri.",
      medieval: "Bulgaristan ile Bizans arasında dönüşümlü yüzyıllarca süren egemenlik.",
      ottoman: "Filibe adıyla beş yüzyıl — Balkanların bir kavşağı.",
      revival: "Bulgar eğitim ve kilise uyanışı.",
      liberation: "Kurtuluş, Doğu Rumeli'nin başkenti ve Birleşme.",
      modern: "Fuarlar şehri ve bir Avrupa Kültür Başkenti."
    }
  },
  archive: {
    eyebrow: "Tarihsel arşiv",
    title: "Belediye başkanları, bütçeler ve şehir programları",
    lead:
      "Plovdiv yönetiminin iç arşivi: belediye başkanlığı görev süreleri, tarihsel mali kayıtlar, kültürel ve sosyal programlar; görünür kaynaklarla.",
    statMayors: "belediye başkanlığı görev süresi",
    statFinance: "tarihsel mali kayıt",
    statProgrammes: "program ve etkinlik",
    statDocuments: "birincil belge",
    currentMayor: "Görevdeki belediye başkanı",
    financeTitle: "Tarihsel mali rakamlar",
    financeLead:
      "Tarihsel kaynaklardan nominal değerler. Eski leva tutarları modern BGN ile doğrudan karşılaştırılamaz ve arşiv işaretleri olarak gösterilir.",
    programmesTitle: "Belediyenin düzenledikleri",
    programmesLead:
      "Şehir yöneticilerini gerçek kamu programlarına bağlayan sosyal, kültürel ve yönetimsel eylem kayıtlarından bir seçki.",
    documentsTitle: "Birincil belgeler",
    documentsLead:
      "Belediye kararlarından ve Resmî Gazete'den çevriyazısı yapılmış kısa alıntılardan oluşan ilk katman. Her alıntı tam kamuya açık belgeye ve bağlantılı kayıtlara yönlendirir.",
    transcriptLabel: "Çevriyazısı yapılmış alıntı",
    linkedRecords: "Bağlantılı kayıtlar",
    documentTypes: {
      municipal_decision: "belediye kararı",
      state_gazette_decree: "devlet kararnamesi",
      municipal_rule: "belediye yönetmeliği",
      council_minutes: "tutanak",
      period_press: "dönem basını",
      other: "belge"
    },
    transcriptionTypes: {
      excerpt: "alıntı",
      full: "tam metin",
      diplomatic_excerpt: "diplomatik alıntı"
    },
    mayorsTitle: "Belediye başkanlarının tam kronolojisi",
    mayorsLead:
      "Bu, Plovdiv Belediyesi'nin resmî arşivinin bir iç kopyasıdır; İdari Sicil'den alınan mevcut görev süresiyle tamamlanmıştır.",
    amountLabel: "Tutar",
    yearLabel: "Yıl",
    sourceLabel: "Kaynak",
    noAmount: "tutar yayımlanmadı"
  },
  mayors: {
    eyebrow: "Şehir yönetimi",
    title: "Plovdiv'in tüm belediye başkanları",
    lead:
      "Belediye başkanlığı görev sürelerinin eksiksiz bir kronolojisi; 1878'de Kurtuluş'tan sonraki ilk başkandan 2026'daki görevdeki başkana kadar.",
    sourceNote:
      "Temel, Plovdiv Belediyesi'nin resmî « Plovdiv Belediye Başkanları » sayfasıdır. Belediyenin tarihsel listesi hâlâ 2019-2023 görev süresinde durduğundan, mevcut görev süresi Bulgaristan İdari Sicili'nden eklenmiştir.",
    statTerms: "belediye başkanlığı görev süresi",
    statPeople: "farklı kişi",
    statYears: "kapsanan yıl",
    statCurrent: "görevdeki belediye başkanı",
    search: "Ara",
    searchPlaceholder: "Ad, yıl veya dönem",
    century: "Yüzyıl",
    status: "Durum",
    allCenturies: "Tüm yüzyıllar",
    allStatuses: "Tümü",
    currentOnly: "Yalnızca görevdeki başkan",
    actingOnly: "Yalnızca vekil başkanlar",
    reset: "Filtreleri temizle",
    count: (n: number) => `${n} ${plural(n, "görev süresi", "görev süresi")}`,
    countFiltered: (visible: number, total: number) =>
      `${total} ${plural(total, "görev süresi", "görev süresi")} içinden ${visible}`,
    empty: "Seçili filtrelere uyan görev süresi yok.",
    timelineTitle: "Mandatlar zaman çizelgesi",
    timelineLead:
      "Görev süreleri siyasi çağa göre gruplandırılmış. Görevin zamanla nasıl değiştiğini izlemek için dönemleri kaydırın; aşağıdaki ayrıntılı liste filtrelenebilir kalır.",
    detailsTitle: "Ayrıntılı liste",
    sourcesTitle: "Kapsam denetimi",
    sourcesText:
      "Yerel arşiv, resmî belediye listesindeki 65 görev süresinin tümünü ve Kostadin Dimitrov'un mevcut görev süresini içerir.",
    termNumber: "Görev süresi",
    years: "Yıllar",
    duration: "Yakl. süre",
    source: "Kaynak / daha fazla bilgi",
    currentBadge: "Görevde",
    actingBadge: "Vekil belediye başkanı",
    officialArchive: "Resmî liste",
    currentRegistry: "İdari Sicil",
    yearsApprox: (n: number) => `${n} ${plural(n, "yıl", "yıl")}`,
    centuryLabel: (century: number) => `${century}. yüzyıl`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Kaynağı aç",
    profile: "Profil",
    backToAll: "Tüm belediye başkanlarına dön",
    otherTerms: "Aynı kişinin diğer görev süreleri",
    moreInfo: "Daha fazla bilgi",
    biography: "Biyografi",
    imageCredit: "Görsel kaynağı",
    officialProfile: "Resmî kaynak",
    referenceSource: "Ek kaynak",
    moreInfoLink: "Daha fazla bilgi",
    wikipediaArticle: "Wikipedia makalesi",
    wikipediaSearch: "Wikipedia'da ara",
    birthplaceLabel: "Doğum yeri",
    educationLabel: "Eğitim",
    rolesLabel: "Üstlenilen diğer görevler",
    profileLinks: "Profil ve bağlantılar",
    connectionsTitle: "Belediye başkanları arasındaki bağlar",
    connectionsLead:
      "Hangi başkanlar birden çok kez görev yaptı ve hangileri aileyle bağlı.",
    multiTermTitle: "Birden çok görev süreli başkanlar",
    familyTitle: "Aileler ve hanedanlar",
    legendSame: "Aynı başkan (tekrarlanan görev süresi)",
    legendFamily: "Aile bağı",
    legendKilled: "Öldürüldü",
    legendCurrent: "Görevde",
    fateHeading: "Akıbet",
    fateLabels: {
      killed: "Öldürüldü",
      executed: "İdam edildi",
      assassinated: "Suikaste uğradı",
      died_in_office: "Görevde öldü"
    },
    portraitNote: "Tarihsel portreler kamu malıdır.",
    portraitAlt: (name: string) => `${name} portresi`,
    birthTitle: "Belediye başkanları nerede doğdu",
    birthLead:
      "Belgelenmiş belediye başkanlarının doğum yerleri, haritada. Adları görmek için bir noktaya tıklayın.",
    birthByTown: "Belediye başkanı sayısına göre doğum yerleri",
    birthStatTowns: "doğum şehri",
    birthStatCountries: "ülke",
    birthPopupMayors: "Belediye başkanları",
    prevTerm: "Önceki",
    nextTerm: "Sonraki"
  },
  projects: {
    eyebrow: "Kamu projeleri",
    title: "Projeler",
    lead:
      "Başlığa göre arayın; kategoriye, duruma ve yıla göre filtreleyin. Her projenin kendi sayfası vardır.",
    dataNotice:
      "2025'te tamamlanan projelerin tek bir resmî kamu listesi yoktur. Bu nedenle projeler yalnızca mevcut kaynağa göre etiketlenir: 2026'da başlatılan/beklenen finansman, 2026 için yeni veya 2025-2026 için 0 BGN ile ertelenmiş.",
    search: "Ara",
    searchPlaceholder: "örn. kaldırım, park, durak",
    category: "Kategori",
    status: "Durum",
    year: "Yıl",
    reset: "Filtreleri temizle",
    count: (n: number) => `${n} ${plural(n, "proje", "proje")}`,
    countFiltered: (visible: number, total: number) =>
      `${total} ${plural(total, "proje", "proje")} içinden ${visible}`,
    empty: "Seçili filtrelere uyan proje yok."
  },
  community: {
    eyebrow: "Yurttaş katılımı",
    title: "Gönüllü girişimleri",
    lead:
      "Kamusal alanların temizliği, yenilenmesi ve bakımı için gönüllüleri harekete geçiren gerçek Plovdiv grupları ve kampanyaları.",
    dataNotice:
      "Kayıtlar kamuya açık kaynakların yapay zekâ aramasıyla bulunur veya bir yönetici tarafından eklenir. Her girişim, kaynaksız bir resmî belediye projesiyle karıştırılmaması için bir gruba, web sitesine veya kamuya açık bir gönderiye görünür bağlantılar tutmalıdır.",
    search: "Ara",
    searchPlaceholder: "örn. duraklar, Maritsa, Lauta",
    category: "Kategori",
    status: "Durum",
    organizer: "Düzenleyen",
    links: "Bağlantılar",
    sources: "Kaynaklar",
    relatedProjects: "İlgili kamu projeleri",
    noRelatedProjects: "İlgili kamu projesi yok.",
    discovered: "Bulan",
    lastChecked: "Son kontrol",
    viewSource: "Kaynak",
    contact: "İletişim / grup",
    reset: "Filtreleri temizle",
    count: (n: number) => `${n} ${plural(n, "girişim", "girişim")}`,
    countFiltered: (visible: number, total: number) =>
      `${total} ${plural(total, "girişim", "girişim")} içinden ${visible}`,
    empty: "Seçili filtrelere uyan girişim yok.",
    adminCta: "Yönetici: girişim ekle veya doğrula",
    seeProblems: "Yardım edebileceğin sorunları gör",
    donate: "Kuruluşa bağış yap",
    acceptsDonations: "Bağış kabul ediyor",
    donationsFilter: "Yalnızca bağış kabul edenler",
    donationDisclaimer: "Open Plovdiv bağış kabul etmez veya işlemez. « Bağış yap » bağlantıları doğrudan kuruluşların kendi sayfalarına yönlendirir."
  },
  project: {
    breadcrumb: "Projeler",
    keyFacts: "Temel bilgiler",
    budget: "Bütçe",
    year: "Yıl",
    funding: "Finansman",
    status: "Durum",
    district: "İlçe",
    location: "Konum",
    notSpecified: "Belirtilmemiş",
    sources: "Kaynaklar",
    sourcesNote:
      "Proje verileri kamuya açık kaynaklardan toplanır. Resmî ayrıntılar için orijinal kaynağa bakın.",
    noteLabel: "Not",
    noAmount: "Tutar yayımlanmadı.",
    approxLocation: "Yaklaşık konum (ilçeye göre).",
    provisional: "Geçici veriler",
    relatedBudget: "İlgili bütçe kalemi",
    noRelatedBudget: "İlgili bütçe kalemi yok.",
    communityInitiatives: "Gönüllü girişimleri",
    communityInitiativesText:
      "Bu alana veya konuya bağlı yurttaş grupları veya kampanyaları. Bu, resmî bir proje durumu değildir.",
    noCommunityInitiatives: "İlgili gönüllü girişimi yok.",
    nearbyReports: "Yakındaki bildirimler",
    noNearby: "1 km içinde yayımlanmış bildirim yok.",
    nearbyReportsText:
      "Kamuya açık harita yalnızca moderasyondan geçmiş yurttaş bildirimlerini gösterir. Bu alanın çevresinde şu anda yayımlanan bildirimleri görmek için haritayı açın.",
    timeline: "Zaman çizelgesi",
    noTimeline: "Zaman çizelgesi eklenmedi.",
    updated: "Güncellendi",
    mapLabel: "Proje haritası"
  },
  fixMap: {
    eyebrow: "Sorun haritası",
    title: "Şehir sorun haritası",
    lead:
      "Kişisel veri içermeyen yayımlanmış yurttaş bildirimleri. Kategoriye ve duruma göre filtreleyin, ayrıntıları ve yakındaki kamu projelerini görün.",
    notice:
      "Harita yalnızca form aracılığıyla gönderilen ve bir moderatör tarafından onaylanan bildirimleri gösterir. Durum, bir kaydın doğrulanmış, gönderilmiş, sürmekte veya kapalı olduğunu gösterir.",
    category: "Kategori",
    allCategories: "Tüm kategoriler",
    status: "Durum",
    allStatuses: "Tüm durumlar",
    radius: "Yakındaki projeler",
    radius500: "500 m içinde",
    radius1: "1 km içinde",
    radius2: "2 km içinde",
    visible: "Görünür kayıtlar",
    selectTitle: "Bir bildirim seçin",
    selectHint:
      "Ayrıntıları, durumu ve yakındaki projeleri görmek için bir işaretçiye tıklayın.",
    emptyTitle: "Henüz yayımlanmış bildirim yok",
    emptyText:
      "Gönderilen bildirimler bir moderatörün incelemesi ve onayından sonra burada görünür.",
    noFilterResults: "Bu filtrelere uyan bildirim yok",
    legend: "Açıklama",
    statusesTitle: "Durumların anlamı",
    officialTitle: "Resmî bildirim",
    officialText:
      "Gerçek sorunlar için belediyenin veya ilçe yönetiminin resmî kanallarını kullanın. Open Plovdiv, yayımlanmadan önce incelenen yurttaş bildirimlerini kabul eder, ancak resmî bildirimin yerini tutmaz.",
    officialLink: "Plovdiv Belediyesi",
    statusLabel: "Durum",
    nearbyProjects: "Yakındaki projeler",
    noNearbyRadius: "Seçili yarıçap içinde proje yok.",
    loadErrorTitle: "Veriler yüklenemedi",
    loadErrorText:
      "Kamuya açık JSON dosyalarının make data ile oluşturulduğunu kontrol edin.",
    reportCta: "Bir sorun bildir",
    communityBadge: "Yurttaş bildirimi",
    lastUpdated: "Güncellendi",
    justNow: "az önce",
    liveNote: "Harita her 30 saniyede bir otomatik olarak yenilenir.",
    newReports: "Yeni bildirimler: {count}",
    downloadCommunityData: "Yurttaş bildirimi verilerini indir"
  },
  civic: {
    title: "Nasıl yardım edebilirsin",
    lead:
      "Farklı sorunlar farklı eylemler gerektirir. Bazıları belediyenin sorumluluğundadır; bazıları ise yurttaşlar ve gönüllüler tarafından da iyileştirilebilir.",
    trackOfficial: "Resmî müdahale gerektirir",
    trackOfficialText:
      "Tehlikeli yollar, aydınlatma, drenaj ve altyapı onarımları belediye veya sorumlu kurum tarafından ele alınmalıdır.",
    trackCivic: "Yurttaş katılımına açık",
    trackCivicText:
      "Çöp temizliği, küçük yeşil iyileştirmeler, erişilebilirlik engellerinin haritalanması ve belgeleme yurttaşlar ve gruplarca düzenlenebilir.",
    trackBoth: "Paylaşılan sorumluluk",
    whatYouCanDo: "Neler yapabilirsin",
    actReportOfficial: "Belediyeye bildir",
    actJoinGroup: "Bir yurttaş grubuna katıl",
    actAddReport: "Sorunu haritada işaretle",
    actDocument: "Fotoğraflarla belgelemeye yardım et",
    actFollow: "Gelişmeleri takip et",
    groupsTitle: "Yardımcı olabilecek gruplar",
    noGroups: "Bu kategori için henüz bir grup listelenmedi.",
    seeAllGroups: "Tüm gönüllü gruplarını gör"
  },
  sources: {
    eyebrow: "Doğrulanabilirlik",
    title: "Veri kaynakları",
    lead:
      "Sitedeki her kayıt kamuya açık bir kaynağa bağlanır. Aşağıda kullanılan başlıca kaynaklar ve ne için kullanıldıkları yer alır.",
    colSource: "Kaynak",
    colUsedFor: "Kullanım amacı",
    colLimits: "Sınırlamalar",
    colAccessed: "Erişildi"
  },
  methodology: {
    eyebrow: "Nasıl çalışır",
    title: "Yöntem",
    lead:
      "Yapay zekâ kamuya açık kaynakları arar, proje ve bütçe kayıtlarını çıkarır ve yayımlamadan önce bunları şemalara, URL'lere, tutarlara ve koordinatlara göre doğrular. Yapay zekâ yine de yanılabileceği için kaynaklar görünür kalır.",
    collectTitle: "Yapay zekâ araması",
    collectText:
      "Yapay zekâ kamuya açık kaynakları — Plovdiv Belediyesi'nin bütçesini ve kararlarını, yatırım programını ve yerel medyayı — bulur ve karşılaştırır; her kayıt kullanılan kaynağa bir bağlantı içerir.",
    verifyTitle: "Yapay zekâ doğrulaması",
    verifyText:
      "Yapay zekâ alanları, durumları, URL'leri, tutarları, yılları, koordinatları ve bildirimlerde kişisel veri bulunmadığını çıkarır ve doğrular. Ardından JSON şemaları yapıyı yapımdan önce doğrular.",
    aiTitle: "Yapay zekâ",
    aiText:
      "Arama, özetleme ve doğrulama yapay zekâ tarafından gerçekleştirilir. Bir kaynak bir tutarı, durumu veya tamamlanma kaydını yayımlamadığında, site bunu uydurmak yerine eksik veya geçici veri olarak göstermelidir.",
    correctTitle: "Düzeltmeler",
    correctText:
      "Bir düzeltme, kamuya açık bir kaynak eklemeli veya değiştirmeli, düzenlenmiş JSON'u güncellemeli ve otomatik doğrulamayı ve yapımı geçmelidir."
  },
  privacy: {
    eyebrow: "Kişisel veri yok",
    title: "Gizlilik",
    lead:
      "İlk sürüm kullanıcı hesapları, yorumlar, oylamalar veya kişisel verilerin kamuya açık toplanması olmadan çalışır.",
    notCollectTitle: "Toplamadıklarımız",
    notCollectText:
      "Bildirimlerde ad, e-posta, telefon numarası, hesap veya kesin özel adres yok.",
    beforeTitle: "Yurttaş bildirimleri",
    beforeText:
      "Bildirimler bir kategori, kısa bir metin, haritada yaklaşık bir nokta ve isteğe bağlı fotoğraflar toplar. IP adresleri yalnızca hız sınırlaması için geçici bir karma olarak kullanılır ve hiçbir zaman açık metin olarak saklanmaz."
  },
  moderation: {
    eyebrow: "İncelenen yurttaş bildirimleri",
    title: "Moderasyon",
    lead:
      "Yurttaşlar şehir sorunları hakkında bildirim gönderebilir. Her bildirim bir editör tarafından incelenir ve yalnızca güvenliyse ve kamu yararınaysa yayımlanır.",
    notice:
      "Moderasyon ihtiyatlıdır: doğrulanabilir ve kişisel veri içermeyen şehir sorunları yayımlanır — hakaretler, suçlamalar veya siyasi kampanyalar değil. Fotoğraflar yalnızca incelemeden sonra yayımlanır ve gizlenebilir."
  },
  notFound: {
    eyebrow: "Hata 404",
    title: "Sayfa bulunamadı",
    text: "Bağlantı eski veya yanlış yazılmış olabilir. Ana sayfaya dönün ya da bir bölüm seçin."
  },
  reportForm: {
    eyebrow: "Yurttaş bildirimi",
    title: "Bir bildirim gönder",
    lead:
      "Bir kamusal şehir sorununu açıklayın ve konumunu haritada işaretleyin. Bir editör, haritada görünmeden önce her bildirimi inceler.",
    notice:
      "Kişisel veri girmeyin — adlar, telefon numaraları, e-postalar veya kesin özel adresler. Fotoğraflar elle incelenir ve onaylanmadan önce yayımlanmaz.",
    category: "Kategori",
    titleLabel: "Kısa başlık",
    titlePlaceholder: "örn. bir durağın yakınında bozuk kaldırım",
    description: "Açıklama",
    descriptionPlaceholder: "Sorunu kısaca ve nesnel olarak açıklayın.",
    photos: "Fotoğraflar",
    photoHint:
      "İsteğe bağlı, en fazla 3 fotoğraf, her biri en çok 5 MB. EXIF/GPS meta verileri kaldırılır ve fotoğraflar incelemeden önce dönüştürülür.",
    location: "Konum",
    locationHint: "Konumu işaretlemek için haritaya tıklayın.",
    selected: "Seçili nokta",
    noLocation: "Henüz nokta seçilmedi",
    confirmNoPersonal: "Bu bildirimin kişisel veri içermediğini onaylıyorum.",
    confirmPublicInterest: "Bunun kamu yararına bir konu olduğunu onaylıyorum.",
    submit: "Bildirimi gönder",
    submitting: "Gönderiliyor…",
    successTitle: "Teşekkürler!",
    successText:
      "Bildiriminiz alındı ve yayımlanmadan önce incelenecek. Referans numarası:",
    submitAnother: "Başka bir bildirim gönder",
    backToMap: "Haritaya dön",
    errorGeneric: "Bildirim gönderilemedi. Lütfen tekrar deneyin.",
    errRateLimited: "Kısa sürede çok fazla bildirim. Lütfen daha sonra deneyin.",
    errCategory: "Geçerli bir kategori seçin.",
    errTitle: "Başlık 3 ile 120 karakter arasında olmalıdır.",
    errDescription: "Açıklama 10 ile 1000 karakter arasında olmalıdır.",
    errPersonalData: "Metin kişisel veriye benzeyen bir şey içeriyor.",
    errLocation: "Plovdiv içinde bir nokta seçin.",
    errConfirmation: "Lütfen her iki onayı da işaretleyin.",
    errTooManyPhotos: "En fazla 3 fotoğraf yükleyin.",
    errPhotoLarge: "Her fotoğraf 5 MB veya daha küçük olmalıdır.",
    errPhotoType: "Yalnızca JPEG, PNG veya WebP fotoğraflara izin verilir.",
    errPhotoInvalid: "Fotoğraf işlenemedi."
  },
  admin: {
    title: "Bildirim moderasyonu",
    lead: "Yurttaş bildirimlerini yayımlamadan önce inceleyin. Erişim korumalıdır.",
    tokenLabel: "Yönetici belirteci",
    tokenPlaceholder: "Belirteci girin",
    signIn: "Giriş yap",
    signOut: "Çıkış yap",
    authError: "Geçersiz belirteç.",
    refresh: "Yenile",
    pendingTitle: "İnceleme bekliyor",
    noPending: "Bekleyen bildirim yok.",
    publicStatus: "Genel durum",
    rejectReason: "Reddetme nedeni (isteğe bağlı)",
    approve: "Onayla ve yayımla",
    reject: "Reddet",
    publishedTitle: "Yayımlanan bildirimler",
    noPublished: "Yayımlanmış yurttaş bildirimi yok.",
    saveStatus: "Durumu kaydet",
    editDetails: "Bildirim ayrıntıları",
    kind: "Kayıt türü",
    kindFix: "Sorun bildirimi",
    kindHistory: "Tarihsel katkı",
    saveDetails: "Ayrıntıları kaydet",
    titleBg: "Başlık (BG)",
    titleEn: "Başlık (EN, isteğe bağlı)",
    descriptionBg: "Açıklama (BG)",
    descriptionEn: "Açıklama (EN, isteğe bağlı)",
    category: "Kategori",
    latitude: "Enlem",
    longitude: "Boylam",
    addressBg: "Adres/yer imi (BG, isteğe bağlı)",
    addressEn: "Adres/yer imi (EN, isteğe bağlı)",
    photos: "Fotoğraflar",
    hidePhoto: "Fotoğrafı gizle",
    hiddenPhoto: "Gizlenmiş fotoğraf",
    moderationWarning:
      "Fotoğrafları yalnızca yüz, çocuk, plaka, belge, özel iç mekân veya kişisel bilgi içermiyorsa yayımlayın.",
    submitted: "Gönderildi",
    loading: "Yükleniyor…",
    actionError: "Eylem başarısız oldu."
  },
  adminCommunity: {
    title: "Gönüllü girişimleri",
    lead:
      "Kamuya açık bağlantılarla gerçek yurttaş gruplarını ve gönüllü kampanyalarını ekleyin ve güncelleyin.",
    tokenLabel: "Yönetici belirteci",
    tokenPlaceholder: "Belirteci girin",
    signIn: "Giriş yap",
    signOut: "Çıkış yap",
    authError: "Geçersiz belirteç.",
    refresh: "Yenile",
    discoveryTitle: "Yapay zekâ/çevrim içi arama",
    discoveryLead:
      "Kamuya açık sayfaları ve gönderileri arayın. Sonuçlar yalnızca kaynak önerir; bir yönetici neyi kaydedeceğini seçer.",
    queryLabel: "Ara",
    queryPlaceholder: "örn. Plovdiv gönüllüler otobüs durağı temizliği",
    find: "Çevrim içi ara",
    sourceUrl: "Kaynak URL'si",
    inspectUrl: "URL'yi incele",
    noCandidates: "Sonuç bulunamadı.",
    useCandidate: "Kaynak olarak kullan",
    formTitle: "Girişim ekle veya güncelle",
    id: "Kimlik (isteğe bağlı)",
    titleBg: "Başlık (BG)",
    titleEn: "Başlık (EN)",
    summaryBg: "Özet (BG)",
    summaryEn: "Özet (EN, isteğe bağlı)",
    category: "Kategori",
    status: "Durum",
    organizerBg: "Düzenleyen (BG)",
    organizerEn: "Düzenleyen (EN, isteğe bağlı)",
    organizerType: "Düzenleyen türü",
    website: "Web sitesi",
    facebook: "Facebook",
    donationUrl: "Bağış bağlantısı (isteğe bağlı)",
    callToActionBg: "Eylem çağrısı (BG, isteğe bağlı)",
    callToActionEn: "Eylem çağrısı (EN, isteğe bağlı)",
    addressBg: "Adres/bölge (BG)",
    addressEn: "Adres/bölge (EN, isteğe bağlı)",
    latitude: "Enlem",
    longitude: "Boylam",
    relatedProjects: "İlgili proje kimlikleri (virgülle ayrılmış)",
    tags: "Etiketler (virgülle ayrılmış)",
    sourceTitle: "Kaynak başlığı",
    sourceUrlLabel: "Kaynak bağlantısı",
    save: "Girişimi kaydet",
    saved: "Girişim kaydedildi.",
    existingTitle: "Kaydedilen girişimler",
    noExisting: "Kaydedilmiş girişim yok.",
    edit: "Düzenle",
    loading: "Yükleniyor…",
    actionError: "Eylem başarısız oldu."
  }
};

const es: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Proyectos públicos, dinero público, problemas públicos — presentados con claridad.",
    skip: "Ir al contenido",
    menu: "Menú",
    close: "Cerrar",
    theme: "Tema claro / oscuro",
    langName: "Idioma",
    langSwitch: "Elegir idioma"
  },
  nav: {
    home: "Inicio",
    history: "Historia",
    mayors: "Alcaldes",
    people: "Personas",
    places: "Lugares",
    stories: "Relatos",
    education: "Educación",
    overview: "Resumen",
    fixMap: "Mapa",
    projects: "Proyectos",
    community: "Voluntarios",
    archive: "Archivo",
    sources: "Fuentes"
  },
  overview: {
    eyebrow: "Resumen visual",
    title: "Resumen en gráficos",
    lead:
      "Una visión de conjunto de los proyectos seguidos y del dinero público de Plovdiv — por estado, categoría y año, con fuentes.",
    asOf: "Datos a junio de 2026",
    statProjects: "proyectos seguidos",
    statPostponed: "proyectos aplazados",
    statCapital2025: "programa de inversiones 2025",
    statCapital2026: "programa de inversiones 2026 (provisional)",
    unitProjects: "Número de proyectos seguidos",
    unitSharePercent: "Cuota del programa de inversiones (%)",
    unitEur: "Importes en euros (€)",
    byStatusTitle: "Proyectos por estado",
    byCategoryTitle: "Proyectos por categoría",
    byYearTitle: "Proyectos por año presupuestario",
    sector2025Title: "Programa de inversiones 2025 por sector",
    funding2026Title: "Financiación del programa de inversiones 2026",
    capitalTrendTitle: "Programa de inversiones por año",
    capitalTrendNote:
      "Programa de inversiones por año (en BGN). Las cifras de 2013-2018 proceden de decisiones del Consejo Municipal; los años más recientes usan páginas oficiales y publicaciones públicas. 2026 es provisional y se ha convertido desde unos 87 M€ al cambio de 1,95583.",
    totalTrendTitle: "Presupuesto total de Plovdiv por año",
    totalTrendNote:
      "Presupuesto anual total del Municipio de Plovdiv (en BGN). El archivo incluye la ejecución de 2010 y los presupuestos aprobados de 2011-2018; los valores de 2020, 2022 y 2024 siguen siendo aproximados/redondeados. Cada año enlaza con una fuente pública.",
    historyNote:
      "Las cifras proceden de fuentes públicas (presupuestos municipales y publicaciones de los medios). Verifique con los documentos originales antes de citar un valor concreto.",
    year2025: "2025",
    year2026: "2026 (provisional)",
    sourcesNote: "Todos los valores tienen fuentes públicas.",
    viewProjects: "Ir a los proyectos"
  },
  footer: {
    blurb:
      "Un proyecto de datos públicos sin ánimo de lucro para Plovdiv. Sin cuentas, sin comentarios, sin base de datos.",
    explore: "Explorar",
    civic: "Datos ciudadanos",
    about: "Acerca de",
    privacy: "Privacidad",
    moderation: "Moderación",
    community: "Voluntarios",
    methodology: "Metodología",
    sources: "Fuentes",
    note: "Open Plovdiv · datos públicos para Plovdiv",
    dataNote: "Datos de fuentes públicas · consulte la fuente y la fecha de cada registro.",
    rights: "Datos públicos"
  },
  common: {
    all: "Todos",
    accessed: "consultado",
    source: "Fuente",
    loading: "Cargando…",
    error: "Algo salió mal.",
    backHome: "Volver al inicio",
    noSource: "Sin fuente pública.",
    breadcrumb: "Migas de pan",
    zoomIn: "Acercar",
    zoomOut: "Alejar"
  },
  home: {
    eyebrow: "Una de las ciudades más antiguas del mundo",
    lead:
      "Plovdiv está habitada de forma ininterrumpida desde hace más de 8000 años. Sus nombres antiguos señalan distintos poderes y culturas: la Eumolpias tracia, la Philippopolis/Trimontium romana y la Filibe otomana. En 1885 la ciudad fue central para la Unificación de Bulgaria, cuando Rumelia Oriental se unió al Principado de Bulgaria.",
    ctaHistory: "Explorar la cronología",
    ctaMayors: "Los alcaldes de Plovdiv",
    statYearsValue: "8000+",
    statYears: "años de historia",
    statEras: "épocas",
    statMayors: "alcaldes",
    statLandmarks: "monumentos",
    featuredTitle: "Momentos de la historia",
    civicTitle: "Datos ciudadanos sobre la ciudad de hoy",
    civicLead:
      "Más allá de la historia, Open Plovdiv también mantiene datos públicos sobre la ciudad moderna — presupuesto, proyectos, avisos ciudadanos y voluntarios, cada uno con una fuente pública.",
    ctaMap: "Abrir el mapa de problemas",
    statsLabel: "Datos seguidos",
    statProjects: "proyectos seguidos",
    statReportsValue: "En directo",
    statReports: "avisos moderados",
    statCommunity: "iniciativas de voluntariado",
    exploreTitle: "Por dónde empezar",
    cardMapEyebrow: "Mapa",
    cardMapTitle: "Mapa de problemas",
    cardMapText:
      "Vea los avisos ciudadanos publicados por categoría y estado, con los proyectos públicos cercanos.",
    cardProjectsEyebrow: "Proyectos",
    cardProjectsTitle: "Proyectos públicos",
    cardProjectsText:
      "Busque y filtre las fichas de proyecto con presupuesto, estado y fuentes.",
    cardCommunityEyebrow: "Voluntarios",
    cardCommunityTitle: "Iniciativas ciudadanas",
    cardCommunityText:
      "Grupos y campañas que organizan limpiezas, cuidado de paradas, parques y trabajos de barrio.",
    cardArchiveEyebrow: "Archivo",
    cardArchiveTitle: "Alcaldes y datos históricos",
    cardArchiveText:
      "Una cronología interna completa de los mandatos de los alcaldes, antiguos registros financieros y programas municipales.",
    cardMayorsEyebrow: "Alcaldes",
    cardMayorsTitle: "Todos los alcaldes de Plovdiv",
    cardMayorsText:
      "Cronología detallada desde 1878 hasta el mandato actual, con búsqueda, siglos y fuentes.",
    latestProjects: "Proyectos actualizados recientemente",
    latestReports: "Avisos añadidos recientemente",
    liveReportsTitle: "Avisos reales tras la moderación",
    liveReportsText:
      "El mapa ahora muestra solo los avisos ciudadanos enviados mediante el formulario y aprobados por un moderador.",
    viewAll: "Ver todo",
    noticeTitle: "Datos y fuentes",
    notice:
      "Los datos están actualizados a junio de 2026. El presupuesto de 2025 está aprobado, mientras que el programa de inversiones de 2026 es provisional. Cada ficha enlaza con una fuente pública.",
    noticeSources: "Ver las fuentes",
    noticeMethodology: "la metodología"
  },
  history: {
    eyebrow: "La cronología de la ciudad",
    title: "La historia de Plovdiv",
    lead:
      "Desde los asentamientos prehistóricos de los alrededores, pasando por las épocas tracia, romana y otomana, hasta la Unificación y el Plovdiv actual.",
    timelineTitle: "Cronología",
    timelineLead:
      "Los momentos clave de la historia de la ciudad, ordenados por época. Cada entrada enlaza con una fuente pública.",
    erasTitle: "Las épocas de Plovdiv",
    erasNav: "Épocas",
    landmarksTitle: "Monumentos",
    landmarksLead:
      "Monumentos que cuentan la historia de la ciudad — desde la ciudadela tracia hasta el casco antiguo del Renacimiento.",
    mayorsTitle: "Los alcaldes de Plovdiv",
    mayorsLead:
      "68 mandatos desde la Liberación hasta hoy — una cronología detallada con biografías y fuentes públicas.",
    mayorsCta: "Ver todos los alcaldes",
    sourceNote:
      "Los datos históricos se resumen a partir de fuentes públicas (Wikipedia y páginas oficiales). Compruebe la fuente original antes de citar un dato concreto.",
    statYears: "años de historia",
    statEras: "épocas",
    statLandmarks: "monumentos",
    eraLabels: {
      prehistory: "Prehistoria",
      thracian: "Época tracia",
      roman: "Época romana",
      medieval: "Edad Media",
      ottoman: "Época otomana",
      revival: "Renacimiento Nacional",
      liberation: "Liberación y Unificación",
      modern: "Época moderna"
    },
    eraBlurbs: {
      prehistory: "Asentamientos neolíticos en el entorno de Plovdiv.",
      thracian: "La Eumolpíade tracia y la Filipópolis de Filipo II de Macedonia.",
      roman: "Trimontium — una espléndida ciudad romana con teatro y estadio.",
      medieval: "Siglos de control alternado entre Bulgaria y Bizancio.",
      ottoman: "Cinco siglos con el nombre de Filibe — una encrucijada de los Balcanes.",
      revival: "El despertar educativo y eclesiástico búlgaro.",
      liberation: "La Liberación, la capital de Rumelia Oriental y la Unificación.",
      modern: "La ciudad de las ferias y una Capital Europea de la Cultura."
    }
  },
  archive: {
    eyebrow: "Archivo histórico",
    title: "Alcaldes, presupuestos y programas municipales",
    lead:
      "Un archivo interno del gobierno de Plovdiv: mandatos de alcalde, registros financieros históricos, programas culturales y sociales, con fuentes visibles.",
    statMayors: "mandatos de alcalde",
    statFinance: "registros financieros históricos",
    statProgrammes: "programas y eventos",
    statDocuments: "documentos primarios",
    currentMayor: "Alcalde en funciones",
    financeTitle: "Cifras financieras históricas",
    financeLead:
      "Valores nominales de fuentes históricas. Los importes antiguos en levas no son directamente comparables con el BGN moderno y se muestran como marcadores de archivo.",
    programmesTitle: "Lo que organizó el municipio",
    programmesLead:
      "Una selección de fichas de acciones sociales, culturales y de gobierno que relacionan a los líderes de la ciudad con programas públicos reales.",
    documentsTitle: "Documentos primarios",
    documentsLead:
      "Una primera capa de breves extractos transcritos de actos municipales y del Boletín Oficial del Estado. Cada extracto remite al documento público completo y a las fichas relacionadas.",
    transcriptLabel: "Extracto transcrito",
    linkedRecords: "Registros relacionados",
    documentTypes: {
      municipal_decision: "decisión municipal",
      state_gazette_decree: "decreto estatal",
      municipal_rule: "reglamento municipal",
      council_minutes: "acta",
      period_press: "prensa de la época",
      other: "documento"
    },
    transcriptionTypes: {
      excerpt: "extracto",
      full: "texto completo",
      diplomatic_excerpt: "extracto diplomático"
    },
    mayorsTitle: "Cronología completa de los alcaldes",
    mayorsLead:
      "Es una copia interna del archivo oficial del Municipio de Plovdiv, completada con el mandato actual del Registro Administrativo.",
    amountLabel: "Importe",
    yearLabel: "Año",
    sourceLabel: "Fuente",
    noAmount: "importe no publicado"
  },
  mayors: {
    eyebrow: "Gobierno municipal",
    title: "Todos los alcaldes de Plovdiv",
    lead:
      "Una cronología completa de los mandatos de alcalde, desde el primer alcalde tras la Liberación en 1878 hasta el alcalde en funciones en 2026.",
    sourceNote:
      "La base es la página oficial « Alcaldes de Plovdiv » del Municipio de Plovdiv. El mandato actual se añade desde el Registro Administrativo de Bulgaria, porque la lista histórica municipal todavía se detiene en el mandato 2019-2023.",
    statTerms: "mandatos de alcalde",
    statPeople: "personas distintas",
    statYears: "años cubiertos",
    statCurrent: "alcalde en funciones",
    search: "Buscar",
    searchPlaceholder: "Nombre, año o periodo",
    century: "Siglo",
    status: "Estado",
    allCenturies: "Todos los siglos",
    allStatuses: "Todos",
    currentOnly: "Solo alcalde en funciones",
    actingOnly: "Solo alcaldes en funciones interinas",
    reset: "Borrar filtros",
    count: (n: number) => `${n} ${plural(n, "mandato", "mandatos")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} de ${total} ${plural(total, "mandato", "mandatos")}`,
    empty: "Ningún mandato coincide con los filtros seleccionados.",
    timelineTitle: "Cronología de los mandatos",
    timelineLead:
      "Los mandatos agrupados por época política. Desplázate por los periodos para seguir cómo cambió el cargo con el tiempo; la lista detallada de abajo sigue siendo filtrable.",
    detailsTitle: "Lista detallada",
    sourcesTitle: "Comprobación de cobertura",
    sourcesText:
      "El archivo local contiene los 65 mandatos de la lista municipal oficial, más el mandato actual de Kostadin Dimitrov.",
    termNumber: "Mandato",
    years: "Años",
    duration: "Duración aprox.",
    source: "Fuente / más información",
    currentBadge: "En funciones",
    actingBadge: "Alcalde interino",
    officialArchive: "Lista oficial",
    currentRegistry: "Registro Administrativo",
    yearsApprox: (n: number) => `${n} ${plural(n, "año", "años")}`,
    centuryLabel: (century: number) => `siglo ${century}`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Abrir la fuente",
    profile: "Perfil",
    backToAll: "Volver a todos los alcaldes",
    otherTerms: "Otros mandatos de la misma persona",
    moreInfo: "Más información",
    biography: "Biografía",
    imageCredit: "Crédito de la imagen",
    officialProfile: "Fuente oficial",
    referenceSource: "Fuente adicional",
    moreInfoLink: "Más información",
    wikipediaArticle: "Artículo de Wikipedia",
    wikipediaSearch: "Buscar en Wikipedia",
    birthplaceLabel: "Lugar de nacimiento",
    educationLabel: "Formación",
    rolesLabel: "Otros cargos ocupados",
    profileLinks: "Perfil y enlaces",
    connectionsTitle: "Conexiones entre los alcaldes",
    connectionsLead:
      "Qué alcaldes ejercieron más de una vez y cuáles están emparentados.",
    multiTermTitle: "Alcaldes con varios mandatos",
    familyTitle: "Familias y dinastías",
    legendSame: "Mismo alcalde (mandato repetido)",
    legendFamily: "Vínculo familiar",
    legendKilled: "Asesinado",
    legendCurrent: "En funciones",
    fateHeading: "Destino",
    fateLabels: {
      killed: "Asesinado",
      executed: "Ejecutado",
      assassinated: "Asesinado",
      died_in_office: "Falleció en el cargo"
    },
    portraitNote: "Los retratos históricos son de dominio público.",
    portraitAlt: (name: string) => `Retrato de ${name}`,
    birthTitle: "Dónde nacieron los alcaldes",
    birthLead:
      "Los lugares de nacimiento de los alcaldes documentados, en el mapa. Haga clic en un punto para ver los nombres.",
    birthByTown: "Lugares de nacimiento por número de alcaldes",
    birthStatTowns: "ciudades de nacimiento",
    birthStatCountries: "países",
    birthPopupMayors: "Alcaldes",
    prevTerm: "Anterior",
    nextTerm: "Siguiente"
  },
  projects: {
    eyebrow: "Proyectos públicos",
    title: "Proyectos",
    lead:
      "Busque por título y filtre por categoría, estado y año. Cada proyecto tiene su propia página.",
    dataNotice:
      "No existe una única lista pública oficial de los proyectos completados en 2025. Por eso los proyectos se etiquetan solo según la fuente disponible: financiación iniciada/prevista en 2026, nuevo para 2026, o aplazado con 0 BGN para 2025-2026.",
    search: "Buscar",
    searchPlaceholder: "p. ej. acera, parque, parada",
    category: "Categoría",
    status: "Estado",
    year: "Año",
    reset: "Borrar filtros",
    count: (n: number) => `${n} ${plural(n, "proyecto", "proyectos")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} de ${total} ${plural(total, "proyecto", "proyectos")}`,
    empty: "Ningún proyecto coincide con los filtros seleccionados."
  },
  community: {
    eyebrow: "Participación ciudadana",
    title: "Iniciativas de voluntariado",
    lead:
      "Grupos y campañas reales de Plovdiv que movilizan voluntarios para la limpieza, la renovación y el cuidado de los espacios públicos.",
    dataNotice:
      "Las fichas se descubren mediante búsqueda con IA en fuentes públicas o las añade un administrador. Cada iniciativa debe conservar enlaces visibles a un grupo, un sitio web o una publicación pública, para no confundirse con un proyecto municipal oficial sin fuente.",
    search: "Buscar",
    searchPlaceholder: "p. ej. paradas, Maritsa, Lauta",
    category: "Categoría",
    status: "Estado",
    organizer: "Organizador",
    links: "Enlaces",
    sources: "Fuentes",
    relatedProjects: "Proyectos públicos relacionados",
    noRelatedProjects: "Ningún proyecto público relacionado.",
    discovered: "Descubierto por",
    lastChecked: "Última comprobación",
    viewSource: "Fuente",
    contact: "Contacto / grupo",
    reset: "Borrar filtros",
    count: (n: number) => `${n} ${plural(n, "iniciativa", "iniciativas")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} de ${total} ${plural(total, "iniciativa", "iniciativas")}`,
    empty: "Ninguna iniciativa coincide con los filtros seleccionados.",
    adminCta: "Admin: añadir o verificar iniciativa",
    seeProblems: "Ver problemas en los que puedes ayudar",
    donate: "Donar a la organización",
    acceptsDonations: "Acepta donaciones",
    donationsFilter: "Solo las que aceptan donaciones",
    donationDisclaimer: "Open Plovdiv no acepta ni gestiona donaciones. Los enlaces « Donar » llevan directamente a las propias páginas de las organizaciones."
  },
  project: {
    breadcrumb: "Proyectos",
    keyFacts: "Datos clave",
    budget: "Presupuesto",
    year: "Año",
    funding: "Financiación",
    status: "Estado",
    district: "Distrito",
    location: "Ubicación",
    notSpecified: "Sin especificar",
    sources: "Fuentes",
    sourcesNote:
      "Los datos del proyecto se recopilan de fuentes públicas. Para detalles oficiales, consulte la fuente original.",
    noteLabel: "Nota",
    noAmount: "Importe no publicado.",
    approxLocation: "Ubicación aproximada (por distrito).",
    provisional: "Datos provisionales",
    relatedBudget: "Partida presupuestaria relacionada",
    noRelatedBudget: "Ninguna partida presupuestaria relacionada.",
    communityInitiatives: "Iniciativas de voluntariado",
    communityInitiativesText:
      "Grupos o campañas ciudadanas relacionados con esta zona o tema. No es un estado oficial del proyecto.",
    noCommunityInitiatives: "Ninguna iniciativa de voluntariado relacionada.",
    nearbyReports: "Avisos cercanos",
    noNearby: "Sin avisos publicados en un radio de 1 km.",
    nearbyReportsText:
      "El mapa público muestra solo los avisos ciudadanos moderados. Abra el mapa para ver los avisos publicados actualmente en torno a esta zona.",
    timeline: "Cronología",
    noTimeline: "Sin cronología añadida.",
    updated: "Actualizado",
    mapLabel: "Mapa del proyecto"
  },
  fixMap: {
    eyebrow: "Mapa de problemas",
    title: "Mapa de problemas de la ciudad",
    lead:
      "Avisos ciudadanos publicados sin datos personales. Filtre por categoría y estado, vea los detalles y los proyectos públicos cercanos.",
    notice:
      "El mapa muestra solo los avisos enviados mediante el formulario y aprobados por un moderador. El estado indica si una ficha está verificada, enviada, en curso o cerrada.",
    category: "Categoría",
    allCategories: "Todas las categorías",
    status: "Estado",
    allStatuses: "Todos los estados",
    radius: "Proyectos cercanos",
    radius500: "en 500 m",
    radius1: "en 1 km",
    radius2: "en 2 km",
    visible: "Fichas visibles",
    selectTitle: "Seleccione un aviso",
    selectHint:
      "Haga clic en un marcador para ver detalles, estado y proyectos cercanos.",
    emptyTitle: "Aún no hay avisos publicados",
    emptyText:
      "Los avisos enviados aparecen aquí tras la revisión y aprobación por un moderador.",
    noFilterResults: "Ningún aviso coincide con estos filtros",
    legend: "Leyenda",
    statusesTitle: "Qué significan los estados",
    officialTitle: "Aviso oficial",
    officialText:
      "Para problemas reales, use los canales oficiales del municipio o de la administración del distrito. Open Plovdiv acepta avisos ciudadanos que se revisan antes de publicarse, pero no sustituye al aviso oficial.",
    officialLink: "Municipio de Plovdiv",
    statusLabel: "Estado",
    nearbyProjects: "Proyectos cercanos",
    noNearbyRadius: "Ningún proyecto dentro del radio seleccionado.",
    loadErrorTitle: "No se pudieron cargar los datos",
    loadErrorText:
      "Compruebe que los archivos JSON públicos se generaron con make data.",
    reportCta: "Informar de un problema",
    communityBadge: "Aviso ciudadano",
    lastUpdated: "Actualizado",
    justNow: "ahora mismo",
    liveNote: "El mapa se actualiza automáticamente cada 30 segundos.",
    newReports: "Nuevos avisos: {count}",
    downloadCommunityData: "Descargar los datos de avisos ciudadanos"
  },
  civic: {
    title: "Cómo puedes ayudar",
    lead:
      "Problemas distintos requieren acciones distintas. Algunos son responsabilidad del municipio; otros también pueden mejorarlos los ciudadanos y los voluntarios.",
    trackOfficial: "Requiere acción oficial",
    trackOfficialText:
      "Las carreteras peligrosas, la iluminación, el drenaje y las reparaciones de infraestructura deben gestionarlos el municipio o la institución responsable.",
    trackCivic: "Abierto a la participación ciudadana",
    trackCivicText:
      "Las limpiezas de basura, las pequeñas mejoras verdes, el mapeo de barreras de accesibilidad y la documentación pueden organizarlos los ciudadanos y los grupos.",
    trackBoth: "Responsabilidad compartida",
    whatYouCanDo: "Qué puedes hacer",
    actReportOfficial: "Informar al municipio",
    actJoinGroup: "Unirte a un grupo ciudadano",
    actAddReport: "Marcar el problema en el mapa",
    actDocument: "Ayudar a documentarlo con fotos",
    actFollow: "Seguir los avances",
    groupsTitle: "Grupos que pueden ayudar",
    noGroups: "Todavía no hay ningún grupo listado para esta categoría.",
    seeAllGroups: "Ver todos los grupos de voluntarios"
  },
  sources: {
    eyebrow: "Verificabilidad",
    title: "Fuentes de datos",
    lead:
      "Cada ficha del sitio enlaza con una fuente pública. A continuación se indican las principales fuentes usadas y para qué sirven.",
    colSource: "Fuente",
    colUsedFor: "Usada para",
    colLimits: "Limitaciones",
    colAccessed: "Consultada"
  },
  methodology: {
    eyebrow: "Cómo funciona",
    title: "Metodología",
    lead:
      "La IA busca en fuentes públicas, extrae fichas de proyecto y de presupuesto y las comprueba frente a esquemas, URL, importes y coordenadas antes de la publicación. Las fuentes siguen visibles porque la IA aún puede equivocarse.",
    collectTitle: "Búsqueda con IA",
    collectText:
      "La IA encuentra y compara fuentes públicas — el presupuesto y las decisiones del Municipio de Plovdiv, el programa de inversiones y los medios locales — y cada ficha incluye un enlace a la fuente usada.",
    verifyTitle: "Verificación con IA",
    verifyText:
      "La IA extrae y comprueba campos, estados, URL, importes, años, coordenadas y la ausencia de datos personales en los avisos. Luego los esquemas JSON validan la estructura antes de la compilación.",
    aiTitle: "IA",
    aiText:
      "La búsqueda, el resumen y la verificación los realiza la IA. Cuando una fuente no publica un importe, un estado o una ficha de finalización, el sitio debe mostrarlo como dato faltante o provisional en lugar de inventarlo.",
    correctTitle: "Correcciones",
    correctText:
      "Una corrección debe añadir o cambiar una fuente pública, actualizar el JSON curado y pasar la validación automática y la compilación."
  },
  privacy: {
    eyebrow: "Sin datos personales",
    title: "Privacidad",
    lead:
      "La primera versión funciona sin cuentas de usuario, comentarios, votaciones ni recopilación pública de datos personales.",
    notCollectTitle: "Lo que no recopilamos",
    notCollectText:
      "Sin nombres, correos, números de teléfono, cuentas ni direcciones privadas exactas en los avisos.",
    beforeTitle: "Avisos ciudadanos",
    beforeText:
      "Los avisos recopilan una categoría, un texto breve, un punto aproximado en el mapa y fotos opcionales. Las direcciones IP se usan solo como un hash temporal para limitar la frecuencia y nunca se almacenan en texto claro."
  },
  moderation: {
    eyebrow: "Avisos ciudadanos revisados",
    title: "Moderación",
    lead:
      "Los ciudadanos pueden enviar avisos sobre problemas de la ciudad. Cada aviso lo revisa un editor y solo se publica si es seguro y de interés público.",
    notice:
      "La moderación es prudente: se publican los problemas urbanos verificables y sin datos personales — no insultos, acusaciones ni campañas políticas. Las fotos se publican solo tras la revisión y pueden ocultarse."
  },
  notFound: {
    eyebrow: "Error 404",
    title: "Página no encontrada",
    text: "El enlace puede estar obsoleto o mal escrito. Vuelva al inicio o elija una sección."
  },
  reportForm: {
    eyebrow: "Aviso ciudadano",
    title: "Enviar un aviso",
    lead:
      "Describa un problema público de la ciudad y marque su ubicación en el mapa. Un editor revisa cada aviso antes de que aparezca en el mapa.",
    notice:
      "No introduzca datos personales — nombres, números de teléfono, correos o direcciones privadas exactas. Las fotos se revisan manualmente y no se publican antes de su aprobación.",
    category: "Categoría",
    titleLabel: "Título breve",
    titlePlaceholder: "p. ej. acera irregular cerca de una parada",
    description: "Descripción",
    descriptionPlaceholder: "Describa el problema de forma breve y objetiva.",
    photos: "Fotos",
    photoHint:
      "Opcional, hasta 3 fotos, máximo 5 MB cada una. Los metadatos EXIF/GPS se eliminan y las fotos se convierten antes de la revisión.",
    location: "Ubicación",
    locationHint: "Haga clic en el mapa para marcar el lugar.",
    selected: "Punto seleccionado",
    noLocation: "Aún no hay ningún punto seleccionado",
    confirmNoPersonal: "Confirmo que este aviso no contiene datos personales.",
    confirmPublicInterest: "Confirmo que es una cuestión de interés público.",
    submit: "Enviar aviso",
    submitting: "Enviando…",
    successTitle: "¡Gracias!",
    successText:
      "Su aviso se ha recibido y se revisará antes de publicarse. Número de referencia:",
    submitAnother: "Enviar otro aviso",
    backToMap: "Volver al mapa",
    errorGeneric: "No se pudo enviar el aviso. Inténtelo de nuevo.",
    errRateLimited: "Demasiados avisos en poco tiempo. Inténtelo más tarde.",
    errCategory: "Elija una categoría válida.",
    errTitle: "El título debe tener entre 3 y 120 caracteres.",
    errDescription: "La descripción debe tener entre 10 y 1000 caracteres.",
    errPersonalData: "El texto contiene algo que parece un dato personal.",
    errLocation: "Elija un punto dentro de Plovdiv.",
    errConfirmation: "Marque ambas confirmaciones.",
    errTooManyPhotos: "Suba como máximo 3 fotos.",
    errPhotoLarge: "Cada foto debe ser de 5 MB o menos.",
    errPhotoType: "Solo se permiten fotos JPEG, PNG o WebP.",
    errPhotoInvalid: "No se pudo procesar la foto."
  },
  admin: {
    title: "Moderación de avisos",
    lead: "Revise los avisos ciudadanos antes de publicarlos. El acceso está protegido.",
    tokenLabel: "Token de administrador",
    tokenPlaceholder: "Introduzca el token",
    signIn: "Iniciar sesión",
    signOut: "Cerrar sesión",
    authError: "Token no válido.",
    refresh: "Actualizar",
    pendingTitle: "Pendientes de revisión",
    noPending: "No hay avisos pendientes.",
    publicStatus: "Estado público",
    rejectReason: "Motivo del rechazo (opcional)",
    approve: "Aprobar y publicar",
    reject: "Rechazar",
    publishedTitle: "Avisos publicados",
    noPublished: "No hay avisos ciudadanos publicados.",
    saveStatus: "Guardar estado",
    editDetails: "Detalles del aviso",
    kind: "Tipo de ficha",
    kindFix: "Aviso de problema",
    kindHistory: "Contribución histórica",
    saveDetails: "Guardar detalles",
    titleBg: "Título (BG)",
    titleEn: "Título (EN, opcional)",
    descriptionBg: "Descripción (BG)",
    descriptionEn: "Descripción (EN, opcional)",
    category: "Categoría",
    latitude: "Latitud",
    longitude: "Longitud",
    addressBg: "Dirección/punto de referencia (BG, opcional)",
    addressEn: "Dirección/punto de referencia (EN, opcional)",
    photos: "Fotos",
    hidePhoto: "Ocultar foto",
    hiddenPhoto: "Foto oculta",
    moderationWarning:
      "Publique fotos solo si no contienen caras, niños, matrículas, documentos, interiores privados ni información personal.",
    submitted: "Enviado",
    loading: "Cargando…",
    actionError: "La acción falló."
  },
  adminCommunity: {
    title: "Iniciativas de voluntariado",
    lead:
      "Añada y actualice grupos ciudadanos reales y campañas de voluntariado con enlaces públicos.",
    tokenLabel: "Token de administrador",
    tokenPlaceholder: "Introduzca el token",
    signIn: "Iniciar sesión",
    signOut: "Cerrar sesión",
    authError: "Token no válido.",
    refresh: "Actualizar",
    discoveryTitle: "Búsqueda con IA/en línea",
    discoveryLead:
      "Busque páginas y publicaciones públicas. Los resultados solo sugieren fuentes; un administrador elige qué guardar.",
    queryLabel: "Buscar",
    queryPlaceholder: "p. ej. voluntarios de Plovdiv limpiando paradas de autobús",
    find: "Buscar en línea",
    sourceUrl: "URL de la fuente",
    inspectUrl: "Inspeccionar URL",
    noCandidates: "No se encontraron resultados.",
    useCandidate: "Usar como fuente",
    formTitle: "Añadir o actualizar iniciativa",
    id: "ID (opcional)",
    titleBg: "Título (BG)",
    titleEn: "Título (EN)",
    summaryBg: "Resumen (BG)",
    summaryEn: "Resumen (EN, opcional)",
    category: "Categoría",
    status: "Estado",
    organizerBg: "Organizador (BG)",
    organizerEn: "Organizador (EN, opcional)",
    organizerType: "Tipo de organizador",
    website: "Sitio web",
    facebook: "Facebook",
    donationUrl: "Enlace de donación (opcional)",
    callToActionBg: "Llamada a la acción (BG, opcional)",
    callToActionEn: "Llamada a la acción (EN, opcional)",
    addressBg: "Dirección/zona (BG)",
    addressEn: "Dirección/zona (EN, opcional)",
    latitude: "Latitud",
    longitude: "Longitud",
    relatedProjects: "ID de proyectos relacionados (separados por comas)",
    tags: "Etiquetas (separadas por comas)",
    sourceTitle: "Título de la fuente",
    sourceUrlLabel: "Enlace de la fuente",
    save: "Guardar iniciativa",
    saved: "Iniciativa guardada.",
    existingTitle: "Iniciativas guardadas",
    noExisting: "No hay iniciativas guardadas.",
    edit: "Editar",
    loading: "Cargando…",
    actionError: "La acción falló."
  }
};

const el: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Δημόσια έργα, δημόσιο χρήμα, δημόσια προβλήματα — με κατανοητό τρόπο.",
    skip: "Μετάβαση στο περιεχόμενο",
    menu: "Μενού",
    close: "Κλείσιμο",
    theme: "Φωτεινό / σκοτεινό θέμα",
    langName: "Γλώσσα",
    langSwitch: "Επιλογή γλώσσας"
  },
  nav: {
    home: "Αρχική",
    history: "Ιστορία",
    mayors: "Δήμαρχοι",
    people: "Πρόσωπα",
    places: "Τοποθεσίες",
    stories: "Αφηγήσεις",
    education: "Εκπαίδευση",
    overview: "Επισκόπηση",
    fixMap: "Χάρτης",
    projects: "Έργα",
    community: "Εθελοντές",
    archive: "Αρχείο",
    sources: "Πηγές"
  },
  overview: {
    eyebrow: "Οπτική επισκόπηση",
    title: "Επισκόπηση σε γραφήματα",
    lead:
      "Μια συνοπτική εικόνα των παρακολουθούμενων έργων και του δημόσιου χρήματος του Plovdiv — ανά κατάσταση, κατηγορία και έτος, με πηγές.",
    asOf: "Δεδομένα έως τον Ιούνιο 2026",
    statProjects: "παρακολουθούμενα έργα",
    statPostponed: "αναβληθέντα έργα",
    statCapital2025: "πρόγραμμα επενδύσεων 2025",
    statCapital2026: "πρόγραμμα επενδύσεων 2026 (προσωρινό)",
    unitProjects: "Αριθμός παρακολουθούμενων έργων",
    unitSharePercent: "Μερίδιο του προγράμματος επενδύσεων (%)",
    unitEur: "Ποσά σε ευρώ (€)",
    byStatusTitle: "Έργα ανά κατάσταση",
    byCategoryTitle: "Έργα ανά κατηγορία",
    byYearTitle: "Έργα ανά οικονομικό έτος",
    sector2025Title: "Πρόγραμμα επενδύσεων 2025 ανά τομέα",
    funding2026Title: "Χρηματοδότηση του προγράμματος επενδύσεων 2026",
    capitalTrendTitle: "Πρόγραμμα επενδύσεων ανά έτος",
    capitalTrendNote:
      "Πρόγραμμα επενδύσεων ανά έτος (σε BGN). Τα στοιχεία 2013-2018 προέρχονται από αποφάσεις του Δημοτικού Συμβουλίου· τα νεότερα έτη χρησιμοποιούν επίσημες σελίδες και δημόσιες δημοσιεύσεις. Το 2026 είναι προσωρινό και μετατράπηκε από περίπου 87 εκατ. € με ισοτιμία 1,95583.",
    totalTrendTitle: "Συνολικός προϋπολογισμός του Plovdiv ανά έτος",
    totalTrendNote:
      "Ο συνολικός ετήσιος προϋπολογισμός του Δήμου του Plovdiv (σε BGN). Το αρχείο περιλαμβάνει την εκτέλεση του 2010 και τους εγκεκριμένους προϋπολογισμούς 2011-2018· οι τιμές 2020, 2022 και 2024 παραμένουν κατά προσέγγιση/στρογγυλοποιημένες. Κάθε έτος συνδέεται με δημόσια πηγή.",
    historyNote:
      "Τα στοιχεία προέρχονται από δημόσιες πηγές (δημοτικούς προϋπολογισμούς και δημοσιεύματα των ΜΜΕ). Επαληθεύστε με τα πρωτότυπα έγγραφα πριν παραθέσετε μια συγκεκριμένη τιμή.",
    year2025: "2025",
    year2026: "2026 (προσωρινό)",
    sourcesNote: "Όλες οι τιμές έχουν δημόσιες πηγές.",
    viewProjects: "Στα έργα"
  },
  footer: {
    blurb:
      "Ένα μη κερδοσκοπικό έργο δημόσιων δεδομένων για το Plovdiv. Χωρίς λογαριασμούς, χωρίς σχόλια, χωρίς βάση δεδομένων.",
    explore: "Εξερεύνηση",
    civic: "Πολιτικά δεδομένα",
    about: "Σχετικά",
    privacy: "Απόρρητο",
    moderation: "Συντονισμός",
    community: "Εθελοντές",
    methodology: "Μεθοδολογία",
    sources: "Πηγές",
    note: "Open Plovdiv · δημόσια δεδομένα για το Plovdiv",
    dataNote: "Δεδομένα από δημόσιες πηγές · ελέγξτε την πηγή και την ημερομηνία κάθε εγγραφής.",
    rights: "Δημόσια δεδομένα"
  },
  common: {
    all: "Όλα",
    accessed: "προσπελάστηκε",
    source: "Πηγή",
    loading: "Φόρτωση…",
    error: "Κάτι πήγε στραβά.",
    backHome: "Επιστροφή στην αρχική",
    noSource: "Δεν υπάρχει δημόσια πηγή.",
    breadcrumb: "Διαδρομή πλοήγησης",
    zoomIn: "Μεγέθυνση",
    zoomOut: "Σμίκρυνση"
  },
  home: {
    eyebrow: "Μία από τις αρχαιότερες πόλεις του κόσμου",
    lead:
      "Το Plovdiv κατοικείται αδιάλειπτα εδώ και πάνω από 8.000 χρόνια. Τα παλαιά του ονόματα δείχνουν διαφορετικές εξουσίες και πολιτισμούς — θρακική Ευμολπία, ρωμαϊκή Φιλιππούπολη/Τριμόντιον και οθωμανική Φιλιμπέ. Το 1885 η πόλη βρέθηκε στο κέντρο της βουλγαρικής Ένωσης, όταν η Ανατολική Ρωμυλία ενώθηκε με το Πριγκιπάτο της Βουλγαρίας.",
    ctaHistory: "Εξερευνήστε το χρονολόγιο",
    ctaMayors: "Οι δήμαρχοι του Plovdiv",
    statYearsValue: "8000+",
    statYears: "χρόνια ιστορίας",
    statEras: "εποχές",
    statMayors: "δήμαρχοι",
    statLandmarks: "μνημεία",
    featuredTitle: "Στιγμές από την ιστορία",
    civicTitle: "Πολιτικά δεδομένα για τη σημερινή πόλη",
    civicLead:
      "Πέρα από την ιστορία, το Open Plovdiv τηρεί επίσης δημόσια δεδομένα για τη σύγχρονη πόλη — προϋπολογισμό, έργα, αναφορές πολιτών και εθελοντές, καθένα με δημόσια πηγή.",
    ctaMap: "Άνοιγμα χάρτη προβλημάτων",
    statsLabel: "Παρακολουθούμενα δεδομένα",
    statProjects: "παρακολουθούμενα έργα",
    statReportsValue: "Ζωντανά",
    statReports: "αναφορές υπό συντονισμό",
    statCommunity: "εθελοντικές πρωτοβουλίες",
    exploreTitle: "Από πού να ξεκινήσετε",
    cardMapEyebrow: "Χάρτης",
    cardMapTitle: "Χάρτης προβλημάτων",
    cardMapText:
      "Δείτε δημοσιευμένες αναφορές πολιτών ανά κατηγορία και κατάσταση, με κοντινά δημόσια έργα.",
    cardProjectsEyebrow: "Έργα",
    cardProjectsTitle: "Δημόσια έργα",
    cardProjectsText:
      "Αναζητήστε και φιλτράρετε τις καρτέλες έργων με προϋπολογισμό, κατάσταση και πηγές.",
    cardCommunityEyebrow: "Εθελοντές",
    cardCommunityTitle: "Πολιτικές πρωτοβουλίες",
    cardCommunityText:
      "Ομάδες και εκστρατείες που οργανώνουν καθαρισμούς, φροντίδα στάσεων, πάρκα και εργασίες γειτονιάς.",
    cardArchiveEyebrow: "Αρχείο",
    cardArchiveTitle: "Δήμαρχοι και ιστορικά δεδομένα",
    cardArchiveText:
      "Ένα πλήρες εσωτερικό χρονολόγιο των δημαρχιακών θητειών, παλιών οικονομικών αρχείων και δημοτικών προγραμμάτων.",
    cardMayorsEyebrow: "Δήμαρχοι",
    cardMayorsTitle: "Όλοι οι δήμαρχοι του Plovdiv",
    cardMayorsText:
      "Λεπτομερές χρονολόγιο από το 1878 έως την τρέχουσα θητεία, με αναζήτηση, αιώνες και πηγές.",
    latestProjects: "Πρόσφατα ενημερωμένα έργα",
    latestReports: "Πρόσφατα προστεθείσες αναφορές",
    liveReportsTitle: "Πραγματικές αναφορές μετά τον συντονισμό",
    liveReportsText:
      "Ο χάρτης δείχνει πλέον μόνο αναφορές πολιτών που υποβλήθηκαν μέσω της φόρμας και εγκρίθηκαν από συντονιστή.",
    viewAll: "Προβολή όλων",
    noticeTitle: "Δεδομένα και πηγές",
    notice:
      "Τα δεδομένα είναι ενημερωμένα έως τον Ιούνιο 2026. Ο προϋπολογισμός του 2025 έχει εγκριθεί, ενώ το πρόγραμμα επενδύσεων του 2026 είναι προσωρινό. Κάθε καρτέλα συνδέεται με δημόσια πηγή.",
    noticeSources: "Δείτε τις πηγές",
    noticeMethodology: "τη μεθοδολογία"
  },
  history: {
    eyebrow: "Το χρονολόγιο της πόλης",
    title: "Η ιστορία του Plovdiv",
    lead:
      "Από τους προϊστορικούς οικισμούς της ευρύτερης περιοχής, στη θρακική, ρωμαϊκή και οθωμανική εποχή, έως την Ένωση και τη σημερινή Φιλιππούπολη.",
    timelineTitle: "Χρονολόγιο",
    timelineLead:
      "Οι βασικές στιγμές της ιστορίας της πόλης, ταξινομημένες ανά εποχή. Κάθε καταχώριση συνδέεται με δημόσια πηγή.",
    erasTitle: "Οι εποχές του Plovdiv",
    erasNav: "Εποχές",
    landmarksTitle: "Μνημεία",
    landmarksLead:
      "Μνημεία που αφηγούνται την ιστορία της πόλης — από τη θρακική ακρόπολη έως την Παλιά Πόλη της Αναγέννησης.",
    mayorsTitle: "Οι δήμαρχοι του Plovdiv",
    mayorsLead:
      "68 θητείες από την Απελευθέρωση έως σήμερα — λεπτομερές χρονολόγιο με βιογραφικά και δημόσιες πηγές.",
    mayorsCta: "Δείτε όλους τους δημάρχους",
    sourceNote:
      "Τα ιστορικά δεδομένα συνοψίζονται από δημόσιες πηγές (Wikipedia και επίσημες σελίδες). Ελέγξτε την αρχική πηγή πριν παραθέσετε ένα συγκεκριμένο γεγονός.",
    statYears: "χρόνια ιστορίας",
    statEras: "εποχές",
    statLandmarks: "μνημεία",
    eraLabels: {
      prehistory: "Προϊστορία",
      thracian: "Θρακική εποχή",
      roman: "Ρωμαϊκή περίοδος",
      medieval: "Μεσαίωνας",
      ottoman: "Οθωμανική περίοδος",
      revival: "Εθνική Αναγέννηση",
      liberation: "Απελευθέρωση και Ένωση",
      modern: "Σύγχρονη εποχή"
    },
    eraBlurbs: {
      prehistory: "Νεολιθικοί οικισμοί στην ευρύτερη περιοχή του Πλόβντιβ.",
      thracian: "Η θρακική Ευμολπία και η Φιλιππούπολη του Φιλίππου Β΄ της Μακεδονίας.",
      roman: "Τριμόντιον — μια λαμπρή ρωμαϊκή πόλη με θέατρο και στάδιο.",
      medieval: "Αιώνες ελέγχου εναλλάξ ανάμεσα στη Βουλγαρία και το Βυζάντιο.",
      ottoman: "Πέντε αιώνες ως Φιλιμπέ — ένα σταυροδρόμι των Βαλκανίων.",
      revival: "Η βουλγαρική εκπαιδευτική και εκκλησιαστική αφύπνιση.",
      liberation: "Η Απελευθέρωση, η πρωτεύουσα της Ανατολικής Ρωμυλίας και η Ένωση.",
      modern: "Η πόλη των εκθέσεων και μια Πολιτιστική Πρωτεύουσα της Ευρώπης."
    }
  },
  archive: {
    eyebrow: "Ιστορικό αρχείο",
    title: "Δήμαρχοι, προϋπολογισμοί και δημοτικά προγράμματα",
    lead:
      "Ένα εσωτερικό αρχείο της διακυβέρνησης του Plovdiv: δημαρχιακές θητείες, ιστορικά οικονομικά αρχεία, πολιτιστικά και κοινωνικά προγράμματα, με ορατές πηγές.",
    statMayors: "δημαρχιακές θητείες",
    statFinance: "ιστορικά οικονομικά αρχεία",
    statProgrammes: "προγράμματα και εκδηλώσεις",
    statDocuments: "πρωτογενή έγγραφα",
    currentMayor: "Εν ενεργεία δήμαρχος",
    financeTitle: "Ιστορικά οικονομικά μεγέθη",
    financeLead:
      "Ονομαστικές τιμές από ιστορικές πηγές. Τα παλιά ποσά σε λεβ δεν είναι άμεσα συγκρίσιμα με το σύγχρονο BGN και εμφανίζονται ως δείκτες αρχείου.",
    programmesTitle: "Τι οργάνωσε ο δήμος",
    programmesLead:
      "Επιλεγμένες καρτέλες κοινωνικών, πολιτιστικών και διοικητικών δράσεων που συνδέουν τους ηγέτες της πόλης με πραγματικά δημόσια προγράμματα.",
    documentsTitle: "Πρωτογενή έγγραφα",
    documentsLead:
      "Ένα πρώτο στρώμα σύντομων μεταγραμμένων αποσπασμάτων από δημοτικές πράξεις και την Εφημερίδα της Κυβερνήσεως. Κάθε απόσπασμα παραπέμπει στο πλήρες δημόσιο έγγραφο και στις συνδεδεμένες καρτέλες.",
    transcriptLabel: "Μεταγραμμένο απόσπασμα",
    linkedRecords: "Συνδεδεμένες καρτέλες",
    documentTypes: {
      municipal_decision: "δημοτική απόφαση",
      state_gazette_decree: "κρατικό διάταγμα",
      municipal_rule: "δημοτικός κανονισμός",
      council_minutes: "πρακτικά",
      period_press: "τύπος της εποχής",
      other: "έγγραφο"
    },
    transcriptionTypes: {
      excerpt: "απόσπασμα",
      full: "πλήρες κείμενο",
      diplomatic_excerpt: "διπλωματικό απόσπασμα"
    },
    mayorsTitle: "Πλήρες χρονολόγιο δημάρχων",
    mayorsLead:
      "Πρόκειται για εσωτερικό αντίγραφο του επίσημου αρχείου του Δήμου του Plovdiv, συμπληρωμένο με την τρέχουσα θητεία από το Διοικητικό Μητρώο.",
    amountLabel: "Ποσό",
    yearLabel: "Έτος",
    sourceLabel: "Πηγή",
    noAmount: "δεν δημοσιεύτηκε ποσό"
  },
  mayors: {
    eyebrow: "Δημοτική διακυβέρνηση",
    title: "Όλοι οι δήμαρχοι του Plovdiv",
    lead:
      "Ένα πλήρες χρονολόγιο των δημαρχιακών θητειών, από τον πρώτο δήμαρχο μετά την Απελευθέρωση το 1878 έως τον εν ενεργεία δήμαρχο το 2026.",
    sourceNote:
      "Η βάση είναι η επίσημη σελίδα « Δήμαρχοι του Plovdiv » του Δήμου του Plovdiv. Η τρέχουσα θητεία προστίθεται από το Διοικητικό Μητρώο της Βουλγαρίας, επειδή ο ιστορικός δημοτικός κατάλογος σταματά ακόμη στη θητεία 2019-2023.",
    statTerms: "δημαρχιακές θητείες",
    statPeople: "διαφορετικά πρόσωπα",
    statYears: "καλυπτόμενα έτη",
    statCurrent: "εν ενεργεία δήμαρχος",
    search: "Αναζήτηση",
    searchPlaceholder: "Όνομα, έτος ή περίοδος",
    century: "Αιώνας",
    status: "Κατάσταση",
    allCenturies: "Όλοι οι αιώνες",
    allStatuses: "Όλα",
    currentOnly: "Μόνο εν ενεργεία δήμαρχος",
    actingOnly: "Μόνο αναπληρωτές δήμαρχοι",
    reset: "Καθαρισμός φίλτρων",
    count: (n: number) => `${n} ${plural(n, "θητεία", "θητείες")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} από ${total} ${plural(total, "θητεία", "θητείες")}`,
    empty: "Καμία θητεία δεν ταιριάζει με τα επιλεγμένα φίλτρα.",
    timelineTitle: "Χρονολόγιο των θητειών",
    timelineLead:
      "Οι θητείες ομαδοποιημένες ανά πολιτική εποχή. Κυλήστε τις περιόδους για να ακολουθήσετε πώς άλλαξε το αξίωμα με την πάροδο του χρόνου· ο αναλυτικός κατάλογος παρακάτω παραμένει φιλτραριστός.",
    detailsTitle: "Λεπτομερής κατάλογος",
    sourcesTitle: "Έλεγχος κάλυψης",
    sourcesText:
      "Το τοπικό αρχείο περιέχει και τις 65 θητείες του επίσημου δημοτικού καταλόγου, καθώς και την τρέχουσα θητεία του Kostadin Dimitrov.",
    termNumber: "Θητεία",
    years: "Έτη",
    duration: "Διάρκεια κατά προσέγγιση",
    source: "Πηγή / περισσότερες πληροφορίες",
    currentBadge: "Εν ενεργεία",
    actingBadge: "Αναπληρωτής δήμαρχος",
    officialArchive: "Επίσημος κατάλογος",
    currentRegistry: "Διοικητικό Μητρώο",
    yearsApprox: (n: number) => `${n} ${plural(n, "έτος", "έτη")}`,
    centuryLabel: (century: number) => `${century}ος αιώνας`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Άνοιγμα πηγής",
    profile: "Προφίλ",
    backToAll: "Επιστροφή σε όλους τους δημάρχους",
    otherTerms: "Άλλες θητείες του ίδιου προσώπου",
    moreInfo: "Περισσότερες πληροφορίες",
    biography: "Βιογραφία",
    imageCredit: "Πηγή εικόνας",
    officialProfile: "Επίσημη πηγή",
    referenceSource: "Πρόσθετη πηγή",
    moreInfoLink: "Περισσότερες πληροφορίες",
    wikipediaArticle: "Άρθρο Wikipedia",
    wikipediaSearch: "Αναζήτηση στη Wikipedia",
    birthplaceLabel: "Τόπος γέννησης",
    educationLabel: "Εκπαίδευση",
    rolesLabel: "Άλλα αξιώματα που κατείχε",
    profileLinks: "Προφίλ και σύνδεσμοι",
    connectionsTitle: "Συνδέσεις μεταξύ των δημάρχων",
    connectionsLead:
      "Ποιοι δήμαρχοι υπηρέτησαν περισσότερες από μία φορές και ποιοι συνδέονται οικογενειακά.",
    multiTermTitle: "Δήμαρχοι με πολλαπλές θητείες",
    familyTitle: "Οικογένειες και δυναστείες",
    legendSame: "Ίδιος δήμαρχος (επανάληψη θητείας)",
    legendFamily: "Οικογενειακός δεσμός",
    legendKilled: "Δολοφονήθηκε",
    legendCurrent: "Εν ενεργεία",
    fateHeading: "Μοίρα",
    fateLabels: {
      killed: "Δολοφονήθηκε",
      executed: "Εκτελέστηκε",
      assassinated: "Δολοφονήθηκε",
      died_in_office: "Πέθανε εν ενεργεία"
    },
    portraitNote: "Τα ιστορικά πορτρέτα είναι κοινό κτήμα.",
    portraitAlt: (name: string) => `Πορτρέτο του ${name}`,
    birthTitle: "Πού γεννήθηκαν οι δήμαρχοι",
    birthLead:
      "Οι τόποι γέννησης των τεκμηριωμένων δημάρχων, στον χάρτη. Κάντε κλικ σε ένα σημείο για να δείτε τα ονόματα.",
    birthByTown: "Τόποι γέννησης ανά αριθμό δημάρχων",
    birthStatTowns: "πόλεις γέννησης",
    birthStatCountries: "χώρες",
    birthPopupMayors: "Δήμαρχοι",
    prevTerm: "Προηγούμενη",
    nextTerm: "Επόμενη"
  },
  projects: {
    eyebrow: "Δημόσια έργα",
    title: "Έργα",
    lead:
      "Αναζητήστε ανά τίτλο και φιλτράρετε ανά κατηγορία, κατάσταση και έτος. Κάθε έργο έχει τη δική του σελίδα.",
    dataNotice:
      "Δεν υπάρχει ενιαίος επίσημος δημόσιος κατάλογος των έργων που ολοκληρώθηκαν το 2025. Γι' αυτό τα έργα επισημαίνονται μόνο σύμφωνα με τη διαθέσιμη πηγή: ξεκινημένη/αναμενόμενη χρηματοδότηση το 2026, νέο για το 2026, ή αναβληθέν με 0 BGN για το 2025-2026.",
    search: "Αναζήτηση",
    searchPlaceholder: "π.χ. πεζοδρόμιο, πάρκο, στάση",
    category: "Κατηγορία",
    status: "Κατάσταση",
    year: "Έτος",
    reset: "Καθαρισμός φίλτρων",
    count: (n: number) => `${n} ${plural(n, "έργο", "έργα")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} από ${total} ${plural(total, "έργο", "έργα")}`,
    empty: "Κανένα έργο δεν ταιριάζει με τα επιλεγμένα φίλτρα."
  },
  community: {
    eyebrow: "Συμμετοχή των πολιτών",
    title: "Εθελοντικές πρωτοβουλίες",
    lead:
      "Πραγματικές ομάδες και εκστρατείες του Plovdiv που κινητοποιούν εθελοντές για τον καθαρισμό, την ανανέωση και τη φροντίδα των δημόσιων χώρων.",
    dataNotice:
      "Οι καρτέλες εντοπίζονται μέσω αναζήτησης με ΤΝ σε δημόσιες πηγές ή προστίθενται από διαχειριστή. Κάθε πρωτοβουλία πρέπει να διατηρεί ορατούς συνδέσμους προς μια ομάδα, ιστότοπο ή δημόσια ανάρτηση, ώστε να μην συγχέεται με επίσημο δημοτικό έργο χωρίς πηγή.",
    search: "Αναζήτηση",
    searchPlaceholder: "π.χ. στάσεις, Maritsa, Lauta",
    category: "Κατηγορία",
    status: "Κατάσταση",
    organizer: "Διοργανωτής",
    links: "Σύνδεσμοι",
    sources: "Πηγές",
    relatedProjects: "Σχετικά δημόσια έργα",
    noRelatedProjects: "Κανένα σχετικό δημόσιο έργο.",
    discovered: "Εντοπίστηκε από",
    lastChecked: "Τελευταίος έλεγχος",
    viewSource: "Πηγή",
    contact: "Επικοινωνία / ομάδα",
    reset: "Καθαρισμός φίλτρων",
    count: (n: number) => `${n} ${plural(n, "πρωτοβουλία", "πρωτοβουλίες")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} από ${total} ${plural(total, "πρωτοβουλία", "πρωτοβουλίες")}`,
    empty: "Καμία πρωτοβουλία δεν ταιριάζει με τα επιλεγμένα φίλτρα.",
    adminCta: "Διαχειριστής: προσθήκη ή επαλήθευση πρωτοβουλίας",
    seeProblems: "Δείτε προβλήματα στα οποία μπορείτε να βοηθήσετε",
    donate: "Κάντε δωρεά στον οργανισμό",
    acceptsDonations: "Δέχεται δωρεές",
    donationsFilter: "Μόνο όσοι δέχονται δωρεές",
    donationDisclaimer: "Το Open Plovdiv δεν δέχεται ούτε διαχειρίζεται δωρεές. Οι σύνδεσμοι « Δωρεά » οδηγούν απευθείας στις δικές τους σελίδες των οργανισμών."
  },
  project: {
    breadcrumb: "Έργα",
    keyFacts: "Βασικά στοιχεία",
    budget: "Προϋπολογισμός",
    year: "Έτος",
    funding: "Χρηματοδότηση",
    status: "Κατάσταση",
    district: "Διαμέρισμα",
    location: "Τοποθεσία",
    notSpecified: "Δεν προσδιορίζεται",
    sources: "Πηγές",
    sourcesNote:
      "Τα δεδομένα του έργου συλλέγονται από δημόσιες πηγές. Για επίσημες λεπτομέρειες, ελέγξτε την αρχική πηγή.",
    noteLabel: "Σημείωση",
    noAmount: "Το ποσό δεν δημοσιεύτηκε.",
    approxLocation: "Τοποθεσία κατά προσέγγιση (ανά διαμέρισμα).",
    provisional: "Προσωρινά δεδομένα",
    relatedBudget: "Σχετική γραμμή προϋπολογισμού",
    noRelatedBudget: "Καμία σχετική γραμμή προϋπολογισμού.",
    communityInitiatives: "Εθελοντικές πρωτοβουλίες",
    communityInitiativesText:
      "Πολιτικές ομάδες ή εκστρατείες σχετικές με αυτήν την περιοχή ή το θέμα. Δεν αποτελεί επίσημη κατάσταση του έργου.",
    noCommunityInitiatives: "Καμία σχετική εθελοντική πρωτοβουλία.",
    nearbyReports: "Κοντινές αναφορές",
    noNearby: "Καμία δημοσιευμένη αναφορά εντός 1 χλμ.",
    nearbyReportsText:
      "Ο δημόσιος χάρτης δείχνει μόνο αναφορές πολιτών υπό συντονισμό. Ανοίξτε τον χάρτη για να δείτε τις τρέχουσες δημοσιευμένες αναφορές γύρω από αυτήν την περιοχή.",
    timeline: "Χρονολόγιο",
    noTimeline: "Δεν προστέθηκε χρονολόγιο.",
    updated: "Ενημερώθηκε",
    mapLabel: "Χάρτης έργου"
  },
  fixMap: {
    eyebrow: "Χάρτης προβλημάτων",
    title: "Χάρτης προβλημάτων της πόλης",
    lead:
      "Δημοσιευμένες αναφορές πολιτών χωρίς προσωπικά δεδομένα. Φιλτράρετε ανά κατηγορία και κατάσταση, δείτε λεπτομέρειες και κοντινά δημόσια έργα.",
    notice:
      "Ο χάρτης δείχνει μόνο αναφορές που υποβλήθηκαν μέσω της φόρμας και εγκρίθηκαν από συντονιστή. Η κατάσταση δείχνει αν μια καρτέλα είναι επαληθευμένη, απεσταλμένη, σε εξέλιξη ή κλειστή.",
    category: "Κατηγορία",
    allCategories: "Όλες οι κατηγορίες",
    status: "Κατάσταση",
    allStatuses: "Όλες οι καταστάσεις",
    radius: "Κοντινά έργα",
    radius500: "εντός 500 μ",
    radius1: "εντός 1 χλμ",
    radius2: "εντός 2 χλμ",
    visible: "Ορατές καρτέλες",
    selectTitle: "Επιλέξτε μια αναφορά",
    selectHint:
      "Κάντε κλικ σε έναν δείκτη για να δείτε λεπτομέρειες, κατάσταση και κοντινά έργα.",
    emptyTitle: "Δεν υπάρχουν ακόμη δημοσιευμένες αναφορές",
    emptyText:
      "Οι υποβληθείσες αναφορές εμφανίζονται εδώ μετά τον έλεγχο και την έγκριση από συντονιστή.",
    noFilterResults: "Καμία αναφορά δεν ταιριάζει με αυτά τα φίλτρα",
    legend: "Υπόμνημα",
    statusesTitle: "Τι σημαίνουν οι καταστάσεις",
    officialTitle: "Επίσημη αναφορά",
    officialText:
      "Για πραγματικά ζητήματα, χρησιμοποιήστε τα επίσημα κανάλια του δήμου ή της διαμερισματικής διοίκησης. Το Open Plovdiv δέχεται αναφορές πολιτών που ελέγχονται πριν τη δημοσίευση, αλλά δεν αντικαθιστά την επίσημη αναφορά.",
    officialLink: "Δήμος του Plovdiv",
    statusLabel: "Κατάσταση",
    nearbyProjects: "Κοντινά έργα",
    noNearbyRadius: "Κανένα έργο εντός της επιλεγμένης ακτίνας.",
    loadErrorTitle: "Αποτυχία φόρτωσης δεδομένων",
    loadErrorText:
      "Ελέγξτε ότι τα δημόσια αρχεία JSON δημιουργήθηκαν με make data.",
    reportCta: "Αναφορά προβλήματος",
    communityBadge: "Αναφορά πολίτη",
    lastUpdated: "Ενημερώθηκε",
    justNow: "μόλις τώρα",
    liveNote: "Ο χάρτης ανανεώνεται αυτόματα κάθε 30 δευτερόλεπτα.",
    newReports: "Νέες αναφορές: {count}",
    downloadCommunityData: "Λήψη δεδομένων αναφορών πολιτών"
  },
  civic: {
    title: "Πώς μπορείτε να βοηθήσετε",
    lead:
      "Διαφορετικά προβλήματα χρειάζονται διαφορετικές ενέργειες. Ορισμένα είναι ευθύνη του δήμου· άλλα μπορούν να βελτιωθούν και από πολίτες και εθελοντές.",
    trackOfficial: "Απαιτεί επίσημη ενέργεια",
    trackOfficialText:
      "Οι επικίνδυνοι δρόμοι, ο φωτισμός, η αποστράγγιση και οι επισκευές υποδομών πρέπει να αντιμετωπίζονται από τον δήμο ή τον αρμόδιο φορέα.",
    trackCivic: "Ανοιχτό στη συμμετοχή των πολιτών",
    trackCivicText:
      "Καθαρισμοί απορριμμάτων, μικρές βελτιώσεις πρασίνου, χαρτογράφηση εμποδίων προσβασιμότητας και τεκμηρίωση μπορούν να οργανωθούν από πολίτες και ομάδες.",
    trackBoth: "Κοινή ευθύνη",
    whatYouCanDo: "Τι μπορείτε να κάνετε",
    actReportOfficial: "Αναφέρετέ το στον δήμο",
    actJoinGroup: "Γίνετε μέλος μιας ομάδας πολιτών",
    actAddReport: "Σημειώστε το πρόβλημα στον χάρτη",
    actDocument: "Βοηθήστε στην τεκμηρίωσή του με φωτογραφίες",
    actFollow: "Παρακολουθήστε την πρόοδο",
    groupsTitle: "Ομάδες που μπορούν να βοηθήσουν",
    noGroups: "Δεν υπάρχει ακόμη καμία ομάδα για αυτήν την κατηγορία.",
    seeAllGroups: "Δείτε όλες τις εθελοντικές ομάδες"
  },
  sources: {
    eyebrow: "Επαληθευσιμότητα",
    title: "Πηγές δεδομένων",
    lead:
      "Κάθε καρτέλα του ιστότοπου συνδέεται με δημόσια πηγή. Παρακάτω είναι οι κύριες πηγές που χρησιμοποιούνται και ο σκοπός τους.",
    colSource: "Πηγή",
    colUsedFor: "Χρησιμοποιείται για",
    colLimits: "Περιορισμοί",
    colAccessed: "Προσπελάστηκε"
  },
  methodology: {
    eyebrow: "Πώς λειτουργεί",
    title: "Μεθοδολογία",
    lead:
      "Η ΤΝ αναζητά δημόσιες πηγές, εξάγει καρτέλες έργων και προϋπολογισμού και τις ελέγχει ως προς σχήματα, URL, ποσά και συντεταγμένες πριν τη δημοσίευση. Οι πηγές παραμένουν ορατές επειδή η ΤΝ μπορεί ακόμη να κάνει λάθος.",
    collectTitle: "Αναζήτηση με ΤΝ",
    collectText:
      "Η ΤΝ βρίσκει και συγκρίνει δημόσιες πηγές — τον προϋπολογισμό και τις αποφάσεις του Δήμου του Plovdiv, το πρόγραμμα επενδύσεων και τα τοπικά ΜΜΕ — και κάθε καρτέλα περιλαμβάνει σύνδεσμο προς την πηγή που χρησιμοποιήθηκε.",
    verifyTitle: "Επαλήθευση με ΤΝ",
    verifyText:
      "Η ΤΝ εξάγει και ελέγχει πεδία, καταστάσεις, URL, ποσά, έτη, συντεταγμένες και την απουσία προσωπικών δεδομένων στις αναφορές. Στη συνέχεια τα σχήματα JSON επικυρώνουν τη δομή πριν την κατασκευή.",
    aiTitle: "ΤΝ",
    aiText:
      "Η αναζήτηση, η σύνοψη και η επαλήθευση εκτελούνται από ΤΝ. Όταν μια πηγή δεν δημοσιεύει ποσό, κατάσταση ή καρτέλα ολοκλήρωσης, ο ιστότοπος πρέπει να το εμφανίζει ως δεδομένο που λείπει ή προσωρινό, αντί να το επινοεί.",
    correctTitle: "Διορθώσεις",
    correctText:
      "Μια διόρθωση πρέπει να προσθέτει ή να αλλάζει μια δημόσια πηγή, να ενημερώνει το επιμελημένο JSON και να περνά την αυτόματη επικύρωση και την κατασκευή."
  },
  privacy: {
    eyebrow: "Χωρίς προσωπικά δεδομένα",
    title: "Απόρρητο",
    lead:
      "Η πρώτη έκδοση λειτουργεί χωρίς λογαριασμούς χρηστών, σχόλια, ψηφοφορίες ή δημόσια συλλογή προσωπικών δεδομένων.",
    notCollectTitle: "Τι δεν συλλέγουμε",
    notCollectText:
      "Κανένα όνομα, email, αριθμό τηλεφώνου, λογαριασμό ή ακριβή ιδιωτική διεύθυνση στις αναφορές.",
    beforeTitle: "Αναφορές πολιτών",
    beforeText:
      "Οι αναφορές συλλέγουν μια κατηγορία, ένα σύντομο κείμενο, ένα κατά προσέγγιση σημείο στον χάρτη και προαιρετικές φωτογραφίες. Οι διευθύνσεις IP χρησιμοποιούνται μόνο ως προσωρινό hash για τον περιορισμό ρυθμού και δεν αποθηκεύονται ποτέ σε απλό κείμενο."
  },
  moderation: {
    eyebrow: "Ελεγμένες αναφορές πολιτών",
    title: "Συντονισμός",
    lead:
      "Οι πολίτες μπορούν να υποβάλλουν αναφορές για προβλήματα της πόλης. Κάθε αναφορά ελέγχεται από έναν επιμελητή και δημοσιεύεται μόνο αν είναι ασφαλής και δημόσιου συμφέροντος.",
    notice:
      "Ο συντονισμός είναι συντηρητικός: δημοσιεύονται επαληθεύσιμα αστικά προβλήματα χωρίς προσωπικά δεδομένα — όχι προσβολές, κατηγορίες ή πολιτικές εκστρατείες. Οι φωτογραφίες δημοσιεύονται μόνο μετά τον έλεγχο και μπορούν να αποκρυφτούν."
  },
  notFound: {
    eyebrow: "Σφάλμα 404",
    title: "Η σελίδα δεν βρέθηκε",
    text: "Ο σύνδεσμος μπορεί να είναι παρωχημένος ή λάθος πληκτρολογημένος. Επιστρέψτε στην αρχική ή επιλέξτε μια ενότητα."
  },
  reportForm: {
    eyebrow: "Αναφορά πολίτη",
    title: "Υποβολή αναφοράς",
    lead:
      "Περιγράψτε ένα δημόσιο πρόβλημα της πόλης και σημειώστε τη θέση του στον χάρτη. Ένας επιμελητής ελέγχει κάθε αναφορά πριν εμφανιστεί στον χάρτη.",
    notice:
      "Μην εισάγετε προσωπικά δεδομένα — ονόματα, αριθμούς τηλεφώνου, email ή ακριβείς ιδιωτικές διευθύνσεις. Οι φωτογραφίες ελέγχονται χειροκίνητα και δεν δημοσιεύονται πριν την έγκριση.",
    category: "Κατηγορία",
    titleLabel: "Σύντομος τίτλος",
    titlePlaceholder: "π.χ. ανώμαλο πεζοδρόμιο κοντά σε στάση",
    description: "Περιγραφή",
    descriptionPlaceholder: "Περιγράψτε το πρόβλημα σύντομα και αντικειμενικά.",
    photos: "Φωτογραφίες",
    photoHint:
      "Προαιρετικό, έως 3 φωτογραφίες, μέγιστο 5 MB η καθεμία. Τα μεταδεδομένα EXIF/GPS αφαιρούνται και οι φωτογραφίες μετατρέπονται πριν τον έλεγχο.",
    location: "Τοποθεσία",
    locationHint: "Κάντε κλικ στον χάρτη για να σημειώσετε τη θέση.",
    selected: "Επιλεγμένο σημείο",
    noLocation: "Δεν έχει επιλεγεί ακόμη σημείο",
    confirmNoPersonal: "Επιβεβαιώνω ότι αυτή η αναφορά δεν περιέχει προσωπικά δεδομένα.",
    confirmPublicInterest: "Επιβεβαιώνω ότι πρόκειται για ζήτημα δημόσιου συμφέροντος.",
    submit: "Υποβολή αναφοράς",
    submitting: "Υποβολή…",
    successTitle: "Ευχαριστούμε!",
    successText:
      "Η αναφορά σας παραλήφθηκε και θα ελεγχθεί πριν τη δημοσίευση. Αριθμός αναφοράς:",
    submitAnother: "Υποβολή άλλης αναφοράς",
    backToMap: "Επιστροφή στον χάρτη",
    errorGeneric: "Η αναφορά δεν μπόρεσε να σταλεί. Δοκιμάστε ξανά.",
    errRateLimited: "Πάρα πολλές αναφορές σε σύντομο διάστημα. Δοκιμάστε αργότερα.",
    errCategory: "Επιλέξτε έγκυρη κατηγορία.",
    errTitle: "Ο τίτλος πρέπει να έχει από 3 έως 120 χαρακτήρες.",
    errDescription: "Η περιγραφή πρέπει να έχει από 10 έως 1000 χαρακτήρες.",
    errPersonalData: "Το κείμενο περιέχει κάτι που μοιάζει με προσωπικό δεδομένο.",
    errLocation: "Επιλέξτε ένα σημείο εντός του Plovdiv.",
    errConfirmation: "Σημειώστε και τις δύο επιβεβαιώσεις.",
    errTooManyPhotos: "Ανεβάστε το πολύ 3 φωτογραφίες.",
    errPhotoLarge: "Κάθε φωτογραφία πρέπει να είναι 5 MB ή μικρότερη.",
    errPhotoType: "Επιτρέπονται μόνο φωτογραφίες JPEG, PNG ή WebP.",
    errPhotoInvalid: "Η φωτογραφία δεν μπόρεσε να επεξεργαστεί."
  },
  admin: {
    title: "Συντονισμός αναφορών",
    lead: "Ελέγξτε τις αναφορές πολιτών πριν τη δημοσίευση. Η πρόσβαση είναι προστατευμένη.",
    tokenLabel: "Διακριτικό διαχειριστή",
    tokenPlaceholder: "Εισαγάγετε το διακριτικό",
    signIn: "Σύνδεση",
    signOut: "Αποσύνδεση",
    authError: "Μη έγκυρο διακριτικό.",
    refresh: "Ανανέωση",
    pendingTitle: "Σε αναμονή ελέγχου",
    noPending: "Καμία αναφορά σε αναμονή.",
    publicStatus: "Δημόσια κατάσταση",
    rejectReason: "Λόγος απόρριψης (προαιρετικό)",
    approve: "Έγκριση και δημοσίευση",
    reject: "Απόρριψη",
    publishedTitle: "Δημοσιευμένες αναφορές",
    noPublished: "Καμία δημοσιευμένη αναφορά πολίτη.",
    saveStatus: "Αποθήκευση κατάστασης",
    editDetails: "Λεπτομέρειες αναφοράς",
    kind: "Τύπος καρτέλας",
    kindFix: "Αναφορά προβλήματος",
    kindHistory: "Ιστορική συνεισφορά",
    saveDetails: "Αποθήκευση λεπτομερειών",
    titleBg: "Τίτλος (BG)",
    titleEn: "Τίτλος (EN, προαιρετικό)",
    descriptionBg: "Περιγραφή (BG)",
    descriptionEn: "Περιγραφή (EN, προαιρετικό)",
    category: "Κατηγορία",
    latitude: "Γεωγραφικό πλάτος",
    longitude: "Γεωγραφικό μήκος",
    addressBg: "Διεύθυνση/ορόσημο (BG, προαιρετικό)",
    addressEn: "Διεύθυνση/ορόσημο (EN, προαιρετικό)",
    photos: "Φωτογραφίες",
    hidePhoto: "Απόκρυψη φωτογραφίας",
    hiddenPhoto: "Κρυμμένη φωτογραφία",
    moderationWarning:
      "Δημοσιεύστε φωτογραφίες μόνο αν δεν περιέχουν πρόσωπα, παιδιά, πινακίδες, έγγραφα, ιδιωτικούς εσωτερικούς χώρους ή προσωπικές πληροφορίες.",
    submitted: "Υποβλήθηκε",
    loading: "Φόρτωση…",
    actionError: "Η ενέργεια απέτυχε."
  },
  adminCommunity: {
    title: "Εθελοντικές πρωτοβουλίες",
    lead:
      "Προσθέστε και ενημερώστε πραγματικές ομάδες πολιτών και εθελοντικές εκστρατείες με δημόσιους συνδέσμους.",
    tokenLabel: "Διακριτικό διαχειριστή",
    tokenPlaceholder: "Εισαγάγετε το διακριτικό",
    signIn: "Σύνδεση",
    signOut: "Αποσύνδεση",
    authError: "Μη έγκυρο διακριτικό.",
    refresh: "Ανανέωση",
    discoveryTitle: "Αναζήτηση με ΤΝ/στο διαδίκτυο",
    discoveryLead:
      "Αναζητήστε δημόσιες σελίδες και αναρτήσεις. Τα αποτελέσματα μόνο προτείνουν πηγές· ο διαχειριστής επιλέγει τι θα αποθηκεύσει.",
    queryLabel: "Αναζήτηση",
    queryPlaceholder: "π.χ. εθελοντές Plovdiv καθαρισμός στάσεων λεωφορείων",
    find: "Αναζήτηση στο διαδίκτυο",
    sourceUrl: "URL πηγής",
    inspectUrl: "Επιθεώρηση URL",
    noCandidates: "Δεν βρέθηκαν αποτελέσματα.",
    useCandidate: "Χρήση ως πηγή",
    formTitle: "Προσθήκη ή ενημέρωση πρωτοβουλίας",
    id: "Αναγνωριστικό (προαιρετικό)",
    titleBg: "Τίτλος (BG)",
    titleEn: "Τίτλος (EN)",
    summaryBg: "Περίληψη (BG)",
    summaryEn: "Περίληψη (EN, προαιρετικό)",
    category: "Κατηγορία",
    status: "Κατάσταση",
    organizerBg: "Διοργανωτής (BG)",
    organizerEn: "Διοργανωτής (EN, προαιρετικό)",
    organizerType: "Τύπος διοργανωτή",
    website: "Ιστότοπος",
    facebook: "Facebook",
    donationUrl: "Σύνδεσμος δωρεάς (προαιρετικό)",
    callToActionBg: "Κάλεσμα δράσης (BG, προαιρετικό)",
    callToActionEn: "Κάλεσμα δράσης (EN, προαιρετικό)",
    addressBg: "Διεύθυνση/περιοχή (BG)",
    addressEn: "Διεύθυνση/περιοχή (EN, προαιρετικό)",
    latitude: "Γεωγραφικό πλάτος",
    longitude: "Γεωγραφικό μήκος",
    relatedProjects: "Αναγνωριστικά σχετικών έργων (χωρισμένα με κόμμα)",
    tags: "Ετικέτες (χωρισμένες με κόμμα)",
    sourceTitle: "Τίτλος πηγής",
    sourceUrlLabel: "Σύνδεσμος πηγής",
    save: "Αποθήκευση πρωτοβουλίας",
    saved: "Η πρωτοβουλία αποθηκεύτηκε.",
    existingTitle: "Αποθηκευμένες πρωτοβουλίες",
    noExisting: "Καμία αποθηκευμένη πρωτοβουλία.",
    edit: "Επεξεργασία",
    loading: "Φόρτωση…",
    actionError: "Η ενέργεια απέτυχε."
  }
};

const tl: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Mga pampublikong proyekto, pampublikong pondo, mga suliranin ng lungsod — ipinaliwanag nang simple.",
    skip: "Lumaktaw papunta sa nilalaman",
    menu: "Menu",
    close: "Isara",
    theme: "Maliwanag / madilim na tema",
    langName: "Wika",
    langSwitch: "Pumili ng wika"
  },
  nav: {
    home: "Simula",
    history: "Kasaysayan",
    mayors: "Mga Alkalde",
    people: "Mga Tao",
    places: "Mga Lugar",
    stories: "Mga Kuwento",
    education: "Edukasyon",
    overview: "Pangkalahatang-ideya",
    fixMap: "Mapa",
    projects: "Mga Proyekto",
    community: "Mga Boluntaryo",
    archive: "Arkibo",
    sources: "Mga Pinagmulan"
  },
  overview: {
    eyebrow: "Biswal na pangkalahatang-ideya",
    title: "Pangkalahatang-ideya sa mga Tsart",
    lead:
      "Isang buod ng mga sinusubaybayang proyekto at pampublikong pondo ng Plovdiv — ayon sa katayuan, kategorya, at taon, kasama ang mga pinagmulan.",
    asOf: "Datos hanggang Hunyo 2026",
    statProjects: "sinusubaybayang proyekto",
    statPostponed: "ipinagpalibang proyekto",
    statCapital2025: "kapital na programa 2025",
    statCapital2026: "kapital na programa 2026 (paunang tantiya)",
    unitProjects: "Bilang ng sinusubaybayang proyekto",
    unitSharePercent: "Bahagi ng kapital na programa (%)",
    unitEur: "Halaga sa euro (€)",
    byStatusTitle: "Mga proyekto ayon sa katayuan",
    byCategoryTitle: "Mga proyekto ayon sa kategorya",
    byYearTitle: "Mga proyekto ayon sa taon ng badyet",
    sector2025Title: "Kapital na programa 2025 ayon sa sektor",
    funding2026Title: "Pagpopondo ng kapital na programa para sa 2026",
    capitalTrendTitle: "Kapital na programa ayon sa taon",
    capitalTrendNote:
      "Kapital na programa ayon sa taon (sa lev). Ang datos para sa 2013-2018 ay mula sa mga desisyon ng Konseho ng Lungsod, habang ang mas bagong mga taon ay mula sa opisyal na mga pahina at pampublikong publikasyon. Ang 2026 ay paunang tantiya, na kinalkula mula sa humigit-kumulang €87 milyon sa palitang 1,95583 lev.",
    totalTrendTitle: "Kabuuang badyet ng Plovdiv ayon sa taon",
    totalTrendNote:
      "Kabuuang taunang badyet ng Munisipalidad ng Plovdiv (sa lev). Kasama sa arkibo ang aktwal na paggasta para sa 2010 at mga naaprubahang badyet para sa 2011-2018; ang mga halaga para sa 2020, 2022, at 2024 ay nananatiling tinatayang/binilog. Bawat taon ay may nakalagay na pampublikong pinagmulan.",
    historyNote:
      "Ang mga bilang ay mula sa mga pampublikong pinagmulan (mga badyet ng munisipalidad at mga ulat ng media). Suriin ang mga orihinal na dokumento bago sipiin ang isang partikular na halaga.",
    year2025: "2025",
    year2026: "2026 (paunang tantiya)",
    sourcesNote: "Lahat ng halaga ay may pampublikong pinagmulan.",
    viewProjects: "Tingnan ang mga proyekto"
  },
  footer: {
    blurb:
      "Isang hindi kumikitang proyekto na naglalathala ng mga pampublikong datos tungkol sa Plovdiv. Walang account, walang komento, walang database ng gumagamit.",
    explore: "Galugarin",
    civic: "Sibikong Datos",
    about: "Tungkol sa Proyekto",
    privacy: "Pagkapribado",
    moderation: "Moderasyon",
    community: "Mga Boluntaryo",
    methodology: "Metodolohiya",
    sources: "Mga Pinagmulan",
    note: "Open Plovdiv · pampublikong datos tungkol sa Plovdiv",
    dataNote: "Datos mula sa mga pampublikong pinagmulan · tingnan ang pinagmulan at petsa ng bawat talaan.",
    rights: "Pampublikong Datos"
  },
  common: {
    all: "Lahat",
    accessed: "na-access",
    source: "Pinagmulan",
    loading: "Naglo-load…",
    error: "May naganap na error.",
    backHome: "Bumalik sa simula",
    noSource: "Walang pampublikong pinagmulan.",
    breadcrumb: "Landas ng nabigasyon",
    zoomIn: "Palakihin",
    zoomOut: "Paliitin"
  },
  home: {
    eyebrow: "Isa sa mga pinakamatandang lungsod sa mundo",
    lead:
      "Mahigit 8000 taon nang tuloy-tuloy na tinitirhan ang Plovdiv. Ipinapakita ng mga lumang pangalan nito ang iba't ibang pamumuno at kultura — Trakiang Eumolpias, Romanong Philippopolis/Trimontium, at Osmanling Filibe. Noong 1885, naging mahalaga ang lungsod sa Pagkakaisa ng Bulgaria, nang sumapi ang Silangang Rumelia sa Prinsipalidad ng Bulgaria.",
    ctaHistory: "Tuklasin ang talaan ng kasaysayan",
    ctaMayors: "Ang mga Alkalde ng Plovdiv",
    statYearsValue: "8000+",
    statYears: "taon ng kasaysayan",
    statEras: "yugto",
    statMayors: "alkalde",
    statLandmarks: "makasaysayang lugar",
    featuredTitle: "Mga Sandali sa Kasaysayan",
    civicTitle: "Sibikong Datos para sa Lungsod Ngayon",
    civicLead:
      "Bukod sa kasaysayan, nagpapanatili rin ang Open Plovdiv ng pampublikong datos tungkol sa makabagong Plovdiv — badyet, proyekto, ulat ng mamamayan, at mga boluntaryo, bawat isa'y may pampublikong pinagmulan.",
    ctaMap: "Tingnan ang mapa ng mga suliranin",
    statsLabel: "Sinusubaybayang Datos",
    statProjects: "sinusubaybayang proyekto",
    statReportsValue: "Live",
    statReports: "napagpasyahang ulat",
    statCommunity: "boluntaryong inisyatiba",
    exploreTitle: "Saan Magsisimula",
    cardMapEyebrow: "Mapa",
    cardMapTitle: "Mapa ng mga Suliranin",
    cardMapText:
      "Tingnan ang mga inilathalang ulat ng mamamayan ayon sa kategorya at katayuan, kasama ang mga malapit na pampublikong proyekto.",
    cardProjectsEyebrow: "Mga Proyekto",
    cardProjectsTitle: "Mga Pampublikong Proyekto",
    cardProjectsText:
      "Maghanap at mag-filter ng mga talaan ng proyekto ayon sa badyet, katayuan, at pinagmulan.",
    cardCommunityEyebrow: "Mga Boluntaryo",
    cardCommunityTitle: "Mga Sibikong Inisyatiba",
    cardCommunityText:
      "Mga grupo at kampanya na nag-oorganisa ng paglilinis, pag-aalaga sa mga hintuan, parke, at kapitbahayan.",
    cardArchiveEyebrow: "Arkibo",
    cardArchiveTitle: "Mga Alkalde at Makasaysayang Datos",
    cardArchiveText:
      "Kumpletong panloob na talaan ng mga termino ng alkalde, lumang mga tala sa pananalapi, at mga programa ng lungsod.",
    cardMayorsEyebrow: "Mga Alkalde",
    cardMayorsTitle: "Lahat ng Alkalde ng Plovdiv",
    cardMayorsText:
      "Detalyadong talaan mula 1878 hanggang sa kasalukuyang termino, may paghahanap, siglo, at mga pinagmulan.",
    latestProjects: "Kamakailang na-update na proyekto",
    latestReports: "Kamakailang idinagdag na ulat",
    liveReportsTitle: "Tunay na mga Ulat Pagkatapos ng Moderasyon",
    liveReportsText:
      "Ipinapakita na ngayon ng mapa ang mga ulat ng mamamayan lamang na isinumite sa pamamagitan ng form at inaprubahan ng moderator.",
    viewAll: "Tingnan Lahat",
    noticeTitle: "Datos at Pinagmulan",
    notice:
      "Napapanahon ang datos hanggang Hunyo 2026. Naaprubahan na ang badyet para sa 2025, habang paunang tantiya pa ang kapital na programa para sa 2026. Bawat talaan ay may nakalagay na pampublikong pinagmulan.",
    noticeSources: "Tingnan ang mga pinagmulan",
    noticeMethodology: "metodolohiya"
  },
  history: {
    eyebrow: "Talaan ng Kasaysayan ng Lungsod",
    title: "Ang Kasaysayan ng Plovdiv",
    lead:
      "Mula sa mga pamayanang prehistoriko sa paligid, sa mga panahon ng Thrace, Roma at Ottoman, hanggang sa Pagkakaisa at Plovdiv ngayon.",
    timelineTitle: "Talaan ng Kasaysayan",
    timelineLead:
      "Mga mahalagang sandali sa kasaysayan ng lungsod, nakaayos ayon sa yugto. Bawat talaan ay may nakalagay na pampublikong pinagmulan.",
    erasTitle: "Mga Yugto ng Plovdiv",
    erasNav: "Mga Yugto",
    landmarksTitle: "Makasaysayang mga Lugar",
    landmarksLead:
      "Mga monumento na nagkukuwento ng kasaysayan ng lungsod — mula sa Trakiang muog hanggang sa Lumang Bayan ng panahon ng Pambansang Muling Pagsilang.",
    mayorsTitle: "Mga Alkalde ng Plovdiv",
    mayorsLead:
      "68 termino mula sa Paglaya hanggang ngayon — detalyadong talaan may talambuhay at pampublikong pinagmulan.",
    mayorsCta: "Tingnan Lahat ng Alkalde",
    sourceNote:
      "Ang makasaysayang datos ay buod mula sa mga pampublikong pinagmulan (Wikipedia at opisyal na mga pahina). Suriin ang orihinal na pinagmulan bago sipiin ang isang partikular na katotohanan.",
    statYears: "taon ng kasaysayan",
    statEras: "yugto",
    statLandmarks: "makasaysayang lugar",
    eraLabels: {
      prehistory: "Prehistorya",
      thracian: "Yugtong Trakiano",
      roman: "Panahong Romano",
      medieval: "Medyebal",
      ottoman: "Panahong Ottoman",
      revival: "Pambansang Muling Pagsilang",
      liberation: "Paglaya at Pagkakaisa",
      modern: "Makabagong Kasaysayan"
    },
    eraBlurbs: {
      prehistory: "Mga pamayanang Neolitiko sa mas malawak na lugar ng Plovdiv.",
      thracian: "Ang Trakiang Eumolpias at Philippopolis ni Philip II ng Macedonia.",
      roman: "Ang Trimontium — isang makinang na lungsod na Romano may teatro at estadyum.",
      medieval: "Mga siglo ng nagpapalitang pamumuno sa pagitan ng Bulgaria at Byzantium.",
      ottoman: "Limang siglo bilang Filibe — isang sangandaan ng Balkan.",
      revival: "Ang paggising ng edukasyon at simbahang Bulgaro.",
      liberation: "Ang Paglaya, kabisera ng Silangang Rumelia, at ang Pagkakaisa.",
      modern: "Ang lungsod ng piyesta at Kabisera ng Kultura ng Europa."
    }
  },
  archive: {
    eyebrow: "Makasaysayang Arkibo",
    title: "Mga Alkalde, Badyet, at Programa ng Lungsod",
    lead:
      "Panloob na arkibo ng pamamahala ng Plovdiv: mga termino ng alkalde, makasaysayang tala sa pananalapi, mga programang pangkultura at panlipunan, may nakikitang mga pinagmulan.",
    statMayors: "termino ng alkalde",
    statFinance: "makasaysayang tala sa pananalapi",
    statProgrammes: "programa at pangyayari",
    statDocuments: "orihinal na dokumento",
    currentMayor: "Kasalukuyang Alkalde",
    financeTitle: "Makasaysayang Halaga sa Pananalapi",
    financeLead:
      "Nominal na halaga mula sa makasaysayang pinagmulan. Ang lumang lev ay hindi direktang maihahambing sa modernong BGN at ipinapakita bilang panuntunang pang-arkibo.",
    programmesTitle: "Ano ang Inorganisa ng Munisipalidad",
    programmesLead:
      "Piniling mga talaan ng panlipunan, pangkultura, at pamahalaang aksyon na nag-uugnay sa mga namuno sa lungsod sa tunay na pampublikong programa.",
    documentsTitle: "Mga Orihinal na Dokumento",
    documentsLead:
      "Paunang antas na may maiikling isinaling sipi mula sa mga aksyon ng munisipalidad at Gaseta ng Estado. Bawat sipi ay may link sa kumpletong pampublikong dokumento at kaugnay na mga talaan.",
    transcriptLabel: "Isinaling Sipi",
    linkedRecords: "Kaugnay na mga Talaan",
    documentTypes: {
      municipal_decision: "desisyon ng munisipalidad",
      state_gazette_decree: "atas ng estado",
      municipal_rule: "regulasyon ng munisipalidad",
      council_minutes: "protokol",
      period_press: "peryodikal",
      other: "dokumento"
    },
    transcriptionTypes: {
      excerpt: "sipi",
      full: "kumpletong teksto",
      diplomatic_excerpt: "diplomatikong sipi"
    },
    mayorsTitle: "Kumpletong Talaan ng mga Alkalde",
    mayorsLead:
      "Ang listahan ay panloob na kopya ng opisyal na arkibo ng Munisipalidad ng Plovdiv, dinagdagan ng kasalukuyang termino mula sa Administratibong Rehistro.",
    amountLabel: "Halaga",
    yearLabel: "Taon",
    sourceLabel: "Pinagmulan",
    noAmount: "walang inilathalang halaga"
  },
  mayors: {
    eyebrow: "Pamamahala ng Lungsod",
    title: "Lahat ng Alkalde ng Plovdiv",
    lead:
      "Kumpletong talaan ng mga termino ng alkalde mula sa unang alkalde pagkatapos ng Paglaya noong 1878 hanggang sa kasalukuyang alkalde noong 2026.",
    sourceNote:
      "Ang batayan ay ang opisyal na pahinang „Mga Alkalde ng Plovdiv“ ng Munisipalidad ng Plovdiv. Idinagdag ang kasalukuyang termino mula sa Administratibong Rehistro dahil ang makasaysayang listahan ng munisipalidad ay hanggang sa termino 2019-2023 pa lamang.",
    statTerms: "termino ng alkalde",
    statPeople: "kakaibang tao",
    statYears: "taon ng talaan",
    statCurrent: "kasalukuyang alkalde",
    search: "Maghanap",
    searchPlaceholder: "Pangalan, taon, o panahon",
    century: "Siglo",
    status: "Katayuan",
    allCenturies: "Lahat ng Siglo",
    allStatuses: "Lahat",
    currentOnly: "Kasalukuyan lamang",
    actingOnly: "Pansamantalang alkalde lamang",
    reset: "I-reset ang mga Filter",
    count: (n: number) => `${n} ${plural(n, "termino", "termino")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} sa ${total} na ${plural(total, "termino", "termino")}`,
    empty: "Walang termino sa napiling mga filter.",
    timelineTitle: "Guhit ng Panahon ng mga Termino",
    timelineLead:
      "Ang mga termino ay pinagsama-sama ayon sa yugtong pampulitika. I-scroll ang mga panahon para masubaybayan kung paano nagbago ang katungkulan sa paglipas ng panahon. Ang detalyadong listahan sa ibaba ay nananatiling maaaring i-filter.",
    detailsTitle: "Detalyadong Listahan",
    sourcesTitle: "Pagsuri ng Saklaw",
    sourcesText:
      "Nasa panloob na arkibo ang lahat ng 65 termino mula sa opisyal na listahan ng munisipalidad kasama ang kasalukuyang termino ni Kostadin Dimitrov.",
    termNumber: "Termino",
    years: "Taon",
    duration: "Tinatayang Tagal",
    source: "Pinagmulan / karagdagang impormasyon",
    currentBadge: "Kasalukuyan",
    actingBadge: "pansamantalang alkalde",
    officialArchive: "Opisyal na Listahan",
    currentRegistry: "Administratibong Rehistro",
    yearsApprox: (n: number) => `${n} ${plural(n, "taon", "taon")}`,
    centuryLabel: (century: number) => `ika-${century} na siglo`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Buksan ang Pinagmulan",
    profile: "Detalye",
    backToAll: "Bumalik sa Lahat ng Alkalde",
    otherTerms: "Ibang Termino ng Parehong Tao",
    moreInfo: "Karagdagang Impormasyon",
    biography: "Talambuhay",
    imageCredit: "Kredito ng Larawan",
    officialProfile: "Opisyal na Pinagmulan",
    referenceSource: "Karagdagang Pinagmulan",
    moreInfoLink: "Karagdagang Impormasyon",
    wikipediaArticle: "Artikulo sa Wikipedia",
    wikipediaSearch: "Maghanap sa Wikipedia",
    birthplaceLabel: "Lugar ng Kapanganakan",
    educationLabel: "Edukasyon",
    rolesLabel: "Ibang Katungkulan",
    profileLinks: "Detalye at mga Link",
    connectionsTitle: "Mga Koneksyon sa Pagitan ng mga Alkalde",
    connectionsLead:
      "Kung sinong mga alkalde ang namuno nang paulit-ulit at kung sino ang may kaugnayang pamilya.",
    multiTermTitle: "Mga Alkalde na Maraming Termino",
    familyTitle: "Mga Angkan at Pamilya",
    legendSame: "Parehong alkalde (paulit-ulit na termino)",
    legendFamily: "Kaugnayang pampamilya",
    legendKilled: "Napatay",
    legendCurrent: "Kasalukuyan",
    fateHeading: "Kapalaran",
    fateLabels: {
      killed: "Napatay",
      executed: "Pinatay sa bitay",
      assassinated: "Napatay sa isang atake",
      died_in_office: "Namatay habang nanunungkulan"
    },
    portraitNote: "Ang mga makasaysayang larawan ay nasa pampublikong pag-aari.",
    portraitAlt: (name: string) => `Larawan ni ${name}`,
    birthTitle: "Saan Ipinanganak ang mga Alkalde",
    birthLead:
      "Ang mga lugar ng kapanganakan ng mga nasuring alkalde, nakamapa. I-click ang isang punto para makita ang mga pangalan.",
    birthByTown: "Mga Lugar ng Kapanganakan ayon sa Bilang ng Alkalde",
    birthStatTowns: "mga lugar",
    birthStatCountries: "mga bansa",
    birthPopupMayors: "Mga Alkalde",
    prevTerm: "Nauna",
    nextTerm: "Susunod"
  },
  projects: {
    eyebrow: "Mga Pampublikong Proyekto",
    title: "Mga Proyekto",
    lead:
      "Maghanap ayon sa pamagat at mag-filter ayon sa kategorya, katayuan, at taon. Bawat proyekto ay may sariling pahina.",
    dataNotice:
      "Walang inilathalang iisang opisyal na listahan ng „natapos noong 2025“. Kaya't minarkahan lamang ang mga proyekto ayon sa pinagmulan: nagsimula na/hinihintay ang pagpopondo noong 2026, bago para sa 2026, o ipinagpaliban na may 0 lev para sa 2025-2026.",
    search: "Maghanap",
    searchPlaceholder: "Hal. bangketa, parke, hintuan",
    category: "Kategorya",
    status: "Katayuan",
    year: "Taon",
    reset: "I-reset ang mga Filter",
    count: (n: number) => `${n} ${plural(n, "proyekto", "proyekto")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} sa ${total} na ${plural(total, "proyekto", "proyekto")}`,
    empty: "Walang proyekto sa napiling mga filter."
  },
  community: {
    eyebrow: "Sibikong Partisipasyon",
    title: "Mga Boluntaryong Inisyatiba",
    lead:
      "Tunay na mga grupo at kampanya sa Plovdiv na nag-oorganisa ng mga boluntaryo para sa paglilinis, pagpapanibago, at pag-aalaga sa mga pampublikong lugar.",
    dataNotice:
      "Ang mga talaan ay natagpuan sa pamamagitan ng paghahanap ng AI sa mga pampublikong pinagmulan o idinagdag ng administrator. Dapat may nakikitang link ang bawat inisyatiba sa isang grupo, website, o publikasyon, para hindi ito mukhang opisyal na proyekto ng munisipalidad na walang pinagmulan.",
    search: "Maghanap",
    searchPlaceholder: "Hal. mga hintuan, Maritsa, Lauta",
    category: "Kategorya",
    status: "Katayuan",
    organizer: "Organisador",
    links: "Mga Link",
    sources: "Mga Pinagmulan",
    relatedProjects: "Kaugnay na Pampublikong Proyekto",
    noRelatedProjects: "Walang kaugnay na pampublikong proyekto.",
    discovered: "Natagpuan sa pamamagitan ng",
    lastChecked: "Huling Sinuri",
    viewSource: "Pinagmulan",
    contact: "Kontak / grupo",
    reset: "I-reset ang mga Filter",
    count: (n: number) => `${n} ${plural(n, "inisyatiba", "inisyatiba")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} sa ${total} na ${plural(total, "inisyatiba", "inisyatiba")}`,
    empty: "Walang inisyatiba sa napiling mga filter.",
    adminCta: "Admin: magdagdag o suriin ang isang inisyatiba",
    seeProblems: "Tingnan ang mga suliraning matutulungan mo",
    donate: "Magbigay-donasyon sa organisasyon",
    acceptsDonations: "Tumatanggap ng Donasyon",
    donationsFilter: "Tumatanggap lamang ng donasyon",
    donationDisclaimer: "Hindi tumatanggap o nagpoproseso ng donasyon ang Open Plovdiv. Ang mga link na „Magbigay-donasyon“ ay direktang papunta sa mga website ng mismong mga organisasyon."
  },
  project: {
    breadcrumb: "Mga Proyekto",
    keyFacts: "Pangunahing Impormasyon",
    budget: "Badyet",
    year: "Taon",
    funding: "Pagpopondo",
    status: "Katayuan",
    district: "Distrito",
    location: "Lokasyon",
    notSpecified: "Hindi Tinukoy",
    sources: "Mga Pinagmulan",
    sourcesNote:
      "Ang datos ng proyekto ay kinolekta mula sa mga pampublikong pinagmulan. Para sa opisyal na detalye, suriin ang orihinal na pinagmulan.",
    noteLabel: "Tala",
    noAmount: "Hindi inilathala ang halaga.",
    approxLocation: "Tinatayang lokasyon (ayon sa distrito).",
    provisional: "Paunang Tantiyang Datos",
    relatedBudget: "Kaugnay na Linya ng Badyet",
    noRelatedBudget: "Walang kaugnay na linya ng badyet.",
    communityInitiatives: "Mga Boluntaryong Inisyatiba",
    communityInitiativesText:
      "Mga sibikong grupo o kampanya na kaugnay sa lugar o paksang ito. Hindi ito opisyal na katayuan ng proyekto.",
    noCommunityInitiatives: "Walang kaugnay na boluntaryong inisyatiba.",
    nearbyReports: "Mga Malapit na Ulat",
    noNearby: "Walang inilathalang ulat sa loob ng 1 km na radius.",
    nearbyReportsText:
      "Ipinapakita lamang ng pampublikong mapa ang mga napagpasyahang ulat ng mamamayan. Buksan ang mapa para makita ang kasalukuyang inilathalang mga ulat sa paligid ng lugar na ito.",
    timeline: "Talaan ng Panahon",
    noTimeline: "Walang idinagdag na talaan ng panahon.",
    updated: "Na-update",
    mapLabel: "Mapa ng Proyekto"
  },
  fixMap: {
    eyebrow: "Mapa ng mga Suliranin",
    title: "Mapa ng mga Suliranin sa Lungsod",
    lead:
      "Mga inilathalang ulat ng mamamayan na walang personal na datos. I-filter ayon sa kategorya at katayuan, tingnan ang mga detalye at malapit na pampublikong proyekto.",
    notice:
      "Ipinapakita lamang ng mapa ang mga ulat na isinumite sa pamamagitan ng form at inaprubahan ng moderator. Ipinapakita ng katayuan kung ang talaan ay nasuri na, naipadala na, isinasagawa pa, o sarado na.",
    category: "Kategorya",
    allCategories: "Lahat ng Kategorya",
    status: "Katayuan",
    allStatuses: "Lahat ng Katayuan",
    radius: "Malapit na Proyekto",
    radius500: "hanggang 500 m",
    radius1: "hanggang 1 km",
    radius2: "hanggang 2 km",
    visible: "Nakikitang mga Talaan",
    selectTitle: "Pumili ng Ulat",
    selectHint:
      "I-click ang isang marker para makita ang detalye, katayuan, at malapit na mga proyekto.",
    emptyTitle: "Wala Pang Inilathalang Ulat",
    emptyText:
      "Lalabas dito ang mga isinumiteng ulat pagkatapos masuri at aprubahan ng moderator.",
    noFilterResults: "Walang ulat sa mga filter na ito",
    legend: "Alamat",
    statusesTitle: "Ano ang Ibig Sabihin ng mga Katayuan",
    officialTitle: "Opisyal na Pagsumite",
    officialText:
      "Para sa tunay na mga ulat, gamitin ang opisyal na mga channel ng munisipalidad o distritong administrasyon. Tumatanggap ang Open Plovdiv ng mga ulat ng mamamayan na sinusuri bago ilathala, ngunit hindi ito kapalit ng opisyal na pagsumite.",
    officialLink: "Munisipalidad ng Plovdiv",
    statusLabel: "Katayuan",
    nearbyProjects: "Malapit na Proyekto",
    noNearbyRadius: "Walang proyekto sa napiling radius.",
    loadErrorTitle: "Hindi Na-load ang Datos",
    loadErrorText:
      "Suriin kung nabuo na ang mga pampublikong JSON file gamit ang make data.",
    reportCta: "Magsumite ng Ulat",
    communityBadge: "Ulat ng Mamamayan",
    lastUpdated: "Na-update",
    justNow: "kararaan lang",
    liveNote: "Awtomatikong na-a-update ang mapa tuwing 30 segundo.",
    newReports: "Mga bagong ulat: {count}",
    downloadCommunityData: "I-download ang mga Ulat ng Mamamayan"
  },
  civic: {
    title: "Paano Ka Makakatulong",
    lead:
      "Nangangailangan ng iba't ibang aksyon ang iba't ibang suliranin. Ang ilan ay responsibilidad ng munisipalidad, ang iba naman ay maaaring pagbutihin ng mga mamamayan at boluntaryo.",
    trackOfficial: "Nangangailangan ng Opisyal na Aksyon",
    trackOfficialText:
      "Ang mga mapanganib na kalsada, ilaw, drenahe, at pagkumpuni ng imprastraktura ay dapat asikasuhin ng munisipalidad o kaugnay na institusyon.",
    trackCivic: "Angkop para sa Sibikong Partisipasyon",
    trackCivicText:
      "Ang paglilinis ng basura, maliliit na pagpapabuti sa berdeng espasyo, pagmamapa ng mga balakid sa akses, at dokumentasyon ay maaaring iorganisa ng mga mamamayan at grupo.",
    trackBoth: "Pinagsamang Responsibilidad",
    whatYouCanDo: "Ano ang Puwede Mong Gawin",
    actReportOfficial: "Magsumite ng Ulat sa Munisipalidad",
    actJoinGroup: "Sumali sa Isang Sibikong Grupo",
    actAddReport: "Markahan ang Suliranin sa Mapa",
    actDocument: "Tumulong sa Dokumentasyon at Larawan",
    actFollow: "Subaybayan ang Progreso",
    groupsTitle: "Mga Grupong Makakatulong",
    noGroups: "Wala pang nakatalang grupo para sa kategoryang ito.",
    seeAllGroups: "Tingnan Lahat ng Boluntaryong Grupo"
  },
  sources: {
    eyebrow: "Kapanipaniwala",
    title: "Mga Pinagmulan ng Datos",
    lead:
      "Bawat talaan sa site na ito ay may nakalagay na pampublikong pinagmulan. Nasa ibaba ang mga pangunahing pinagmulang ginamit at kung para saan ang mga ito.",
    colSource: "Pinagmulan",
    colUsedFor: "Ginamit Para sa",
    colLimits: "Mga Limitasyon",
    colAccessed: "Petsa ng Akses"
  },
  methodology: {
    eyebrow: "Paano Ito Gumagana",
    title: "Metodolohiya",
    lead:
      "Naghahanap ang AI ng mga pampublikong pinagmulan, kumukuha ng mga talaan ng proyekto at badyet, at sinusuri ang mga ito laban sa mga schema, URL, halaga, at koordinada bago ilathala. Nananatiling nakikita ang mga pinagmulan dahil posibleng magkamali ang AI.",
    collectTitle: "Paghahanap ng AI",
    collectText:
      "Hinahanap at inihahambing ng AI ang mga pampublikong pinagmulan — ang badyet at mga desisyon ng Munisipalidad ng Plovdiv, ang kapital na programa, at lokal na media — at nagdaragdag sa bawat talaan ng link sa ginamit na pinagmulan.",
    verifyTitle: "Pagsuri ng AI",
    verifyText:
      "Kinukuha at sinusuri ng AI ang mga field, katayuan, URL, halaga, taon, koordinada, at kawalan ng personal na datos sa mga ulat. Pagkatapos, sinusuri ng mga JSON schema ang estruktura bago ang build.",
    aiTitle: "AI",
    aiText:
      "Isinasagawa ng AI ang paghahanap, pagbubuod, at pagsuri. Kapag hindi inilathala ng pinagmulan ang isang halaga, katayuan, o pagkatapos, dapat ipakita ito ng site bilang nawawala o tinatayang datos, hindi kathang-isip.",
    correctTitle: "Mga Pagwawasto",
    correctText:
      "Ang isang pagwawasto ay dapat magdagdag o magpalit ng pampublikong pinagmulan, i-update ang curated na JSON, at dumaan sa awtomatikong pagsuri at build."
  },
  privacy: {
    eyebrow: "Walang Personal na Datos",
    title: "Pagkapribado",
    lead:
      "Gumagana ang unang bersyon nang walang account ng gumagamit, komento, botohan, o pampublikong pangongolekta ng personal na datos.",
    notCollectTitle: "Ano ang Hindi Namin Kinokolekta",
    notCollectText:
      "Walang pangalan, email, telepono, account, o eksaktong pribadong address sa mga ulat.",
    beforeTitle: "Ulat ng Mamamayan",
    beforeText:
      "Kinokolekta ng mga ulat ang kategorya, maikling teksto, tinatayang punto sa mapa, at opsyonal na mga larawan. Ginagamit lamang ang IP address bilang pansamantalang hash para limitahan ang dalas at hindi ito nakaimbak sa malinaw na anyo."
  },
  moderation: {
    eyebrow: "Ulat ng Mamamayan na May Pagsusuri",
    title: "Moderasyon",
    lead:
      "Maaaring magsumite ang mga mamamayan ng ulat tungkol sa mga suliranin ng lungsod. Sinusuri ng isang editor ang bawat ulat at inilalathala lamang ito kung ligtas at may pampublikong interes.",
    notice:
      "Konserbatibo ang moderasyon: inilalathala lamang ang napapatunayang mga suliranin sa lungsod na walang personal na datos — hindi ito para sa insulto, akusasyon, o kampanyang pampulitika. Inilalathala ang mga larawan pagkatapos lamang ng pagsusuri at maaari itong itago."
  },
  notFound: {
    eyebrow: "Error 404",
    title: "Hindi Natagpuan ang Pahina",
    text: "Maaaring luma na o mali ang link. Bumalik sa simula o pumili ng isang seksyon."
  },
  reportForm: {
    eyebrow: "Ulat ng Mamamayan",
    title: "Pagsumite ng Ulat",
    lead:
      "Ilarawan ang isang pampublikong suliranin sa lungsod at markahan ang lokasyon sa mapa. Susuriin ng isang editor ang ulat bago ito lumabas sa mapa.",
    notice:
      "Huwag maglagay ng personal na datos — pangalan, telepono, email, o eksaktong pribadong address. Sinusuri nang manu-mano ang mga larawan at hindi inilalathala bago maaprubahan.",
    category: "Kategorya",
    titleLabel: "Maikling Pamagat",
    titlePlaceholder: "Hal. hindi pantay na bangketa malapit sa hintuan",
    description: "Paglalarawan",
    descriptionPlaceholder: "Ilarawan ang suliranin nang maikli at obhetibo.",
    photos: "Mga Larawan",
    photoHint:
      "Opsyonal, hanggang 3 larawan, pinakamataas na 5 MB bawat isa. Aalisin ang EXIF/GPS na datos at ico-convert ang mga larawan bago suriin.",
    location: "Lokasyon",
    locationHint: "I-click ang mapa para markahan ang lugar.",
    selected: "Napiling Punto",
    noLocation: "Wala pang napiling punto",
    confirmNoPersonal: "Kinukumpirma ko na ang ulat na ito ay walang personal na datos.",
    confirmPublicInterest: "Kinukumpirma ko na ito ay isyung may pampublikong interes.",
    submit: "Isumite ang Ulat",
    submitting: "Isinusumite…",
    successTitle: "Salamat!",
    successText:
      "Natanggap na ang ulat at susuriin ito bago ilathala. Numero ng reperensya:",
    submitAnother: "Magsumite ng Bagong Ulat",
    backToMap: "Bumalik sa Mapa",
    errorGeneric: "Hindi naisumite ang ulat. Subukan muli.",
    errRateLimited: "Sobrang dami ng ulat sa maikling panahon. Subukan mamaya.",
    errCategory: "Pumili ng balidong kategorya.",
    errTitle: "Dapat nasa pagitan ng 3 at 120 na karakter ang pamagat.",
    errDescription: "Dapat nasa pagitan ng 10 at 1000 na karakter ang paglalarawan.",
    errPersonalData: "May laman ang teksto na parang personal na datos.",
    errLocation: "Pumili ng punto sa loob ng Plovdiv.",
    errConfirmation: "Paki-check ang parehong kumpirmasyon.",
    errTooManyPhotos: "Mag-upload ng hindi hihigit sa 3 larawan.",
    errPhotoLarge: "Dapat hanggang 5 MB lamang ang bawat larawan.",
    errPhotoType: "JPEG, PNG, o WebP na larawan lamang ang pinapayagan.",
    errPhotoInvalid: "Hindi maproseso ang larawan."
  },
  admin: {
    title: "Moderasyon ng mga Ulat",
    lead: "Suriin ang mga ulat ng mamamayan bago ilathala. Protektado ang akses.",
    tokenLabel: "Susi ng Administrator",
    tokenPlaceholder: "Ilagay ang susi",
    signIn: "Mag-sign In",
    signOut: "Mag-sign Out",
    authError: "Hindi balido ang susi.",
    refresh: "I-refresh",
    pendingTitle: "Naghihintay ng Pagsusuri",
    noPending: "Walang naghihintay na ulat.",
    publicStatus: "Pampublikong Katayuan",
    rejectReason: "Dahilan ng Pagtanggi (opsyonal)",
    approve: "Aprubahan at Ilathala",
    reject: "Tanggihan",
    publishedTitle: "Mga Inilathalang Ulat",
    noPublished: "Walang inilathalang ulat ng mamamayan.",
    saveStatus: "I-save ang Katayuan",
    editDetails: "Detalye ng Ulat",
    kind: "Uri ng Talaan",
    kindFix: "Ulat sa Lungsod",
    kindHistory: "Makasaysayang Kontribusyon",
    saveDetails: "I-save ang Detalye",
    titleBg: "Pamagat (BG)",
    titleEn: "Pamagat (EN, opsyonal)",
    descriptionBg: "Paglalarawan (BG)",
    descriptionEn: "Paglalarawan (EN, opsyonal)",
    category: "Kategorya",
    latitude: "Latitude",
    longitude: "Longitude",
    addressBg: "Address/Palatandaan (BG, opsyonal)",
    addressEn: "Address/Palatandaan (EN, opsyonal)",
    photos: "Mga Larawan",
    hidePhoto: "Itago ang Larawan",
    hiddenPhoto: "Nakatagong Larawan",
    moderationWarning:
      "Maglathala lamang ng mga larawan kung walang mukha, bata, plaka ng sasakyan, dokumento, pribadong interior, o personal na impormasyon.",
    submitted: "Naisumite",
    loading: "Naglo-load…",
    actionError: "Hindi matagumpay ang aksyon."
  },
  adminCommunity: {
    title: "Mga Boluntaryong Inisyatiba",
    lead:
      "Pagdaragdag at pag-update ng mga tunay na sibikong grupo at kampanyang boluntaryo na may pampublikong link.",
    tokenLabel: "Susi ng Administrator",
    tokenPlaceholder: "Ilagay ang susi",
    signIn: "Mag-sign In",
    signOut: "Mag-sign Out",
    authError: "Hindi balido ang susi.",
    refresh: "I-refresh",
    discoveryTitle: "Paghahanap ng AI/Online",
    discoveryLead:
      "Maghanap ng mga pampublikong pahina at publikasyon. Nagmumungkahi lamang ng mga pinagmulan ang resulta; pinipili ng administrator kung ano ang isa-save.",
    queryLabel: "Paghahanap",
    queryPlaceholder: "Hal. boluntaryo paglilinis hintuan Plovdiv",
    find: "Maghanap Online",
    sourceUrl: "URL ng Pinagmulan",
    inspectUrl: "Suriin ang URL",
    noCandidates: "Walang natagpuang resulta.",
    useCandidate: "Gamitin Bilang Pinagmulan",
    formTitle: "Magdagdag o I-update ang Inisyatiba",
    id: "ID (opsyonal)",
    titleBg: "Pamagat (BG)",
    titleEn: "Pamagat (EN)",
    summaryBg: "Paglalarawan (BG)",
    summaryEn: "Paglalarawan (EN, opsyonal)",
    category: "Kategorya",
    status: "Katayuan",
    organizerBg: "Organisador (BG)",
    organizerEn: "Organisador (EN, opsyonal)",
    organizerType: "Uri ng Organisador",
    website: "Website",
    facebook: "Facebook",
    donationUrl: "Link ng Donasyon (opsyonal)",
    callToActionBg: "Panawagan (BG, opsyonal)",
    callToActionEn: "Panawagan (EN, opsyonal)",
    addressBg: "Address/Distrito (BG)",
    addressEn: "Address/Distrito (EN, opsyonal)",
    latitude: "Latitude",
    longitude: "Longitude",
    relatedProjects: "Kaugnay na Project ID (pinaghihiwalay ng kuwit)",
    tags: "Mga Tag (pinaghihiwalay ng kuwit)",
    sourceTitle: "Pamagat ng Pinagmulan",
    sourceUrlLabel: "Link ng Pinagmulan",
    save: "I-save ang Inisyatiba",
    saved: "Na-save na ang inisyatiba.",
    existingTitle: "Mga Nakatalang Inisyatiba",
    noExisting: "Walang nakatalang inisyatiba.",
    edit: "I-edit",
    loading: "Naglo-load…",
    actionError: "Hindi matagumpay ang aksyon."
  }
};

const uk: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Громадські проєкти, публічні кошти, міські проблеми — просто і зрозуміло.",
    skip: "Перейти до вмісту",
    menu: "Меню",
    close: "Закрити",
    theme: "Світла / темна тема",
    langName: "Мова",
    langSwitch: "Виберіть мову"
  },
  nav: {
    home: "Головна",
    history: "Історія",
    mayors: "Мери",
    people: "Люди",
    places: "Місця",
    stories: "Розповіді",
    education: "Освіта",
    overview: "Огляд",
    fixMap: "Карта",
    projects: "Проєкти",
    community: "Волонтери",
    archive: "Архів",
    sources: "Джерела"
  },
  overview: {
    eyebrow: "Візуальний огляд",
    title: "Огляд у графіках",
    lead:
      "Узагальнений погляд на проєкти, що відстежуються, та публічні кошти Пловдива — за статусом, категорією та роком, із джерелами.",
    asOf: "Дані станом на червень 2026 р.",
    statProjects: "проєктів, що відстежуються",
    statPostponed: "відкладених проєктів",
    statCapital2025: "капітальна програма 2025",
    statCapital2026: "капітальна програма 2026 (прогноз)",
    unitProjects: "Кількість проєктів, що відстежуються",
    unitSharePercent: "Частка капітальної програми (%)",
    unitEur: "Сума в євро (€)",
    byStatusTitle: "Проєкти за статусом",
    byCategoryTitle: "Проєкти за категорією",
    byYearTitle: "Проєкти за бюджетним роком",
    sector2025Title: "Капітальна програма 2025 за секторами",
    funding2026Title: "Фінансування капітальної програми на 2026 рік",
    capitalTrendTitle: "Капітальна програма за роками",
    capitalTrendNote:
      "Капітальна програма за роками (у левах). Дані за 2013-2018 рр. взято з рішень міської ради, а новіші роки — з офіційних сторінок і публічних публікацій. 2026 рік є прогнозним і перерахований із приблизно 87 млн євро за курсом 1,95583 лева.",
    totalTrendTitle: "Загальний бюджет Пловдива за роками",
    totalTrendNote:
      "Загальний річний бюджет громади Пловдив (у левах). Архів включає фактичне виконання за 2010 рік і затверджені бюджети за 2011-2018 рр.; значення за 2020, 2022 та 2024 роки залишаються приблизними/округленими. Кожен рік має публічне джерело.",
    historyNote:
      "Цифри взято з публічних джерел (бюджетів громади та повідомлень медіа). Перевіряйте оригінальні документи перед цитуванням конкретного значення.",
    year2025: "2025 р.",
    year2026: "2026 р. (прогноз)",
    sourcesNote: "Усі значення мають публічні джерела.",
    viewProjects: "До проєктів"
  },
  footer: {
    blurb:
      "Некомерційний проєкт, що публікує публічні дані про Пловдив. Без акаунтів, без коментарів, без бази даних користувачів.",
    explore: "Розділи",
    civic: "Громадські дані",
    about: "Про проєкт",
    privacy: "Конфіденційність",
    moderation: "Модерація",
    community: "Волонтери",
    methodology: "Методологія",
    sources: "Джерела",
    note: "Open Plovdiv · публічні дані про Пловдив",
    dataNote: "Дані з публічних джерел · перевіряйте джерело й дату для кожного запису.",
    rights: "Публічні дані"
  },
  common: {
    all: "Усі",
    accessed: "доступ",
    source: "Джерело",
    loading: "Завантаження…",
    error: "Сталася помилка.",
    backHome: "На головну",
    noSource: "Немає публічного джерела.",
    breadcrumb: "Навігаційний шлях",
    zoomIn: "Наблизити",
    zoomOut: "Віддалити"
  },
  home: {
    eyebrow: "Одне з найдавніших міст світу",
    lead:
      "Пловдив безперервно заселений уже понад 8000 років. Його давні назви позначають різні влади й культури — фракійську Евмолпію, римський Філіппополь/Трімонцій та османське Філібе. У 1885 році місто стало одним із центрів Об'єднання Болгарії, коли Східна Румелія приєдналася до Князівства Болгарія.",
    ctaHistory: "Дослідити хронологію",
    ctaMayors: "Мери Пловдива",
    statYearsValue: "8000+",
    statYears: "років історії",
    statEras: "епох",
    statMayors: "мерів",
    statLandmarks: "пам'яток",
    featuredTitle: "Моменти історії",
    civicTitle: "Громадські дані для сучасного міста",
    civicLead:
      "Окрім історії, Open Plovdiv веде й публічні дані про сучасний Пловдив — бюджет, проєкти, звернення громадян і волонтерів, кожне з публічним джерелом.",
    ctaMap: "Переглянути карту проблем",
    statsLabel: "Дані, що відстежуються",
    statProjects: "проєктів, що відстежуються",
    statReportsValue: "Наживо",
    statReports: "модерованих звернень",
    statCommunity: "волонтерських ініціатив",
    exploreTitle: "З чого почати",
    cardMapEyebrow: "Карта",
    cardMapTitle: "Карта проблем",
    cardMapText:
      "Перегляньте опубліковані звернення громадян за категорією та статусом, разом із близькими публічними проєктами.",
    cardProjectsEyebrow: "Проєкти",
    cardProjectsTitle: "Публічні проєкти",
    cardProjectsText:
      "Шукайте та фільтруйте записи проєктів за бюджетом, статусом і джерелом.",
    cardCommunityEyebrow: "Волонтери",
    cardCommunityTitle: "Громадські ініціативи",
    cardCommunityText:
      "Групи та кампанії, що організовують прибирання, догляд за зупинками, парками та кварталами.",
    cardArchiveEyebrow: "Архів",
    cardArchiveTitle: "Мери та історичні дані",
    cardArchiveText:
      "Повна внутрішня хронологія мерських каденцій, історичних фінансових записів і міських програм.",
    cardMayorsEyebrow: "Мери",
    cardMayorsTitle: "Усі мери Пловдива",
    cardMayorsText:
      "Детальна хронологія з 1878 року до чинної каденції, з пошуком, століттями та джерелами.",
    latestProjects: "Нещодавно оновлені проєкти",
    latestReports: "Нещодавно додані звернення",
    liveReportsTitle: "Реальні звернення після модерації",
    liveReportsText:
      "Карта тепер показує лише звернення громадян, подані через форму та схвалені модератором.",
    viewAll: "Переглянути всі",
    noticeTitle: "Дані та джерела",
    notice:
      "Дані актуальні станом на червень 2026 р. Бюджет на 2025 рік затверджено, тоді як капітальна програма на 2026 рік є прогнозною. Кожен запис має публічне джерело.",
    noticeSources: "Переглянути джерела",
    noticeMethodology: "методологію"
  },
  history: {
    eyebrow: "Хронологія міста",
    title: "Історія Пловдива",
    lead:
      "Від доісторичних поселень у навколишній місцевості через фракійську, римську й османську доби до Об’єднання та сучасного Пловдива.",
    timelineTitle: "Хронологія",
    timelineLead:
      "Ключові моменти в історії міста, впорядковані за епохами. Кожен запис має публічне джерело.",
    erasTitle: "Епохи Пловдива",
    erasNav: "Епохи",
    landmarksTitle: "Пам'ятки",
    landmarksLead:
      "Пам'ятки, що розповідають історію міста — від фракійської фортеці до Старого міста доби Відродження.",
    mayorsTitle: "Мери Пловдива",
    mayorsLead:
      "68 каденцій від Визволення до сьогодні — детальна хронологія з біографіями та публічними джерелами.",
    mayorsCta: "Переглянути всіх мерів",
    sourceNote:
      "Історичні дані узагальнено з публічних джерел (Вікіпедія та офіційні сторінки). Перевіряйте першоджерело перед цитуванням конкретного факту.",
    statYears: "років історії",
    statEras: "епох",
    statLandmarks: "пам'яток",
    eraLabels: {
      prehistory: "Первісна доба",
      thracian: "Фракійська епоха",
      roman: "Римський період",
      medieval: "Середньовіччя",
      ottoman: "Османський період",
      revival: "Відродження",
      liberation: "Визволення та Об'єднання",
      modern: "Новітня історія"
    },
    eraBlurbs: {
      prehistory: "Неолітичні поселення в ширшому районі Пловдива.",
      thracian: "Фракійський Евмолпій та Філіппополь Філіппа II Македонського.",
      roman: "Трімонцій — блискуче римське місто з театром і стадіоном.",
      medieval: "Століття почергового панування Болгарії та Візантії.",
      ottoman: "П'ять століть як Філібе — перехрестя Балкан.",
      revival: "Болгарське просвітницьке та церковне пробудження.",
      liberation: "Визволення, столиця Східної Румелії, та Об'єднання.",
      modern: "Місто ярмарків і Європейська столиця культури."
    }
  },
  archive: {
    eyebrow: "Історичний архів",
    title: "Мери, бюджети та міські програми",
    lead:
      "Внутрішній архів управління Пловдивом: мерські каденції, історичні фінансові записи, культурні та соціальні програми, з видимими джерелами.",
    statMayors: "мерських каденцій",
    statFinance: "історичних фінансових записів",
    statProgrammes: "програм і подій",
    statDocuments: "первинних документів",
    currentMayor: "Чинний мер",
    financeTitle: "Історичні фінансові показники",
    financeLead:
      "Номінальні значення з історичних джерел. Старі леви не є прямо порівнянними із сучасним BGN і подані як архівні орієнтири.",
    programmesTitle: "Що організувала громада",
    programmesLead:
      "Вибрані записи соціальних, культурних і управлінських дій, що пов'язують керівників міста з реальними публічними програмами.",
    documentsTitle: "Первинні документи",
    documentsLead:
      "Початковий шар із короткими розшифрованими уривками з муніципальних актів та Державного вісника. Кожен уривок веде до повного публічного документа та пов'язаних записів.",
    transcriptLabel: "Розшифрований уривок",
    linkedRecords: "Пов'язані записи",
    documentTypes: {
      municipal_decision: "рішення громади",
      state_gazette_decree: "державний акт",
      municipal_rule: "муніципальний регламент",
      council_minutes: "протокол засідання",
      period_press: "тогочасна преса",
      other: "документ"
    },
    transcriptionTypes: {
      excerpt: "уривок",
      full: "повний текст",
      diplomatic_excerpt: "дипломатичний уривок"
    },
    mayorsTitle: "Повна хронологія мерів",
    mayorsLead:
      "Список є внутрішньою копією офіційного архіву громади Пловдив, доповненою чинною каденцією з Адміністративного реєстру.",
    amountLabel: "Сума",
    yearLabel: "Рік",
    sourceLabel: "Джерело",
    noAmount: "сума не опублікована"
  },
  mayors: {
    eyebrow: "Управління містом",
    title: "Усі мери Пловдива",
    lead:
      "Повна хронологія мерських каденцій від першого мера після Визволення 1878 року до чинного мера у 2026 році.",
    sourceNote:
      "Основою є офіційна сторінка громади Пловдив «Мери Пловдива». Чинну каденцію додано з Адміністративного реєстру, оскільки історичний список громади досі зупиняється на каденції 2019-2023 рр.",
    statTerms: "мерських каденцій",
    statPeople: "різних осіб",
    statYears: "років хронології",
    statCurrent: "чинний мер",
    search: "Пошук",
    searchPlaceholder: "Ім'я, рік або період",
    century: "Століття",
    status: "Статус",
    allCenturies: "Усі століття",
    allStatuses: "Усі",
    currentOnly: "Лише чинний",
    actingOnly: "Лише виконувачі обов'язків",
    reset: "Скинути фільтри",
    count: (n: number) => `${n} ${eastSlavicPlural(n, "каденція", "каденції", "каденцій")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} з ${total} ${eastSlavicAfterOf(total, "каденції", "каденцій")}`,
    empty: "Немає каденцій за обраними фільтрами.",
    timelineTitle: "Часова шкала каденцій",
    timelineLead:
      "Каденції згруповано за політичними епохами. Прогортайте періоди, щоб простежити, як змінювалася посада з часом. Детальний список нижче лишається фільтрованим.",
    detailsTitle: "Детальний список",
    sourcesTitle: "Перевірка охоплення",
    sourcesText:
      "Локальний архів містить усі 65 каденцій з офіційного списку громади плюс чинну каденцію Костадина Дімітрова.",
    termNumber: "Каденція",
    years: "Роки",
    duration: "Приблизна тривалість",
    source: "Джерело / докладніше",
    currentBadge: "Чинний",
    actingBadge: "в.о. мера",
    officialArchive: "Офіційний список",
    currentRegistry: "Адміністративний реєстр",
    yearsApprox: (n: number) => `${n} ${eastSlavicPlural(n, "рік", "роки", "років")}`,
    centuryLabel: (century: number) => `${century} століття`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Відкрити джерело",
    profile: "Профіль",
    backToAll: "До всіх мерів",
    otherTerms: "Інші каденції цієї ж особи",
    moreInfo: "Докладніше",
    biography: "Біографія",
    imageCredit: "Джерело зображення",
    officialProfile: "Офіційне джерело",
    referenceSource: "Додаткове джерело",
    moreInfoLink: "Докладніше",
    wikipediaArticle: "Стаття у Вікіпедії",
    wikipediaSearch: "Пошук у Вікіпедії",
    birthplaceLabel: "Місце народження",
    educationLabel: "Освіта",
    rolesLabel: "Інші посади",
    profileLinks: "Профіль і посилання",
    connectionsTitle: "Зв'язки між мерами",
    connectionsLead:
      "Які мери керували містом кілька разів і хто з них пов'язаний родинними зв'язками.",
    multiTermTitle: "Мери з кількома каденціями",
    familyTitle: "Роди та родини",
    legendSame: "Той самий мер (повторна каденція)",
    legendFamily: "Родинний зв'язок",
    legendKilled: "Загинув",
    legendCurrent: "Чинний",
    fateHeading: "Доля",
    fateLabels: {
      killed: "Загинув",
      executed: "Страчений",
      assassinated: "Загинув від замаху",
      died_in_office: "Помер на посаді"
    },
    portraitNote: "Історичні портрети є суспільним надбанням.",
    portraitAlt: (name: string) => `Портрет: ${name}`,
    birthTitle: "Де народилися мери",
    birthLead:
      "Місця народження досліджених мерів, нанесені на карту. Натисніть на точку, щоб побачити імена.",
    birthByTown: "Місця народження за кількістю мерів",
    birthStatTowns: "населених пунктів",
    birthStatCountries: "країн",
    birthPopupMayors: "Мери",
    prevTerm: "Попередній",
    nextTerm: "Наступний"
  },
  projects: {
    eyebrow: "Публічні проєкти",
    title: "Проєкти",
    lead:
      "Шукайте за назвою та фільтруйте за категорією, статусом і роком. Кожен проєкт має окрему сторінку.",
    dataNotice:
      "Немає опублікованого єдиного офіційного списку «завершених у 2025 році». Тому проєкти позначено лише відповідно до джерела: розпочатий/очікує фінансування у 2026 році, новий на 2026 рік, або відкладений із сумою 0 лв на 2025-2026 роки.",
    search: "Пошук",
    searchPlaceholder: "Напр. тротуар, парк, зупинка",
    category: "Категорія",
    status: "Статус",
    year: "Рік",
    reset: "Скинути фільтри",
    count: (n: number) => `${n} ${eastSlavicPlural(n, "проєкт", "проєкти", "проєктів")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} з ${total} ${eastSlavicAfterOf(total, "проєкту", "проєктів")}`,
    empty: "Немає проєктів за обраними фільтрами."
  },
  community: {
    eyebrow: "Громадська участь",
    title: "Волонтерські ініціативи",
    lead:
      "Реальні пловдивські групи та кампанії, що організовують волонтерів для прибирання, оновлення та догляду за публічними місцями.",
    dataNotice:
      "Записи знайдено через AI-пошук у публічних джерелах або додано адміністратором. Кожна ініціатива повинна мати видимі посилання на групу, сайт чи публікацію, щоб не виглядати як офіційний проєкт громади без джерела.",
    search: "Пошук",
    searchPlaceholder: "Напр. зупинки, Марица, Лаута",
    category: "Категорія",
    status: "Статус",
    organizer: "Організатор",
    links: "Посилання",
    sources: "Джерела",
    relatedProjects: "Пов'язані публічні проєкти",
    noRelatedProjects: "Немає пов'язаного публічного проєкту.",
    discovered: "Знайдено через",
    lastChecked: "Остання перевірка",
    viewSource: "Джерело",
    contact: "Контакт / група",
    reset: "Скинути фільтри",
    count: (n: number) => `${n} ${eastSlavicPlural(n, "ініціатива", "ініціативи", "ініціатив")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} з ${total} ${eastSlavicAfterOf(total, "ініціативи", "ініціатив")}`,
    empty: "Немає ініціатив за обраними фільтрами.",
    adminCta: "Адмін: додати або перевірити ініціативу",
    seeProblems: "Перегляньте проблеми, з якими можна допомогти",
    donate: "Підтримати організацію",
    acceptsDonations: "Приймає пожертви",
    donationsFilter: "Лише ті, що приймають пожертви",
    donationDisclaimer: "Open Plovdiv не приймає і не обробляє пожертви. Посилання «Підтримати» ведуть напряму на сайти самих організацій."
  },
  project: {
    breadcrumb: "Проєкти",
    keyFacts: "Основні дані",
    budget: "Бюджет",
    year: "Рік",
    funding: "Фінансування",
    status: "Статус",
    district: "Район",
    location: "Локація",
    notSpecified: "Не вказано",
    sources: "Джерела",
    sourcesNote:
      "Дані проєкту зібрано з публічних джерел. Для офіційних деталей перевірте першоджерело.",
    noteLabel: "Примітка",
    noAmount: "Сума не опублікована.",
    approxLocation: "Приблизне розташування (за районом).",
    provisional: "Попередні дані",
    relatedBudget: "Пов'язаний бюджетний рядок",
    noRelatedBudget: "Немає пов'язаного бюджетного рядка.",
    communityInitiatives: "Волонтерські ініціативи",
    communityInitiativesText:
      "Громадські групи чи кампанії, пов'язані з цією територією чи темою. Це не офіційний статус проєкту.",
    noCommunityInitiatives: "Немає пов'язаної волонтерської ініціативи.",
    nearbyReports: "Звернення поруч",
    noNearby: "Немає опублікованих звернень у радіусі 1 км.",
    nearbyReportsText:
      "Публічна карта показує лише модеровані звернення громадян. Відкрийте карту, щоб побачити поточні опубліковані звернення в цьому районі.",
    timeline: "Хронологія",
    noTimeline: "Хронологію не додано.",
    updated: "Оновлено",
    mapLabel: "Карта проєкту"
  },
  fixMap: {
    eyebrow: "Карта проблем",
    title: "Карта міських проблем",
    lead:
      "Опубліковані звернення громадян без особистих даних. Фільтруйте за категорією і статусом, переглядайте деталі та близькі публічні проєкти.",
    notice:
      "Карта показує лише звернення, подані через форму та схвалені модератором. Статус показує, чи запис перевірено, подано, він у процесі чи закрито.",
    category: "Категорія",
    allCategories: "Усі категорії",
    status: "Статус",
    allStatuses: "Усі статуси",
    radius: "Проєкти поруч",
    radius500: "до 500 м",
    radius1: "до 1 км",
    radius2: "до 2 км",
    visible: "Видимі записи",
    selectTitle: "Виберіть звернення",
    selectHint:
      "Натисніть на маркер, щоб побачити деталі, статус і близькі проєкти.",
    emptyTitle: "Поки що немає опублікованих звернень",
    emptyText:
      "Подані звернення з'являються тут після перегляду та схвалення модератором.",
    noFilterResults: "Немає звернень за цими фільтрами",
    legend: "Легенда",
    statusesTitle: "Що означають статуси",
    officialTitle: "Офіційне звернення",
    officialText:
      "Для реальних звернень використовуйте офіційні канали громади чи районної адміністрації. Open Plovdiv приймає звернення громадян, які переглядаються перед публікацією, але не замінює офіційне звернення.",
    officialLink: "Громада Пловдив",
    statusLabel: "Статус",
    nearbyProjects: "Проєкти поруч",
    noNearbyRadius: "Немає проєкту в обраному радіусі.",
    loadErrorTitle: "Дані не завантажилися",
    loadErrorText:
      "Перевірте, чи публічні JSON-файли згенеровано командою make data.",
    reportCta: "Подати звернення",
    communityBadge: "Звернення громадянина",
    lastUpdated: "Оновлено",
    justNow: "щойно",
    liveNote: "Карта оновлюється автоматично кожні 30 секунд.",
    newReports: "Нові звернення: {count}",
    downloadCommunityData: "Завантажити звернення громадян"
  },
  civic: {
    title: "Як ви можете допомогти",
    lead:
      "Різні проблеми потребують різних дій. Деякі є відповідальністю громади, інші можуть покращити самі громадяни й волонтери.",
    trackOfficial: "Потребує офіційного втручання",
    trackOfficialText:
      "Небезпечні дороги, освітлення, водовідведення та ремонт інфраструктури повинна брати на себе громада чи відповідна установа.",
    trackCivic: "Підходить для громадської участі",
    trackCivicText:
      "Прибирання сміття, невеликі озеленювальні покращення, картування бар'єрів доступності та документування можуть організувати громадяни й групи.",
    trackBoth: "Спільна відповідальність",
    whatYouCanDo: "Що ви можете зробити",
    actReportOfficial: "Повідомити громаду",
    actJoinGroup: "Долучитися до громадської групи",
    actAddReport: "Позначити проблему на карті",
    actDocument: "Допомогти з документуванням і фото",
    actFollow: "Слідкувати за розвитком",
    groupsTitle: "Групи, які можуть допомогти",
    noGroups: "Для цієї категорії ще не зареєстровано жодної групи.",
    seeAllGroups: "Переглянути всі волонтерські групи"
  },
  sources: {
    eyebrow: "Перевірність",
    title: "Джерела даних",
    lead:
      "Кожен запис на сайті посилається на публічне джерело. Нижче наведено основні використані джерела та їхнє призначення.",
    colSource: "Джерело",
    colUsedFor: "Використовується для",
    colLimits: "Обмеження",
    colAccessed: "Доступ"
  },
  methodology: {
    eyebrow: "Як це працює",
    title: "Методологія",
    lead:
      "AI шукає публічні джерела, видобуває записи проєктів і бюджету, та перевіряє їх на відповідність схемам, URL-адресам, сумам і координатам перед публікацією. Джерела лишаються видимими, адже AI може помилятися.",
    collectTitle: "AI-пошук",
    collectText:
      "AI знаходить і порівнює публічні джерела — бюджет і рішення громади Пловдив, капітальну програму та місцеві медіа — і додає до кожного запису посилання на використане джерело.",
    verifyTitle: "AI-перевірка",
    verifyText:
      "AI видобуває та звіряє поля, статуси, URL-адреси, суми, роки, координати та відсутність особистих даних у зверненнях. Потім JSON-схеми перевіряють структуру перед білдом.",
    aiTitle: "AI",
    aiText:
      "Пошук, узагальнення та перевірку виконує AI. Якщо джерело не публікує суму, статус чи завершення, сайт повинен показувати це як відсутні або попередні дані, а не вигадувати їх.",
    correctTitle: "Виправлення",
    correctText:
      "Виправлення повинно додати чи змінити публічне джерело, оновити curated JSON і пройти автоматичну валідацію та білд."
  },
  privacy: {
    eyebrow: "Без особистих даних",
    title: "Конфіденційність",
    lead:
      "Перша версія працює без облікових записів користувачів, коментарів, голосування чи публічного збору особистих даних.",
    notCollectTitle: "Що ми не збираємо",
    notCollectText:
      "Жодних імен, електронних адрес, телефонів, облікових записів чи точних приватних адрес у зверненнях.",
    beforeTitle: "Звернення громадян",
    beforeText:
      "Звернення містять категорію, короткий текст, приблизну точку на карті та опційні фото. IP-адреси використовуються лише як тимчасовий хеш для обмеження частоти і не зберігаються у явному вигляді."
  },
  moderation: {
    eyebrow: "Звернення громадян із перевіркою",
    title: "Модерація",
    lead:
      "Громадяни можуть подавати звернення про міські проблеми. Кожне звернення переглядає редактор і публікує лише якщо воно безпечне та становить суспільний інтерес.",
    notice:
      "Модерація є консервативною: публікуються лише перевірювані міські проблеми без особистих даних — не образи, звинувачення чи політична агітація. Фото публікуються лише після перегляду і можуть бути приховані."
  },
  notFound: {
    eyebrow: "Помилка 404",
    title: "Сторінку не знайдено",
    text: "Посилання може бути застарілим або помилковим. Поверніться на головну або виберіть розділ."
  },
  reportForm: {
    eyebrow: "Звернення громадянина",
    title: "Подати звернення",
    lead:
      "Опишіть публічну міську проблему та позначте місце на карті. Звернення переглядає редактор, перш ніж воно з'явиться на карті.",
    notice:
      "Не вводьте особисті дані — імена, телефони, електронні адреси чи точні приватні адреси. Фото переглядаються вручну і не публікуються до схвалення.",
    category: "Категорія",
    titleLabel: "Короткий заголовок",
    titlePlaceholder: "Напр. нерівний тротуар біля зупинки",
    description: "Опис",
    descriptionPlaceholder: "Опишіть проблему коротко та об'єктивно.",
    photos: "Фото",
    photoHint:
      "Опційно, до 3 фото, максимум 5 МБ кожне. Дані EXIF/GPS видаляються, а фото конвертуються перед переглядом.",
    location: "Локація",
    locationHint: "Натисніть на карту, щоб позначити місце.",
    selected: "Обрана точка",
    noLocation: "Точку ще не обрано",
    confirmNoPersonal: "Підтверджую, що звернення не містить особистих даних.",
    confirmPublicInterest: "Підтверджую, що це питання суспільного інтересу.",
    submit: "Надіслати звернення",
    submitting: "Надсилання…",
    successTitle: "Дякуємо!",
    successText:
      "Звернення отримано, його буде переглянуто перед публікацією. Номер для довідки:",
    submitAnother: "Подати нове звернення",
    backToMap: "До карти",
    errorGeneric: "Не вдалося надіслати звернення. Спробуйте ще раз.",
    errRateLimited: "Забагато звернень за короткий час. Спробуйте пізніше.",
    errCategory: "Виберіть дійсну категорію.",
    errTitle: "Заголовок має містити від 3 до 120 символів.",
    errDescription: "Опис має містити від 10 до 1000 символів.",
    errPersonalData: "Текст містить щось, що виглядає як особисті дані.",
    errLocation: "Виберіть точку в межах Пловдива.",
    errConfirmation: "Будь ласка, позначте обидва підтвердження.",
    errTooManyPhotos: "Завантажте не більше 3 фото.",
    errPhotoLarge: "Кожне фото має бути до 5 МБ.",
    errPhotoType: "Дозволені лише фото JPEG, PNG або WebP.",
    errPhotoInvalid: "Не вдалося обробити фото."
  },
  admin: {
    title: "Модерація звернень",
    lead: "Перегляд звернень громадян перед публікацією. Доступ захищено.",
    tokenLabel: "Ключ адміністратора",
    tokenPlaceholder: "Введіть ключ",
    signIn: "Увійти",
    signOut: "Вийти",
    authError: "Недійсний ключ.",
    refresh: "Оновити",
    pendingTitle: "Очікують перегляду",
    noPending: "Немає звернень, що очікують перегляду.",
    publicStatus: "Публічний статус",
    rejectReason: "Причина відхилення (опційно)",
    approve: "Схвалити та опублікувати",
    reject: "Відхилити",
    publishedTitle: "Опубліковані звернення",
    noPublished: "Немає опублікованих звернень громадян.",
    saveStatus: "Зберегти статус",
    editDetails: "Дані звернення",
    kind: "Тип запису",
    kindFix: "Міське звернення",
    kindHistory: "Історичний внесок",
    saveDetails: "Зберегти дані",
    titleBg: "Заголовок (BG)",
    titleEn: "Заголовок (EN, опційно)",
    descriptionBg: "Опис (BG)",
    descriptionEn: "Опис (EN, опційно)",
    category: "Категорія",
    latitude: "Широта",
    longitude: "Довгота",
    addressBg: "Адреса/орієнтир (BG, опційно)",
    addressEn: "Адреса/орієнтир (EN, опційно)",
    photos: "Фото",
    hidePhoto: "Приховати фото",
    hiddenPhoto: "Приховане фото",
    moderationWarning:
      "Публікуйте фото лише якщо вони не містять облич, дітей, номерних знаків, документів, приватних інтер'єрів чи особистої інформації.",
    submitted: "Подано",
    loading: "Завантаження…",
    actionError: "Дію не вдалося виконати."
  },
  adminCommunity: {
    title: "Волонтерські ініціативи",
    lead:
      "Додавайте й оновлюйте реальні громадські групи та волонтерські кампанії з публічними посиланнями.",
    tokenLabel: "Ключ адміністратора",
    tokenPlaceholder: "Введіть ключ",
    signIn: "Увійти",
    signOut: "Вийти",
    authError: "Недійсний ключ.",
    refresh: "Оновити",
    discoveryTitle: "AI/онлайн-пошук",
    discoveryLead:
      "Шукайте публічні сторінки та публікації. Результат лише пропонує джерела; адміністратор обирає, що зберегти.",
    queryLabel: "Пошук",
    queryPlaceholder: "Напр. волонтери прибирання зупинки Пловдив",
    find: "Знайти онлайн",
    sourceUrl: "URL джерела",
    inspectUrl: "Перевірити URL",
    noCandidates: "Результатів не знайдено.",
    useCandidate: "Використати як джерело",
    formTitle: "Додати або оновити ініціативу",
    id: "ID (опційно)",
    titleBg: "Заголовок (BG)",
    titleEn: "Заголовок (EN)",
    summaryBg: "Опис (BG)",
    summaryEn: "Опис (EN, опційно)",
    category: "Категорія",
    status: "Статус",
    organizerBg: "Організатор (BG)",
    organizerEn: "Організатор (EN, опційно)",
    organizerType: "Тип організатора",
    website: "Сайт",
    facebook: "Facebook",
    donationUrl: "Посилання для пожертв (опційно)",
    callToActionBg: "Заклик (BG, опційно)",
    callToActionEn: "Заклик (EN, опційно)",
    addressBg: "Адреса/район (BG)",
    addressEn: "Адреса/район (EN, опційно)",
    latitude: "Широта",
    longitude: "Довгота",
    relatedProjects: "Пов'язані ID проєктів (через кому)",
    tags: "Теги (через кому)",
    sourceTitle: "Заголовок джерела",
    sourceUrlLabel: "Посилання на джерело",
    save: "Зберегти ініціативу",
    saved: "Ініціативу збережено.",
    existingTitle: "Збережені ініціативи",
    noExisting: "Немає збережених ініціатив.",
    edit: "Редагувати",
    loading: "Завантаження…",
    actionError: "Дію не вдалося виконати."
  }
};

const ru: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Общественные проекты, публичные средства, городские проблемы — просто и понятно.",
    skip: "Перейти к содержимому",
    menu: "Меню",
    close: "Закрыть",
    theme: "Светлая / тёмная тема",
    langName: "Язык",
    langSwitch: "Выберите язык"
  },
  nav: {
    home: "Главная",
    history: "История",
    mayors: "Мэры",
    people: "Люди",
    places: "Места",
    stories: "Истории",
    education: "Образование",
    overview: "Обзор",
    fixMap: "Карта",
    projects: "Проекты",
    community: "Волонтёры",
    archive: "Архив",
    sources: "Источники"
  },
  overview: {
    eyebrow: "Визуальный обзор",
    title: "Обзор в графиках",
    lead:
      "Обобщённый взгляд на отслеживаемые проекты и публичные средства Пловдива — по статусу, категории и году, с указанием источников.",
    asOf: "Данные по состоянию на июнь 2026 г.",
    statProjects: "отслеживаемых проектов",
    statPostponed: "отложенных проектов",
    statCapital2025: "капитальная программа 2025",
    statCapital2026: "капитальная программа 2026 (прогноз)",
    unitProjects: "Количество отслеживаемых проектов",
    unitSharePercent: "Доля капитальной программы (%)",
    unitEur: "Сумма в евро (€)",
    byStatusTitle: "Проекты по статусу",
    byCategoryTitle: "Проекты по категории",
    byYearTitle: "Проекты по бюджетному году",
    sector2025Title: "Капитальная программа 2025 по секторам",
    funding2026Title: "Финансирование капитальной программы на 2026 год",
    capitalTrendTitle: "Капитальная программа по годам",
    capitalTrendNote:
      "Капитальная программа по годам (в левах). Данные за 2013-2018 гг. взяты из решений городского совета, а более поздние годы — из официальных страниц и публичных публикаций. 2026 год является прогнозным и пересчитан из приблизительно 87 млн евро по курсу 1,95583 лева.",
    totalTrendTitle: "Общий бюджет Пловдива по годам",
    totalTrendNote:
      "Общий годовой бюджет общины Пловдив (в левах). Архив включает фактическое исполнение за 2010 год и утверждённые бюджеты за 2011-2018 гг.; значения за 2020, 2022 и 2024 годы остаются приблизительными/округлёнными. Каждый год имеет публичный источник.",
    historyNote:
      "Цифры взяты из публичных источников (бюджетов общины и сообщений СМИ). Проверяйте оригинальные документы перед цитированием конкретного значения.",
    year2025: "2025 г.",
    year2026: "2026 г. (прогноз)",
    sourcesNote: "Все значения имеют публичные источники.",
    viewProjects: "К проектам"
  },
  footer: {
    blurb:
      "Некоммерческий проект, публикующий публичные данные о Пловдиве. Без аккаунтов, без комментариев, без базы данных пользователей.",
    explore: "Разделы",
    civic: "Общественные данные",
    about: "О проекте",
    privacy: "Конфиденциальность",
    moderation: "Модерация",
    community: "Волонтёры",
    methodology: "Методология",
    sources: "Источники",
    note: "Open Plovdiv · публичные данные о Пловдиве",
    dataNote: "Данные из публичных источников · проверяйте источник и дату для каждой записи.",
    rights: "Публичные данные"
  },
  common: {
    all: "Все",
    accessed: "доступ",
    source: "Источник",
    loading: "Загрузка…",
    error: "Произошла ошибка.",
    backHome: "На главную",
    noSource: "Нет публичного источника.",
    breadcrumb: "Навигационная цепочка",
    zoomIn: "Приблизить",
    zoomOut: "Отдалить"
  },
  home: {
    eyebrow: "Один из старейших городов мира",
    lead:
      "Пловдив непрерывно заселён уже более 8000 лет. Его старые названия показывают разные власти и культуры — фракийскую Эвмолпию, римский Филиппополь/Тримонциум и османский Филибе. В 1885 году город стал одним из центров Объединения Болгарии, когда Восточная Румелия присоединилась к Княжеству Болгария.",
    ctaHistory: "Исследовать хронологию",
    ctaMayors: "Мэры Пловдива",
    statYearsValue: "8000+",
    statYears: "лет истории",
    statEras: "эпох",
    statMayors: "мэров",
    statLandmarks: "достопримечательностей",
    featuredTitle: "Моменты истории",
    civicTitle: "Общественные данные для современного города",
    civicLead:
      "Помимо истории, Open Plovdiv ведёт и публичные данные о современном Пловдиве — бюджет, проекты, обращения граждан и волонтёров, каждое с публичным источником.",
    ctaMap: "Посмотреть карту проблем",
    statsLabel: "Отслеживаемые данные",
    statProjects: "отслеживаемых проектов",
    statReportsValue: "В реальном времени",
    statReports: "модерируемых обращений",
    statCommunity: "волонтёрских инициатив",
    exploreTitle: "С чего начать",
    cardMapEyebrow: "Карта",
    cardMapTitle: "Карта проблем",
    cardMapText:
      "Просмотрите опубликованные обращения граждан по категории и статусу, вместе с близлежащими публичными проектами.",
    cardProjectsEyebrow: "Проекты",
    cardProjectsTitle: "Публичные проекты",
    cardProjectsText:
      "Ищите и фильтруйте записи проектов по бюджету, статусу и источнику.",
    cardCommunityEyebrow: "Волонтёры",
    cardCommunityTitle: "Общественные инициативы",
    cardCommunityText:
      "Группы и кампании, организующие уборку, уход за остановками, парками и кварталами.",
    cardArchiveEyebrow: "Архив",
    cardArchiveTitle: "Мэры и исторические данные",
    cardArchiveText:
      "Полная внутренняя хронология мэрских каденций, исторических финансовых записей и городских программ.",
    cardMayorsEyebrow: "Мэры",
    cardMayorsTitle: "Все мэры Пловдива",
    cardMayorsText:
      "Подробная хронология с 1878 года до действующей каденции, с поиском, веками и источниками.",
    latestProjects: "Недавно обновлённые проекты",
    latestReports: "Недавно добавленные обращения",
    liveReportsTitle: "Реальные обращения после модерации",
    liveReportsText:
      "Карта теперь показывает только обращения граждан, поданные через форму и одобренные модератором.",
    viewAll: "Посмотреть все",
    noticeTitle: "Данные и источники",
    notice:
      "Данные актуальны по состоянию на июнь 2026 г. Бюджет на 2025 год утверждён, тогда как капитальная программа на 2026 год является прогнозной. Каждая запись имеет публичный источник.",
    noticeSources: "Просмотреть источники",
    noticeMethodology: "методологию"
  },
  history: {
    eyebrow: "Хронология города",
    title: "История Пловдива",
    lead:
      "От доисторических поселений в окрестностях через фракийскую, римскую и османскую эпохи до Объединения и современного Пловдива.",
    timelineTitle: "Хронология",
    timelineLead:
      "Ключевые моменты истории города, упорядоченные по эпохам. Каждая запись имеет публичный источник.",
    erasTitle: "Эпохи Пловдива",
    erasNav: "Эпохи",
    landmarksTitle: "Достопримечательности",
    landmarksLead:
      "Достопримечательности, рассказывающие историю города — от фракийской крепости до Старого города эпохи Возрождения.",
    mayorsTitle: "Мэры Пловдива",
    mayorsLead:
      "68 каденций от Освобождения до наших дней — подробная хронология с биографиями и публичными источниками.",
    mayorsCta: "Посмотреть всех мэров",
    sourceNote:
      "Исторические данные обобщены из публичных источников (Википедия и официальные страницы). Проверяйте первоисточник перед цитированием конкретного факта.",
    statYears: "лет истории",
    statEras: "эпох",
    statLandmarks: "достопримечательностей",
    eraLabels: {
      prehistory: "Доисторическая эпоха",
      thracian: "Фракийская эпоха",
      roman: "Римский период",
      medieval: "Средневековье",
      ottoman: "Османский период",
      revival: "Возрождение",
      liberation: "Освобождение и Объединение",
      modern: "Новейшая история"
    },
    eraBlurbs: {
      prehistory: "Неолитические поселения в окрестностях Пловдива.",
      thracian: "Фракийская Эвмолпия и Филиппополь Филиппа II Македонского.",
      roman: "Тримонциум — блестящий римский город с театром и стадионом.",
      medieval: "Века поочерёдного господства Болгарии и Византии.",
      ottoman: "Пять веков как Филибе — перекрёсток Балкан.",
      revival: "Болгарское просветительское и церковное возрождение.",
      liberation: "Освобождение, столица Восточной Румелии и Объединение.",
      modern: "Город ярмарок и Европейская столица культуры."
    }
  },
  archive: {
    eyebrow: "Исторический архив",
    title: "Мэры, бюджеты и городские программы",
    lead:
      "Внутренний архив управления Пловдивом: мэрские каденции, исторические финансовые записи, культурные и социальные программы, с видимыми источниками.",
    statMayors: "мэрских каденций",
    statFinance: "исторических финансовых записей",
    statProgrammes: "программ и событий",
    statDocuments: "первичных документов",
    currentMayor: "Действующий мэр",
    financeTitle: "Исторические финансовые показатели",
    financeLead:
      "Номинальные значения из исторических источников. Старые левы не сопоставимы напрямую с современным BGN и приведены как архивные ориентиры.",
    programmesTitle: "Что организовала община",
    programmesLead:
      "Избранные записи социальных, культурных и управленческих действий, связывающие руководителей города с реальными публичными программами.",
    documentsTitle: "Первичные документы",
    documentsLead:
      "Первичный слой с краткими расшифрованными фрагментами муниципальных актов и Государственного вестника. Каждый фрагмент ведёт к полному публичному документу и связанным записям.",
    transcriptLabel: "Расшифрованный фрагмент",
    linkedRecords: "Связанные записи",
    documentTypes: {
      municipal_decision: "решение общины",
      state_gazette_decree: "государственный акт",
      municipal_rule: "муниципальный регламент",
      council_minutes: "протокол заседания",
      period_press: "пресса того времени",
      other: "документ"
    },
    transcriptionTypes: {
      excerpt: "фрагмент",
      full: "полный текст",
      diplomatic_excerpt: "дипломатический фрагмент"
    },
    mayorsTitle: "Полная хронология мэров",
    mayorsLead:
      "Список является внутренней копией официального архива общины Пловдив, дополненной действующей каденцией из Административного реестра.",
    amountLabel: "Сумма",
    yearLabel: "Год",
    sourceLabel: "Источник",
    noAmount: "сумма не опубликована"
  },
  mayors: {
    eyebrow: "Управление городом",
    title: "Все мэры Пловдива",
    lead:
      "Полная хронология мэрских каденций от первого мэра после Освобождения 1878 года до действующего мэра в 2026 году.",
    sourceNote:
      "Основой служит официальная страница общины Пловдив «Мэры Пловдива». Действующая каденция добавлена из Административного реестра, поскольку исторический список общины пока останавливается на каденции 2019-2023 гг.",
    statTerms: "мэрских каденций",
    statPeople: "разных лиц",
    statYears: "лет хронологии",
    statCurrent: "действующий мэр",
    search: "Поиск",
    searchPlaceholder: "Имя, год или период",
    century: "Век",
    status: "Статус",
    allCenturies: "Все века",
    allStatuses: "Все",
    currentOnly: "Только действующий",
    actingOnly: "Только исполняющие обязанности",
    reset: "Сбросить фильтры",
    count: (n: number) => `${n} ${eastSlavicPlural(n, "каденция", "каденции", "каденций")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} из ${total} ${eastSlavicAfterOf(total, "каденции", "каденций")}`,
    empty: "Нет каденций по выбранным фильтрам.",
    timelineTitle: "Временная шкала каденций",
    timelineLead:
      "Каденции сгруппированы по политическим эпохам. Прокрутите периоды, чтобы проследить, как менялась должность со временем. Подробный список ниже остаётся отфильтрованным.",
    detailsTitle: "Подробный список",
    sourcesTitle: "Проверка охвата",
    sourcesText:
      "Локальный архив содержит все 65 каденций из официального списка общины плюс действующую каденцию Костадина Димитрова.",
    termNumber: "Каденция",
    years: "Годы",
    duration: "Приблизительная продолжительность",
    source: "Источник / подробнее",
    currentBadge: "Действующий",
    actingBadge: "и.о. мэра",
    officialArchive: "Официальный список",
    currentRegistry: "Административный реестр",
    yearsApprox: (n: number) => `${n} ${eastSlavicPlural(n, "год", "года", "лет")}`,
    centuryLabel: (century: number) => `${century} век`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Открыть источник",
    profile: "Профиль",
    backToAll: "Ко всем мэрам",
    otherTerms: "Другие каденции того же лица",
    moreInfo: "Подробнее",
    biography: "Биография",
    imageCredit: "Источник изображения",
    officialProfile: "Официальный источник",
    referenceSource: "Дополнительный источник",
    moreInfoLink: "Подробнее",
    wikipediaArticle: "Статья в Википедии",
    wikipediaSearch: "Поиск в Википедии",
    birthplaceLabel: "Место рождения",
    educationLabel: "Образование",
    rolesLabel: "Другие должности",
    profileLinks: "Профиль и ссылки",
    connectionsTitle: "Связи между мэрами",
    connectionsLead:
      "Какие мэры управляли городом несколько раз и кто из них связан родственными узами.",
    multiTermTitle: "Мэры с несколькими каденциями",
    familyTitle: "Роды и семьи",
    legendSame: "Тот же мэр (повторная каденция)",
    legendFamily: "Родственная связь",
    legendKilled: "Погиб",
    legendCurrent: "Действующий",
    fateHeading: "Судьба",
    fateLabels: {
      killed: "Погиб",
      executed: "Казнён",
      assassinated: "Погиб в результате покушения",
      died_in_office: "Умер на посту"
    },
    portraitNote: "Исторические портреты являются общественным достоянием.",
    portraitAlt: (name: string) => `Портрет: ${name}`,
    birthTitle: "Где родились мэры",
    birthLead:
      "Места рождения изученных мэров, нанесённые на карту. Нажмите на точку, чтобы увидеть имена.",
    birthByTown: "Места рождения по количеству мэров",
    birthStatTowns: "населённых пунктов",
    birthStatCountries: "стран",
    birthPopupMayors: "Мэры",
    prevTerm: "Предыдущий",
    nextTerm: "Следующий"
  },
  projects: {
    eyebrow: "Публичные проекты",
    title: "Проекты",
    lead:
      "Ищите по названию и фильтруйте по категории, статусу и году. Каждый проект имеет отдельную страницу.",
    dataNotice:
      "Не опубликован единый официальный список «завершённых в 2025 году». Поэтому проекты отмечены только в соответствии с источником: начатый/ожидает финансирования в 2026 году, новый на 2026 год, или отложенный с суммой 0 лв на 2025-2026 годы.",
    search: "Поиск",
    searchPlaceholder: "Напр. тротуар, парк, остановка",
    category: "Категория",
    status: "Статус",
    year: "Год",
    reset: "Сбросить фильтры",
    count: (n: number) => `${n} ${eastSlavicPlural(n, "проект", "проекта", "проектов")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} из ${total} ${eastSlavicAfterOf(total, "проекта", "проектов")}`,
    empty: "Нет проектов по выбранным фильтрам."
  },
  community: {
    eyebrow: "Общественное участие",
    title: "Волонтёрские инициативы",
    lead:
      "Реальные пловдивские группы и кампании, организующие волонтёров для уборки, обновления и ухода за общественными местами.",
    dataNotice:
      "Записи найдены через AI-поиск в публичных источниках или добавлены администратором. Каждая инициатива должна иметь видимые ссылки на группу, сайт или публикацию, чтобы не выглядеть как официальный проект общины без источника.",
    search: "Поиск",
    searchPlaceholder: "Напр. остановки, Марица, Лаута",
    category: "Категория",
    status: "Статус",
    organizer: "Организатор",
    links: "Ссылки",
    sources: "Источники",
    relatedProjects: "Связанные публичные проекты",
    noRelatedProjects: "Нет связанного публичного проекта.",
    discovered: "Найдено через",
    lastChecked: "Последняя проверка",
    viewSource: "Источник",
    contact: "Контакт / группа",
    reset: "Сбросить фильтры",
    count: (n: number) => `${n} ${eastSlavicPlural(n, "инициатива", "инициативы", "инициатив")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} из ${total} ${eastSlavicAfterOf(total, "инициативы", "инициатив")}`,
    empty: "Нет инициатив по выбранным фильтрам.",
    adminCta: "Админ: добавить или проверить инициативу",
    seeProblems: "Посмотрите проблемы, с которыми можно помочь",
    donate: "Поддержать организацию",
    acceptsDonations: "Принимает пожертвования",
    donationsFilter: "Только те, что принимают пожертвования",
    donationDisclaimer: "Open Plovdiv не принимает и не обрабатывает пожертвования. Ссылки «Поддержать» ведут напрямую на сайты самих организаций."
  },
  project: {
    breadcrumb: "Проекты",
    keyFacts: "Основные данные",
    budget: "Бюджет",
    year: "Год",
    funding: "Финансирование",
    status: "Статус",
    district: "Район",
    location: "Локация",
    notSpecified: "Не указано",
    sources: "Источники",
    sourcesNote:
      "Данные проекта собраны из публичных источников. Для официальных деталей проверьте первоисточник.",
    noteLabel: "Примечание",
    noAmount: "Сумма не опубликована.",
    approxLocation: "Приблизительное расположение (по району).",
    provisional: "Предварительные данные",
    relatedBudget: "Связанная бюджетная строка",
    noRelatedBudget: "Нет связанной бюджетной строки.",
    communityInitiatives: "Волонтёрские инициативы",
    communityInitiativesText:
      "Общественные группы или кампании, связанные с этой территорией или темой. Это не официальный статус проекта.",
    noCommunityInitiatives: "Нет связанной волонтёрской инициативы.",
    nearbyReports: "Обращения поблизости",
    noNearby: "Нет опубликованных обращений в радиусе 1 км.",
    nearbyReportsText:
      "Публичная карта показывает только модерируемые обращения граждан. Откройте карту, чтобы увидеть текущие опубликованные обращения в этом районе.",
    timeline: "Хронология",
    noTimeline: "Хронология не добавлена.",
    updated: "Обновлено",
    mapLabel: "Карта проекта"
  },
  fixMap: {
    eyebrow: "Карта проблем",
    title: "Карта городских проблем",
    lead:
      "Опубликованные обращения граждан без личных данных. Фильтруйте по категории и статусу, просматривайте детали и близлежащие публичные проекты.",
    notice:
      "Карта показывает только обращения, поданные через форму и одобренные модератором. Статус показывает, проверена ли запись, подана, находится в процессе или закрыта.",
    category: "Категория",
    allCategories: "Все категории",
    status: "Статус",
    allStatuses: "Все статусы",
    radius: "Проекты поблизости",
    radius500: "до 500 м",
    radius1: "до 1 км",
    radius2: "до 2 км",
    visible: "Видимые записи",
    selectTitle: "Выберите обращение",
    selectHint:
      "Нажмите на маркер, чтобы увидеть детали, статус и близлежащие проекты.",
    emptyTitle: "Пока нет опубликованных обращений",
    emptyText:
      "Поданные обращения появляются здесь после проверки и одобрения модератором.",
    noFilterResults: "Нет обращений по этим фильтрам",
    legend: "Легенда",
    statusesTitle: "Что означают статусы",
    officialTitle: "Официальное обращение",
    officialText:
      "Для реальных обращений используйте официальные каналы общины или районной администрации. Open Plovdiv принимает обращения граждан, которые просматриваются перед публикацией, но не заменяет официальное обращение.",
    officialLink: "Община Пловдив",
    statusLabel: "Статус",
    nearbyProjects: "Проекты поблизости",
    noNearbyRadius: "Нет проекта в выбранном радиусе.",
    loadErrorTitle: "Данные не загрузились",
    loadErrorText:
      "Проверьте, сгенерированы ли публичные JSON-файлы командой make data.",
    reportCta: "Подать обращение",
    communityBadge: "Обращение гражданина",
    lastUpdated: "Обновлено",
    justNow: "только что",
    liveNote: "Карта обновляется автоматически каждые 30 секунд.",
    newReports: "Новые обращения: {count}",
    downloadCommunityData: "Скачать обращения граждан"
  },
  civic: {
    title: "Как вы можете помочь",
    lead:
      "Разные проблемы требуют разных действий. Некоторые являются ответственностью общины, другие могут улучшить сами граждане и волонтёры.",
    trackOfficial: "Требует официального вмешательства",
    trackOfficialText:
      "Опасные дороги, освещение, водоотведение и ремонт инфраструктуры должна брать на себя община или соответствующее учреждение.",
    trackCivic: "Подходит для общественного участия",
    trackCivicText:
      "Уборку мусора, небольшие улучшения озеленения, картирование барьеров доступности и документирование могут организовать граждане и группы.",
    trackBoth: "Общая ответственность",
    whatYouCanDo: "Что вы можете сделать",
    actReportOfficial: "Сообщить общине",
    actJoinGroup: "Присоединиться к общественной группе",
    actAddReport: "Отметить проблему на карте",
    actDocument: "Помочь с документированием и фото",
    actFollow: "Следить за развитием",
    groupsTitle: "Группы, которые могут помочь",
    noGroups: "Для этой категории пока не зарегистрировано ни одной группы.",
    seeAllGroups: "Посмотреть все волонтёрские группы"
  },
  sources: {
    eyebrow: "Проверяемость",
    title: "Источники данных",
    lead:
      "Каждая запись на сайте ссылается на публичный источник. Ниже приведены основные использованные источники и их назначение.",
    colSource: "Источник",
    colUsedFor: "Используется для",
    colLimits: "Ограничения",
    colAccessed: "Доступ"
  },
  methodology: {
    eyebrow: "Как это работает",
    title: "Методология",
    lead:
      "ИИ ищет публичные источники, извлекает записи проектов и бюджета и проверяет их соответствие схемам, URL-адресам, суммам и координатам перед публикацией. Источники остаются видимыми, поскольку ИИ может ошибаться.",
    collectTitle: "ИИ-поиск",
    collectText:
      "ИИ находит и сравнивает публичные источники — бюджет и решения общины Пловдив, капитальную программу и местные СМИ — и добавляет к каждой записи ссылку на использованный источник.",
    verifyTitle: "ИИ-проверка",
    verifyText:
      "ИИ извлекает и сверяет поля, статусы, URL-адреса, суммы, годы, координаты и отсутствие личных данных в обращениях. Затем JSON-схемы проверяют структуру перед сборкой.",
    aiTitle: "ИИ",
    aiText:
      "Поиск, обобщение и проверку выполняет ИИ. Если источник не публикует сумму, статус или завершение, сайт должен показывать это как отсутствующие или предварительные данные, а не выдумывать их.",
    correctTitle: "Исправление",
    correctText:
      "Исправление должно добавить или изменить публичный источник, обновить curated JSON и пройти автоматическую валидацию и сборку."
  },
  privacy: {
    eyebrow: "Без личных данных",
    title: "Конфиденциальность",
    lead:
      "Первая версия работает без учётных записей пользователей, комментариев, голосования или публичного сбора личных данных.",
    notCollectTitle: "Что мы не собираем",
    notCollectText:
      "Никаких имён, электронных адресов, телефонов, учётных записей или точных частных адресов в обращениях.",
    beforeTitle: "Обращения граждан",
    beforeText:
      "Обращения содержат категорию, краткий текст, приблизительную точку на карте и опциональные фото. IP-адреса используются только как временный хеш для ограничения частоты и не хранятся в явном виде."
  },
  moderation: {
    eyebrow: "Обращения граждан с проверкой",
    title: "Модерация",
    lead:
      "Граждане могут подавать обращения о городских проблемах. Каждое обращение просматривает редактор и публикует только если оно безопасно и представляет общественный интерес.",
    notice:
      "Модерация консервативна: публикуются только проверяемые городские проблемы без личных данных — не оскорбления, обвинения или политическая агитация. Фото публикуются только после проверки и могут быть скрыты."
  },
  notFound: {
    eyebrow: "Ошибка 404",
    title: "Страница не найдена",
    text: "Ссылка может быть устаревшей или ошибочной. Вернитесь на главную или выберите раздел."
  },
  reportForm: {
    eyebrow: "Обращение гражданина",
    title: "Подать обращение",
    lead:
      "Опишите публичную городскую проблему и отметьте место на карте. Обращение просматривает редактор, прежде чем оно появится на карте.",
    notice:
      "Не вводите личные данные — имена, телефоны, электронные адреса или точные частные адреса. Фото просматриваются вручную и не публикуются до одобрения.",
    category: "Категория",
    titleLabel: "Краткий заголовок",
    titlePlaceholder: "Напр. неровный тротуар у остановки",
    description: "Описание",
    descriptionPlaceholder: "Опишите проблему кратко и объективно.",
    photos: "Фото",
    photoHint:
      "Опционально, до 3 фото, максимум 5 МБ каждое. Данные EXIF/GPS удаляются, а фото конвертируются перед просмотром.",
    location: "Локация",
    locationHint: "Нажмите на карту, чтобы отметить место.",
    selected: "Выбранная точка",
    noLocation: "Точка ещё не выбрана",
    confirmNoPersonal: "Подтверждаю, что обращение не содержит личных данных.",
    confirmPublicInterest: "Подтверждаю, что это вопрос общественного интереса.",
    submit: "Отправить обращение",
    submitting: "Отправка…",
    successTitle: "Спасибо!",
    successText:
      "Обращение получено, оно будет рассмотрено перед публикацией. Номер для справки:",
    submitAnother: "Подать новое обращение",
    backToMap: "К карте",
    errorGeneric: "Не удалось отправить обращение. Попробуйте ещё раз.",
    errRateLimited: "Слишком много обращений за короткое время. Попробуйте позже.",
    errCategory: "Выберите действительную категорию.",
    errTitle: "Заголовок должен содержать от 3 до 120 символов.",
    errDescription: "Описание должно содержать от 10 до 1000 символов.",
    errPersonalData: "Текст содержит что-то, похожее на личные данные.",
    errLocation: "Выберите точку в пределах Пловдива.",
    errConfirmation: "Пожалуйста, отметьте оба подтверждения.",
    errTooManyPhotos: "Загрузите не более 3 фото.",
    errPhotoLarge: "Каждое фото должно быть до 5 МБ.",
    errPhotoType: "Разрешены только фото JPEG, PNG или WebP.",
    errPhotoInvalid: "Не удалось обработать фото."
  },
  admin: {
    title: "Модерация обращений",
    lead: "Просмотр обращений граждан перед публикацией. Доступ защищён.",
    tokenLabel: "Ключ администратора",
    tokenPlaceholder: "Введите ключ",
    signIn: "Войти",
    signOut: "Выйти",
    authError: "Недействительный ключ.",
    refresh: "Обновить",
    pendingTitle: "Ожидают проверки",
    noPending: "Нет обращений, ожидающих проверки.",
    publicStatus: "Публичный статус",
    rejectReason: "Причина отклонения (опционально)",
    approve: "Одобрить и опубликовать",
    reject: "Отклонить",
    publishedTitle: "Опубликованные обращения",
    noPublished: "Нет опубликованных обращений граждан.",
    saveStatus: "Сохранить статус",
    editDetails: "Данные обращения",
    kind: "Тип записи",
    kindFix: "Городское обращение",
    kindHistory: "Исторический вклад",
    saveDetails: "Сохранить данные",
    titleBg: "Заголовок (BG)",
    titleEn: "Заголовок (EN, опционально)",
    descriptionBg: "Описание (BG)",
    descriptionEn: "Описание (EN, опционально)",
    category: "Категория",
    latitude: "Широта",
    longitude: "Долгота",
    addressBg: "Адрес/ориентир (BG, опционально)",
    addressEn: "Адрес/ориентир (EN, опционально)",
    photos: "Фото",
    hidePhoto: "Скрыть фото",
    hiddenPhoto: "Скрытое фото",
    moderationWarning:
      "Публикуйте фото только если они не содержат лиц, детей, номерных знаков, документов, частных интерьеров или личной информации.",
    submitted: "Подано",
    loading: "Загрузка…",
    actionError: "Действие не удалось выполнить."
  },
  adminCommunity: {
    title: "Волонтёрские инициативы",
    lead:
      "Добавляйте и обновляйте реальные общественные группы и волонтёрские кампании с публичными ссылками.",
    tokenLabel: "Ключ администратора",
    tokenPlaceholder: "Введите ключ",
    signIn: "Войти",
    signOut: "Выйти",
    authError: "Недействительный ключ.",
    refresh: "Обновить",
    discoveryTitle: "ИИ/онлайн-поиск",
    discoveryLead:
      "Ищите публичные страницы и публикации. Результат только предлагает источники; администратор выбирает, что сохранить.",
    queryLabel: "Поиск",
    queryPlaceholder: "Напр. волонтёры уборки остановки Пловдив",
    find: "Найти онлайн",
    sourceUrl: "URL источника",
    inspectUrl: "Проверить URL",
    noCandidates: "Результатов не найдено.",
    useCandidate: "Использовать как источник",
    formTitle: "Добавить или обновить инициативу",
    id: "ID (опционально)",
    titleBg: "Заголовок (BG)",
    titleEn: "Заголовок (EN)",
    summaryBg: "Описание (BG)",
    summaryEn: "Описание (EN, опционально)",
    category: "Категория",
    status: "Статус",
    organizerBg: "Организатор (BG)",
    organizerEn: "Организатор (EN, опционально)",
    organizerType: "Тип организатора",
    website: "Сайт",
    facebook: "Facebook",
    donationUrl: "Ссылка для пожертвований (опционально)",
    callToActionBg: "Призыв (BG, опционально)",
    callToActionEn: "Призыв (EN, опционально)",
    addressBg: "Адрес/район (BG)",
    addressEn: "Адрес/район (EN, опционально)",
    latitude: "Широта",
    longitude: "Долгота",
    relatedProjects: "Связанные ID проектов (через запятую)",
    tags: "Теги (через запятую)",
    sourceTitle: "Заголовок источника",
    sourceUrlLabel: "Ссылка на источник",
    save: "Сохранить инициативу",
    saved: "Инициатива сохранена.",
    existingTitle: "Сохранённые инициативы",
    noExisting: "Нет сохранённых инициатив.",
    edit: "Редактировать",
    loading: "Загрузка…",
    actionError: "Действие не удалось выполнить."
  }
};

const pl: typeof bg = {
  site: {
    name: "Open Plovdiv",
    short: "OP",
    tagline:
      "Projekty publiczne, publiczne pieniądze, problemy miasta — przedstawione zrozumiale.",
    skip: "Przejdź do treści",
    menu: "Menu",
    close: "Zamknij",
    theme: "Motyw jasny / ciemny",
    langName: "Język",
    langSwitch: "Wybierz język"
  },
  nav: {
    home: "Start",
    history: "Historia",
    mayors: "Burmistrzowie",
    people: "Ludzie",
    places: "Miejsca",
    stories: "Opowieści",
    education: "Edukacja",
    overview: "Przegląd",
    fixMap: "Mapa",
    projects: "Projekty",
    community: "Wolontariusze",
    archive: "Archiwum",
    sources: "Źródła"
  },
  overview: {
    eyebrow: "Przegląd wizualny",
    title: "Przegląd w wykresach",
    lead:
      "Zbiorcze zestawienie monitorowanych projektów i publicznych pieniędzy Plovdivu — według statusu, kategorii i roku, wraz ze źródłami.",
    asOf: "Dane na czerwiec 2026",
    statProjects: "monitorowanych projektów",
    statPostponed: "odłożonych projektów",
    statCapital2025: "program inwestycyjny 2025",
    statCapital2026: "program inwestycyjny 2026 (wstępny)",
    unitProjects: "Liczba monitorowanych projektów",
    unitSharePercent: "Udział w programie inwestycyjnym (%)",
    unitEur: "Kwoty w euro (€)",
    byStatusTitle: "Projekty według statusu",
    byCategoryTitle: "Projekty według kategorii",
    byYearTitle: "Projekty według roku budżetowego",
    sector2025Title: "Program inwestycyjny 2025 według sektorów",
    funding2026Title: "Finansowanie programu inwestycyjnego 2026",
    capitalTrendTitle: "Program inwestycyjny według lat",
    capitalTrendNote:
      "Program inwestycyjny według lat (w lewach). Dane za lata 2013-2018 pochodzą z uchwał Rady Miejskiej; nowsze lata opierają się na oficjalnych stronach i publicznych raportach. Rok 2026 jest wstępny i przeliczony z około 87 mln EUR po kursie 1,95583.",
    totalTrendTitle: "Całkowity budżet Plovdivu według lat",
    totalTrendNote:
      "Całkowity roczny budżet gminy Plovdiv (w lewach). Archiwum zawiera wykonane dane za 2010 rok oraz uchwalone budżety na lata 2011-2018; lata 2020, 2022 i 2024 pozostają przybliżone/zaokrąglone. Każdy rok odsyła do publicznego źródła.",
    historyNote:
      "Dane pochodzą ze źródeł publicznych (budżety gminy i doniesienia mediów). Przed zacytowaniem konkretnej wartości sprawdź ją w dokumentach oryginalnych.",
    year2025: "2025",
    year2026: "2026 (wstępny)",
    sourcesNote: "Wszystkie wartości mają publiczne źródła.",
    viewProjects: "Przejdź do projektów"
  },
  footer: {
    blurb:
      "Nienastawiony na zysk projekt danych publicznych dla Plovdivu. Bez kont, bez komentarzy, bez bazy danych.",
    explore: "Odkrywaj",
    civic: "Dane obywatelskie",
    about: "O projekcie",
    privacy: "Prywatność",
    moderation: "Moderacja",
    community: "Wolontariusze",
    methodology: "Metodyka",
    sources: "Źródła",
    note: "Open Plovdiv · dane publiczne o Plovdivie",
    dataNote: "Dane ze źródeł publicznych · przy każdym wpisie sprawdź źródło i datę.",
    rights: "Dane publiczne"
  },
  common: {
    all: "Wszystko",
    accessed: "dostęp",
    source: "Źródło",
    loading: "Ładowanie…",
    error: "Coś poszło nie tak.",
    backHome: "Powrót na stronę główną",
    noSource: "Brak publicznego źródła.",
    breadcrumb: "Ścieżka nawigacji",
    zoomIn: "Przybliż",
    zoomOut: "Oddal"
  },
  home: {
    eyebrow: "Jedno z najstarszych miast świata",
    lead:
      "Plovdiv jest nieprzerwanie zamieszkany od ponad 8000 lat. Jego dawne nazwy odzwierciedlają kolejnych władców i kultury — trackie Eumolpias, rzymskie Philippopolis i Trimontium oraz osmańskie Filibe. W 1885 roku miasto stało się centrum zjednoczenia Bułgarii, gdy Rumelia Wschodnia połączyła się z Księstwem Bułgarii.",
    ctaHistory: "Poznaj oś czasu",
    ctaMayors: "Burmistrzowie Plovdivu",
    statYearsValue: "8000+",
    statYears: "lat historii",
    statEras: "epok",
    statMayors: "burmistrzów",
    statLandmarks: "zabytków",
    featuredTitle: "Momenty z historii",
    civicTitle: "Dane obywatelskie o dzisiejszym mieście",
    civicLead:
      "Poza historią Open Plovdiv gromadzi też dane publiczne o współczesnym mieście — budżet, projekty, zgłoszenia mieszkańców i wolontariat, każde z publicznym źródłem.",
    ctaMap: "Otwórz mapę problemów",
    statsLabel: "Monitorowane dane",
    statProjects: "monitorowanych projektów",
    statReportsValue: "Na żywo",
    statReports: "moderowanych zgłoszeń",
    statCommunity: "inicjatyw wolontariackich",
    exploreTitle: "Od czego zacząć",
    cardMapEyebrow: "Mapa",
    cardMapTitle: "Mapa problemów",
    cardMapText:
      "Zobacz opublikowane zgłoszenia mieszkańców według kategorii i statusu, wraz z pobliskimi projektami publicznymi.",
    cardProjectsEyebrow: "Projekty",
    cardProjectsTitle: "Projekty publiczne",
    cardProjectsText:
      "Przeszukuj i filtruj wpisy projektów z budżetem, statusem i źródłami.",
    cardCommunityEyebrow: "Wolontariusze",
    cardCommunityTitle: "Inicjatywy obywatelskie",
    cardCommunityText:
      "Grupy i kampanie organizujące sprzątanie, opiekę nad przystankami, parkami i pracę w dzielnicach.",
    cardArchiveEyebrow: "Archiwum",
    cardArchiveTitle: "Burmistrzowie i dane historyczne",
    cardArchiveText:
      "Pełna wewnętrzna oś czasu kadencji burmistrzów, dawne zapisy finansowe i programy miejskie.",
    cardMayorsEyebrow: "Burmistrzowie",
    cardMayorsTitle: "Wszyscy burmistrzowie Plovdivu",
    cardMayorsText:
      "Szczegółowa chronologia od 1878 roku do obecnej kadencji, z wyszukiwarką, stuleciami i źródłami.",
    latestProjects: "Ostatnio zaktualizowane projekty",
    latestReports: "Ostatnio dodane zgłoszenia",
    liveReportsTitle: "Prawdziwe zgłoszenia po moderacji",
    liveReportsText:
      "Mapa pokazuje teraz wyłącznie zgłoszenia mieszkańców przesłane przez formularz i zatwierdzone przez moderatora.",
    viewAll: "Zobacz wszystko",
    noticeTitle: "Dane i źródła",
    notice:
      "Dane są aktualne na czerwiec 2026. Budżet na 2025 rok został uchwalony, a program inwestycyjny na 2026 rok jest wstępny. Każdy wpis odsyła do publicznego źródła.",
    noticeSources: "Zobacz źródła",
    noticeMethodology: "metodykę"
  },
  history: {
    eyebrow: "Oś czasu miasta",
    title: "Historia Plovdivu",
    lead:
      "Od prehistorycznych osad w okolicy przez epoki tracką, rzymską i osmańską po zjednoczenie i współczesny Płowdiw.",
    timelineTitle: "Oś czasu",
    timelineLead:
      "Kluczowe momenty w dziejach miasta, uporządkowane według epok. Każdy wpis odsyła do publicznego źródła.",
    erasTitle: "Epoki Plovdivu",
    erasNav: "Epoki",
    landmarksTitle: "Zabytki",
    landmarksLead:
      "Zabytki, które opowiadają dzieje miasta — od trackiej twierdzy po starówkę z czasów odrodzenia.",
    mayorsTitle: "Burmistrzowie Plovdivu",
    mayorsLead:
      "68 kadencji od wyzwolenia po dziś — szczegółowa chronologia z biografiami i publicznymi źródłami.",
    mayorsCta: "Zobacz wszystkich burmistrzów",
    sourceNote:
      "Dane historyczne są streszczone ze źródeł publicznych (Wikipedia i strony oficjalne). Przed zacytowaniem konkretnego faktu sprawdź źródło oryginalne.",
    statYears: "lat historii",
    statEras: "epok",
    statLandmarks: "zabytków",
    eraLabels: {
      prehistory: "Prehistoria",
      thracian: "Epoka tracka",
      roman: "Okres rzymski",
      medieval: "Średniowiecze",
      ottoman: "Okres osmański",
      revival: "Odrodzenie narodowe",
      liberation: "Wyzwolenie i zjednoczenie",
      modern: "Epoka nowoczesna"
    },
    eraBlurbs: {
      prehistory: "Osady neolityczne w szerszej okolicy Płowdiwu.",
      thracian: "Trackie Eumolpias i Philippopolis Filipa II Macedońskiego.",
      roman: "Trimontium — świetne rzymskie miasto z teatrem i stadionem.",
      medieval: "Stulecia władzy przechodzącej między Bułgarią a Bizancjum.",
      ottoman: "Pięć wieków jako Filibe — skrzyżowanie dróg Bałkanów.",
      revival: "Bułgarskie przebudzenie oświatowe i cerkiewne.",
      liberation: "Wyzwolenie, stolica Rumelii Wschodniej i zjednoczenie.",
      modern: "Miasto targów i Europejska Stolica Kultury."
    }
  },
  archive: {
    eyebrow: "Archiwum historyczne",
    title: "Burmistrzowie, budżety i programy miejskie",
    lead:
      "Wewnętrzne archiwum zarządzania Plovdivem: kadencje burmistrzów, historyczne zapisy finansowe, programy kulturalne i społeczne, z widocznymi źródłami.",
    statMayors: "kadencji burmistrzów",
    statFinance: "historycznych zapisów finansowych",
    statProgrammes: "programów i wydarzeń",
    statDocuments: "dokumentów źródłowych",
    currentMayor: "Obecny burmistrz",
    financeTitle: "Historyczne dane finansowe",
    financeLead:
      "Wartości nominalne z historycznych źródeł. Kwoty w dawnych lewach nie są bezpośrednio porównywalne ze współczesnymi lewami i są podane jako znaczniki archiwalne.",
    programmesTitle: "Co organizowała gmina",
    programmesLead:
      "Wybrane wpisy o działaniach społecznych, kulturalnych i administracyjnych, które łączą władze miasta z rzeczywistymi programami publicznymi.",
    documentsTitle: "Dokumenty źródłowe",
    documentsLead:
      "Początkowa warstwa krótkich transkrybowanych fragmentów aktów gminnych i Dziennika Państwowego. Każdy fragment wskazuje pełny dokument publiczny i powiązane wpisy.",
    transcriptLabel: "Transkrybowany fragment",
    linkedRecords: "Powiązane wpisy",
    documentTypes: {
      municipal_decision: "uchwała gminna",
      state_gazette_decree: "dekret państwowy",
      municipal_rule: "przepis gminny",
      council_minutes: "protokół",
      period_press: "prasa z epoki",
      other: "dokument"
    },
    transcriptionTypes: {
      excerpt: "fragment",
      full: "pełny tekst",
      diplomatic_excerpt: "fragment dyplomatyczny"
    },
    mayorsTitle: "Pełna chronologia burmistrzów",
    mayorsLead:
      "To wewnętrzna kopia oficjalnego archiwum gminy Plovdiv, uzupełniona o obecną kadencję z Rejestru Administracyjnego.",
    amountLabel: "Kwota",
    yearLabel: "Rok",
    sourceLabel: "Źródło",
    noAmount: "brak opublikowanej kwoty"
  },
  mayors: {
    eyebrow: "Zarządzanie miastem",
    title: "Wszyscy burmistrzowie Plovdivu",
    lead:
      "Pełna chronologia kadencji burmistrzów od pierwszego burmistrza po wyzwoleniu w 1878 roku do obecnego burmistrza w 2026 roku.",
    sourceNote:
      "Podstawą jest oficjalna strona gminy Plovdiv „Burmistrzowie Plovdivu”. Obecna kadencja została dodana z bułgarskiego Rejestru Administracyjnego, ponieważ gminna lista historyczna wciąż kończy się na kadencji 2019-2023.",
    statTerms: "kadencji burmistrzów",
    statPeople: "różnych osób",
    statYears: "objętych lat",
    statCurrent: "obecny burmistrz",
    search: "Szukaj",
    searchPlaceholder: "Nazwisko, rok lub okres",
    century: "Wiek",
    status: "Status",
    allCenturies: "Wszystkie wieki",
    allStatuses: "Wszystkie",
    currentOnly: "Tylko obecny",
    actingOnly: "Tylko pełniący obowiązki",
    reset: "Wyczyść filtry",
    count: (n: number) => `${n} ${polishPlural(n, "kadencja", "kadencje", "kadencji")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} z ${total} ${polishPlural(total, "kadencja", "kadencje", "kadencji")}`,
    empty: "Brak kadencji spełniających wybrane filtry.",
    timelineTitle: "Oś czasu kadencji",
    timelineLead:
      "Kadencje burmistrzów pogrupowane według epok politycznych. Przewijaj okresy, aby prześledzić, jak zmieniał się urząd; szczegółowa lista poniżej pozostaje filtrowalna.",
    detailsTitle: "Lista szczegółowa",
    sourcesTitle: "Sprawdzenie kompletności",
    sourcesText:
      "Lokalne archiwum zawiera wszystkie 65 kadencji z oficjalnej listy gminy oraz obecną kadencję burmistrza Kostadina Dimitrova.",
    termNumber: "Kadencja",
    years: "Lata",
    duration: "Przybliżony czas trwania",
    source: "Źródło / więcej informacji",
    currentBadge: "Obecny",
    actingBadge: "Pełniący obowiązki",
    officialArchive: "Oficjalna lista",
    currentRegistry: "Rejestr Administracyjny",
    yearsApprox: (n: number) => `${n} ${polishPlural(n, "rok", "lata", "lat")}`,
    centuryLabel: (century: number) =>
      `${romanNumeral(century)} wiek`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    openSource: "Otwórz źródło",
    profile: "Profil",
    backToAll: "Wróć do wszystkich burmistrzów",
    otherTerms: "Inne kadencje tej samej osoby",
    moreInfo: "Więcej informacji",
    biography: "Biografia",
    imageCredit: "Źródło zdjęcia",
    officialProfile: "Źródło oficjalne",
    referenceSource: "Źródło dodatkowe",
    moreInfoLink: "Więcej informacji",
    wikipediaArticle: "Artykuł w Wikipedii",
    wikipediaSearch: "Szukaj w Wikipedii",
    birthplaceLabel: "Miejsce urodzenia",
    educationLabel: "Wykształcenie",
    rolesLabel: "Inne pełnione funkcje",
    profileLinks: "Profil i linki",
    connectionsTitle: "Powiązania między burmistrzami",
    connectionsLead:
      "Którzy burmistrzowie sprawowali urząd więcej niż raz i których łączą więzy rodzinne.",
    multiTermTitle: "Burmistrzowie wielu kadencji",
    familyTitle: "Rodziny i dynastie",
    legendSame: "Ten sam burmistrz (kolejna kadencja)",
    legendFamily: "Więź rodzinna",
    legendKilled: "Zabity",
    legendCurrent: "Obecny",
    fateHeading: "Los",
    fateLabels: {
      killed: "Zabity",
      executed: "Stracony",
      assassinated: "Zamordowany",
      died_in_office: "Zmarł podczas kadencji"
    },
    portraitNote: "Historyczne portrety należą do domeny publicznej.",
    portraitAlt: (name: string) => `Portret — ${name}`,
    birthTitle: "Gdzie urodzili się burmistrzowie",
    birthLead:
      "Miejsca urodzenia udokumentowanych burmistrzów na mapie. Kliknij punkt, aby zobaczyć nazwiska.",
    birthByTown: "Miejsca urodzenia według liczby burmistrzów",
    birthStatTowns: "miast urodzenia",
    birthStatCountries: "krajów",
    birthPopupMayors: "Burmistrzowie",
    prevTerm: "Poprzednia",
    nextTerm: "Następna"
  },
  projects: {
    eyebrow: "Projekty publiczne",
    title: "Projekty",
    lead:
      "Szukaj po tytule i filtruj według kategorii, statusu i roku. Każdy projekt ma własną stronę.",
    dataNotice:
      "Nie istnieje jedna oficjalna publiczna lista projektów zakończonych w 2025 roku. Dlatego projekty są oznaczane wyłącznie zgodnie z dostępnym źródłem: rozpoczęte/oczekiwane finansowanie w 2026 roku, nowe na 2026 rok albo odłożone z kwotą 0 lew na lata 2025-2026.",
    search: "Szukaj",
    searchPlaceholder: "np. chodnik, park, przystanek",
    category: "Kategoria",
    status: "Status",
    year: "Rok",
    reset: "Wyczyść filtry",
    count: (n: number) => `${n} ${polishPlural(n, "projekt", "projekty", "projektów")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} z ${total} ${polishPlural(total, "projekt", "projekty", "projektów")}`,
    empty: "Brak projektów spełniających wybrane filtry."
  },
  community: {
    eyebrow: "Udział obywatelski",
    title: "Inicjatywy wolontariackie",
    lead:
      "Prawdziwe grupy i kampanie z Plovdivu, które organizują wolontariuszy do sprzątania, odnowy i opieki nad miejscami publicznymi.",
    dataNotice:
      "Wpisy są odnajdywane przez wyszukiwanie AI w źródłach publicznych albo dodawane przez administratora. Każda inicjatywa musi mieć widoczne linki do grupy, strony lub publicznego wpisu, aby nie została pomylona z nieudokumentowanym oficjalnym projektem gminy.",
    search: "Szukaj",
    searchPlaceholder: "np. przystanki, Maritsa, Lauta",
    category: "Kategoria",
    status: "Status",
    organizer: "Organizator",
    links: "Linki",
    sources: "Źródła",
    relatedProjects: "Powiązane projekty publiczne",
    noRelatedProjects: "Brak powiązanego projektu publicznego.",
    discovered: "Odnalezione przez",
    lastChecked: "Ostatnio sprawdzone",
    viewSource: "Źródło",
    contact: "Kontakt / grupa",
    reset: "Wyczyść filtry",
    count: (n: number) => `${n} ${polishPlural(n, "inicjatywa", "inicjatywy", "inicjatyw")}`,
    countFiltered: (visible: number, total: number) =>
      `${visible} z ${total} ${polishPlural(total, "inicjatywa", "inicjatywy", "inicjatyw")}`,
    empty: "Brak inicjatyw spełniających wybrane filtry.",
    adminCta: "Administrator: dodaj lub zweryfikuj inicjatywę",
    seeProblems: "Zobacz problemy, przy których możesz pomóc",
    donate: "Wesprzyj organizację",
    acceptsDonations: "Przyjmuje darowizny",
    donationsFilter: "Tylko przyjmujące darowizny",
    donationDisclaimer: "Open Plovdiv nie przyjmuje ani nie obsługuje darowizn. Linki „Wesprzyj” prowadzą bezpośrednio na strony samych organizacji."
  },
  project: {
    breadcrumb: "Projekty",
    keyFacts: "Najważniejsze fakty",
    budget: "Budżet",
    year: "Rok",
    funding: "Finansowanie",
    status: "Status",
    district: "Rejon",
    location: "Lokalizacja",
    notSpecified: "Nie podano",
    sources: "Źródła",
    sourcesNote:
      "Dane o projekcie pochodzą ze źródeł publicznych. Szczegóły urzędowe sprawdź w źródle oryginalnym.",
    noteLabel: "Uwaga",
    noAmount: "Kwota nieopublikowana.",
    approxLocation: "Lokalizacja przybliżona (według rejonu).",
    provisional: "Dane wstępne",
    relatedBudget: "Powiązana pozycja budżetowa",
    noRelatedBudget: "Brak powiązanej pozycji budżetowej.",
    communityInitiatives: "Inicjatywy wolontariackie",
    communityInitiativesText:
      "Grupy obywatelskie lub kampanie związane z tym obszarem albo tematem. To nie jest oficjalny status projektu.",
    noCommunityInitiatives: "Brak powiązanej inicjatywy wolontariackiej.",
    nearbyReports: "Zgłoszenia w pobliżu",
    noNearby: "Brak opublikowanych zgłoszeń w promieniu 1 km.",
    nearbyReportsText:
      "Publiczna mapa pokazuje wyłącznie moderowane zgłoszenia mieszkańców. Otwórz mapę, aby zobaczyć aktualnie opublikowane zgłoszenia w tej okolicy.",
    timeline: "Oś czasu",
    noTimeline: "Nie dodano osi czasu.",
    updated: "Zaktualizowano",
    mapLabel: "Mapa projektu"
  },
  fixMap: {
    eyebrow: "Mapa problemów",
    title: "Mapa problemów miasta",
    lead:
      "Opublikowane zgłoszenia mieszkańców bez danych osobowych. Filtruj według kategorii i statusu, sprawdzaj szczegóły i pobliskie projekty publiczne.",
    notice:
      "Mapa pokazuje wyłącznie zgłoszenia przesłane przez formularz i zatwierdzone przez moderatora. Status pokazuje, czy wpis jest zweryfikowany, wysłany, w toku czy zamknięty.",
    category: "Kategoria",
    allCategories: "Wszystkie kategorie",
    status: "Status",
    allStatuses: "Wszystkie statusy",
    radius: "Projekty w pobliżu",
    radius500: "w promieniu 500 m",
    radius1: "w promieniu 1 km",
    radius2: "w promieniu 2 km",
    visible: "Widoczne wpisy",
    selectTitle: "Wybierz zgłoszenie",
    selectHint:
      "Kliknij znacznik, aby zobaczyć szczegóły, status i pobliskie projekty.",
    emptyTitle: "Nie ma jeszcze opublikowanych zgłoszeń",
    emptyText:
      "Przesłane zgłoszenia pojawiają się tutaj po sprawdzeniu i zatwierdzeniu przez moderatora.",
    noFilterResults: "Brak zgłoszeń spełniających te filtry",
    legend: "Legenda",
    statusesTitle: "Co oznaczają statusy",
    officialTitle: "Zgłoszenia oficjalne",
    officialText:
      "W przypadku realnych problemów korzystaj z oficjalnych kanałów gminy lub administracji rejonu. Open Plovdiv przyjmuje zgłoszenia mieszkańców, które są sprawdzane przed publikacją, ale nie zastępuje zgłoszeń oficjalnych.",
    officialLink: "Gmina Plovdiv",
    statusLabel: "Status",
    nearbyProjects: "Projekty w pobliżu",
    noNearbyRadius: "Brak projektu w wybranym promieniu.",
    loadErrorTitle: "Nie udało się wczytać danych",
    loadErrorText:
      "Sprawdź, czy publiczne pliki JSON zostały wygenerowane poleceniem make data.",
    reportCta: "Zgłoś problem",
    communityBadge: "Zgłoszenie mieszkańca",
    lastUpdated: "Zaktualizowano",
    justNow: "przed chwilą",
    liveNote: "Mapa odświeża się automatycznie co 30 sekund.",
    newReports: "Nowe zgłoszenia: {count}",
    downloadCommunityData: "Pobierz dane zgłoszeń mieszkańców"
  },
  civic: {
    title: "Jak możesz pomóc",
    lead:
      "Różne problemy wymagają różnych działań. Za część odpowiada gmina; inne mogą poprawić także mieszkańcy i wolontariusze.",
    trackOfficial: "Wymaga działania urzędu",
    trackOfficialText:
      "Niebezpieczne drogi, oświetlenie, odwodnienie i naprawy infrastruktury muszą być realizowane przez gminę lub odpowiedzialną instytucję.",
    trackCivic: "Otwarte na udział obywateli",
    trackCivicText:
      "Sprzątanie śmieci, drobne działania na rzecz zieleni, mapowanie barier dostępności i dokumentowanie mogą organizować mieszkańcy i grupy.",
    trackBoth: "Wspólna odpowiedzialność",
    whatYouCanDo: "Co możesz zrobić",
    actReportOfficial: "Zgłoś to gminie",
    actJoinGroup: "Dołącz do grupy obywatelskiej",
    actAddReport: "Zaznacz problem na mapie",
    actDocument: "Pomóż udokumentować to zdjęciami",
    actFollow: "Śledź postępy",
    groupsTitle: "Grupy, które mogą pomóc",
    noGroups: "Do tej kategorii nie przypisano jeszcze żadnej grupy.",
    seeAllGroups: "Zobacz wszystkie grupy wolontariackie"
  },
  sources: {
    eyebrow: "Weryfikowalność",
    title: "Źródła danych",
    lead:
      "Każdy wpis na stronie odsyła do publicznego źródła. Poniżej znajdują się główne wykorzystywane źródła i ich zastosowanie.",
    colSource: "Źródło",
    colUsedFor: "Wykorzystywane do",
    colLimits: "Ograniczenia",
    colAccessed: "Dostęp"
  },
  methodology: {
    eyebrow: "Jak to działa",
    title: "Metodyka",
    lead:
      "AI przeszukuje źródła publiczne, wydobywa wpisy o projektach i budżetach oraz sprawdza je pod kątem schematów, adresów URL, kwot i współrzędnych przed publikacją. Źródła pozostają widoczne, bo AI wciąż może się mylić.",
    collectTitle: "Wyszukiwanie AI",
    collectText:
      "AI odnajduje i porównuje źródła publiczne — budżet i uchwały gminy Plovdiv, program inwestycyjny oraz media lokalne — a każdy wpis zawiera link do wykorzystanego źródła.",
    verifyTitle: "Weryfikacja AI",
    verifyText:
      "AI wydobywa i sprawdza pola, statusy, adresy URL, kwoty, lata, współrzędne oraz brak danych osobowych w zgłoszeniach. Następnie schematy JSON weryfikują strukturę przed budowaniem strony.",
    aiTitle: "AI",
    aiText:
      "Wyszukiwanie, streszczanie i weryfikację wykonuje AI. Gdy źródło nie podaje kwoty, statusu ani informacji o zakończeniu, strona musi pokazać to jako dane brakujące lub wstępne, zamiast je zmyślać.",
    correctTitle: "Poprawki",
    correctText:
      "Poprawka musi dodać lub zmienić publiczne źródło, zaktualizować ręcznie opracowany plik JSON oraz przejść automatyczną walidację i proces budowania."
  },
  privacy: {
    eyebrow: "Bez danych osobowych",
    title: "Prywatność",
    lead:
      "Pierwsza wersja działa bez kont użytkowników, komentarzy, głosowania i publicznego zbierania danych osobowych.",
    notCollectTitle: "Czego nie zbieramy",
    notCollectText:
      "Żadnych imion i nazwisk, adresów e-mail, numerów telefonu, kont ani dokładnych adresów prywatnych w zgłoszeniach.",
    beforeTitle: "Zgłoszenia mieszkańców",
    beforeText:
      "Zgłoszenia zbierają kategorię, krótki tekst, przybliżony punkt na mapie i opcjonalne zdjęcia. Adresy IP są używane wyłącznie jako tymczasowy skrót do ograniczania liczby zgłoszeń i nigdy nie są przechowywane jawnie."
  },
  moderation: {
    eyebrow: "Sprawdzone zgłoszenia mieszkańców",
    title: "Moderacja",
    lead:
      "Mieszkańcy mogą przesyłać zgłoszenia o problemach miasta. Każde zgłoszenie sprawdza redaktor i publikuje je tylko wtedy, gdy jest bezpieczne i w interesie publicznym.",
    notice:
      "Moderacja jest zachowawcza: publikowane są weryfikowalne problemy miasta bez danych osobowych — a nie obelgi, oskarżenia czy agitacja polityczna. Zdjęcia są publikowane dopiero po sprawdzeniu i mogą zostać ukryte."
  },
  notFound: {
    eyebrow: "Błąd 404",
    title: "Nie znaleziono strony",
    text: "Link może być nieaktualny lub błędnie wpisany. Wróć na stronę główną albo wybierz sekcję."
  },
  reportForm: {
    eyebrow: "Zgłoszenie mieszkańca",
    title: "Wyślij zgłoszenie",
    lead:
      "Opisz publiczny problem miasta i zaznacz jego miejsce na mapie. Redaktor sprawdza każde zgłoszenie, zanim pojawi się ono na mapie.",
    notice:
      "Nie podawaj danych osobowych — imion i nazwisk, numerów telefonu, adresów e-mail ani dokładnych adresów prywatnych. Zdjęcia są sprawdzane ręcznie i nie są publikowane przed zatwierdzeniem.",
    category: "Kategoria",
    titleLabel: "Krótki tytuł",
    titlePlaceholder: "np. nierówny chodnik przy przystanku",
    description: "Opis",
    descriptionPlaceholder: "Opisz problem krótko i rzeczowo.",
    photos: "Zdjęcia",
    photoHint:
      "Opcjonalnie, do 3 zdjęć, każde maksymalnie 5 MB. Metadane EXIF/GPS są usuwane, a zdjęcia konwertowane przed sprawdzeniem.",
    location: "Lokalizacja",
    locationHint: "Kliknij na mapie, aby zaznaczyć miejsce.",
    selected: "Wybrany punkt",
    noLocation: "Nie wybrano jeszcze punktu",
    confirmNoPersonal: "Potwierdzam, że to zgłoszenie nie zawiera danych osobowych.",
    confirmPublicInterest: "Potwierdzam, że sprawa dotyczy interesu publicznego.",
    submit: "Wyślij zgłoszenie",
    submitting: "Wysyłanie…",
    successTitle: "Dziękujemy!",
    successText:
      "Twoje zgłoszenie zostało przyjęte i zostanie sprawdzone przed publikacją. Numer referencyjny:",
    submitAnother: "Wyślij kolejne zgłoszenie",
    backToMap: "Wróć do mapy",
    errorGeneric: "Nie udało się wysłać zgłoszenia. Spróbuj ponownie.",
    errRateLimited: "Zbyt wiele zgłoszeń w krótkim czasie. Spróbuj później.",
    errCategory: "Wybierz prawidłową kategorię.",
    errTitle: "Tytuł musi mieć od 3 do 120 znaków.",
    errDescription: "Opis musi mieć od 10 do 1000 znaków.",
    errPersonalData: "Tekst zawiera coś, co wygląda na dane osobowe.",
    errLocation: "Wybierz punkt w granicach Plovdivu.",
    errConfirmation: "Zaznacz oba potwierdzenia.",
    errTooManyPhotos: "Prześlij najwyżej 3 zdjęcia.",
    errPhotoLarge: "Każde zdjęcie może mieć najwyżej 5 MB.",
    errPhotoType: "Dozwolone są tylko zdjęcia JPEG, PNG lub WebP.",
    errPhotoInvalid: "Nie udało się przetworzyć zdjęcia."
  },
  admin: {
    title: "Moderacja zgłoszeń",
    lead: "Sprawdzaj zgłoszenia mieszkańców przed publikacją. Dostęp jest chroniony.",
    tokenLabel: "Token administratora",
    tokenPlaceholder: "Wpisz token",
    signIn: "Zaloguj się",
    signOut: "Wyloguj się",
    authError: "Nieprawidłowy token.",
    refresh: "Odśwież",
    pendingTitle: "Oczekujące na sprawdzenie",
    noPending: "Brak oczekujących zgłoszeń.",
    publicStatus: "Status publiczny",
    rejectReason: "Powód odrzucenia (opcjonalnie)",
    approve: "Zatwierdź i opublikuj",
    reject: "Odrzuć",
    publishedTitle: "Opublikowane zgłoszenia",
    noPublished: "Brak opublikowanych zgłoszeń mieszkańców.",
    saveStatus: "Zapisz status",
    editDetails: "Szczegóły zgłoszenia",
    kind: "Typ wpisu",
    kindFix: "Zgłoszenie problemu",
    kindHistory: "Wkład historyczny",
    saveDetails: "Zapisz szczegóły",
    titleBg: "Tytuł (BG)",
    titleEn: "Tytuł (EN, opcjonalnie)",
    descriptionBg: "Opis (BG)",
    descriptionEn: "Opis (EN, opcjonalnie)",
    category: "Kategoria",
    latitude: "Szerokość geograficzna",
    longitude: "Długość geograficzna",
    addressBg: "Adres/punkt orientacyjny (BG, opcjonalnie)",
    addressEn: "Adres/punkt orientacyjny (EN, opcjonalnie)",
    photos: "Zdjęcia",
    hidePhoto: "Ukryj zdjęcie",
    hiddenPhoto: "Ukryte zdjęcie",
    moderationWarning:
      "Publikuj zdjęcia tylko wtedy, gdy nie zawierają twarzy, dzieci, tablic rejestracyjnych, dokumentów, prywatnych wnętrz ani informacji osobowych.",
    submitted: "Przesłano",
    loading: "Ładowanie…",
    actionError: "Działanie nie powiodło się."
  },
  adminCommunity: {
    title: "Inicjatywy wolontariackie",
    lead:
      "Dodawaj i aktualizuj prawdziwe grupy obywatelskie oraz kampanie wolontariackie z publicznymi linkami.",
    tokenLabel: "Token administratora",
    tokenPlaceholder: "Wpisz token",
    signIn: "Zaloguj się",
    signOut: "Wyloguj się",
    authError: "Nieprawidłowy token.",
    refresh: "Odśwież",
    discoveryTitle: "Wyszukiwanie AI/online",
    discoveryLead:
      "Przeszukuj publiczne strony i wpisy. Wyniki jedynie sugerują źródła; administrator decyduje, co zapisać.",
    queryLabel: "Szukaj",
    queryPlaceholder: "np. wolontariusze Plovdiv sprzątanie przystanków",
    find: "Znajdź online",
    sourceUrl: "Adres URL źródła",
    inspectUrl: "Sprawdź URL",
    noCandidates: "Nie znaleziono wyników.",
    useCandidate: "Użyj jako źródła",
    formTitle: "Dodaj lub zaktualizuj inicjatywę",
    id: "ID (opcjonalnie)",
    titleBg: "Tytuł (BG)",
    titleEn: "Tytuł (EN)",
    summaryBg: "Streszczenie (BG)",
    summaryEn: "Streszczenie (EN, opcjonalnie)",
    category: "Kategoria",
    status: "Status",
    organizerBg: "Organizator (BG)",
    organizerEn: "Organizator (EN, opcjonalnie)",
    organizerType: "Typ organizatora",
    website: "Strona internetowa",
    facebook: "Facebook",
    donationUrl: "Link do darowizn (opcjonalnie)",
    callToActionBg: "Wezwanie do działania (BG, opcjonalnie)",
    callToActionEn: "Wezwanie do działania (EN, opcjonalnie)",
    addressBg: "Adres/obszar (BG)",
    addressEn: "Adres/obszar (EN, opcjonalnie)",
    latitude: "Szerokość geograficzna",
    longitude: "Długość geograficzna",
    relatedProjects: "ID powiązanych projektów (rozdzielone przecinkami)",
    tags: "Tagi (rozdzielone przecinkami)",
    sourceTitle: "Tytuł źródła",
    sourceUrlLabel: "Link do źródła",
    save: "Zapisz inicjatywę",
    saved: "Inicjatywa zapisana.",
    existingTitle: "Zapisane inicjatywy",
    noExisting: "Brak zapisanych inicjatyw.",
    edit: "Edytuj",
    loading: "Ładowanie…",
    actionError: "Działanie nie powiodło się."
  }
};

// This tree consists entirely of interface labels. Unlike arbitrary data
// objects, keys such as `id` are labels here and also need translation.
function translateZhUi<T>(value: T): T {
  if (typeof value === "string") return zhText(value) as T;
  if (Array.isArray(value)) return value.map((item) => translateZhUi(item)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, child]) => [key, translateZhUi(child)])
    ) as T;
  }
  return value;
}

const zh: typeof bg = {
  ...translateZhUi(en),
  mayors: {
    ...translateZhUi(en.mayors),
    count: (n: number) => `${n}任`,
    countFiltered: (visible: number, total: number) => `${visible} / ${total}任`,
    yearsApprox: (n: number) => `约${n}年`,
    centuryLabel: (century: number) => `${century}世纪`,
    centuryRange: (start: number, end: number) => `${start}–${end}`,
    portraitAlt: (name: string) => `${name}的肖像`
  },
  projects: {
    ...translateZhUi(en.projects),
    count: (n: number) => `${n}个项目`,
    countFiltered: (visible: number, total: number) => `${visible} / ${total}个项目`
  },
  community: {
    ...translateZhUi(en.community),
    count: (n: number) => `${n}项活动`,
    countFiltered: (visible: number, total: number) => `${visible} / ${total}项活动`
  }
};

export const ui = { bg, en, de, fr, it, tr, es, el, ja, zh, tl, uk, ru, pl, pt } as const;

export type CategoryKey =
  | "roads"
  | "pavement"
  | "street_lighting"
  | "parks"
  | "waste"
  | "public_transport"
  | "accessibility"
  | "drainage"
  | "culture"
  | "education"
  | "environment"
  | "social"
  | "sport"
  | "civic"
  | "other";

const categoryLabelsBase: Record<Exclude<Lang, "zh">, Record<string, string>> = {
  bg: {
    roads: "Улици",
    pavement: "Тротоари",
    street_lighting: "Осветление",
    parks: "Паркове",
    waste: "Чистота",
    public_transport: "Транспорт",
    accessibility: "Достъпност",
    drainage: "Отводняване",
    culture: "Култура",
    education: "Образование",
    civic: "Граждански инициативи",
    environment: "Околна среда",
    social: "Социални дейности",
    sport: "Спорт",
    historic_photo: "Историческа снимка",
    oral_memory: "Устен спомен",
    source_tip: "Източник/архивна следа",
    history_correction: "Историческа корекция",
    other: "Друго"
  },
  en: {
    roads: "Roads",
    pavement: "Pavements",
    street_lighting: "Lighting",
    parks: "Parks",
    waste: "Waste",
    public_transport: "Transport",
    accessibility: "Accessibility",
    drainage: "Drainage",
    culture: "Culture",
    education: "Education",
    civic: "Civic initiatives",
    environment: "Environment",
    social: "Social",
    sport: "Sport",
    historic_photo: "Historical photo",
    oral_memory: "Oral memory",
    source_tip: "Source/archive lead",
    history_correction: "History correction",
    other: "Other"
  },
  de: {
    roads: "Straßen",
    pavement: "Gehwege",
    street_lighting: "Beleuchtung",
    parks: "Parks",
    waste: "Abfall",
    public_transport: "Verkehr",
    accessibility: "Barrierefreiheit",
    drainage: "Entwässerung",
    culture: "Kultur",
    education: "Bildung",
    civic: "Bürgerinitiativen",
    environment: "Umwelt",
    social: "Soziales",
    sport: "Sport",
    historic_photo: "Historisches Foto",
    oral_memory: "Mündliche Erinnerung",
    source_tip: "Quelle/Archivhinweis",
    history_correction: "Historische Korrektur",
    other: "Sonstiges"
  },
  fr: {
    roads: "Voirie",
    pavement: "Trottoirs",
    street_lighting: "Éclairage",
    parks: "Parcs",
    waste: "Propreté",
    public_transport: "Transports",
    accessibility: "Accessibilité",
    drainage: "Drainage",
    culture: "Culture",
    education: "Éducation",
    civic: "Initiatives citoyennes",
    environment: "Environnement",
    social: "Action sociale",
    sport: "Sport",
    historic_photo: "Photo historique",
    oral_memory: "Témoignage oral",
    source_tip: "Source/piste d'archives",
    history_correction: "Correction historique",
    other: "Autre"
  },
  it: {
    roads: "Strade",
    pavement: "Marciapiedi",
    street_lighting: "Illuminazione",
    parks: "Parchi",
    waste: "Pulizia",
    public_transport: "Trasporti",
    accessibility: "Accessibilità",
    drainage: "Drenaggio",
    culture: "Cultura",
    education: "Istruzione",
    civic: "Iniziative civiche",
    environment: "Ambiente",
    social: "Azione sociale",
    sport: "Sport",
    historic_photo: "Foto storica",
    oral_memory: "Testimonianza orale",
    source_tip: "Fonte/traccia d'archivio",
    history_correction: "Correzione storica",
    other: "Altro"
  },
  tr: {
    roads: "Yollar",
    pavement: "Kaldırımlar",
    street_lighting: "Aydınlatma",
    parks: "Parklar",
    waste: "Temizlik",
    public_transport: "Ulaşım",
    accessibility: "Erişilebilirlik",
    drainage: "Drenaj",
    culture: "Kültür",
    education: "Eğitim",
    civic: "Yurttaş girişimleri",
    environment: "Çevre",
    social: "Sosyal hizmet",
    sport: "Spor",
    historic_photo: "Tarihsel fotoğraf",
    oral_memory: "Sözlü anı",
    source_tip: "Kaynak/arşiv ipucu",
    history_correction: "Tarihsel düzeltme",
    other: "Diğer"
  },
  es: {
    roads: "Calles",
    pavement: "Aceras",
    street_lighting: "Iluminación",
    parks: "Parques",
    waste: "Limpieza",
    public_transport: "Transporte",
    accessibility: "Accesibilidad",
    drainage: "Drenaje",
    culture: "Cultura",
    education: "Educación",
    civic: "Iniciativas ciudadanas",
    environment: "Medio ambiente",
    social: "Acción social",
    sport: "Deporte",
    historic_photo: "Foto histórica",
    oral_memory: "Memoria oral",
    source_tip: "Fuente/pista de archivo",
    history_correction: "Corrección histórica",
    other: "Otro"
  },
  el: {
    roads: "Δρόμοι",
    pavement: "Πεζοδρόμια",
    street_lighting: "Φωτισμός",
    parks: "Πάρκα",
    waste: "Καθαριότητα",
    public_transport: "Μεταφορές",
    accessibility: "Προσβασιμότητα",
    drainage: "Αποστράγγιση",
    culture: "Πολιτισμός",
    education: "Εκπαίδευση",
    civic: "Πρωτοβουλίες πολιτών",
    environment: "Περιβάλλον",
    social: "Κοινωνική δράση",
    sport: "Αθλητισμός",
    historic_photo: "Ιστορική φωτογραφία",
    oral_memory: "Προφορική μνήμη",
    source_tip: "Πηγή/ίχνος αρχείου",
    history_correction: "Ιστορική διόρθωση",
    other: "Άλλο"
  },
  ja: {
    roads: "道路",
    pavement: "歩道",
    street_lighting: "街灯",
    parks: "公園",
    waste: "ごみ・清掃",
    public_transport: "公共交通",
    accessibility: "アクセシビリティ",
    drainage: "排水",
    culture: "文化",
    education: "教育",
    civic: "市民の取り組み",
    environment: "環境",
    social: "社会活動",
    sport: "スポーツ",
    historic_photo: "歴史写真",
    oral_memory: "聞き書きの記憶",
    source_tip: "資料・アーカイブ情報",
    history_correction: "歴史情報の訂正",
    other: "その他"
  },
  tl: {
    roads: "Mga Kalsada",
    pavement: "Mga Bangketa",
    street_lighting: "Ilaw sa Kalsada",
    parks: "Mga Parke",
    waste: "Basura",
    public_transport: "Transportasyon",
    accessibility: "Akses",
    drainage: "Drenahe",
    culture: "Kultura",
    education: "Edukasyon",
    civic: "Sibikong Inisyatiba",
    environment: "Kapaligiran",
    social: "Panlipunan",
    sport: "Isports",
    historic_photo: "Makasaysayang Larawan",
    oral_memory: "Salaysay na Alaala",
    source_tip: "Pinagmulan/Bakas sa Arkibo",
    history_correction: "Pagwawasto sa Kasaysayan",
    other: "Iba Pa"
  },
  uk: {
    roads: "Дороги",
    pavement: "Тротуари",
    street_lighting: "Освітлення",
    parks: "Парки",
    waste: "Сміття",
    public_transport: "Транспорт",
    accessibility: "Доступність",
    drainage: "Водовідведення",
    culture: "Культура",
    education: "Освіта",
    civic: "Громадські ініціативи",
    environment: "Довкілля",
    social: "Соціальна сфера",
    sport: "Спорт",
    historic_photo: "Історичне фото",
    oral_memory: "Усний спогад",
    source_tip: "Джерело/архівний слід",
    history_correction: "Історичне виправлення",
    other: "Інше"
  },
  ru: {
    roads: "Дороги",
    pavement: "Тротуары",
    street_lighting: "Освещение",
    parks: "Парки",
    waste: "Мусор",
    public_transport: "Транспорт",
    accessibility: "Доступность",
    drainage: "Водоотведение",
    culture: "Культура",
    education: "Образование",
    civic: "Гражданские инициативы",
    environment: "Окружающая среда",
    social: "Социальная сфера",
    sport: "Спорт",
    historic_photo: "Историческое фото",
    oral_memory: "Устное воспоминание",
    source_tip: "Источник/архивный след",
    history_correction: "Историческое исправление",
    other: "Другое"
  },
  pl: {
    roads: "Drogi",
    pavement: "Chodniki",
    street_lighting: "Oświetlenie",
    parks: "Parki",
    waste: "Odpady",
    public_transport: "Transport",
    accessibility: "Dostępność",
    drainage: "Odwodnienie",
    culture: "Kultura",
    education: "Edukacja",
    civic: "Inicjatywy obywatelskie",
    environment: "Środowisko",
    social: "Sprawy społeczne",
    sport: "Sport",
    historic_photo: "Zdjęcie historyczne",
    oral_memory: "Wspomnienie ustne",
    source_tip: "Źródło/trop archiwalny",
    history_correction: "Korekta historyczna",
    other: "Inne"
  }
, pt: {
    roads: "Estradas",
    pavement: "Pavimentos",
    street_lighting: "Iluminação",
    parks: "Parques",
    waste: "Resíduos",
    public_transport: "Transporte",
    accessibility: "Acessibilidade",
    drainage: "Drenagem",
    culture: "Cultura",
    education: "Educação",
    civic: "Iniciativas cívicas",
    environment: "Ambiente",
    social: "Sociais",
    sport: "Desporto",
    historic_photo: "Foto histórica",
    oral_memory: "Memória oral",
    source_tip: "Fonte ou pista de arquivo",
    history_correction: "Correção histórica",
    other: "Outro"
  }};

// Accent colour per category, used for map pins and category dots.
export const categoryColors: Record<string, string> = {
  roads: "#2e5e8b",
  pavement: "#875510",
  street_lighting: "#9a580b",
  parks: "#1e6a62",
  waste: "#4f6f3d",
  public_transport: "#4d477a",
  accessibility: "#126d78",
  drainage: "#2e5e8b",
  culture: "#6a3f72",
  education: "#8e3043",
  civic: "#a95524",
  environment: "#1e6a62",
  social: "#6a3f72",
  sport: "#205f7d",
  historic_photo: "#875510",
  oral_memory: "#6a3f72",
  source_tip: "#1e6a62",
  history_correction: "#8e3043",
  other: "#586a6e"
};
export const categoryLabels: Record<Lang, Record<string, string>> = {
  ...categoryLabelsBase, zh: translateZhUi(categoryLabelsBase.en)
};

// Civic-action track per problem category: whether a problem typically needs
// official (municipal) action, is open to civic participation, or both.
export const categoryActionTrack: Record<string, "municipal" | "civic" | "both"> = {
  roads: "municipal",
  pavement: "municipal",
  street_lighting: "municipal",
  drainage: "municipal",
  education: "municipal",
  public_transport: "both",
  accessibility: "both",
  parks: "both",
  waste: "both",
  culture: "both",
  other: "civic"
};

// Which community-initiative categories are relevant to each problem category,
// used to surface volunteer groups that can help with a given issue.
export const categoryHelpGroups: Record<string, string[]> = {
  roads: ["civic"],
  pavement: ["civic"],
  street_lighting: ["civic"],
  drainage: ["civic", "environment"],
  public_transport: ["public_transport", "civic"],
  accessibility: ["civic", "social"],
  parks: ["parks", "environment", "civic"],
  waste: ["waste", "environment", "civic"],
  culture: ["civic", "social"],
  other: ["civic", "environment", "social", "other"]
};

const projectStatusLabelsBase: Record<Exclude<Lang, "zh">, Record<string, string>> = {
  bg: {
    planned: "Планиран",
    funded: "Финансиран",
    contracted: "Договорен",
    in_progress: "В процес",
    completed: "Завършен",
    delayed: "Забавен",
    postponed: "Отложен",
    unknown: "Неизвестен"
  },
  en: {
    planned: "Planned",
    funded: "Funded",
    contracted: "Contracted",
    in_progress: "In progress",
    completed: "Completed",
    delayed: "Delayed",
    postponed: "Postponed",
    unknown: "Unknown"
  },
  de: {
    planned: "Geplant",
    funded: "Finanziert",
    contracted: "Beauftragt",
    in_progress: "In Bearbeitung",
    completed: "Abgeschlossen",
    delayed: "Verzögert",
    postponed: "Verschoben",
    unknown: "Unbekannt"
  },
  fr: {
    planned: "Planifié",
    funded: "Financé",
    contracted: "Sous contrat",
    in_progress: "En cours",
    completed: "Achevé",
    delayed: "Retardé",
    postponed: "Reporté",
    unknown: "Inconnu"
  },
  it: {
    planned: "Pianificato",
    funded: "Finanziato",
    contracted: "Appaltato",
    in_progress: "In corso",
    completed: "Completato",
    delayed: "In ritardo",
    postponed: "Rinviato",
    unknown: "Sconosciuto"
  },
  tr: {
    planned: "Planlandı",
    funded: "Finanse edildi",
    contracted: "Sözleşmeye bağlandı",
    in_progress: "Sürüyor",
    completed: "Tamamlandı",
    delayed: "Gecikti",
    postponed: "Ertelendi",
    unknown: "Bilinmiyor"
  },
  es: {
    planned: "Planificado",
    funded: "Financiado",
    contracted: "Contratado",
    in_progress: "En curso",
    completed: "Completado",
    delayed: "Retrasado",
    postponed: "Aplazado",
    unknown: "Desconocido"
  },
  el: {
    planned: "Σχεδιασμένο",
    funded: "Χρηματοδοτημένο",
    contracted: "Με σύμβαση",
    in_progress: "Σε εξέλιξη",
    completed: "Ολοκληρωμένο",
    delayed: "Καθυστερημένο",
    postponed: "Αναβλήθηκε",
    unknown: "Άγνωστο"
  },
  ja: {
    planned: "計画中",
    funded: "資金確保済み",
    contracted: "契約済み",
    in_progress: "進行中",
    completed: "完了",
    delayed: "遅延",
    postponed: "延期",
    unknown: "不明"
  },
  tl: {
    planned: "Nakaplano",
    funded: "May Pondo",
    contracted: "May Kontrata",
    in_progress: "Isinasagawa",
    completed: "Natapos",
    delayed: "Naantala",
    postponed: "Ipinagpaliban",
    unknown: "Hindi Alam"
  },
  uk: {
    planned: "Заплановано",
    funded: "Профінансовано",
    contracted: "Укладено договір",
    in_progress: "У процесі",
    completed: "Завершено",
    delayed: "Затримано",
    postponed: "Відкладено",
    unknown: "Невідомо"
  },
  ru: {
    planned: "Запланировано",
    funded: "Профинансировано",
    contracted: "Заключён договор",
    in_progress: "В процессе",
    completed: "Завершено",
    delayed: "Задержано",
    postponed: "Отложено",
    unknown: "Неизвестно"
  },
  pl: {
    planned: "Planowany",
    funded: "Sfinansowany",
    contracted: "Zakontraktowany",
    in_progress: "W trakcie",
    completed: "Zakończony",
    delayed: "Opóźniony",
    postponed: "Odłożony",
    unknown: "Nieznany"
  }
, pt: {
    planned: "Planeado",
    funded: "Financiado",
    contracted: "Contratado",
    in_progress: "Em curso",
    completed: "Concluído",
    delayed: "Atrasado",
    postponed: "Adiado",
    unknown: "Desconhecido"
  }};

const communityStatusLabelsBase: Record<Exclude<Lang, "zh">, Record<string, string>> = {
  bg: {
    active: "Активна",
    recurring: "Повтаряща се",
    completed: "Завършена",
    planned: "Планирана",
    unknown: "Неясен статус"
  },
  en: {
    active: "Active",
    recurring: "Recurring",
    completed: "Completed",
    planned: "Planned",
    unknown: "Unknown status"
  },
  de: {
    active: "Aktiv",
    recurring: "Wiederkehrend",
    completed: "Abgeschlossen",
    planned: "Geplant",
    unknown: "Unbekannter Status"
  },
  fr: {
    active: "Active",
    recurring: "Récurrente",
    completed: "Achevée",
    planned: "Planifiée",
    unknown: "Statut inconnu"
  },
  it: {
    active: "Attiva",
    recurring: "Ricorrente",
    completed: "Completata",
    planned: "Pianificata",
    unknown: "Stato sconosciuto"
  },
  tr: {
    active: "Etkin",
    recurring: "Yinelenen",
    completed: "Tamamlandı",
    planned: "Planlandı",
    unknown: "Bilinmeyen durum"
  },
  es: {
    active: "Activa",
    recurring: "Recurrente",
    completed: "Completada",
    planned: "Planificada",
    unknown: "Estado desconocido"
  },
  el: {
    active: "Ενεργή",
    recurring: "Επαναλαμβανόμενη",
    completed: "Ολοκληρωμένη",
    planned: "Σχεδιασμένη",
    unknown: "Άγνωστη κατάσταση"
  },
  ja: {
    active: "活動中",
    recurring: "定期開催",
    completed: "完了",
    planned: "計画中",
    unknown: "状態不明"
  },
  tl: {
    active: "Aktibo",
    recurring: "Paulit-ulit",
    completed: "Natapos",
    planned: "Nakaplano",
    unknown: "Hindi Alam ang Katayuan"
  },
  uk: {
    active: "Активна",
    recurring: "Регулярна",
    completed: "Завершена",
    planned: "Заплановано",
    unknown: "Невідомий статус"
  },
  ru: {
    active: "Активна",
    recurring: "Регулярная",
    completed: "Завершена",
    planned: "Запланирована",
    unknown: "Неизвестный статус"
  },
  pl: {
    active: "Aktywna",
    recurring: "Cykliczna",
    completed: "Zakończona",
    planned: "Planowana",
    unknown: "Status nieznany"
  }
, pt: {
    active: "Ativo",
    recurring: "Recorrente",
    completed: "Concluído",
    planned: "Planeado",
    unknown: "Estado desconhecido"
  }};

const fixStatusLabelsBase: Record<Exclude<Lang, "zh">, Record<string, string>> = {
  bg: {
    unverified: "Непроверен",
    verified: "Проверен",
    sent_to_municipality: "Изпратен",
    in_progress: "В процес",
    fixed: "Поправен",
    closed: "Затворен"
  },
  en: {
    unverified: "Unverified",
    verified: "Verified",
    sent_to_municipality: "Sent",
    in_progress: "In progress",
    fixed: "Fixed",
    closed: "Closed"
  },
  de: {
    unverified: "Ungeprüft",
    verified: "Geprüft",
    sent_to_municipality: "Gesendet",
    in_progress: "In Bearbeitung",
    fixed: "Behoben",
    closed: "Geschlossen"
  },
  fr: {
    unverified: "Non vérifié",
    verified: "Vérifié",
    sent_to_municipality: "Envoyé",
    in_progress: "En cours",
    fixed: "Résolu",
    closed: "Clôturé"
  },
  it: {
    unverified: "Non verificato",
    verified: "Verificato",
    sent_to_municipality: "Inviato",
    in_progress: "In corso",
    fixed: "Risolto",
    closed: "Chiuso"
  },
  tr: {
    unverified: "Doğrulanmadı",
    verified: "Doğrulandı",
    sent_to_municipality: "Gönderildi",
    in_progress: "Sürüyor",
    fixed: "Giderildi",
    closed: "Kapatıldı"
  },
  es: {
    unverified: "Sin verificar",
    verified: "Verificado",
    sent_to_municipality: "Enviado",
    in_progress: "En curso",
    fixed: "Resuelto",
    closed: "Cerrado"
  },
  el: {
    unverified: "Μη επαληθευμένο",
    verified: "Επαληθευμένο",
    sent_to_municipality: "Απεσταλμένο",
    in_progress: "Σε εξέλιξη",
    fixed: "Επιλύθηκε",
    closed: "Κλειστό"
  },
  ja: {
    unverified: "未確認",
    verified: "確認済み",
    sent_to_municipality: "送付済み",
    in_progress: "対応中",
    fixed: "修繕済み",
    closed: "終了"
  },
  tl: {
    unverified: "Hindi Pa Nasusuri",
    verified: "Nasuri Na",
    sent_to_municipality: "Naipadala Na",
    in_progress: "Isinasagawa",
    fixed: "Naayos Na",
    closed: "Sarado"
  },
  uk: {
    unverified: "Не перевірено",
    verified: "Перевірено",
    sent_to_municipality: "Надіслано",
    in_progress: "У процесі",
    fixed: "Виправлено",
    closed: "Закрито"
  },
  ru: {
    unverified: "Не проверено",
    verified: "Проверено",
    sent_to_municipality: "Отправлено",
    in_progress: "В процессе",
    fixed: "Исправлено",
    closed: "Закрыто"
  },
  pl: {
    unverified: "Niezweryfikowane",
    verified: "Zweryfikowane",
    sent_to_municipality: "Wysłane",
    in_progress: "W trakcie",
    fixed: "Naprawione",
    closed: "Zamknięte"
  }
, pt: {
    unverified: "Não verificado",
    verified: "Verificado",
    sent_to_municipality: "Enviado",
    in_progress: "Em curso",
    fixed: "Corrigido",
    closed: "Fechado"
  }};

const fixStatusDescriptionsBase: Record<Exclude<Lang, "zh">, Record<string, string>> = {
  bg: {
    unverified: "Сигналът е публикуван, но още не е независимо проверен.",
    verified: "Проверен е от редактор или публичен източник.",
    sent_to_municipality: "Маркиран е като изпратен към институция.",
    in_progress: "Има отбелязан текущ ремонт или проверка.",
    fixed: "Маркиран е като поправен.",
    closed: "Затворен е без активен следващ етап."
  },
  en: {
    unverified: "The report is published but not yet independently verified.",
    verified: "Verified by an editor or a public source.",
    sent_to_municipality: "Marked as sent to an institution.",
    in_progress: "An ongoing repair or check is noted.",
    fixed: "Marked as fixed.",
    closed: "Closed with no active next step."
  },
  de: {
    unverified: "Die Meldung ist veröffentlicht, aber noch nicht unabhängig geprüft.",
    verified: "Von einem Redakteur oder einer öffentlichen Quelle geprüft.",
    sent_to_municipality: "Als an eine Institution gesendet markiert.",
    in_progress: "Eine laufende Reparatur oder Prüfung ist vermerkt.",
    fixed: "Als behoben markiert.",
    closed: "Ohne aktiven nächsten Schritt geschlossen."
  },
  fr: {
    unverified: "Le signalement est publié mais pas encore vérifié de manière indépendante.",
    verified: "Vérifié par un éditeur ou une source publique.",
    sent_to_municipality: "Marqué comme envoyé à une institution.",
    in_progress: "Une réparation ou une vérification en cours est notée.",
    fixed: "Marqué comme résolu.",
    closed: "Clôturé sans étape suivante active."
  },
  it: {
    unverified: "La segnalazione è pubblicata ma non ancora verificata in modo indipendente.",
    verified: "Verificata da un redattore o da una fonte pubblica.",
    sent_to_municipality: "Contrassegnata come inviata a un'istituzione.",
    in_progress: "È annotata una riparazione o una verifica in corso.",
    fixed: "Contrassegnata come risolta.",
    closed: "Chiusa senza un passo successivo attivo."
  },
  tr: {
    unverified: "Bildirim yayımlandı ancak henüz bağımsız olarak doğrulanmadı.",
    verified: "Bir editör veya kamuya açık bir kaynak tarafından doğrulandı.",
    sent_to_municipality: "Bir kuruma gönderilmiş olarak işaretlendi.",
    in_progress: "Sürmekte olan bir onarım veya kontrol kaydedildi.",
    fixed: "Giderilmiş olarak işaretlendi.",
    closed: "Etkin bir sonraki adım olmadan kapatıldı."
  },
  es: {
    unverified: "El aviso está publicado pero aún no se ha verificado de forma independiente.",
    verified: "Verificado por un editor o una fuente pública.",
    sent_to_municipality: "Marcado como enviado a una institución.",
    in_progress: "Se ha anotado una reparación o comprobación en curso.",
    fixed: "Marcado como resuelto.",
    closed: "Cerrado sin un paso siguiente activo."
  },
  el: {
    unverified: "Η αναφορά είναι δημοσιευμένη αλλά δεν έχει ακόμη επαληθευτεί ανεξάρτητα.",
    verified: "Επαληθεύτηκε από επιμελητή ή δημόσια πηγή.",
    sent_to_municipality: "Σημειώθηκε ως απεσταλμένη σε φορέα.",
    in_progress: "Σημειώθηκε επισκευή ή έλεγχος σε εξέλιξη.",
    fixed: "Σημειώθηκε ως επιλυμένη.",
    closed: "Έκλεισε χωρίς ενεργό επόμενο βήμα."
  },
  ja: {
    unverified: "この通報は公開されていますが、まだ独立した確認はされていません。",
    verified: "編集者または公開情報源により確認済みです。",
    sent_to_municipality: "関係機関へ送付済みとして記録されています。",
    in_progress: "修繕または確認作業が進行中です。",
    fixed: "修繕済みとして記録されています。",
    closed: "次の対応予定なしで終了しています。"
  },
  tl: {
    unverified: "Nailathala na ang ulat ngunit hindi pa ito independiyenteng nasusuri.",
    verified: "Nasuri na ng isang editor o pampublikong pinagmulan.",
    sent_to_municipality: "Minarkahang naipadala na sa isang institusyon.",
    in_progress: "May tinatalang kasalukuyang pagkumpuni o pagsusuri.",
    fixed: "Minarkahang naayos na.",
    closed: "Sarado na, walang aktibong susunod na hakbang."
  },
  uk: {
    unverified: "Звернення опубліковано, але ще не перевірено незалежно.",
    verified: "Перевірено редактором або публічним джерелом.",
    sent_to_municipality: "Позначено як надіслане до установи.",
    in_progress: "Зафіксовано поточний ремонт або перевірку.",
    fixed: "Позначено як виправлене.",
    closed: "Закрито без активного наступного кроку."
  },
  ru: {
    unverified: "Обращение опубликовано, но ещё не проверено независимо.",
    verified: "Проверено редактором или публичным источником.",
    sent_to_municipality: "Отмечено как отправленное в учреждение.",
    in_progress: "Зафиксирован текущий ремонт или проверка.",
    fixed: "Отмечено как исправленное.",
    closed: "Закрыто без активного следующего шага."
  },
  pl: {
    unverified: "Zgłoszenie jest opublikowane, ale nie zostało jeszcze niezależnie zweryfikowane.",
    verified: "Zweryfikowane przez redaktora lub publiczne źródło.",
    sent_to_municipality: "Oznaczone jako wysłane do instytucji.",
    in_progress: "Odnotowano trwającą naprawę lub kontrolę.",
    fixed: "Oznaczone jako naprawione.",
    closed: "Zamknięte bez aktywnego kolejnego kroku."
  }
, pt: {
    unverified: "O relatório foi publicado, mas ainda não foi verificado de forma independente.",
    verified: "Verificado por um editor ou fonte pública.",
    sent_to_municipality: "Marcado como enviado para uma instituição.",
    in_progress: "Está assinalada uma reparação ou verificação em curso.",
    fixed: "Assinalado como resolvido.",
    closed: "Encerrado sem próxima etapa ativa."
  }};

export const districtLabels: Record<string, string> = {
  Централен: "Tsentralen",
  Северен: "Severen",
  Южен: "Yuzhen",
  Тракия: "Trakiya",
  Западен: "Zapaden",
  Източен: "Iztochen",
  "Стар град": "Old Town"
};
export const fixStatusDescriptions: Record<Lang, Record<string, string>> = {
  ...fixStatusDescriptionsBase, zh: translateZhUi(fixStatusDescriptionsBase.en)
};
export const fixStatusLabels: Record<Lang, Record<string, string>> = {
  ...fixStatusLabelsBase, zh: translateZhUi(fixStatusLabelsBase.en)
};
export const communityStatusLabels: Record<Lang, Record<string, string>> = {
  ...communityStatusLabelsBase, zh: translateZhUi(communityStatusLabelsBase.en)
};
export const projectStatusLabels: Record<Lang, Record<string, string>> = {
  ...projectStatusLabelsBase, zh: translateZhUi(projectStatusLabelsBase.en)
};

const fundingSourceLabelsBase: Record<Exclude<Lang, "zh">, Record<string, string>> = {
  bg: {
    municipal_budget: "Общински бюджет",
    municipal_capital: "Капиталова програма (общинска)",
    state_subsidy: "Целева държавна субсидия",
    eu_program: "Европейска програма"
  },
  en: {
    municipal_budget: "Municipal budget",
    municipal_capital: "Municipal capital programme",
    state_subsidy: "State targeted subsidy",
    eu_program: "EU programme"
  },
  de: {
    municipal_budget: "Gemeindehaushalt",
    municipal_capital: "Investitionsprogramm (kommunal)",
    state_subsidy: "Zweckgebundene staatliche Zuweisung",
    eu_program: "EU-Programm"
  },
  fr: {
    municipal_budget: "Budget municipal",
    municipal_capital: "Programme d'investissement municipal",
    state_subsidy: "Subvention ciblée de l'État",
    eu_program: "Programme de l'UE"
  },
  it: {
    municipal_budget: "Bilancio comunale",
    municipal_capital: "Programma d'investimenti comunale",
    state_subsidy: "Sovvenzione mirata dello Stato",
    eu_program: "Programma dell'UE"
  },
  tr: {
    municipal_budget: "Belediye bütçesi",
    municipal_capital: "Belediye yatırım programı",
    state_subsidy: "Devletin amaca yönelik desteği",
    eu_program: "AB programı"
  },
  es: {
    municipal_budget: "Presupuesto municipal",
    municipal_capital: "Programa de inversiones municipal",
    state_subsidy: "Subvención específica del Estado",
    eu_program: "Programa de la UE"
  },
  el: {
    municipal_budget: "Δημοτικός προϋπολογισμός",
    municipal_capital: "Δημοτικό πρόγραμμα επενδύσεων",
    state_subsidy: "Στοχευμένη κρατική επιχορήγηση",
    eu_program: "Πρόγραμμα της ΕΕ"
  },
  ja: {
    municipal_budget: "市予算",
    municipal_capital: "市の資本プログラム",
    state_subsidy: "国の目的補助金",
    eu_program: "EUプログラム"
  },
  tl: {
    municipal_budget: "Badyet ng Munisipalidad",
    municipal_capital: "Kapital na Programa (Munisipal)",
    state_subsidy: "Nakatuong Subsidyo ng Estado",
    eu_program: "Programa ng EU"
  },
  uk: {
    municipal_budget: "Бюджет громади",
    municipal_capital: "Капітальна програма (громади)",
    state_subsidy: "Цільова державна субсидія",
    eu_program: "Програма ЄС"
  },
  ru: {
    municipal_budget: "Муниципальный бюджет",
    municipal_capital: "Капитальная программа (муниципальная)",
    state_subsidy: "Целевая государственная субсидия",
    eu_program: "Программа ЕС"
  },
  pl: {
    municipal_budget: "Budżet gminy",
    municipal_capital: "Gminny program inwestycyjny",
    state_subsidy: "Celowa dotacja państwowa",
    eu_program: "Program UE"
  }
, pt: {
    municipal_budget: "Orçamento municipal",
    municipal_capital: "Programa municipal de investimento",
    state_subsidy: "Subsídio estatal específico",
    eu_program: "Programa da UE"
  }};

// Citation titles embedded in records (project sources, budget source documents).
// Original public-source titles get English equivalents so the EN site reads cleanly.
const sourceTitleLabelsBase: Record<Exclude<Lang, "zh">, Record<string, string>> = {
  bg: {
    "Wikipedia — Agricultural University Plovdiv": "Уикипедия — Аграрен университет – Пловдив",
    "Wikipedia — Agricultural University of Plovdiv": "Уикипедия — Аграрен университет – Пловдив",
    "Wikipedia — Alyosha Monument": "Уикипедия — Паметник „Альоша“",
    "Wikipedia — Alyosha Monument, Plovdiv": "Уикипедия — Паметник „Альоша“ в Пловдив",
    "Wikipedia — Bishop's Basilica of Philippopolis": "Уикипедия — Епископска базилика на Филипопол",
    "Wikipedia — Cathedral of St Louis (Plovdiv)": "Уикипедия — Катедрала „Св. Лудвиг“ в Пловдив",
    "Wikipedia — Cathedral of St Louis, Plovdiv": "Уикипедия — Катедрала „Св. Лудвиг“ в Пловдив",
    "Wikipedia — Central district": "Уикипедия — Район „Централен“ в Пловдив",
    "Wikipedia — Church of St Constantine and Helena": "Уикипедия — Църква „Св. св. Константин и Елена“",
    "Wikipedia — Church of Sts. Constantine and Helena (Plovdiv)": "Уикипедия — Църква „Св. св. Константин и Елена“ в Пловдив",
    "Wikipedia — Church of the Holy Mother of God, Plovdiv": "Уикипедия — Църква „Успение Богородично“",
    "Wikipedia — Domus Eirene": "Уикипедия — Антична жилищна сграда „Ейрене“",
    "Wikipedia — Dzhendem tepe": "Уикипедия — Джендем тепе",
    "Wikipedia — Dzhumaya Mosque": "Уикипедия — Джумая джамия",
    "Wikipedia — Eastern district": "Уикипедия — Район „Източен“ в Пловдив",
    "Wikipedia — Eastern gate of Philippopolis": "Уикипедия — Източна порта на Филипопол",
    "Wikipedia — Eirene Residence": "Уикипедия — Антична жилищна сграда „Ейрене“",
    "Wikipedia — Great Basilica, Plovdiv": "Уикипедия — Епископска базилика на Филипопол",
    "Wikipedia — Hisar Kapia": "Уикипедия — Хисар капия",
    "Wikipedia — Hristo Botev Stadium": "Уикипедия — Стадион „Христо Ботев“",
    "Wikipedia — Humanitarian High School \"Saints Cyril and Methodius\" Plovdiv": "Уикипедия — Хуманитарна гимназия „Св. св. Кирил и Методий“ – Пловдив",
    "Wikipedia — International Fair Plovdiv": "Уикипедия — Международен панаир Пловдив",
    "Wikipedia — Ivan Vazov National Library": "Уикипедия — Народна библиотека „Иван Вазов“",
    "Wikipedia — Kamenitza": "Уикипедия — Каменица АД",
    "Wikipedia — Library of Philippopolis": "Уикипедия — Библиотека на Филипопол",
    "Wikipedia — Lokomotiv Stadium": "Уикипедия — Стадион „Локомотив“",
    "Wikipedia — Maritsa Hotel": "Уикипедия — Хотел „Марица“",
    "Wikipedia — Markovo Tepe": "Уикипедия — Марково тепе",
    "Wikipedia — Markovo tepe": "Уикипедия — Марково тепе",
    "Wikipedia — Nebet Tepe": "Уикипедия — Небет тепе",
    "Wikipedia — Northern district": "Уикипедия — Район „Северен“ в Пловдив",
    "Wikipedia — Novotel Plovdiv": "Уикипедия — Новотел Пловдив",
    "Wikipedia — Odeon of Philippopolis": "Уикипедия — Одеон на Филипопол",
    "Wikipedia — Old Town (Plovdiv)": "Уикипедия — Старият град в Пловдив",
    "Wikipedia — Philippopolis": "Уикипедия — Филипопол",
    "Wikipedia — Philippopolis (Thrace)": "Уикипедия — Филипопол (Тракия)",
    "Wikipedia — Plovdiv": "Уикипедия — Пловдив",
    "Wikipedia — Plovdiv Central railway station": "Уикипедия — Централна гара Пловдив",
    "Wikipedia — Plovdiv Medical University": "Уикипедия — Медицински университет – Пловдив",
    "Wikipedia — Plovdiv Regional Ethnographic Museum": "Уикипедия — Регионален етнографски музей – Пловдив",
    "Wikipedia — Plovdiv Regional Historical Museum": "Уикипедия — Регионален исторически музей – Пловдив",
    "Wikipedia — Plovdiv Regional History Museum": "Уикипедия — Регионален исторически музей – Пловдив",
    "Wikipedia — Plovdiv Synagogue": "Уикипедия — Пловдивска синагога",
    "Wikipedia — Plovdiv University": "Уикипедия — Пловдивски университет „Паисий Хилендарски“",
    "Wikipedia — Roman forum of Philippopolis": "Уикипедия — Форум на Филипопол",
    "Wikipedia — Roman theatre of Philippopolis": "Уикипедия — Античен театър на Филипопол",
    "Wikipedia — Small Basilica": "Уикипедия — Малка базилика",
    "Wikipedia — Small Basilica, Plovdiv": "Уикипедия — Малка базилика в Пловдив",
    "Wikipedia — Southern district": "Уикипедия — Район „Южен“ в Пловдив",
    "Wikipedia — Stadium of Philippopolis": "Уикипедия — Античен стадион на Филипопол",
    "Wikipedia — Synagogue of Philippopolis": "Уикипедия — Антична синагога на Филипопол",
    "Wikipedia — Tashkopryu Mosque": "Уикипедия — Таш кюпрю джамия",
    "Wikipedia — Tashkyopryu Mosque": "Уикипедия — Таш кюпрю джамия",
    "Wikipedia — Trakiya district": "Уикипедия — Район „Тракия“ в Пловдив",
    "Wikipedia — Western district": "Уикипедия — Район „Западен“ в Пловдив",
    "Grand Hotel Plovdiv": "Гранд Хотел Пловдив",
    "Park Hotel Sankt Peterburg": "Парк-хотел „Санкт Петербург“",
    "Plovdiv 2019 — Kapana Creative District": "Пловдив 2019 — „Капана“, квартал на творческите индустрии",
    "Regional Natural History Museum": "Регионален природонаучен музей – Пловдив",
    "Plovdiv Rowing Committee — About regatta venue": "Пловдивски комитет по гребане — Гребна база Пловдив",
    "Visit Plovdiv — The Tsar Simeon’s Garden and the Singing Fountains": "Visit Plovdiv — Цар-Симеоновата градина и Пеещите фонтани",
    "Regional Archaeological Museum Plovdiv — The fortress of Nebet Tepe": "Регионален археологически музей – Пловдив — Крепостта на Небет тепе",
    "Plovdiv Municipality — Nebet Tepe reopening": "Община Пловдив — Откриване на Небет тепе",
    "Giro d’Italia — Stage 3, 2026": "Джиро д’Италия — трети етап, 2026 г.",
    "Giro d’Italia — Stage 3 result": "Джиро д’Италия — резултат от третия етап",
    "U.S. Commission — Muslim historic sites in Bulgaria": "Комисия на САЩ — Мюсюлмански исторически обекти в България"
  },
  en: {
    "Община Пловдив — представяне на Бюджет 2025": "Plovdiv Municipality — 2025 budget presentation",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — Plovdiv 2025 budget",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — 2026 draft budget and frozen projects",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — 2026 capital programme",
    "Община Пловдив - Кметове на Пловдив": "Plovdiv Municipality — Mayors of Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Administrative Register — Mayor of Plovdiv Municipality",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — volunteers start renovating bus stops",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — volunteers renovate bus stops",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — volunteers wanted for cleaning 11 km of the Maritsa river",
    "BG Be Active — контакт": "BG Be Active — contact",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — active citizens with a cause",
    "Красив Пловдив — начало": "Krasiv Plovdiv — home",
    "Община Пловдив — „Мисия Лаута 5“": "Plovdiv Municipality — Mission Lauta 5",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — record number of volunteers at Mission Lauta 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — cleanup in Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — volunteers clean and improve Stolipinovo"
  },
  de: {
    "Община Пловдив — представяне на Бюджет 2025": "Gemeinde Plovdiv — Vorstellung des Haushalts 2025",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — Haushalt von Plovdiv für 2025",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — Haushaltsentwurf 2026 und eingefrorene Projekte",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — Investitionsprogramm 2026",
    "Община Пловдив - Кметове на Пловдив": "Gemeinde Plovdiv — Bürgermeister von Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Verwaltungsregister — Bürgermeister der Gemeinde Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — Freiwillige beginnen mit der Renovierung von Haltestellen",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — Freiwillige renovieren Bushaltestellen",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — Freiwillige für die Reinigung von 11 km der Mariza gesucht",
    "BG Be Active — контакт": "BG Be Active — Kontakt",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — engagierte Bürger mit einem Anliegen",
    "Красив Пловдив — начало": "Krasiv Plovdiv — Startseite",
    "Община Пловдив — „Мисия Лаута 5“": "Gemeinde Plovdiv — „Mission Lauta 5“",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — Rekordzahl an Freiwilligen bei „Mission Lauta“ 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — Reinigung im Viertel Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — Freiwillige reinigen und verschönern Stolipinovo"
  },
  fr: {
    "Община Пловдив — представяне на Бюджет 2025": "Municipalité de Plovdiv — présentation du budget 2025",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — budget de Plovdiv pour 2025",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — projet de budget 2026 et projets gelés",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — programme d'investissement 2026",
    "Община Пловдив - Кметове на Пловдив": "Municipalité de Plovdiv — Maires de Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Registre administratif — Maire de la municipalité de Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — des bénévoles entreprennent la rénovation des arrêts",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — des bénévoles rénovent les arrêts de bus",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — recherche de bénévoles pour nettoyer 11 km de la rivière Maritsa",
    "BG Be Active — контакт": "BG Be Active — contact",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — des citoyens engagés avec une cause",
    "Красив Пловдив — начало": "Krasiv Plovdiv — accueil",
    "Община Пловдив — „Мисия Лаута 5“": "Municipalité de Plovdiv — « Mission Lauta 5 »",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — un nombre record de bénévoles à « Mission Lauta » 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — nettoyage du quartier Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — des bénévoles nettoient et embellissent Stolipinovo"
  },
  it: {
    "Община Пловдив — представяне на Бюджет 2025": "Comune di Plovdiv — presentazione del bilancio 2025",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — bilancio di Plovdiv per il 2025",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — progetto di bilancio 2026 e progetti congelati",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — programma d'investimenti 2026",
    "Община Пловдив - Кметове на Пловдив": "Comune di Plovdiv — Sindaci di Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Registro amministrativo — Sindaco del Comune di Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — volontari avviano la ristrutturazione delle fermate",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — volontari ristrutturano le fermate degli autobus",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — cercasi volontari per pulire 11 km del fiume Maritsa",
    "BG Be Active — контакт": "BG Be Active — contatto",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — cittadini attivi con una causa",
    "Красив Пловдив — начало": "Krasiv Plovdiv — home",
    "Община Пловдив — „Мисия Лаута 5“": "Comune di Plovdiv — « Missione Lauta 5 »",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — numero record di volontari alla « Missione Lauta » 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — pulizia del quartiere Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — volontari puliscono e abbelliscono Stolipinovo"
  },
  tr: {
    "Община Пловдив — представяне на Бюджет 2025": "Plovdiv Belediyesi — 2025 bütçesinin sunumu",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — Plovdiv'in 2025 bütçesi",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — 2026 bütçe taslağı ve dondurulan projeler",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — 2026 yatırım programı",
    "Община Пловдив - Кметове на Пловдив": "Plovdiv Belediyesi — Plovdiv Belediye Başkanları",
    "Административен регистър - кмет на Община Пловдив": "İdari Sicil — Plovdiv Belediyesi Belediye Başkanı",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — gönüllüler durakların yenilenmesine başlıyor",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — gönüllüler otobüs duraklarını yeniliyor",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — Maritsa nehrinin 11 km'sini temizlemek için gönüllü aranıyor",
    "BG Be Active — контакт": "BG Be Active — iletişim",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — bir davası olan duyarlı yurttaşlar",
    "Красив Пловдив — начало": "Krasiv Plovdiv — ana sayfa",
    "Община Пловдив — „Мисия Лаута 5“": "Plovdiv Belediyesi — « Görev Lauta 5 »",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — « Görev Lauta » 5'te rekor sayıda gönüllü",
    "БНТ — почистват квартал „Столипиново“": "BNT — Stolipinovo mahallesinin temizliği",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radyo Plovdiv — gönüllüler Stolipinovo'yu temizliyor ve güzelleştiriyor"
  },
  es: {
    "Община Пловдив — представяне на Бюджет 2025": "Municipio de Plovdiv — presentación del presupuesto 2025",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — presupuesto de Plovdiv para 2025",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — anteproyecto de presupuesto 2026 y proyectos congelados",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — programa de inversiones 2026",
    "Община Пловдив - Кметове на Пловдив": "Municipio de Plovdiv — Alcaldes de Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Registro Administrativo — Alcalde del Municipio de Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — voluntarios emprenden la renovación de las paradas",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — voluntarios renuevan las paradas de autobús",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — se buscan voluntarios para limpiar 11 km del río Maritsa",
    "BG Be Active — контакт": "BG Be Active — contacto",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — ciudadanos comprometidos con una causa",
    "Красив Пловдив — начало": "Krasiv Plovdiv — inicio",
    "Община Пловдив — „Мисия Лаута 5“": "Municipio de Plovdiv — « Misión Lauta 5 »",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — cifra récord de voluntarios en « Misión Lauta » 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — limpieza del barrio de Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — voluntarios limpian y embellecen Stolipinovo"
  },
  el: {
    "Община Пловдив — представяне на Бюджет 2025": "Δήμος του Plovdiv — παρουσίαση του προϋπολογισμού 2025",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — προϋπολογισμός του Plovdiv για το 2025",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — σχέδιο προϋπολογισμού 2026 και παγωμένα έργα",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — πρόγραμμα επενδύσεων 2026",
    "Община Пловдив - Кметове на Пловдив": "Δήμος του Plovdiv — Δήμαρχοι του Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Διοικητικό Μητρώο — Δήμαρχος του Δήμου του Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — εθελοντές αναλαμβάνουν την ανακαίνιση στάσεων",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — εθελοντές ανακαινίζουν στάσεις λεωφορείων",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — ζητούνται εθελοντές για τον καθαρισμό 11 χλμ του ποταμού Maritsa",
    "BG Be Active — контакт": "BG Be Active — επικοινωνία",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — ενεργοί πολίτες με σκοπό",
    "Красив Пловдив — начало": "Krasiv Plovdiv — αρχική",
    "Община Пловдив — „Мисия Лаута 5“": "Δήμος του Plovdiv — « Αποστολή Lauta 5 »",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — ρεκόρ αριθμού εθελοντών στην « Αποστολή Lauta » 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — καθαρισμός της συνοικίας Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — εθελοντές καθαρίζουν και εξωραΐζουν το Stolipinovo"
  },
  ja: {
    "Община Пловдив — представяне на Бюджет 2025": "Plovdiv Municipality — 2025年予算説明",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — Plovdiv 2025年予算",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — 2026年予算案と凍結されたプロジェクト",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — 2026年資本プログラム",
    "Община Пловдив - Кметове на Пловдив": "Plovdiv Municipality — Plovdivの市長",
    "Административен регистър - кмет на Община Пловдив": "Administrative Register — Plovdiv Municipalityの市長",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — ボランティアが停留所の改修を開始",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — ボランティアがバス停を改修",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — Maritsa川11km清掃のボランティア募集",
    "BG Be Active — контакт": "BG Be Active — 連絡先",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — 目的を持つ市民活動",
    "Красив Пловдив — начало": "Krasiv Plovdiv — ホーム",
    "Община Пловдив — „Мисия Лаута 5“": "Plovdiv Municipality — Mission Lauta 5",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — Mission Lauta 5で過去最多のボランティア",
    "БНТ — почистват квартал „Столипиново“": "BNT — Stolipinovo地区の清掃",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — ボランティアがStolipinovoを清掃・改善"
  },
  tl: {
    "Община Пловдив — представяне на Бюджет 2025": "Munisipalidad ng Plovdiv — pagpapakilala sa Badyet 2025",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — badyet ng Plovdiv para sa 2025",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — panukalang badyet 2026 at mga nakatiwangwang na proyekto",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — kapital na programa para sa 2026",
    "Община Пловдив - Кметове на Пловдив": "Munisipalidad ng Plovdiv — Mga Alkalde ng Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Administratibong Rehistro — Alkalde ng Munisipalidad ng Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — sinimulan ng mga boluntaryo ang pagpapanibago ng mga hintuan",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — pinapanibago ng mga boluntaryo ang mga hintuan ng bus",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — naghahanap ng boluntaryo para linisin ang 11 km ng ilog Maritsa",
    "BG Be Active — контакт": "BG Be Active — kontak",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — mga mamamayang aktibo para sa isang layunin",
    "Красив Пловдив — начало": "Krasiv Plovdiv — simula",
    "Община Пловдив — „Мисия Лаута 5“": "Munisipalidad ng Plovdiv — „Misyon Lauta 5“",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — rekord na bilang ng boluntaryo sa „Misyon Lauta“ 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — paglilinis sa distrito ng Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — nililinis at pinapaganda ng mga boluntaryo ang Stolipinovo"
  },
  uk: {
    "Община Пловдив — представяне на Бюджет 2025": "Громада Пловдив — презентація бюджету на 2025 рік",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — бюджет Пловдива на 2025 рік",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — проєкт бюджету на 2026 рік і заморожені проєкти",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — капітальна програма на 2026 рік",
    "Община Пловдив - Кметове на Пловдив": "Громада Пловдив — мери Пловдива",
    "Административен регистър - кмет на Община Пловдив": "Адміністративний реєстр — мер громади Пловдив",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — волонтери беруться за оновлення зупинок",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — волонтери оновлюють автобусні зупинки",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — шукають волонтерів для прибирання 11 км річки Мариця",
    "BG Be Active — контакт": "BG Be Active — контакт",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — небайдужі громадяни зі своєю метою",
    "Красив Пловдив — начало": "Krasiv Plovdiv — головна",
    "Община Пловдив — „Мисия Лаута 5“": "Громада Пловдив — «Місія Лаута 5»",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — рекордна кількість волонтерів на «Місії Лаута» 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — прибирання в кварталі Столипіново",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Радіо Пловдив — волонтери прибирають і впорядковують Столипіново"
  },
  ru: {
    "Община Пловдив — представяне на Бюджет 2025": "Община Пловдив — презентация бюджета на 2025 год",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — бюджет Пловдива на 2025 год",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — проект бюджета на 2026 год и замороженные проекты",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — капитальная программа на 2026 год",
    "Община Пловдив - Кметове на Пловдив": "Община Пловдив — мэры Пловдива",
    "Административен регистър - кмет на Община Пловдив": "Административный реестр — мэр общины Пловдив",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — волонтёры берутся за обновление остановок",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — волонтёры обновляют автобусные остановки",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — ищут волонтёров для уборки 11 км реки Марица",
    "BG Be Active — контакт": "BG Be Active — контакт",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — неравнодушные граждане со своей целью",
    "Красив Пловдив — начало": "Krasiv Plovdiv — главная",
    "Община Пловдив — „Мисия Лаута 5“": "Община Пловдив — «Миссия Лаута 5»",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — рекордное число волонтёров на «Миссии Лаута» 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — уборка в квартале Столипиново",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Радио Пловдив — волонтёры убирают и благоустраивают Столипиново"
  },
  pl: {
    "Община Пловдив — представяне на Бюджет 2025": "Gmina Plovdiv — prezentacja budżetu na 2025 rok",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — budżet Plovdivu na 2025 rok",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews — projekt budżetu na 2026 rok i zamrożone projekty",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — program inwestycyjny na 2026 rok",
    "Община Пловдив - Кметове на Пловдив": "Gmina Plovdiv — Burmistrzowie Plovdivu",
    "Административен регистър - кмет на Община Пловдив": "Rejestr Administracyjny — burmistrz gminy Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — wolontariusze biorą się za remont przystanków",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — wolontariusze remontują przystanki autobusowe",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — poszukiwani wolontariusze do sprzątania 11 km rzeki Maritsy",
    "BG Be Active — контакт": "BG Be Active — kontakt",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — aktywni obywatele z misją",
    "Красив Пловдив — начало": "Krasiv Plovdiv — strona główna",
    "Община Пловдив — „Мисия Лаута 5“": "Gmina Plovdiv — „Misja Lauta 5”",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — rekordowa liczba wolontariuszy na „Misji Lauta” 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — sprzątanie dzielnicy Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Radio Plovdiv — wolontariusze sprzątają i upiększają Stolipinovo"
  }
, pt: {
    "Община Пловдив — представяне на Бюджет 2025": "Município de Plovdiv — apresentação do orçamento para 2025",
    "TrafficNews — бюджет на Пловдив за 2025 г.": "TrafficNews — Orçamento Plovdiv 2025",
    "TrafficNews — проектобюджет 2026 и замразени проекти": "TrafficNews – projeto de orçamento para 2026 e projetos congelados",
    "Под тепето — капиталова програма за 2026 г.": "Pod tepeto — programa de capital para 2026",
    "Община Пловдив - Кметове на Пловдив": "Município de Plovdiv — Presidentes de Câmara de Plovdiv",
    "Административен регистър - кмет на Община Пловдив": "Registo Administrativo — Presidente da Câmara Municipal de Plovdiv",
    "Plovdiv24 — доброволци се заемат с реновирането на спирки": "Plovdiv24 — voluntários começam a renovar paragens de autocarro",
    "NOVA — доброволци реновират автобусни спирки": "NOVA — voluntários renovam paragens de autocarro",
    "Plovdiv24 — търсят се доброволци за почистване на 11 км от река Марица": "Plovdiv24 — Procuram-se voluntários para a limpeza de 11 km do rio Maritsa",
    "BG Be Active — контакт": "BG Be Active — contacto",
    "Красив Пловдив — будни граждани с кауза": "Krasiv Plovdiv — cidadãos activos com uma causa",
    "Красив Пловдив — начало": "Krasiv Plovdiv — página inicial",
    "Община Пловдив — „Мисия Лаута 5“": "Município de Plovdiv – Missão Lauta 5",
    "TrafficNews — рекорден брой доброволци на „Мисия Лаута“ 5": "TrafficNews — número recorde de voluntários na Missão Lauta 5",
    "БНТ — почистват квартал „Столипиново“": "BNT — limpeza em Stolipinovo",
    "Радио Пловдив — доброволци чистят и облагородяват Столипиново": "Rádio Plovdiv — voluntários limpam e melhoram Stolipinovo"
  }};

// Shared person-role tags (objective: one source of truth for People + History).
// Adding a locale to `Lang` forces a translation here via the Record<Lang> type.
const roleLabelsBase: Record<string, Record<Exclude<Lang, "zh">, string>> = {
  academic: { bg: "академик", en: "academic", de: "Akademiker", fr: "académicien", it: "accademico", tr: "akademisyen", es: "académico", el: "ακαδημαϊκός" , ja: "学者", tl: "akademiko", uk: "академік", ru: "академик", pl: "akademik" , pt: "académico"},
  actor: { bg: "актьор", en: "actor", de: "Schauspieler", fr: "acteur", it: "attore", tr: "aktör", es: "actor", el: "ηθοποιός" , ja: "俳優", tl: "aktor", uk: "актор", ru: "актёр", pl: "aktor" , pt: "ator"},
  art_historian: { bg: "изкуствовед", en: "art historian", de: "Kunsthistoriker", fr: "historien de l'art", it: "storico dell'arte", tr: "sanat tarihçisi", es: "historiador del arte", el: "ιστορικός τέχνης" , ja: "美術史家", tl: "istoryador ng sining", uk: "мистецтвознавець", ru: "искусствовед", pl: "historyk sztuki" , pt: "historiador da arte"},
  artist: { bg: "художник", en: "artist", de: "Künstler", fr: "artiste", it: "artista", tr: "sanatçı", es: "artista", el: "καλλιτέχνης" , ja: "芸術家", tl: "artista", uk: "художник", ru: "художник", pl: "artysta" , pt: "artista"},
  athlete: { bg: "спортист", en: "athlete", de: "Sportler", fr: "athlète", it: "atleta", tr: "atlet", es: "atleta", el: "αθλητής" , ja: "アスリート", tl: "atleta", uk: "спортсмен", ru: "спортсмен", pl: "sportowiec" , pt: "atleta"},
  basketball_player: { bg: "баскетболист", en: "basketball player", de: "Basketballspieler", fr: "basketteur", it: "cestista", tr: "basketbolcu", es: "baloncestista", el: "καλαθοσφαιριστής" , ja: "バスケットボール選手", tl: "basketbolista", uk: "баскетболіст", ru: "баскетболист", pl: "koszykarz" , pt: "jogador de basquetebol"},
  boxer: { bg: "боксьор", en: "boxer", de: "Boxer", fr: "boxeur", it: "pugile", tr: "boksör", es: "boxeador", el: "πυγμάχος" , ja: "ボクサー", tl: "boksingero", uk: "боксер", ru: "боксёр", pl: "bokser" , pt: "boxeador"},
  canoeist: { bg: "кануист", en: "canoeist", de: "Kanute", fr: "canoéiste", it: "canoista", tr: "kanocu", es: "piragüista", el: "κανοϊστής" , ja: "カヌー選手", tl: "manlalaro ng kanoa", uk: "каноїст", ru: "каноист", pl: "kajakarz" , pt: "canoísta"},
  chef: { bg: "готвач", en: "chef", de: "Koch", fr: "chef cuisinier", it: "chef", tr: "aşçı", es: "chef", el: "σεφ" , ja: "料理人", tl: "chef", uk: "шеф-кухар", ru: "шеф-повар", pl: "kucharz" , pt: "cozinheiro"},
  chess_player: { bg: "шахматист", en: "chess player", de: "Schachspieler", fr: "joueur d'échecs", it: "scacchista", tr: "satranç oyuncusu", es: "ajedrecista", el: "σκακιστής" , ja: "チェス選手", tl: "manlalaro ng ahedres", uk: "шахіст", ru: "шахматист", pl: "szachista" , pt: "jogador de xadrez"},
  choreographer: { bg: "хореограф", en: "choreographer", de: "Choreograf", fr: "chorégraphe", it: "coreografo", tr: "koreograf", es: "coreógrafo", el: "χορογράφος" , ja: "振付家", tl: "koreograpo", uk: "хореограф", ru: "хореограф", pl: "choreograf" , pt: "coreógrafo"},
  clergy: { bg: "духовник", en: "clergy", de: "Geistlicher", fr: "ecclésiastique", it: "religioso", tr: "din adamı", es: "clérigo", el: "κληρικός" , ja: "聖職者", tl: "klero", uk: "духовна особа", ru: "духовное лицо", pl: "duchowny" , pt: "clero"},
  composer: { bg: "композитор", en: "composer", de: "Komponist", fr: "compositeur", it: "compositore", tr: "besteci", es: "compositor", el: "συνθέτης" , ja: "作曲家", tl: "kompositor", uk: "композитор", ru: "композитор", pl: "kompozytor" , pt: "compositor"},
  conductor: { bg: "диригент", en: "conductor", de: "Dirigent", fr: "chef d'orchestre", it: "direttore d'orchestra", tr: "orkestra şefi", es: "director de orquesta", el: "μαέστρος" , ja: "指揮者", tl: "konduktor", uk: "диригент", ru: "дирижёр", pl: "dyrygent" , pt: "maestro"},
  cultural_manager: { bg: "културен мениджър", en: "cultural manager", de: "Kulturmanager", fr: "gestionnaire culturel", it: "manager culturale", tr: "kültür yöneticisi", es: "gestor cultural", el: "πολιτιστικός διαχειριστής" , ja: "文化マネージャー", tl: "tagapamahala ng kultura", uk: "культурний менеджер", ru: "культурный менеджер", pl: "menedżer kultury" , pt: "gestor cultural"},
  designer: { bg: "дизайнер", en: "designer", de: "Designer", fr: "designer", it: "designer", tr: "tasarımcı", es: "diseñador", el: "σχεδιαστής" , ja: "デザイナー", tl: "disenyador", uk: "дизайнер", ru: "дизайнер", pl: "projektant" , pt: "designer"},
  diplomat: { bg: "дипломат", en: "diplomat", de: "Diplomat", fr: "diplomate", it: "diplomatico", tr: "diplomat", es: "diplomático", el: "διπλωμάτης" , ja: "外交官", tl: "diplomatiko", uk: "дипломат", ru: "дипломат", pl: "dyplomata" , pt: "diplomata"},
  economist: { bg: "икономист", en: "economist", de: "Ökonom", fr: "économiste", it: "economista", tr: "iktisatçı", es: "economista", el: "οικονομολόγος" , ja: "経済学者", tl: "ekonomista", uk: "економіст", ru: "экономист", pl: "ekonomista" , pt: "economista"},
  educator: { bg: "педагог", en: "educator", de: "Pädagoge", fr: "pédagogue", it: "pedagogo", tr: "eğitimci", es: "pedagogo", el: "παιδαγωγός" , ja: "教育者", tl: "edukador", uk: "педагог", ru: "педагог", pl: "pedagog" , pt: "educador"},
  electrical_engineer: { bg: "електроинженер", en: "electrical engineer", de: "Elektroingenieur", fr: "ingénieur électricien", it: "ingegnere elettrico", tr: "elektrik mühendisi", es: "ingeniero eléctrico", el: "ηλεκτρολόγος μηχανικός" , ja: "電気技師", tl: "inhinyerong elektrikal", uk: "інженер-електрик", ru: "инженер-электрик", pl: "inżynier elektryk" , pt: "engenheiro eletricista"},
  engineer: { bg: "инженер", en: "engineer", de: "Ingenieur", fr: "ingénieur", it: "ingegnere", tr: "mühendis", es: "ingeniero", el: "μηχανικός" , ja: "技師", tl: "inhinyero", uk: "інженер", ru: "инженер", pl: "inżynier" , pt: "engenheiro"},
  equestrian: { bg: "състезател по конен спорт", en: "equestrian", de: "Reitsportler", fr: "cavalier", it: "cavaliere", tr: "binici", es: "jinete", el: "ιππέας" , ja: "馬術選手", tl: "mangangabayo", uk: "вершник", ru: "наездник", pl: "jeździec" , pt: "cavaleiro"},
  fencer: { bg: "фехтовач", en: "fencer", de: "Fechter", fr: "escrimeur", it: "schermidore", tr: "eskrimci", es: "esgrimista", el: "ξιφομάχος" , ja: "フェンシング選手", tl: "esgrimista", uk: "фехтувальник", ru: "фехтовальщик", pl: "szermierz" , pt: "esgrimista"},
  film_director: { bg: "филмов режисьор", en: "film director", de: "Filmregisseur", fr: "réalisateur", it: "regista cinematografico", tr: "film yönetmeni", es: "director de cine", el: "σκηνοθέτης κινηματογράφου" , ja: "映画監督", tl: "direktor ng pelikula", uk: "кінорежисер", ru: "кинорежиссёр", pl: "reżyser filmowy" , pt: "diretor de cinema"},
  first_lady: { bg: "първа дама", en: "first lady", de: "First Lady", fr: "première dame", it: "first lady", tr: "first lady", es: "primera dama", el: "πρώτη κυρία" , ja: "ファーストレディー", tl: "Unang Ginang", uk: "перша леді", ru: "первая леди", pl: "pierwsza dama" , pt: "primeira-dama"},
  football_referee: { bg: "футболен съдия", en: "football referee", de: "Fußballschiedsrichter", fr: "arbitre de football", it: "arbitro di calcio", tr: "futbol hakemi", es: "árbitro de fútbol", el: "διαιτητής ποδοσφαίρου" , ja: "サッカー審判員", tl: "referi ng football", uk: "футбольний суддя", ru: "футбольный судья", pl: "sędzia piłkarski" , pt: "árbitro de futebol"},
  footballer: { bg: "футболист", en: "footballer", de: "Fußballspieler", fr: "footballeur", it: "calciatore", tr: "futbolcu", es: "futbolista", el: "ποδοσφαιριστής" , ja: "サッカー選手", tl: "manlalaro ng football", uk: "футболіст", ru: "футболист", pl: "piłkarz" , pt: "jogador de futebol"},
  general: { bg: "генерал", en: "general", de: "General", fr: "général", it: "generale", tr: "general", es: "general", el: "στρατηγός" , ja: "将軍", tl: "heneral", uk: "генерал", ru: "генерал", pl: "generał" , pt: "general"},
  geographer: { bg: "географ", en: "geographer", de: "Geograf", fr: "géographe", it: "geografo", tr: "coğrafyacı", es: "geógrafo", el: "γεωγράφος" , ja: "地理学者", tl: "geograpo", uk: "географ", ru: "географ", pl: "geograf" , pt: "geógrafo"},
  gymnast: { bg: "гимнастик", en: "gymnast", de: "Turner", fr: "gymnaste", it: "ginnasta", tr: "jimnastikçi", es: "gimnasta", el: "γυμναστής" , ja: "体操選手", tl: "jimnasta", uk: "гімнаст", ru: "гимнаст", pl: "gimnastyk" , pt: "ginasta"},
  high_jumper: { bg: "скачач на височина", en: "high jumper", de: "Hochspringer", fr: "sauteur en hauteur", it: "saltatore in alto", tr: "yüksek atlamacı", es: "saltador de altura", el: "άλτης ύψους" , ja: "走高跳選手", tl: "tumatalon nang mataas", uk: "стрибун у висоту", ru: "прыгун в высоту", pl: "skoczek wzwyż" , pt: "saltador em altura"},
  illustrator: { bg: "илюстратор", en: "illustrator", de: "Illustrator", fr: "illustrateur", it: "illustratore", tr: "illüstratör", es: "ilustrador", el: "εικονογράφος" , ja: "イラストレーター", tl: "ilustrador", uk: "ілюстратор", ru: "иллюстратор", pl: "ilustrator" , pt: "ilustrador"},
  javelin_thrower: { bg: "копиехвъргач", en: "javelin thrower", de: "Speerwerfer", fr: "lanceur de javelot", it: "lanciatore di giavellotto", tr: "cirit atıcısı", es: "lanzador de jabalina", el: "ακοντιστής" , ja: "やり投げ選手", tl: "naghahagis ng habalina", uk: "метальник списа", ru: "метатель копья", pl: "oszczepnik" , pt: "lançador de dardo"},
  journalist: { bg: "журналист", en: "journalist", de: "Journalist", fr: "journaliste", it: "giornalista", tr: "gazeteci", es: "periodista", el: "δημοσιογράφος" , ja: "ジャーナリスト", tl: "mamamahayag", uk: "журналіст", ru: "журналист", pl: "dziennikarz" , pt: "jornalista"},
  jurist: { bg: "юрист", en: "jurist", de: "Jurist", fr: "juriste", it: "giurista", tr: "hukukçu", es: "jurista", el: "νομικός" , ja: "法律家", tl: "hurista", uk: "юрист", ru: "юрист", pl: "prawnik" , pt: "jurista"},
  martial_artist: { bg: "състезател по бойни изкуства", en: "martial artist", de: "Kampfsportler", fr: "artiste martial", it: "artista marziale", tr: "dövüş sanatçısı", es: "artista marcial", el: "αθλητής πολεμικών τεχνών" , ja: "武道家", tl: "mandirigma", uk: "спортсмен бойових мистецтв", ru: "спортсмен по боевым искусствам", pl: "zawodnik sztuk walki" , pt: "artista marcial"},
  mathematician: { bg: "математик", en: "mathematician", de: "Mathematiker", fr: "mathématicien", it: "matematico", tr: "matematikçi", es: "matemático", el: "μαθηματικός" , ja: "数学者", tl: "matematiko", uk: "математик", ru: "математик", pl: "matematyk" , pt: "matemático"},
  mayor: { bg: "кмет", en: "mayor", de: "Bürgermeister", fr: "maire", it: "sindaco", tr: "belediye başkanı", es: "alcalde", el: "δήμαρχος" , ja: "市長", tl: "alkalde", uk: "мер", ru: "мэр", pl: "burmistrz" , pt: "autarca"},
  merchant: { bg: "търговец", en: "merchant", de: "Kaufmann", fr: "marchand", it: "mercante", tr: "tüccar", es: "comerciante", el: "έμπορος" , ja: "商人", tl: "mangangalakal", uk: "купець", ru: "купец", pl: "kupiec" , pt: "comerciante"},
  military_officer: { bg: "офицер", en: "military officer", de: "Offizier", fr: "officier", it: "ufficiale", tr: "subay", es: "oficial", el: "αξιωματικός" , ja: "軍人", tl: "opisyal militar", uk: "офіцер", ru: "офицер", pl: "oficer" , pt: "oficial militar"},
  mineralogist: { bg: "минералог", en: "mineralogist", de: "Mineraloge", fr: "minéralogiste", it: "mineralogista", tr: "mineralog", es: "mineralogista", el: "ορυκτολόγος" , ja: "鉱物学者", tl: "mineralogo", uk: "мінералог", ru: "минералог", pl: "mineralog" , pt: "mineralogista"},
  missionary: { bg: "мисионер", en: "missionary", de: "Missionar", fr: "missionnaire", it: "missionario", tr: "misyoner", es: "misionero", el: "ιεραπόστολος" , ja: "宣教師", tl: "misyonero", uk: "місіонер", ru: "миссионер", pl: "misjonarz" , pt: "missionário"},
  model: { bg: "модел", en: "model", de: "Model", fr: "mannequin", it: "modella", tr: "manken", es: "modelo", el: "μοντέλο" , ja: "モデル", tl: "modelo", uk: "модель", ru: "модель", pl: "model" , pt: "modelo"},
  modern_pentathlete: { bg: "състезател по модерен петобой", en: "modern pentathlete", de: "Moderner Fünfkämpfer", fr: "pentathlonien moderne", it: "pentatleta moderno", tr: "modern pentatlet", es: "pentatleta moderno", el: "αθλητής σύγχρονου πεντάθλου" , ja: "近代五種選手", tl: "atleta ng modernong pentahlon", uk: "спортсмен із сучасного п'ятиборства", ru: "спортсмен по современному пятиборью", pl: "pięcioboista nowoczesny" , pt: "pentatleta moderno"},
  musician: { bg: "музикант", en: "musician", de: "Musiker", fr: "musicien", it: "musicista", tr: "müzisyen", es: "músico", el: "μουσικός" , ja: "音楽家", tl: "musikero", uk: "музикант", ru: "музыкант", pl: "muzyk" , pt: "músico"},
  opera_singer: { bg: "оперен певец", en: "opera singer", de: "Opernsänger", fr: "chanteur d'opéra", it: "cantante lirico", tr: "opera sanatçısı", es: "cantante de ópera", el: "λυρικός τραγουδιστής" , ja: "オペラ歌手", tl: "mang-aawit ng opera", uk: "оперний співак", ru: "оперный певец", pl: "śpiewak operowy" , pt: "cantor de ópera"},
  painter: { bg: "живописец", en: "painter", de: "Maler", fr: "peintre", it: "pittore", tr: "ressam", es: "pintor", el: "ζωγράφος" , ja: "画家", tl: "pintor", uk: "живописець", ru: "живописец", pl: "malarz" , pt: "pintor"},
  paleontologist: { bg: "палеонтолог", en: "paleontologist", de: "Paläontologe", fr: "paléontologue", it: "paleontologo", tr: "paleontolog", es: "paleontólogo", el: "παλαιοντολόγος" , ja: "古生物学者", tl: "paleontologo", uk: "палеонтолог", ru: "палеонтолог", pl: "paleontolog" , pt: "paleontólogo"},
  patriarch: { bg: "патриарх", en: "patriarch", de: "Patriarch", fr: "patriarche", it: "patriarca", tr: "patrik", es: "patriarca", el: "πατριάρχης" , ja: "総主教", tl: "patriyarka", uk: "патріарх", ru: "патриарх", pl: "patriarcha" , pt: "patriarca"},
  philosopher: { bg: "философ", en: "philosopher", de: "Philosoph", fr: "philosophe", it: "filosofo", tr: "filozof", es: "filósofo", el: "φιλόσοφος" , ja: "哲学者", tl: "pilosopo", uk: "філософ", ru: "философ", pl: "filozof" , pt: "filósofo"},
  physicist: { bg: "физик", en: "physicist", de: "Physiker", fr: "physicien", it: "fisico", tr: "fizikçi", es: "físico", el: "φυσικός" , ja: "物理学者", tl: "pisiko", uk: "фізик", ru: "физик", pl: "fizyk" , pt: "físico"},
  pianist: { bg: "пианист", en: "pianist", de: "Pianist", fr: "pianiste", it: "pianista", tr: "piyanist", es: "pianista", el: "πιανίστας" , ja: "ピアニスト", tl: "pyanista", uk: "піаніст", ru: "пианист", pl: "pianista" , pt: "pianista"},
  poet: { bg: "поет", en: "poet", de: "Dichter", fr: "poète", it: "poeta", tr: "şair", es: "poeta", el: "ποιητής" , ja: "詩人", tl: "makata", uk: "поет", ru: "поэт", pl: "poeta" , pt: "poeta"},
  politician: { bg: "политик", en: "politician", de: "Politiker", fr: "politicien", it: "politico", tr: "siyasetçi", es: "político", el: "πολιτικός" , ja: "政治家", tl: "pulitiko", uk: "політик", ru: "политик", pl: "polityk" , pt: "político"},
  priest: { bg: "свещеник", en: "priest", de: "Priester", fr: "prêtre", it: "sacerdote", tr: "rahip", es: "sacerdote", el: "ιερέας" , ja: "司祭", tl: "pari", uk: "священник", ru: "священник", pl: "kapłan" , pt: "padre"},
  printmaker: { bg: "график", en: "printmaker", de: "Grafiker", fr: "graveur", it: "incisore", tr: "gravürcü", es: "grabador", el: "χαράκτης" , ja: "版画家", tl: "tagagawa ng grabado", uk: "графік", ru: "график", pl: "grafik" , pt: "gravador"},
  producer: { bg: "продуцент", en: "producer", de: "Produzent", fr: "producteur", it: "produttore", tr: "yapımcı", es: "productor", el: "παραγωγός" , ja: "プロデューサー", tl: "produser", uk: "продюсер", ru: "продюсер", pl: "producent" , pt: "produtor"},
  public_figure: { bg: "обществена фигура", en: "public figure", de: "Person des öffentlichen Lebens", fr: "personnalité publique", it: "personaggio pubblico", tr: "kamusal figür", es: "figura pública", el: "δημόσιο πρόσωπο" , ja: "公人", tl: "pampublikong personalidad", uk: "громадський діяч", ru: "общественный деятель", pl: "postać publiczna" , pt: "figura pública"},
  racing_driver: { bg: "автомобилен състезател", en: "racing driver", de: "Rennfahrer", fr: "pilote automobile", it: "pilota automobilistico", tr: "yarış pilotu", es: "piloto de carreras", el: "οδηγός αγώνων" , ja: "レーシングドライバー", tl: "drayber ng karera", uk: "автогонщик", ru: "автогонщик", pl: "kierowca wyścigowy" , pt: "piloto de corridas"},
  revolutionary: { bg: "революционер", en: "revolutionary", de: "Revolutionär", fr: "révolutionnaire", it: "rivoluzionario", tr: "devrimci", es: "revolucionario", el: "επαναστάτης" , ja: "革命家", tl: "rebolusyonaryo", uk: "революціонер", ru: "революционер", pl: "rewolucjonista" , pt: "revolucionário"},
  rower: { bg: "гребец", en: "rower", de: "Ruderer", fr: "rameur", it: "canottiere", tr: "kürekçi", es: "remero", el: "κωπηλάτης" , ja: "ボート選手", tl: "mananagwan", uk: "веслувальник", ru: "гребец", pl: "wioślarz" , pt: "remador"},
  saint: { bg: "светец", en: "saint", de: "Heiliger", fr: "saint", it: "santo", tr: "aziz", es: "santo", el: "άγιος" , ja: "聖人", tl: "santo", uk: "святий", ru: "святой", pl: "święty" , pt: "santo"},
  scholar: { bg: "учен", en: "scholar", de: "Gelehrter", fr: "érudit", it: "studioso", tr: "âlim", es: "erudito", el: "λόγιος" , ja: "学者", tl: "iskolar", uk: "вчений", ru: "учёный", pl: "uczony" , pt: "estudioso"},
  scientist: { bg: "учен", en: "scientist", de: "Wissenschaftler", fr: "scientifique", it: "scienziato", tr: "bilim insanı", es: "científico", el: "επιστήμονας" , ja: "科学者", tl: "siyentista", uk: "науковець", ru: "научный деятель", pl: "naukowiec" , pt: "cientista"},
  screenwriter: { bg: "сценарист", en: "screenwriter", de: "Drehbuchautor", fr: "scénariste", it: "sceneggiatore", tr: "senarist", es: "guionista", el: "σεναριογράφος" , ja: "脚本家", tl: "manunulat ng iskrip", uk: "сценарист", ru: "сценарист", pl: "scenarzysta" , pt: "argumentista"},
  sculptor: { bg: "скулптор", en: "sculptor", de: "Bildhauer", fr: "sculpteur", it: "scultore", tr: "heykeltıraş", es: "escultor", el: "γλύπτης" , ja: "彫刻家", tl: "eskultor", uk: "скульптор", ru: "скульптор", pl: "rzeźbiarz" , pt: "escultor"},
  singer: { bg: "певец", en: "singer", de: "Sänger", fr: "chanteur", it: "cantante", tr: "şarkıcı", es: "cantante", el: "τραγουδιστής" , ja: "歌手", tl: "mang-aawit", uk: "співак", ru: "певец", pl: "śpiewak" , pt: "cantor"},
  sports_shooter: { bg: "спортен стрелец", en: "sport shooter", de: "Sportschütze", fr: "tireur sportif", it: "tiratore sportivo", tr: "atıcı", es: "tirador deportivo", el: "σκοπευτής" , ja: "射撃選手", tl: "mamamaril sa isports", uk: "спортивний стрілець", ru: "спортивный стрелок", pl: "strzelec sportowy" , pt: "atirador desportivo"},
  swimmer: { bg: "плувец", en: "swimmer", de: "Schwimmer", fr: "nageur", it: "nuotatore", tr: "yüzücü", es: "nadador", el: "κολυμβητής" , ja: "水泳選手", tl: "manlalangoy", uk: "плавець", ru: "пловец", pl: "pływak" , pt: "nadador"},
  tennis_player: { bg: "тенисист", en: "tennis player", de: "Tennisspieler", fr: "joueur de tennis", it: "tennista", tr: "tenisçi", es: "tenista", el: "τενίστας" , ja: "テニス選手", tl: "manlalaro ng tenis", uk: "тенісист", ru: "теннисист", pl: "tenisista" , pt: "tenista"},
  theatre_director: { bg: "театрален режисьор", en: "theatre director", de: "Theaterregisseur", fr: "metteur en scène", it: "regista teatrale", tr: "tiyatro yönetmeni", es: "director de teatro", el: "σκηνοθέτης θεάτρου" , ja: "演劇演出家", tl: "direktor ng dulaan", uk: "театральний режисер", ru: "театральный режиссёр", pl: "reżyser teatralny" , pt: "diretor de teatro"},
  violinist: { bg: "цигулар", en: "violinist", de: "Geiger", fr: "violoniste", it: "violinista", tr: "kemancı", es: "violinista", el: "βιολιστής" , ja: "バイオリニスト", tl: "biyolinista", uk: "скрипаль", ru: "скрипач", pl: "skrzypek" , pt: "violinista"},
  visual_artist: { bg: "визуален художник", en: "visual artist", de: "Bildender Künstler", fr: "artiste visuel", it: "artista visivo", tr: "görsel sanatçı", es: "artista visual", el: "εικαστικός καλλιτέχνης" , ja: "ビジュアルアーティスト", tl: "biswal na artista", uk: "візуальний митець", ru: "визуальный художник", pl: "artysta wizualny" , pt: "artista visual"},
  volleyball_player: { bg: "волейболист", en: "volleyball player", de: "Volleyballspieler", fr: "volleyeur", it: "pallavolista", tr: "voleybolcu", es: "voleibolista", el: "πετοσφαιριστής" , ja: "バレーボール選手", tl: "manlalaro ng volleyball", uk: "волейболіст", ru: "волейболист", pl: "siatkarz" , pt: "jogador de voleibol"},
  weightlifter: { bg: "щангист", en: "weightlifter", de: "Gewichtheber", fr: "haltérophile", it: "sollevatore di pesi", tr: "halterci", es: "halterófilo", el: "αρσιβαρίστας" , ja: "重量挙げ選手", tl: "tagabuhat ng bigat", uk: "важкоатлет", ru: "тяжелоатлет", pl: "sztangista" , pt: "levantador de peso"},
  wrestler: { bg: "борец", en: "wrestler", de: "Ringer", fr: "lutteur", it: "lottatore", tr: "güreşçi", es: "luchador", el: "παλαιστής" , ja: "レスリング選手", tl: "mambubuno", uk: "борець", ru: "борец", pl: "zapaśnik" , pt: "lutador"},
  writer: { bg: "писател", en: "writer", de: "Schriftsteller", fr: "écrivain", it: "scrittore", tr: "yazar", es: "escritor", el: "συγγραφέας" , ja: "作家", tl: "manunulat", uk: "письменник", ru: "писатель", pl: "pisarz" , pt: "escritor"},
  zoologist: { bg: "зоолог", en: "zoologist", de: "Zoologe", fr: "zoologiste", it: "zoologo", tr: "zoolog", es: "zoólogo", el: "ζωολόγος", ja: "動物学者", tl: "zoologo", uk: "зоолог", ru: "зоолог", pl: "zoolog" , pt: "zoólogo"}
};
export const roleLabels: Record<string, Record<Lang, string>> = Object.fromEntries(
  Object.entries(roleLabelsBase).map(([key, labels]) => [key, { ...labels, zh: translateZhUi(labels.en) }])
);
export const sourceTitleLabels: Record<Lang, Record<string, string>> = {
  ...sourceTitleLabelsBase, zh: translateZhUi(sourceTitleLabelsBase.en)
};
export const fundingSourceLabels: Record<Lang, Record<string, string>> = {
  ...fundingSourceLabelsBase, zh: translateZhUi(fundingSourceLabelsBase.en)
};
