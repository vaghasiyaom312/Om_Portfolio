import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { getUi } from "@/i18n/ui";
import type { Locale } from "@/i18n/config";

/** Shared shell for the Impressum and privacy pages (server component). */
export default function LegalPage({ locale, title, children }: { locale: Locale; title: string; children: React.ReactNode }) {
  const t = getUi(locale);
  return (
    <>
      <Navbar />
      <main id="main" className="shell pb-24 pt-32 md:pt-44">
        <article className="max-w-3xl">
          <Link href={`/${locale}`} className="link">
            {t.legal.back}
          </Link>
          <h1 className="display mt-8 hyphens-auto text-4xl leading-none tracking-[-0.03em] md:text-6xl">{title}</h1>
          <div className="mt-12 space-y-10">
            {children}
          </div>
          <p className="mt-12 text-moss">{t.legal.updated}</p>
        </article>
      </main>
      <Footer />
    </>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold md:text-2xl">{title}</h2>
      {children}
    </section>
  );
}
