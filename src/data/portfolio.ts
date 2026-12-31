/* All portfolio content in English and German, written as l(english, german).
   Facts come from Om's LinkedIn profile. Keep both in sync. */

import type { Locale } from "@/i18n/config";

type L<T> = { en: T; de: T };
const l = <T,>(en: T, de: T): L<T> => ({ en, de });

type Resolved<T> = T extends L<infer U>
  ? Resolved<U>
  : T extends readonly (infer U)[]
    ? Resolved<U>[]
    : T extends object
      ? { [K in keyof T]: Resolved<T[K]> }
      : T;

function isLocalized(v: unknown): v is L<unknown> {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length === 2 && keys.includes("en") && keys.includes("de");
}

function resolve<T>(value: T, locale: Locale): Resolved<T> {
  if (isLocalized(value)) return resolve(value[locale], locale) as Resolved<T>;
  if (Array.isArray(value)) return value.map((v) => resolve(v, locale)) as Resolved<T>;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, locale)])) as Resolved<T>;
  }
  return value as Resolved<T>;
}

export const personalInfo = {
  name: "Om Vaghasiya",
  firstName: "Om",
  lastName: "Vaghasiya",
  portrait: "/om-vaghasiya.jpg",
  github: "https://github.com/vaghasiyaom312",
  githubUser: "vaghasiyaom312",
  linkedin: "https://www.linkedin.com/in/om-vaghasiya-49aa06354/",
};

const raw = {
  personal: {
    ...personalInfo,
    title: l("International Business Management · Operations & Supply Chain", "International Business Management · Operations & Supply Chain"),
    headline: l("Inventory, shift planning and the numbers behind them", "Bestand, Schichtplanung und die Zahlen dahinter"),
    location: l("Greater Freiburg Area, Germany", "Großraum Freiburg, Deutschland"),
  },

  strengths: l(
    ["Inventory control and stock accuracy", "Shift and staff planning", "Process improvement", "Reporting with SQL, Power BI and pivot tables"],
    ["Bestandskontrolle und Bestandsgenauigkeit", "Schicht- und Personalplanung", "Prozessverbesserung", "Reporting mit SQL, Power BI und Pivot-Tabellen"],
  ),

  skillGroups: [
    {
      id: "inventory",
      label: l("Inventory", "Bestand"),
      skills: l(
        ["Inventory management", "Stock control", "FIFO rotation", "Stock counts", "Expiry tracking", "Reorder suggestions"],
        ["Bestandsmanagement", "Bestandskontrolle", "FIFO-Rotation", "Inventuren", "MHD-Überwachung", "Bestellvorschläge"],
      ),
    },
    {
      id: "planning",
      label: l("Planning", "Planung"),
      skills: l(["Shift planning", "Staff scheduling", "Matching staff to workload"], ["Schichtplanung", "Personaleinsatzplanung", "Besetzung nach Arbeitsaufkommen"]),
    },
    {
      id: "data",
      label: l("Data", "Daten"),
      skills: l(["SQL", "Power BI", "Pivot tables", "Python", "Data analysis", "Machine learning basics"], ["SQL", "Power BI", "Pivot-Tabellen", "Python", "Datenanalyse", "Grundlagen Machine Learning"]),
    },
    {
      id: "process",
      label: l("Process", "Prozesse"),
      skills: l(["Process improvement", "Stock reporting", "Working with purchasing"], ["Prozessverbesserung", "Bestandsberichte", "Zusammenarbeit mit dem Einkauf"]),
    },
  ],

  experiences: [
    {
      id: "killstar",
      company: "KILLSTAR",
      logo: "/killstar.png",
      startDate: "2025-02",
      endDate: "2026-07",
      duration: "02/2025 – 07/2026",
      role: l("Inventory & Shift Manager", "Inventory & Shift Manager"),
      location: l("Berlin, Germany", "Berlin"),
      type: l("18 months", "18 Monate"),
      summary: l(
        "Managed inventory and shift planning, and cut inventory waste by 10%.",
        "Verantwortung für Bestand und Schichtplanung, 10 % weniger Warenverlust.",
      ),
      description: l(
        [
          "Reduced inventory waste by 10% by introducing FIFO stock rotation, regular stock counts and closer tracking of expiry dates and slow-moving items.",
          "Planned shift schedules by matching staffing to the expected workload, reducing last-minute gaps.",
          "Kept stock records accurate by reconciling physical counts with system records and fixing differences at the source.",
          "Shared stock reports and reorder suggestions with purchasing to prevent stock-outs and over-ordering.",
        ],
        [
          "Warenverlust um 10 % gesenkt: durch FIFO-Rotation, regelmäßige Inventuren und genauere Überwachung von Ablaufdaten und Langsamdrehern.",
          "Schichtpläne am erwarteten Arbeitsaufkommen ausgerichtet und so kurzfristige Lücken reduziert.",
          "Bestandsdaten korrekt gehalten: Zählungen mit dem System abgeglichen und Abweichungen an der Ursache behoben.",
          "Bestandsberichte und Bestellvorschläge mit dem Einkauf geteilt, um Fehlbestände und Überbestellungen zu vermeiden.",
        ],
      ),
    },
  ],

  projects: [
    {
      id: "stocksense",
      name: "StockSense",
      subtitle: l("A dashboard that shows what to sell first, what may be wasted and what to order", "Ein Dashboard, das zeigt, was zuerst verkauft werden sollte, was verfallen könnte und was bestellt werden muss"),
      context: l("Data project with invented sample data", "Datenprojekt mit erfundenen Beispieldaten"),
      description: l(
        "StockSense replays 90 days of deliveries and demand for 24 products. It compares stock rotation rules, estimates which units will expire unsold and suggests order quantities in full cases.",
        "StockSense spielt 90 Tage mit Lieferungen und Nachfrage für 24 Produkte durch. Es vergleicht Regeln für die Lagerrotation, schätzt, welche Einheiten unverkauft ablaufen, und schlägt Bestellmengen in ganzen Kartons vor.",
      ),
      features: l(
        [
          "Expiry risk by product, based on current sales",
          "Reorder list with adjustable delivery time and safety stock",
          "Stock check: delivered units must equal sold, wasted and on hand",
          "Automated tests for every stock rule",
        ],
        [
          "Ablaufrisiko je Produkt auf Basis der aktuellen Verkäufe",
          "Bestellliste mit einstellbarer Lieferzeit und Sicherheitsbestand",
          "Bestandsprüfung: Geliefertes muss Verkauftem, Verfallenem und Vorrätigem entsprechen",
          "Automatisierte Tests für jede Bestandsregel",
        ],
      ),
      tech: ["Python", "SQL (SQLite)", "JavaScript"],
      links: [
        { label: l("Open the dashboard", "Dashboard öffnen"), href: "/stocksense/index.html" },
        { label: l("Code on GitHub", "Code auf GitHub"), href: "https://github.com/vaghasiyaom312/StockSense" },
      ],
    },
    {
      id: "waste",
      name: l("10% less waste", "10 % weniger Verlust"),
      subtitle: l("What changed in daily stock work at KILLSTAR", "Was sich in der täglichen Bestandsarbeit bei KILLSTAR geändert hat"),
      context: l("Work result, KILLSTAR, Berlin, 02/2025 – 07/2026", "Ergebnis aus dem Beruf, KILLSTAR, Berlin, 02/2025 – 07/2026"),
      description: l(
        "Three habits brought inventory waste down: FIFO stock rotation, regular stock counts, and closer tracking of expiry dates and slow-moving items.",
        "Drei Gewohnheiten haben den Warenverlust gesenkt: FIFO-Rotation, regelmäßige Inventuren und eine genauere Überwachung von Ablaufdaten und Langsamdrehern.",
      ),
      features: l([] as string[], [] as string[]),
      tech: [] as string[],
      links: [] as { label: L<string>; href: string }[],
    },
  ],

  education: {
    degree: l("Bachelor, International Business Management", "Bachelor, International Business Management"),
    institution: l("Hochschule Furtwangen University (HFU)", "Hochschule Furtwangen (HFU)"),
    institutionUrl: "https://www.hs-furtwangen.de",
    status: l("Current studies", "Laufendes Studium"),
    note: l(
      "Business studies alongside practical experience in inventory and shift planning.",
      "Wirtschaftsstudium, ergänzt durch Praxis in Bestand und Schichtplanung.",
    ),
  },

  certifications: [{ name: "The Ultimate Job Ready Data Science Course", issuer: "CodeWithHarry", date: "09/2025" }],

  languages: [
    { code: "en", name: l("English", "Englisch"), level: l("Full professional proficiency", "Im Beruf uneingeschränkt einsetzbar") },
    { code: "de", name: l("German", "Deutsch"), level: l("Limited working proficiency", "Im Beruf eingeschränkt einsetzbar") },
  ],

  faqs: [
    {
      question: l("What kind of role is Om looking for?", "Welche Stelle sucht Om?"),
      answer: l(
        "A working student role (Werkstudent) or an internship in operations, supply chain or logistics in Germany.",
        "Eine Werkstudentenstelle oder ein Praktikum in Operations, Supply Chain oder Logistik in Deutschland.",
      ),
    },
    {
      question: l("What experience does Om bring?", "Welche Erfahrung bringt Om mit?"),
      answer: l(
        "18 months as Inventory & Shift Manager at KILLSTAR in Berlin, from February 2025 to July 2026. The work covered stock control, shift planning, stock reports and reorder suggestions, and inventory waste fell by 10%.",
        "18 Monate als Inventory & Shift Manager bei KILLSTAR in Berlin, von Februar 2025 bis Juli 2026. Dazu gehörten Bestandskontrolle, Schichtplanung, Bestandsberichte und Bestellvorschläge. Der Warenverlust sank um 10 %.",
      ),
    },
    {
      question: l("What does Om study?", "Was studiert Om?"),
      answer: l("International Business Management at Hochschule Furtwangen University (HFU), at bachelor level.", "International Business Management im Bachelor an der Hochschule Furtwangen (HFU)."),
    },
    {
      question: l("Which data tools does Om use?", "Mit welchen Datenwerkzeugen arbeitet Om?"),
      answer: l(
        "SQL, Power BI and pivot tables for reporting. Om also completed a data science course covering Python, data analysis and machine learning in September 2025.",
        "SQL, Power BI und Pivot-Tabellen für das Reporting. Im September 2025 hat Om außerdem einen Data-Science-Kurs zu Python, Datenanalyse und Machine Learning abgeschlossen.",
      ),
    },
    {
      question: l("Does StockSense contain company data?", "Enthält StockSense Firmendaten?"),
      answer: l("No. All products and numbers in StockSense are invented sample data.", "Nein. Alle Produkte und Zahlen in StockSense sind erfundene Beispieldaten."),
    },
    {
      question: l("How can I contact Om?", "Wie erreiche ich Om?"),
      answer: l("Send a message on LinkedIn. The link is in the contact section below.", "Am besten per Nachricht über LinkedIn. Der Link steht unten im Kontaktbereich."),
    },
  ],
};

export function getContent(locale: Locale) {
  return resolve(raw, locale);
}

export type Content = ReturnType<typeof getContent>;
export type Project = Content["projects"][number];
