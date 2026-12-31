import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/portfolio";
import { hasLocale, locales } from "@/i18n/config";
import { getUi } from "@/i18n/ui";

export const alt = `${personalInfo.name} – Operations & Supply Chain`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getUi(hasLocale(lang) ? lang : "en").meta;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 68px", background: "#D8CBF7", color: "#0E3529", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex" }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600, padding: "12px 26px", borderRadius: 9999, background: "#FFB224" }}>{t.ogBadge}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 800, letterSpacing: -8, lineHeight: 0.95 }}>{personalInfo.name}</div>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600 }}>{t.ogRole}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
          <div style={{ display: "flex", fontSize: 25, maxWidth: 760, lineHeight: 1.35 }}>{t.ogLine}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
