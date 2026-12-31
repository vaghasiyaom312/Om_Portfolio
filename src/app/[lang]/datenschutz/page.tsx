import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage, { Section } from "@/components/legal/LegalPage";
import { hasLocale } from "@/i18n/config";
import { personalInfo } from "@/data/portfolio";

export async function generateMetadata({ params }: PageProps<"/[lang]/datenschutz">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: lang === "de" ? "Datenschutz" : "Privacy policy",
    alternates: { canonical: `/${lang}/datenschutz`, languages: { de: "/de/datenschutz", en: "/en/datenschutz" } },
    robots: { index: false, follow: true },
  };
}

const text = {
  en: {
    title: "Privacy policy",
    who: ["Who is responsible", `${personalInfo.name}. You can reach me by message on LinkedIn.`],
    rest: [
      ["Hosting", "This site is hosted by Vercel Inc., USA. When you open a page, Vercel processes technical data such as your IP address, browser type and time of access in order to deliver the page and keep it secure. The legal basis is Art. 6(1)(f) GDPR."],
      ["Language setting", "The first visit chooses a language from your country or browser settings. If you use the language switch, a cookie named NEXT_LOCALE remembers your choice. A second cookie, ov-tz-check, may exist for up to two minutes to choose the language by time zone. Neither is used for tracking."],
      ["No tracking", "There is no analytics, no advertising and no contact form. Fonts are loaded from this site."],
      ["External links", "Links to LinkedIn and GitHub open those services. Their own privacy policies apply there."],
      ["Your rights", "You have the right to access, correction, deletion, restriction of processing and objection, and the right to complain to a data protection authority."],
    ],
  },
  de: {
    title: "Datenschutz",
    who: ["Verantwortlich", `${personalInfo.name}. Sie erreichen mich per Nachricht über LinkedIn.`],
    rest: [
      ["Hosting", "Diese Website wird von Vercel Inc., USA, gehostet. Beim Aufruf einer Seite verarbeitet Vercel technische Daten wie IP-Adresse, Browsertyp und Zugriffszeit, um die Seite auszuliefern und abzusichern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO."],
      ["Spracheinstellung", "Beim ersten Besuch wird die Sprache anhand Ihres Landes oder Ihrer Browsereinstellungen gewählt. Wenn Sie die Sprache umschalten, merkt sich ein Cookie namens NEXT_LOCALE Ihre Wahl. Ein zweites Cookie, ov-tz-check, kann bis zu zwei Minuten bestehen, um die Sprache anhand der Zeitzone zu wählen. Beide dienen nicht dem Tracking."],
      ["Kein Tracking", "Es gibt keine Analyse, keine Werbung und kein Kontaktformular. Schriften werden von dieser Website geladen."],
      ["Externe Links", "Links zu LinkedIn und GitHub öffnen diese Dienste. Dort gelten deren eigene Datenschutzhinweise."],
      ["Ihre Rechte", "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde."],
    ],
  },
};

export default async function Privacy({ params }: PageProps<"/[lang]/datenschutz">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = text[lang];
  return (
    <LegalPage locale={lang} title={c.title}>
      <Section title={c.who[0]}>
        <p>{c.who[1]}</p>
        <p><a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer me" className="link">LinkedIn</a></p>
      </Section>
      {c.rest.map(([title, body]) => (
        <Section key={title} title={title}>
          <p>{body}</p>
        </Section>
      ))}
    </LegalPage>
  );
}
