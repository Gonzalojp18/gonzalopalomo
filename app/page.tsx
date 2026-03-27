// ── Gonzalo Palomo Portfolio ───────────────────────────────────────
//
// Arquitectura narrativa (myself.md §6):
//
// FASE 1 — CONTEXTO Y VISIÓN (Hook)
//   Hero → Manifesto → HowItWorks → StackingFeatures
//
// FASE 2 — DETALLES Y CONVERSIÓN (Cierre)
//   Projects → Skills → Contact → CTASection → Footer

import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";

export default function Home() {
  return (
    <main>
      {/* ── FASE 1: CONTEXTO Y VISIÓN ─────────────────────────── */}

      {/* P.001 — Identidad */}
      <Hero />

      {/* P.002 — Filosofía / Manifesto */}
      <Manifesto />

      {/* Próximas secciones — se irán agregando sección a sección */}
    </main>
  );
}
