// ── Shell compartido por los layouts raíz de cada idioma ─────────────
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import SideNav from "@/components/SideNav";
import ContactModal from "@/components/ContactModal";
import { DICT, type Lang } from "@/lib/i18n";
import { getCvUrl } from "@/lib/cv";
import "@/app/globals.css";

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// Antes del primer paint: habilita reveals (solo con JS) y evita repetir
// el loader en la misma sesión.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('gp-loaded'))d.classList.add('is-loaded')}catch(e){d.classList.add('is-loaded')}})();`;

export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = DICT[lang];
  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${serif.variable} ${sans.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <a href="#contenido" className="skip-link">{t.skip}</a>
        <LenisProvider>
          <SideNav lang={lang} cvUrl={getCvUrl(lang)} />
          <div className="page-wrapper" id="contenido">{children}</div>
          <ContactModal lang={lang} />
        </LenisProvider>
      </body>
    </html>
  );
}
