import { Archivo } from "next/font/google";

/* Declared outside app/[lang]: Turbopack's next/font loader can't resolve files in bracketed folders. */
/** One variable family for the whole site. The width axis (62–125) drives the type animation. */
export const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
