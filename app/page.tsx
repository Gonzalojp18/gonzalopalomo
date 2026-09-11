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

function SectionBridge() {
  return (
    <div
      style={{
        height: "28vh",
        background: "linear-gradient(to bottom, #f7f4f1 0%, #f7f4f1 40%, #0d0b0a 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 1,
          height: "60%",
          background: "linear-gradient(to bottom, transparent, rgba(247,20,34,0.3) 50%, transparent)",
        }}
      />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <div id="hero"><Hero /></div>
      <div id="manifesto"><Manifesto /></div>
      <div id="proyectos"><StackingProjects /></div>
      <SpecialShowcase />
      <Marquee />
      <SectionBridge />
      <div id="about"><About /></div>
      <Footer />
      <ContactModal />
      <LoadingScreen />
    </main>
  );
}
