// ── Home ─────────────────────────────────────────────────────────────
// I. Inicio → II. Manifiesto → III. Proyectos → IV. Sobre mí → V. Contacto
// Sin secciones pinneadas: todo vive en el flujo normal del documento.
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Work from "@/components/Work";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import type { Lang } from "@/lib/i18n";

export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <LoadingScreen lang={lang} />
      <main>
        <Hero lang={lang} />
        <Manifesto lang={lang} />
        <Work lang={lang} />
        <Marquee lang={lang} />
        <About lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
