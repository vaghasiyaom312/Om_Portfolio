import { siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { getContent } from "@/data/portfolio";

const personId = `${siteConfig.url}/#person`;
const websiteId = `${siteConfig.url}/#website`;
const absolute = (href: string) => new URL(href, siteConfig.url).href;

/** Who and what the site is about. Emitted on every page (root layout). */
export function siteJsonLd(locale: Locale) {
  const c = getContent(locale);
  const t = getUi(locale);
  const p = c.personal;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: p.name,
        givenName: p.firstName,
        familyName: p.lastName,
        url: `${siteConfig.url}/${locale}`,
        image: absolute(p.portrait),
        description: t.meta.description,
        homeLocation: { "@type": "Place", name: p.location },
        sameAs: [p.github, p.linkedin],
        affiliation: { "@type": "CollegeOrUniversity", name: c.education.institution, url: c.education.institutionUrl },
        knowsLanguage: c.languages.map((l) => ({ "@type": "Language", name: l.name, alternateName: l.code })),
        knowsAbout: c.skillGroups.flatMap((g) => g.skills),
        seeks: { "@type": "Demand", name: t.about.lookingForValue },
      },
      { "@type": "WebSite", "@id": websiteId, url: siteConfig.url, name: `${p.name} – Portfolio`, inLanguage: ["de", "en"], publisher: { "@id": personId } },
    ],
  };
}

/** Profile page, project and FAQ. Emitted on the home page only, where that content is visible. */
export function homeJsonLd(locale: Locale) {
  const c = getContent(locale);
  const t = getUi(locale);
  const pageUrl = `${siteConfig.url}/${locale}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: t.meta.title, description: t.meta.description, isPartOf: { "@id": websiteId }, mainEntity: { "@id": personId }, inLanguage: locale },
      ...c.projects
        .filter((project) => project.links.length > 0)
        .map((project) => ({
          "@type": "SoftwareSourceCode",
          name: project.name,
          description: project.description,
          keywords: project.tech.join(", "),
          creator: { "@id": personId },
          url: absolute(project.links[0].href),
          codeRepository: project.links.find((l) => l.href.startsWith("https://github.com/"))?.href,
        })),
      { "@type": "FAQPage", inLanguage: locale, mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ],
  };
}

/** Serialise safely for a <script type="application/ld+json"> tag. */
export function jsonLdString(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
