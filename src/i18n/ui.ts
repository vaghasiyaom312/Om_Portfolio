import type { Locale } from "./config";

/** Interface strings (headings, buttons, labels). Content lives in src/data/portfolio.ts. */
const en = {
  meta: {
    title: "Om Vaghasiya – Working Student, Operations & Supply Chain",
    description:
      "Om Vaghasiya studies International Business Management at HFU and brings 18 months in inventory and shift planning. Open to working student roles and internships in Germany.",
    ogBadge: "Open to working student roles · Germany",
    ogRole: "Operations · Supply Chain · Logistics",
    ogLine: "18 months in inventory and shift planning. 10% less inventory waste. International Business Management at HFU.",
  },
  a11y: {
    skip: "Skip to content",
    backToTop: "back to top",
    primaryNav: "Primary",
    footerNav: "Footer",
    language: "Language",
    switchTo: "Diese Seite auf Deutsch anzeigen",
    portrait: "Portrait of Om Vaghasiya",
    flow: "Animation: boxes move along a shelf. The oldest box always leaves first and a new one joins at the back.",
  },
  nav: { about: "About", projects: "Projects", experience: "Experience", skills: "Skills", education: "Education", faq: "FAQ", contact: "Contact", cta: "LinkedIn", menu: "Menu", close: "Close" },
  hero: {
    viewProjects: "View projects",
    linkedin: "Message on LinkedIn",
    intro: {
      a: "I plan stock and shifts so that less is wasted and nobody is missing at peak hour. ",
      b: "18 months in inventory and shift planning",
      c: ", now studying International Business Management at Hochschule Furtwangen.",
    },
    looking: "Looking for a working student role or internship in operations, supply chain or logistics.",
    flowTitle: "First in, first out",
    newest: "Newest",
    oldest: "Oldest, sold next",
    pause: "Pause",
    play: "Play",
  },
  about: {
    statement: "I learned operations on the floor, at peak hour, with a team that has to get it right.",
    p1a: "At Draco GmbH in Berlin I managed inventory and shift planning for 18 months. I ",
    p1b: "cut inventory waste by 10%",
    p1c: " through FIFO stock rotation, regular counts and closer tracking of expiry dates.",
    p2: "I study International Business Management at Hochschule Furtwangen. I have also completed a data science course covering Python, data analysis and machine learning, so I can work with the numbers behind a process as well as the process itself.",
    help: "What I can help with",
    location: "Location",
    lookingFor: "Looking for",
    lookingForValue: "Working student role or internship in operations, supply chain or logistics in Germany",
    studies: "Studies",
    languages: "Languages",
  },
  projects: {
    title: "Projects",
    description: "A data project about stock and expiry dates, and a result from my job.",
    keyFeatures: "Key features",
    rotation: {
      label: "Value thrown away in 90 days",
      fifo: "Oldest batch first (FIFO)",
      lifo: "Newest batch first",
      note: "Same deliveries, same demand, sample data.",
    },
    steps: {
      label: "The routine",
      items: ["Oldest stock goes out first", "Count regularly", "Track expiry dates", "Watch slow-moving items"],
    },
  },
  experience: { description: "Responsible for stock and shifts, with a result that can be measured.", details: "Details" },
  skills: { description: "Stock and staff planning first, then the data tools that support them." },
  education: { description: "Business studies, plus a course in data science.", certifications: "Course certificate", languages: "Languages" },
  faq: { title: "Questions", description: "Short answers for recruiters and hiring managers." },
  contact: {
    title: "Let's talk",
    lead: "Hiring, or working in operations? Send me a message.",
    body: "I am open to working student roles and internships in operations, supply chain and logistics in Germany.",
    linkedin: "Message me",
    github: "See my code",
  },
  footer: { sections: "Sections", elsewhere: "Elsewhere", privacy: "Privacy policy" },
  legal: { back: "Back to the portfolio", updated: "Last updated: December 2026" },
  notFound: { title: "Page not found", body: "This page does not exist.", home: "Go to the portfolio" },
};

export type Ui = typeof en;

const de: Ui = {
  meta: {
    title: "Om Vaghasiya – Werkstudent Operations & Supply Chain",
    description:
      "Om Vaghasiya studiert International Business Management an der HFU und bringt 18 Monate Praxis in Bestand und Schichtplanung mit. Offen für Werkstudentenstellen und Praktika.",
    ogBadge: "Offen für Werkstudentenstellen · Deutschland",
    ogRole: "Operations · Supply Chain · Logistik",
    ogLine: "18 Monate Praxis in Bestand und Schichtplanung. 10 % weniger Warenverlust. International Business Management an der HFU.",
  },
  a11y: {
    skip: "Zum Inhalt springen",
    backToTop: "zurück nach oben",
    primaryNav: "Hauptnavigation",
    footerNav: "Fußzeile",
    language: "Sprache",
    switchTo: "Show this page in English",
    portrait: "Porträt von Om Vaghasiya",
    flow: "Animation: Kisten bewegen sich durch ein Regal. Die älteste Kiste geht immer zuerst, hinten kommt eine neue dazu.",
  },
  nav: { about: "Über mich", projects: "Projekte", experience: "Erfahrung", skills: "Kenntnisse", education: "Ausbildung", faq: "FAQ", contact: "Kontakt", cta: "LinkedIn", menu: "Menü", close: "Schließen" },
  hero: {
    viewProjects: "Projekte ansehen",
    linkedin: "Nachricht auf LinkedIn",
    intro: {
      a: "Ich plane Bestand und Schichten so, dass weniger verloren geht und zur Stoßzeit niemand fehlt. ",
      b: "18 Monate Praxis in Bestand und Schichtplanung",
      c: ", jetzt Studium International Business Management an der Hochschule Furtwangen.",
    },
    looking: "Ich suche eine Werkstudentenstelle oder ein Praktikum in Operations, Supply Chain oder Logistik.",
    flowTitle: "First in, first out",
    newest: "Neueste Ware",
    oldest: "Älteste, geht zuerst",
    pause: "Pause",
    play: "Abspielen",
  },
  about: {
    statement: "Operations habe ich im laufenden Betrieb gelernt, zur Stoßzeit, in einem Team, bei dem es stimmen muss.",
    p1a: "Bei der Draco GmbH in Berlin war ich 18 Monate für Bestand und Schichtplanung verantwortlich. Den ",
    p1b: "Warenverlust habe ich um 10 % gesenkt",
    p1c: ": durch FIFO-Rotation, regelmäßige Inventuren und genauere Überwachung der Ablaufdaten.",
    p2: "Ich studiere International Business Management an der Hochschule Furtwangen. Außerdem habe ich einen Data-Science-Kurs zu Python, Datenanalyse und Machine Learning abgeschlossen. So kann ich mit den Zahlen hinter einem Prozess genauso arbeiten wie mit dem Prozess selbst.",
    help: "Dabei kann ich helfen",
    location: "Wohnort",
    lookingFor: "Gesucht",
    lookingForValue: "Werkstudentenstelle oder Praktikum in Operations, Supply Chain oder Logistik in Deutschland",
    studies: "Studium",
    languages: "Sprachen",
  },
  projects: {
    title: "Projekte",
    description: "Ein Datenprojekt über Bestand und Ablaufdaten und ein Ergebnis aus meinem Job.",
    keyFeatures: "Kernfunktionen",
    rotation: {
      label: "Weggeworfener Warenwert in 90 Tagen",
      fifo: "Älteste Charge zuerst (FIFO)",
      lifo: "Neueste Charge zuerst",
      note: "Gleiche Lieferungen, gleiche Nachfrage, Beispieldaten.",
    },
    steps: {
      label: "Die Routine",
      items: ["Älteste Ware geht zuerst raus", "Regelmäßig zählen", "Ablaufdaten verfolgen", "Langsamdreher im Blick behalten"],
    },
  },
  experience: { description: "Verantwortung für Bestand und Schichten, mit messbarem Ergebnis.", details: "Details" },
  skills: { description: "Zuerst Bestands- und Personalplanung, dann die Datenwerkzeuge dafür." },
  education: { description: "Ein Wirtschaftsstudium und ein Kurs in Data Science.", certifications: "Kurszertifikat", languages: "Sprachen" },
  faq: { title: "Fragen", description: "Kurze Antworten für Recruiter und Fachabteilungen." },
  contact: {
    title: "Kontakt",
    lead: "Sie stellen ein oder arbeiten in Operations? Schreiben Sie mir.",
    body: "Ich bin offen für Werkstudentenstellen und Praktika in Operations, Supply Chain und Logistik in Deutschland.",
    linkedin: "Nachricht schreiben",
    github: "Code ansehen",
  },
  footer: { sections: "Abschnitte", elsewhere: "Weitere Links", privacy: "Datenschutz" },
  legal: { back: "Zurück zum Portfolio", updated: "Stand: Dezember 2026" },
  notFound: { title: "Seite nicht gefunden", body: "Diese Seite gibt es nicht.", home: "Zum Portfolio" },
};

const dictionaries: Record<Locale, Ui> = { en, de };

export function getUi(locale: Locale): Ui {
  return dictionaries[locale];
}
