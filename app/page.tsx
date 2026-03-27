// ── Gonzalo Palomo Portfolio ───────────────────────────────────────
//
// Arquitectura narrativa (myself.md §6):
//
// FASE 1 — CONTEXTO Y VISIÓN (Hook)
//   Navbar · Hero · HowItWorks · StackingFeatures
//
// FASE 2 — DETALLES Y CONVERSIÓN (Cierre)
//   Projects · Skills · Contact · CTASection
//
// Footer

import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      {/* ── FASE 1: CONTEXTO Y VISIÓN ── */}
      <Hero />

      {/* Próximas secciones — se irán agregando sección a sección */}
    </main>
  );
}
