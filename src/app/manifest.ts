import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getUi } from "@/i18n/ui";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} – Portfolio`,
    short_name: siteConfig.shortName,
    description: getUi("de").meta.description,
    start_url: "/",
    display: "standalone",
    background_color: siteConfig.themeColor,
    theme_color: siteConfig.themeColor,
    lang: "de",
    categories: ["business", "education"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
