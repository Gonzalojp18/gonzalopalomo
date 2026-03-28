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
import About from "@/components/AboutNoSSR";
import Marquee from "@/components/Marquee";
import StackingProjects from "@/components/StackingProjects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* ── FASE 1: CONTEXTO Y VISIÓN ─────────────────────────── */}

      {/* P.001 — Identidad */}
      <Hero />

      {/* P.002 — Filosofía */}
      <Manifesto />

      {/* P.003 — About / Servicios */}
      <About />

      {/* P.004 — Marquee de skills / servicios */}
      <Marquee />

      {/* P.005 — Proyectos con stacking effect */}
      <StackingProjects />

      {/* P.006 — Footer */}
      <Footer />
    </main>
  );
}
