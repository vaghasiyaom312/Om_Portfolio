"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { locale, t } = useI18n();
  return (
    <main id="main" className="flex min-h-svh items-center bg-lilac">
      <div className="shell">
        <h1 className="display text-[clamp(2.25rem,7vw,6rem)] leading-none tracking-[-0.03em]">{t.notFound.title}</h1>
        <p className="mt-6 text-xl">{t.notFound.body}</p>
        <Link href={`/${locale}`} className="btn-solid mt-8">
          {t.notFound.home}
        </Link>
      </div>
    </main>
  );
}
