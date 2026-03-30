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
import SpecialShowcase from "@/components/SpecialShowcase";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <main>
      {/* ── FASE 1: CONTEXTO Y VISIÓN ─────────────────────────── */}

      <div id="hero"><Hero /></div>
      <div id="manifesto"><Manifesto /></div>
            <div id="proyectos"><StackingProjects /></div>
      <SpecialShowcase />
      <Marquee />
      <div id="about"><About /></div>
      <Footer />
      <ContactModal />
      <LoadingScreen />
    </main>
  );
}
