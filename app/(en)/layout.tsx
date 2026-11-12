import type { Metadata, Viewport } from "next";
import RootShell from "@/components/RootShell";

const description =
  "Full Stack Developer and product builder. Founder of TakeasyGO, a multi-tenant SaaS for restaurants selected by the Buenos Aires City Government as one of 40 startups. Payments, electronic invoicing and AWS in production.";

// Dominio público para URLs absolutas (OG / hreflang). En Vercel se toma solo;
// si usás dominio propio, definí NEXT_PUBLIC_SITE_URL.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gonzalo Palomo — Full Stack Developer & Product Engineer",
    template: "%s — Gonzalo Palomo",
  },
  description,
  keywords: ["Full Stack Developer", "Product Engineer", "Next.js", "TypeScript", "Node.js", "MongoDB", "AWS", "Multi-tenant SaaS", "Payments", "TakeasyGO", "Buenos Aires", "Remote"],
  authors: [{ name: "Gonzalo Palomo" }],
  alternates: { languages: { es: "/", en: "/en" } },
  openGraph: { title: "Gonzalo Palomo — Full Stack Developer & Product Engineer", description, type: "website", locale: "en_US" },
};

export const viewport: Viewport = { themeColor: "#0d0b0a" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
