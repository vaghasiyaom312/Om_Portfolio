"use client";

import { createContext, useContext, useMemo } from "react";
import type { Locale } from "./config";
import { getUi, type Ui } from "./ui";
import type { Content } from "@/data/portfolio";

type I18n = { locale: Locale; c: Content; t: Ui };

const I18nContext = createContext<I18n | null>(null);

/** Provides the active locale, its content (resolved on the server) and UI strings. */
export function I18nProvider({ locale, content, children }: { locale: Locale; content: Content; children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, c: content, t: getUi(locale) }), [locale, content]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
