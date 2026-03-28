import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import LenisProvider from "@/components/LenisProvider";
import SideNav from "@/components/SideNav";
import "./globals.css";

// ── Tipografía — Sistema Dual ──────────────────────────────────────
// DM Serif Display → Headings, títulos, números decorativos de fondo
// DM Sans         → Cuerpo, labels, eyebrows, CTAs, navegación
const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gonzalo Palomo — Full Stack Developer & Product Designer",
  description:
    "Full Stack Developer con una sensibilidad de product designer de nivel senior. Construyo productos digitales que primero enamoran, después convierten.",
  keywords: [
    "Full Stack Developer",
    "Product Designer",
    "Next.js",
    "TypeScript",
    "GSAP",
    "Framer Motion",
    "TakeasyGO",
    "Argentina",
  ],
  authors: [{ name: "Gonzalo Palomo" }],
  openGraph: {
    title: "Gonzalo Palomo — Full Stack Developer & Product Designer",
    description:
      "Traigo el nivel de diseño de una agencia con la velocidad y autonomía de un dev senior.",
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${dmSerifDisplay.variable} ${dmSans.variable}`}
      >
        <LenisProvider>
          <SideNav />
          <div className="page-wrapper">
            {children}
          </div>
        </LenisProvider>
      </body>
    </html>
  );
}
