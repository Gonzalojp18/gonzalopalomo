// ── CV descargable ───────────────────────────────────────────────────
// Dejá los PDFs en /public/cv con estos nombres y el botón "Descargar CV"
// aparece solo (se evalúa en el build). Si falta el de un idioma, se usa
// el del otro; si no hay ninguno, el botón no se muestra.
import fs from "node:fs";
import path from "node:path";
import type { Lang } from "./i18n";

const FILES: Record<Lang, string> = {
  es: "/cv/Gonzalo-Palomo-CV-ES.pdf",
  en: "/cv/Gonzalo-Palomo-CV-EN.pdf",
};

const exists = (url: string) => fs.existsSync(path.join(process.cwd(), "public", url));

export function getCvUrl(lang: Lang): string | null {
  const other: Lang = lang === "es" ? "en" : "es";
  if (exists(FILES[lang])) return FILES[lang];
  if (exists(FILES[other])) return FILES[other];
  return null;
}
