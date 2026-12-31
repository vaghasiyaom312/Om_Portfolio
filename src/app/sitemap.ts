import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { locales } from "@/i18n/config";
import { personalInfo } from "@/data/portfolio";

/** Every page exists in German and English; each entry lists its language alternates (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    { path: "", priority: 1, changeFrequency: "monthly" as const },
    { path: "/datenschutz", priority: 0.2, changeFrequency: "yearly" as const },
  ];

  const entries: MetadataRoute.Sitemap = paths.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((lang) => ({
      url: `${siteConfig.url}/${lang}${path}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, `${siteConfig.url}/${l}${path}`])),
          "x-default": `${siteConfig.url}${path || "/"}`,
        },
      },
      ...(path === "" ? { images: [`${siteConfig.url}${personalInfo.portrait}`] } : {}),
    })),
  );

  entries.push({ url: `${siteConfig.url}/stocksense/index.html`, lastModified, changeFrequency: "monthly", priority: 0.6 });
  return entries;
}
