/** Order: own domain, then the address Vercel assigns, then local development. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const url = process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");

export const siteConfig = {
  url: url.replace(/\/$/, ""),
  name: "Om Vaghasiya",
  shortName: "Om Vaghasiya",
  themeColor: "#D8CBF7",
} as const;
