/**
 * Alle Inhalte der Seite an einem Ort.
 * Leere Felder ("") zeigt die Seite automatisch als „folgt“ an.
 */

/* -------------------------------------------------------------------------- */
/* Themen                                                                     */
/* -------------------------------------------------------------------------- */

export type Topic = {
  /** Anker auf der Themenseite: /themen#<slug> */
  slug: string;
  no: string;
  /** Titel in zwei Zeilen (\u00AD = erlaubte Trennstelle) */
  title: [string, string];
  /** "haupt" = unsere drei Hauptpunkte, "weiter" = gehört für uns dazu */
  kind: "haupt" | "weiter";
  badge?: string;
  text: string;
  /** Ein zusätzlicher Absatz für die Themenseite */
  more?: string;
  demands: string[];
  link?: { label: string; href: string };
};

export const topics: Topic[] = [
  {
    slug: "wehrpflicht",
    no: "01",
    title: ["Stoppt die", "Wehrpflicht"],
    kind: "haupt",
    text: "Die Wehrpflicht greift in unsere Lebensplanung ein. Wir wollen selbst über unsere Zukunft entscheiden.",
    more: "Eine Musterung sortiert Menschen nach Tauglichkeit, und wer nicht will, muss sich erklären. Diesen Druck lehnen wir ab.",
    demands: [
      "Keine Wiedereinführung oder Ausweitung der Wehrpflicht.",
      "Keine Musterung, keine Zwangsdienste.",
      "Kriegsdienstverweigerung ohne Hürden.",
    ],
    link: { label: "Zum Schulstreik", href: "/schulstreik-gegen-wehrpflicht" },
  },
  {
    slug: "bundeswehrfreie-schulen",
    no: "02",
    title: ["Bundeswehr", "raus aus Schulen"],
    kind: "haupt",
    badge: "Langzeitziel",
    text: "Schule ist ein Ort zum Lernen. Jugendoffiziere, Werbung und Kooperationen haben dort nichts zu suchen.",
    more: "Das ändert sich nicht von heute auf morgen. Deshalb ist die bundeswehrfreie Schule unser Langzeitziel, mit eigener Seite und Petition.",
    demands: [
      "Keine Jugendoffiziere und keine Karriereberatung.",
      "Keine Werbung, auch nicht bei der Berufsorientierung.",
      "Ein Beschluss der Schulkonferenz: Schule bleibt zivil.",
    ],
    link: { label: "Zur Seite & Petition", href: "/bundeswehrfreie-schulen" },
  },
  {
    slug: "antimilitarisierung",
    no: "03",
    title: ["Bildung statt", "Militarisierung"],
    kind: "haupt",
    text: "Militär soll für uns nicht normal werden. Schule soll uns beibringen, selbst zu urteilen und Konflikte zivil zu lösen.",
    more: "Militär wird normal, wenn es überall auftaucht: in der Werbung, in der Schule, in der Sprache. Wir wollen, dass Fragen von Krieg und Frieden offen diskutiert werden.",
    demands: [
      "Keine Gewöhnung an Militär in Schule und Alltag.",
      "Friedensbildung statt Werbung.",
      "Zivile Lösungen zuerst.",
    ],
  },
  {
    slug: "soziales",
    no: "04",
    title: ["Soziales statt", "Kürzungen"],
    kind: "weiter",
    text: "Bildung, Gesundheit und Soziales brauchen mehr Geld. Jeder Euro kann nur einmal ausgegeben werden. An Schulen zeigt sich das an Ausstattung, Unterrichtsausfall und Mensa.",
    demands: [],
  },
  {
    slug: "antirassismus",
    no: "05",
    title: ["Gegen", "Rassismus"],
    kind: "weiter",
    text: "Rassismus hat in der Schule und in der Gesellschaft keinen Platz. Wir hören zu, widersprechen und stehen den Betroffenen bei.",
    demands: [],
  },
  {
    slug: "feminismus",
    no: "06",
    title: ["Für", "Feminismus"],
    kind: "weiter",
    text: "Wir sind für Gleichberechtigung aller Geschlechter. Sexismus, Rollenzwang und Übergriffe haben weder in der Schule noch in der Gesellschaft einen Platz.",
    demands: [],
  },
  {
    slug: "gegen-rechtsextremismus",
    no: "07",
    title: ["Gegen", "Rechts\u00ADextremismus"],
    kind: "weiter",
    text: "Rechte Hetze und Menschenfeindlichkeit haben in der Schule, im Netz und auf der Straße keinen Platz. Demokratie und Menschenwürde sind für uns nicht verhandelbar.",
    demands: [],
  },
  {
    slug: "stimme-der-schuelerinnen",
    no: "08",
    title: ["Stimme der", "Schüler*innen"],
    kind: "weiter",
    text: "Wir sagen laut, was schief läuft, auch wenn es unbequem wird.",
    demands: [],
  },
];

export const mainTopics = topics.filter((topic) => topic.kind === "haupt");
export const furtherTopics = topics.filter((topic) => topic.kind === "weiter");

/* -------------------------------------------------------------------------- */
/* Über uns                                                                   */
/* -------------------------------------------------------------------------- */

/** Unsere Haltung – die sechs Grundsätze aus dem Grundsatzpapier. Derzeit nicht auf der Website. */
export const values: { title: string; text: string }[] = [
  {
    title: "Selbstbestimmung",
    text: "Über unseren Weg entscheiden wir selbst. Niemand muss für uns festlegen, was wir schuldig sind.",
  },
  {
    title: "Frieden",
    text: "Frieden beginnt mit der Frage, wie wir miteinander leben wollen. Aufrüstung löst keine Konflikte.",
  },
  {
    title: "Solidarität",
    text: "Wer unter Druck gerät, steht nicht allein. Wir unterstützen Schüler*innen, die sich gegen Militär in der Schule aussprechen.",
  },
  {
    title: "Bildung",
    text: "Schule soll uns lehren, selbst zu denken. Sie ist kein Ort für Rekrutierung und keine Vorbereitung auf den Krieg.",
  },
  {
    title: "Offenheit",
    text: "Wir streiten über Argumente, nicht über Personen. Wenn uns jemand überzeugt, ändern wir unsere Meinung.",
  },
  {
    title: "Verantwortung",
    text: "Wir sind unabhängig und sagen, wer für uns spricht. Für die Folgen unserer Positionen stehen wir ein.",
  },
];

/** Positions- und Grundsatzpapier als Download (liegt in public/downloads). */
export const paper = {
  title: "Positions- und Grundsatzpapier",
  href: "/downloads/ikarus-bleibt-zivil-grundsatzpapier.pdf",
  fileName: "ikarus-bleibt-zivil-grundsatzpapier.pdf",
  meta: "PDF · 12 Seiten · 0,7 MB",
  stand: "Stand: November 2026",
};

/* -------------------------------------------------------------------------- */
/* Schulstreik & Termine                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Schulstreik-Kampagne.
 * `showStrikeCall` schaltet die große Sektion (Plakat, Gut zu wissen) frei –
 * erst, wenn wieder ein Termin feststeht. Solange bleibt sie versteckt.
 */
export const showStrikeCall = false;

export const strike = {
  organizer: "bundesweiten Bündnis „Schulstreik gegen Wehrpflicht“",
  city: "Köln",
  campaignUrl: "https://schulstreikgegenwehrpflicht.com/",
  cologneUrl: "https://www.instagram.com/schulstreik_koeln/",
};

/** Organisationen und Kampagnen, die wir unterstützen. Logos liegen in public/img/logos. */
export const allies: {
  name: string;
  text: string;
  logo: string;
  detailHref?: string;
  links: { label: string; href: string }[];
}[] = [
  {
    name: "Schulstreik gegen Wehrpflicht",
    text: "Das bundesweite Bündnis ruft zum Schulstreik gegen Wehrpflicht auf. Wir sind dabei.",
    logo: "/img/logos/schulstreik.png",
    detailHref: "/schulstreik-gegen-wehrpflicht",
    links: [
      { label: "Kampagne", href: "https://schulstreikgegenwehrpflicht.com/" },
    ],
  },
  {
    name: "Gen Z regelt",
    text: "Junge Menschen in Köln organisieren Proteste für Bildung und gegen die Wehrpflicht.",
    logo: "/img/logos/genz-regelt.svg",
    links: [
      { label: "Website", href: "https://genz-regelt.de/" },
      { label: "Instagram", href: "https://www.instagram.com/genzregelt_germany" },
    ],
  },
  {
    name: "DFG-VK",
    text: "Die Deutsche Friedensgesellschaft berät Kriegsdienstverweiger*innen und arbeitet gegen Militarisierung.",
    logo: "/img/logos/dfg-vk.png",
    links: [
      { label: "Website", href: "https://www.dfg-vk.de/" },
      { label: "Instagram", href: "https://www.instagram.com/die_friedensgesellschaft/" },
    ],
  },
];

/** Unser fester Termin in der Woche. */
export const meeting = {
  weekday: "Donnerstag",
  rhythm: "Jeden Donnerstag",
  lesson: "7. Stunde",
  time: "13:45 – 14:30 Uhr",
  place: "SV-Raum, FWG",
};

/**
 * Selbst geplante Formate („Außerdem geplant“).
 * Vorerst versteckt – auf true stellen, sobald die Termine wieder sichtbar sein sollen.
 */
export const showPlannedEvents = false;

export type EventItem = {
  title: string;
  note: string;
  date?: string;
  time?: string;
  place?: string;
};

export const events: EventItem[] = [
  { title: "Diskussionsrunde", note: "Ein Thema, viele Meinungen. Wir hören einander zu." },
  { title: "Infoabend", note: "Wir erklären Hintergründe und beantworten Fragen." },
  { title: "Lesekreis", note: "Wir lesen gemeinsam und reden darüber." },
];

/* -------------------------------------------------------------------------- */
/* Bundeswehrfreie Schulen                                                    */
/* -------------------------------------------------------------------------- */

export const bwPoints: { title: [string, string]; text: string }[] = [
  {
    title: ["Keine", "Jugendoffiziere"],
    text: "Sicherheitspolitik gehört in die Hände unserer Lehrkräfte. Wer in Uniform vor der Klasse steht, bringt die Perspektive der Bundeswehr mit.",
  },
  {
    title: ["Keine", "Werbung"],
    text: "Karriereberatung ist Werbung, auch wenn sie Berufsorientierung heißt. An unserer Schule entscheiden wir, welche Wege wir zeigen.",
  },
  {
    title: ["Keine", "Kooperationen"],
    text: "Besuche bei der Truppe, Praktika und Partnerschaften machen die Bundeswehr zum Teil des Schulalltags. Das wollen wir nicht.",
  },
];

export const bwReasons: { title: string; text: string }[] = [
  {
    title: "Schule ist Pflicht",
    text: "Wir müssen hin. Einem Vortrag in Uniform können wir nicht einfach ausweichen. Wer in der Schule wirbt, erreicht alle, auch die, die sich noch keine Gedanken über ihren späteren Weg gemacht haben.",
  },
  {
    title: "Mehr als eine Meinung",
    text: "Über Krieg und Frieden wird gestritten. Im Unterricht muss das auch so sein: mehrere Seiten, offene Fragen, Raum für Widerspruch. Ein Vortrag, der die eigene Armee gut aussehen lässt, ist keine politische Bildung.",
  },
  {
    title: "Das machen Lehrkräfte",
    text: "Politische Bildung ist Aufgabe unserer Lehrkräfte, nicht der Bundeswehr. Die GEW will den Einfluss der Bundeswehr an Schulen zurückdrängen. Das unterstützen wir.",
  },
  {
    title: "Frieden steht im Gesetz",
    text: "Das Schulgesetz in NRW will Friedensgesinnung, keine Gewöhnung an Uniformen. Daran messen wir unsere Schule. Ein Beschluss der Schulkonferenz macht aus dieser Vorgabe eine Regel, an die sich alle an unserer Schule halten müssen.",
  },
  {
    title: "Sie werben für Krieg",
    text: "Jugendoffiziere und Karriereberater werben für den Krieg, auch wenn sie es Information nennen. Wir stehen dagegen, weil wir gegen Krieg stehen. Wer den Dienst an der Waffe als Beruf vorstellt, sollte das nicht in einer Pflichtveranstaltung tun.",
  },
  {
    title: "Mit 17 an die Waffe",
    text: "Die Bundeswehr stellt Minderjährige ein. Die Ansprache dafür darf nicht in unserem Klassenzimmer anfangen. Wer mit 17 unterschreibt, trifft eine Entscheidung, die weit über die Schule hinausgeht.",
  },
];

export const bwSteps: { title: string; text: string }[] = [
  {
    title: "Informieren",
    text: "Wir sammeln Fakten und fragen nach, ob und wie die Bundeswehr an unserer Schule vorkommt. Ohne diese Bestandsaufnahme reden wir über Vermutungen.",
  },
  {
    title: "Petition starten",
    text: "Mit einer Petition zeigen wir, wie viele hinter dem Ziel stehen: Schüler*innen, Eltern, Lehrkräfte und Ehemalige. Je mehr Unterschriften, desto schwerer wird es für die Schulkonferenz, das Thema zu übergehen.",
  },
  {
    title: "Antrag stellen",
    text: "Mitglieder der Schulkonferenz setzen den Antrag auf die Tagesordnung. Dort entscheiden Schüler*innen, Eltern und Lehrkräfte gemeinsam.",
  },
  {
    title: "Dranbleiben",
    text: "Ein Beschluss ist erst der Anfang. Wir achten darauf, dass er im Alltag gilt, und erzählen weiter, wie es bei uns gelaufen ist.",
  },
];

/**
 * Beispiele-Sektion („Gute Beispiele“) auf /bundeswehrfreie-schulen.
 * Vorerst versteckt – auf true stellen, sobald sie überarbeitet ist.
 */
export const showBwExamples = false;

/** Beispiele für die interaktive Karte. `x`/`y` beziehen sich auf die 1000×1000-Karte. */
export type BwMapExample = {
  id: string;
  city: string;
  kind: "stadt" | "schule";
  year: string;
  title: string;
  text: string;
  source: { label: string; href: string };
  x: number;
  y: number;
  /** Optionaler Versatz des Markers, damit die NRW-Punkte nicht übereinanderliegen. */
  marker?: { x: number; y: number };
};

export const bwMapExamples: BwMapExample[] = [
  {
    id: "duesseldorf",
    city: "Düsseldorf",
    kind: "stadt",
    year: "2010/2017",
    title: "Hulda-Pankok-Gesamtschule und Stadtrat",
    text: "2010 beschloss die Schulkonferenz der Hulda-Pankok-Gesamtschule einstimmig, die Kooperationsvereinbarung mit der Bundeswehr nicht umzusetzen. 2017 beschloss der Stadtrat, 16-Jährige über ihr Widerspruchsrecht gegen die Weitergabe ihrer Daten an die Bundeswehr zu informieren.",
    source: {
      label: "Stadt Düsseldorf: Widerspruchsrecht (2017)",
      href: "https://www.schule-ohne-bundeswehr-nrw.de/2017/09/18/duesseldorf-informiert-ueber-widerspruchsrecht-minderjaehriger/",
    },
    x: 230,
    y: 492,
  },
  {
    id: "berlin",
    city: "Berlin",
    kind: "schule",
    year: "2011",
    title: "Robert-Blum-Gymnasium",
    text: "Die Schulkonferenz beschloss am 24. März 2011, keine Werbeauftritte von Bundeswehroffizieren zuzulassen. Für diesen Beschluss erhielt die Schule 2013 den Aachener Friedenspreis.",
    source: {
      label: "Beschluss der Schulkonferenz (PDF)",
      href: "https://www.robert-blum-schule.de/wp-content/uploads/2011/05/AntragBuWe.pdf",
    },
    x: 709,
    y: 342,
  },
  {
    id: "bochum",
    city: "Bochum",
    kind: "schule",
    year: "2013",
    title: "Willy-Brandt-Gesamtschule",
    text: "Die Schulkonferenz erklärte die Schule 2013 zur bundeswehrfreien Schule. GEW-Stadtverband und Friedensplenum riefen alle weiterführenden Schulen in Bochum auf, dem Beispiel zu folgen.",
    source: {
      label: "Schule ohne Bundeswehr NRW",
      href: "https://www.schule-ohne-bundeswehr-nrw.de/2014/04/17/bochumer-schule-ohne-bundeswehr/",
    },
    x: 263,
    y: 463,
  },
  {
    id: "offenbach",
    city: "Offenbach",
    kind: "schule",
    year: "2013",
    title: "Käthe-Kollwitz-Schule",
    text: "Die Schule hatte als eine der ersten beschlossen, keine Bundeswehrwerbung zuzulassen. 2013 erhielt sie dafür den Aachener Friedenspreis.",
    source: {
      label: "GEW zum Friedenspreis",
      href: "https://www.gew.de/aktuelles/detailseite/schulen-ohne-bundeswehr-erhalten-aachener-friedenspreis",
    },
    x: 377,
    y: 625,
  },
  {
    id: "gelsenkirchen",
    city: "Gelsenkirchen",
    kind: "stadt",
    year: "2014/2015",
    title: "Stadtjugendring Gelsenkirchen",
    text: "Der Stadtjugendring beschloss, dass die Bundeswehr nicht länger in Schulen, Jugendzentren und Berufsinformationszentren werben soll. Der Beschluss kam auf Antrag der Falken zustande.",
    source: {
      label: "Aktionsbeispiele",
      href: "https://www.schule-ohne-bundeswehr-nrw.de/aktionsbeispiele/",
    },
    x: 254,
    y: 452,
    marker: { x: 300, y: 452 },
  },
];

export const bwSources: { label: string; href: string }[] = [
  {
    label: "Schule ohne Bundeswehr NRW: Kooperationsvereinbarung und Schulgesetz",
    href: "https://www.schule-ohne-bundeswehr-nrw.de/presse/",
  },
  {
    label: "Reader „Es lernt sich besser ohne Helm“ (PDF)",
    href: "https://www.schule-ohne-bundeswehr-nrw.de/wp-content/uploads/reader-sobw.pdf",
  },
  {
    label: "Graswurzelrevolution 02/2011: Widerstand gegen Militärpropaganda",
    href: "https://www.graswurzel.net/gwr/2011/02/widerstand-gegen-militarpropaganda/",
  },
  {
    label: "DFG-VK: Rede der LSV NRW zum Antikriegstag 2013",
    href: "https://dfg-vk-bonn-rhein-sieg.de/index.php/aktuelles-und-meinungen/aktuelles/2242-rede-zum-antikriegstag-den-1-09-2013-von-tom-josten-lsv-nrw-in-aachen",
  },
  {
    label: "Stadt Düsseldorf: Widerspruchsrecht gegen Datenweitergabe (2017)",
    href: "https://www.linksfraktion-duesseldorf.de/stadtrat/detail/news/resolution-keine-bundeswehr-an-duesseldorfer-schulen/",
  },
  {
    label: "Bündnis Schule ohne Bundeswehr NRW: Aktionsbeispiele, u. a. Gelsenkirchen",
    href: "https://www.schule-ohne-bundeswehr-nrw.de/aktionsbeispiele/",
  },
  {
    label: "Kartengrundlage: Simplemaps (Deutschland)",
    href: "https://simplemaps.com/svg/country/de",
  },
];

/* -------------------------------------------------------------------------- */
/* Petitionen (Vorlage)                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Vorlage für Petitionen: Jeder Eintrag hier ist eine eigene, funktionierende Petition.
 * - Sie bekommt automatisch die Seite /petition/<slug>.
 * - Mit <PetitionSection slug="…" /> lässt sie sich in jede Seite einbauen.
 * - Unterschriften landen in der Datenbank (Tabelle petition_signatures).
 * Für eine neue Petition einfach einen Eintrag kopieren und Texte anpassen.
 */
export type Petition = {
  slug: string;
  /** "open" = Unterschreiben möglich, "closed" = nur noch Stand anzeigen */
  status: "open" | "closed";
  /** Farbwelt der eigenen Petitionsseite */
  theme: "red" | "green";
  kicker: string;
  /** Titel in zwei Zeilen */
  title: [string, string];
  addressee: string;
  intro: string;
  demands: string[];
  /** Ziel für den Fortschrittsbalken */
  goal: number;
  roles: string[];
  /** Was mit den Unterschriften passiert */
  handover: string;
};

export const petitions: Petition[] = [
  {
    slug: "bundeswehrfreies-fwg",
    status: "open",
    theme: "green",
    kicker: "Petition",
    title: ["Unsere Schule", "bleibt zivil"],
    addressee: "An die Schulkonferenz des FWG",
    intro:
      "Unsere Schule soll ein ziviler Lernort sein und bleiben. Deshalb bitten wir die Schulkonferenz, zu beschließen:",
    demands: [
      "Das FWG lädt keine Jugendoffizier*innen und keine Karriereberater*innen der Bundeswehr ein.",
      "Keine Werbung für den Dienst, auch nicht bei der Berufsorientierung.",
      "Keine Kooperationen und keine Besuche bei der Truppe.",
      "Friedens- und Sicherheitspolitik bleibt Sache unserer Lehrkräfte: kontrovers, ausgewogen und ohne Uniform.",
    ],
    goal: 200,
    roles: ["Schüler*in", "Elternteil", "Lehrkraft", "Ehemalige*r", "Unterstützer*in"],
    handover:
      "Die Unterschriften übergeben wir mit dem Antrag an die Schulkonferenz. Wir nutzen sie nur dafür.",
  },
];

export function getPetition(slug: string) {
  return petitions.find((petition) => petition.slug === slug);
}

/* -------------------------------------------------------------------------- */
/* Kontakt & Pflichtangaben                                                   */
/* -------------------------------------------------------------------------- */

/** Kontaktwege: WhatsApp nur für Infos, Signal für Mitglieder, E-Mail. */
export const channels = {
  whatsapp: {
    label: "WhatsApp-Kanal",
    role: "Nur Infos",
    description: "Termine und kurze Updates. Du kannst nur mitlesen.",
    url: "https://whatsapp.com/channel/0029VbEAnWb4CrfrG07HY105",
  },
  signal: {
    label: "Signal-Gruppe",
    role: "Für Mitglieder",
    description: "Hier koordinieren wir uns als Mitglieder.",
    url: "", // folgt – sobald der Link bekannt ist
  },
  email: {
    label: "E-Mail",
    address: "ikarus.bleibt@ethik.de",
    url: "mailto:ikarus.bleibt@ethik.de",
  },
};

/** Pflichtangaben – vor der Veröffentlichung ausfüllen. */
export const legal = {
  responsible: "", // Name und Anschrift der verantwortlichen Person
  hosting: "", // Name des Hosting-Anbieters
};
