import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SLUGS, getCase } from "@/lib/cases";
import CaseView from "@/components/case/CaseView";

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase("es", slug);
  if (!c) return {};
  return {
    title: `${c.name} — ${c.tagline}`,
    description: c.summary,
    alternates: { languages: { es: `/proyectos/${slug}`, en: `/en/projects/${slug}` } },
    openGraph: { title: `${c.name} — caso de estudio`, description: c.summary, images: [c.cover] },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCase("es", slug);
  if (!c) notFound();
  return <CaseView lang="es" c={c} />;
}
