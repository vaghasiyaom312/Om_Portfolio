/** The public address. NEXT_PUBLIC_SITE_URL overrides it, for example for your own domain. */
const url = process.env.NEXT_PUBLIC_SITE_URL || "https://omvaghasiya.vercel.app";

export const siteConfig = {
  url: url.replace(/\/$/, ""),
  name: "Om Vaghasiya",
  shortName: "Om Vaghasiya",
  themeColor: "#D8CBF7",
} as const;
