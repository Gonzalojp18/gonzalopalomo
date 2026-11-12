"use client";

// ── SOBRE MÍ ─────────────────────────────────────────────────────────
// Antes: 5 paneles en scroll horizontal pinneado (500vw) que dependían de
// un evento de otra sección para calcular posiciones → saltos y contenido
// cortado. Ahora: flujo vertical normal, legible en cualquier pantalla.

import { useEffect, useState } from "react";
import { DICT, type Lang } from "@/lib/i18n";
import styles from "./About.module.css";

// Ítems del stack: nombres propios, iguales en ambos idiomas salvo 2 casos
const STACK_ITEMS: Record<Lang, string[][]> = {
  es: [
    ["React / Next.js", "TypeScript", "Tailwind CSS", "GSAP · Framer Motion", "PWA", "Redux"],
    ["Node.js", "Express", "REST APIs", "AWS", "Docker", "Web Push"],
    ["MongoDB · Mongoose", "Redis", "MySQL", "Supabase"],
    ["Mercado Pago", "Billeteras cripto", "ARCA · factura electrónica", "n8n", "Cloudinary"],
    ["Claude Code", "Cursor", "Notion · Jira", "Git · GitHub"],
  ],
  en: [
    ["React / Next.js", "TypeScript", "Tailwind CSS", "GSAP · Framer Motion", "PWA", "Redux"],
    ["Node.js", "Express", "REST APIs", "AWS", "Docker", "Web Push"],
    ["MongoDB · Mongoose", "Redis", "MySQL", "Supabase"],
    ["Mercado Pago", "Crypto wallets", "ARCA · e-invoicing", "n8n", "Cloudinary"],
    ["Claude Code", "Cursor", "Notion · Jira", "Git · GitHub"],
  ],
};

const FEATURED_PHOTOS = [
  "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_900/v1774673871/WhatsApp_Image_2026-03-28_at_1.31.50_AM_1_osj1wm.jpg",
  "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_900/v1774673871/WhatsApp_Image_2026-03-28_at_1.31.50_AM_dorwag.jpg",
];
const VIDEO_URL =
  "https://res.cloudinary.com/dt6iu9m9f/video/upload/q_auto/v1774672843/WhatsApp_Video_2026-03-28_at_1.16.43_AM_vfiu6g.mp4";

type Photo = { url: string; public_id: string };
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function About({ lang }: { lang: Lang }) {
  const t = DICT[lang].about;
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    fetch("/api/photos")
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => Array.isArray(data) && setPhotos(data))
      .catch(() => {});
    // El caption editable desde el admin está en español
    if (lang === "es") {
      fetch("/api/settings")
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => data?.hobbyCaption && setCaption(data.hobbyCaption))
        .catch(() => {});
    }
  }, [lang]);

  const gallery = [
    ...FEATURED_PHOTOS.map((url, i) => ({ url, public_id: `featured-${i}`, featured: true })),
    ...photos.map((p) => ({ ...p, featured: false })),
  ].slice(0, 4);

  return (
    <section id="sobre-mi" className={`section ${styles.section}`} aria-labelledby="about-title">
      <div className="container">
        {/* ── Bio ── */}
        <div className={styles.bio}>
          <div data-reveal>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 id="about-title" className="section-title">
              {t.title[0]}<br />{t.title[1]}<em>{t.title[2]}</em>
            </h2>
            <div className={styles.bioText}>
              <p className="lead">
                {t.lead[0]}<strong>{t.lead[1]}</strong>{t.lead[2]}
              </p>
              <p>{t.p1}</p>
              <p>
                {t.p2[0]}<strong>{t.p2[1]}</strong>{t.p2[2]}
              </p>
            </div>
          </div>

          <div className={styles.videoWrap} data-reveal style={d(120)}>
            <video
              className={styles.video}
              src={VIDEO_URL}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={t.videoLabel}
            />
          </div>
        </div>

        {/* ── Principios ── */}
        <ul className={styles.principles}>
          {t.principles.map((p, i) => (
            <li key={p.title} data-reveal style={d(i * 80)}>
              <span className={styles.pNum}>0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>

        {/* ── Stack ── */}
        <div className={styles.stackBlock}>
          <h3 className={styles.subTitle} data-reveal>
            {t.stackTitle[0]}<em>{t.stackTitle[1]}</em>
          </h3>
          <div className={styles.stack}>
            {t.stackCols.map((title, i) => (
              <div key={title} className={styles.stackCol} data-reveal style={d(i * 70)}>
                <h4>{title}</h4>
                <ul>
                  {STACK_ITEMS[lang][i].map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Más allá del código ── */}
        <div className={styles.beyond}>
          <div className={styles.beyondText} data-reveal>
            <h3 className={styles.subTitle}>
              {t.beyondTitle[0]}<em>{t.beyondTitle[1]}</em>
            </h3>
            <p>{caption || t.beyondText}</p>
            <blockquote className={styles.quote}>{t.quote}</blockquote>
          </div>
          <div className={styles.photos} data-reveal style={d(120)}>
            {gallery.map((p, i) => (
              <figure key={p.public_id + i} className={styles.photo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={`${t.photoAlt} ${i + 1}`} loading="lazy" decoding="async" />
                {p.featured && <figcaption>{t.featured}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
