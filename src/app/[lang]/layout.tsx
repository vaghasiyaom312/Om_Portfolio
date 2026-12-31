import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import LocaleAutoSwitch from "@/components/LocaleAutoSwitch";
import { I18nProvider } from "@/i18n/I18nProvider";
import { hasLocale, locales, ogLocale, type Locale } from "@/i18n/config";
import { getUi } from "@/i18n/ui";
import { getContent, personalInfo } from "@/data/portfolio";
import { siteConfig } from "@/lib/site";
import { jsonLdString, siteJsonLd } from "@/lib/jsonld";
import { archivo } from "@/lib/fonts";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const keywords: Record<Locale, string[]> = {
  de: ["Om Vaghasiya", "Werkstudent Operations", "Werkstudent Supply Chain", "Werkstudent Logistik", "Praktikum Supply Chain", "Bestandsmanagement", "Schichtplanung", "Hochschule Furtwangen"],
  en: ["Om Vaghasiya", "working student operations Germany", "working student supply chain", "logistics internship Germany", "inventory management", "shift planning", "HFU International Business Management"],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getUi(lang);

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t.meta.title, template: `%s | ${personalInfo.name}` },
    description: t.meta.description,
    applicationName: `${personalInfo.name} – Portfolio`,
    keywords: keywords[lang],
    authors: [{ name: personalInfo.name, url: siteConfig.url }],
    creator: personalInfo.name,
    publisher: personalInfo.name,
    category: "business",
    alternates: {
      canonical: `/${lang}`,
      languages: { de: "/de", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      url: `/${lang}`,
      siteName: `${personalInfo.name} – Portfolio`,
      title: t.meta.title,
      description: t.meta.description,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      firstName: personalInfo.firstName,
      lastName: personalInfo.lastName,
      username: personalInfo.githubUser,
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
    },
    manifest: "/manifest.webmanifest",
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
      ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: siteConfig.themeColor,
  colorScheme: "light",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getUi(lang);
  const content = getContent(lang);

  return (
    <html lang={lang} className={archivo.variable} suppressHydrationWarning>
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) add attributes to <body> before React hydrates */}
      <body className="antialiased" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(siteJsonLd(lang)) }} />

        <a href="#main" className="skip-link">
          {t.a11y.skip}
        </a>

        <I18nProvider locale={lang} content={content}>
          <LocaleAutoSwitch />
          <SmoothScroll>{children}</SmoothScroll>
        </I18nProvider>
      </body>
    </html>
  );
}
