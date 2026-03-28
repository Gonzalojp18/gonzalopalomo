"use client";

/**
 * ── ARQUITECTURA: ABOUT — Horizontal Scroll (5 paneles) ─────────────
 *
 * Problema: Presentar bio, stack, skills, fotografía y fortalezas
 *           de forma narrativa sin abrumar en una sola pantalla.
 * Solución: Horizontal scroll pinneado con GSAP — la sección ocupa
 *           100vh en pantalla mientras el track se desplaza en X.
 *           5 paneles de 100vw cada uno → track total: 500vw.
 * Por qué no CSS scroll-snap: necesitamos control frssame-by-frame de
 *           las animaciones de entrada por panel via containerAnimation.
 *
 * Paneles:
 *   P1 — Bio + Video retrato
 *   P2 — Tech Stack (4 columnas)
 *   P3 — Soft Skills (8 items editoriales)
 *   P4 — Fotografía (galería dinámica desde Cloudinary)
 *   P5 — Fortalezas + Debilidad
 */

import { useRef, useEffect, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// ── Datos ──────────────────────────────────────────────────────────

const TECH_STACK = [
  {
    col: "Frontend",
    items: ["Next.js / React", "TypeScript", "Tailwind CSS v4", "GSAP + Framer Motion", "Vite"],
  },
  {
    col: "Backend & API",
    items: ["Node.js", "Express", "REST / GraphQL", "Supabase", "Vercel Edge"],
  },
  {
    col: "Base de datos",
    items: ["MongoDB + Mongoose", "PostgreSQL", "Firebase", "Redis (básico)"],
  },
  {
    col: "AI & Tools",
    items: ["OpenAI API", "LangChain", "n8n Automation", "Cloudinary", "Git / GitHub"],
  },
];

const SOFT_SKILLS = [
  { num: "01", label: "Pensamiento sistémico" },
  { num: "02", label: "Comunicación clara" },
  { num: "03", label: "Autonomía y proactividad" },
  { num: "04", label: "Adaptabilidad rápida" },
  { num: "05", label: "Enfoque en el usuario" },
  { num: "06", label: "Resolución de problemas" },
  { num: "07", label: "Colaboración remota" },
  { num: "08", label: "Mentalidad de producto" },
];

const STRENGTHS = [
  { icon: "◆", title: "Visión full-stack", desc: "Del diseño al deploy, sin gaps." },
  { icon: "◆", title: "Velocidad de ejecución", desc: "MVP a producción en semanas." },
  { icon: "◆", title: "Diseño + código", desc: "No separo lo visual de lo funcional." },
  { icon: "◆", title: "Contexto de negocio", desc: "Entiendo métricas, no solo tickets." },
  { icon: "◆", title: "IA como palanca", desc: "Integro LLMs donde agrega valor real." },
];

// Fotos destacadas fijas — se complementan con las de la API
const FEATURED_PHOTOS = [
  "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774673871/WhatsApp_Image_2026-03-28_at_1.31.50_AM_1_osj1wm.jpg",
  "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774673871/WhatsApp_Image_2026-03-28_at_1.31.50_AM_dorwag.jpg",
];
const BADGE_URL =
  "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774674270/image-removebg-preview_mg3069.png";
const VIDEO_URL =
  "https://res.cloudinary.com/dt6iu9m9f/video/upload/v1774672843/WhatsApp_Video_2026-03-28_at_1.16.43_AM_vfiu6g.mp4";

// ── Tipos ──────────────────────────────────────────────────────────
interface CloudinaryPhoto {
  url: string;
  public_id: string;
  width: number;
  height: number;
}

// ── Componente principal ───────────────────────────────────────────
export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [photos, setPhotos] = useState<CloudinaryPhoto[]>([]);

  // Cargar fotos desde Cloudinary (portfolio/photography)
  useEffect(() => {
    fetch("/api/photos")
      .then((r) => r.json())
      .then((data) => setPhotos(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const panels = gsap.utils.toArray<HTMLElement>(".ab-panel", section);
      const numPanels = panels.length;
      if (numPanels < 2) return;

      // ── Horizontal scroll principal ─────────────────────────────
      // Patron estandar: gsap.to(track) + scrollTrigger con pin.
      // La tween devuelta se usa como containerAnimation — correctamente
      // tipada como gsap.core.Tween, sin necesidad de casteo.
      const hTween = gsap.to(track, {
        x: () => -(numPanels - 1) * window.innerWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${(numPanels - 1) * window.innerWidth}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      });

      // ── Animaciones de entrada por panel (P2→P5) ──────────────
      panels.forEach((panel, i) => {
        if (i === 0) return;
        const revealEls = panel.querySelectorAll<HTMLElement>(".ab-reveal");
        if (!revealEls.length) return;

        gsap.from(revealEls, {
          opacity: 0,
          y: 28,
          duration: 0.75,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: hTween,
            start: "left 78%",
            toggleActions: "play none none reset",
          },
        });
      });

      // Entrada P1 — delay fijo, no depende de scroll
      gsap.from(".ab-p1-reveal", {
        opacity: 0,
        y: 22,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.25,
      });
    },
    { scope: sectionRef }
  );

  // Combinar fotos fijas + las subidas por el usuario
  const allPhotos: CloudinaryPhoto[] = [
    ...FEATURED_PHOTOS.map((url, i) => ({ url, public_id: `featured-${i}`, width: 0, height: 0 })),
    ...photos,
  ];

  return (
    <section ref={sectionRef} className="ab-section">
      <style>{`
        /* ── About — prefijo .ab- ───────────────────────────────── */

        .ab-section {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: #0d0b0a;
        }

        /* Track que se desplaza horizontalmente */
        .ab-track {
          display: flex;
          width: 500vw;
          height: 100%;
          will-change: transform;
        }

        /* Cada panel: 100vw × 100vh */
        .ab-panel {
          width: 100vw;
          height: 100vh;
          flex-shrink: 0;
          position: relative;
          display: flex;
          align-items: center;
          padding: 80px 80px 60px;
          overflow: hidden;
        }

        /* ── Dots de navegación ──────────────────────────────── */
        .ab-dots {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 10;
        }
        .ab-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(247,244,241,0.2);
        }

        /* ── Eyebrow ────────────────────────────────────────── */
        .ab-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #f71422;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ab-eyebrow::before {
          content: '';
          display: block;
          width: 24px;
          height: 1px;
          background: #f71422;
          flex-shrink: 0;
        }

        /* ── Número de panel ────────────────────────────────── */
        .ab-panel-num {
          position: absolute;
          top: 36px;
          right: 48px;
          font-family: var(--font-sans);
          font-size: 10px;
          letter-spacing: 0.2em;
          color: rgba(247,244,241,0.18);
          text-transform: uppercase;
        }

        /* ── Separador vertical entre paneles ─────────────── */
        .ab-panel-sep {
          position: absolute;
          left: 0;
          top: 15%;
          height: 70%;
          width: 1px;
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(247,244,241,0.08) 30%,
            rgba(247,244,241,0.08) 70%,
            transparent
          );
        }

        /* ═══════════════════════════════════════════════════════
           PANEL 1 — Bio + Video
        ═══════════════════════════════════════════════════════ */
        .ab-p1 {
          gap: 80px;
          justify-content: center;
        }

        .ab-p1-text {
          flex: 0 0 auto;
          max-width: 500px;
        }

        .ab-p1-heading {
          font-family: var(--font-serif);
          font-size: clamp(40px, 5vw, 68px);
          line-height: 1.0;
          color: #f7f4f1;
          font-style: italic;
          margin-bottom: 28px;
        }
        .ab-p1-heading em {
          color: #f71422;
          font-style: normal;
        }

        .ab-p1-body {
          font-family: var(--font-sans);
          font-size: 15px;
          line-height: 1.8;
          color: rgba(247,244,241,0.62);
          max-width: 440px;
        }
        .ab-p1-body strong {
          color: #f7f4f1;
          font-weight: 600;
        }

        .ab-video-wrap {
          flex-shrink: 0;
          width: clamp(200px, 22vw, 340px);
          aspect-ratio: 478 / 850;
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 32px 80px rgba(0,0,0,0.5);
        }

        .ab-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ab-video-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 60%, rgba(13,11,10,0.45) 100%);
          pointer-events: none;
        }

        /* ═══════════════════════════════════════════════════════
           PANEL 2 — Tech Stack
        ═══════════════════════════════════════════════════════ */
        .ab-p2 {
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding-left: 100px;
        }

        .ab-p2-heading {
          font-family: var(--font-serif);
          font-size: clamp(36px, 4.5vw, 62px);
          color: #f7f4f1;
          font-style: italic;
          margin-bottom: 48px;
          line-height: 1.0;
        }
        .ab-p2-heading em { color: #f71422; font-style: normal; }

        .ab-stack-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          width: 100%;
          max-width: 880px;
        }

        .ab-stack-col {
          padding-right: 32px;
          border-right: 1px solid rgba(247,244,241,0.07);
        }
        .ab-stack-col:last-child { border-right: none; padding-right: 0; }
        .ab-stack-col:not(:first-child) { padding-left: 32px; }

        .ab-stack-col-title {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #f71422;
          margin-bottom: 20px;
        }

        .ab-stack-item {
          font-family: var(--font-sans);
          font-size: 14px;
          color: rgba(247,244,241,0.7);
          padding: 7px 0;
          border-bottom: 1px solid rgba(247,244,241,0.05);
          line-height: 1.4;
        }
        .ab-stack-item:last-child { border-bottom: none; }

        /* ═══════════════════════════════════════════════════════
           PANEL 3 — Soft Skills
        ═══════════════════════════════════════════════════════ */
        .ab-p3 {
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding-left: 100px;
        }

        .ab-p3-heading {
          font-family: var(--font-serif);
          font-size: clamp(36px, 4.5vw, 62px);
          color: #f7f4f1;
          font-style: italic;
          margin-bottom: 48px;
          line-height: 1.0;
        }
        .ab-p3-heading em { color: #f71422; font-style: normal; }

        .ab-skills-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          max-width: 760px;
          width: 100%;
        }

        .ab-skill-item {
          display: flex;
          align-items: baseline;
          gap: 20px;
          padding: 18px 0;
          border-bottom: 1px solid rgba(247,244,241,0.06);
        }
        .ab-skill-item:nth-child(odd) { padding-right: 48px; }
        .ab-skill-item:nth-child(even) {
          padding-left: 48px;
          border-left: 1px solid rgba(247,244,241,0.06);
        }

        .ab-skill-num {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: #f71422;
          letter-spacing: 0.15em;
          flex-shrink: 0;
        }

        .ab-skill-label {
          font-family: var(--font-sans);
          font-size: 16px;
          color: rgba(247,244,241,0.8);
          line-height: 1.3;
        }

        /* ═══════════════════════════════════════════════════════
           PANEL 4 — Fotografía
        ═══════════════════════════════════════════════════════ */
        .ab-p4 {
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          gap: 36px;
          padding-left: 100px;
        }

        .ab-p4-top {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          width: 100%;
          max-width: 820px;
        }

        .ab-p4-heading {
          font-family: var(--font-serif);
          font-size: clamp(36px, 4.5vw, 62px);
          color: #f7f4f1;
          font-style: italic;
          line-height: 1.0;
        }
        .ab-p4-heading em { color: #f71422; font-style: normal; }

        .ab-badge {
          width: 80px;
          height: 80px;
          object-fit: contain;
          opacity: 0.85;
          flex-shrink: 0;
        }

        .ab-photo-grid {
          display: flex;
          gap: 14px;
          width: 100%;
          max-width: 820px;
          overflow: hidden;
        }

        .ab-photo-item {
          flex-shrink: 0;
          border-radius: 12px;
          overflow: hidden;
          background: rgba(247,244,241,0.04);
        }
        .ab-photo-item:first-child {
          width: clamp(200px, 22vw, 300px);
          height: 360px;
        }
        .ab-photo-item:not(:first-child) {
          width: clamp(130px, 13vw, 190px);
          height: 360px;
        }
        .ab-photo-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .ab-photo-item:hover img { transform: scale(1.04); }

        .ab-photo-featured { position: relative; }

        .ab-photo-badge {
          position: absolute;
          bottom: 10px;
          left: 10px;
          display: flex;
          align-items: center;
          gap: 7px;
          background: rgba(13,11,10,0.72);
          backdrop-filter: blur(6px);
          border-radius: 20px;
          padding: 5px 10px 5px 6px;
          pointer-events: none;
          z-index: 5;
        }

        .ab-badge-img {
          width: 22px;
          height: 22px;
          object-fit: contain;
          flex-shrink: 0;
        }

        .ab-badge-label {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #f7f4f1;
          white-space: nowrap;
        }

        /* ═══════════════════════════════════════════════════════
           PANEL 5 — Fortalezas + Debilidad
        ═══════════════════════════════════════════════════════ */
        .ab-p5 {
          gap: 80px;
          align-items: flex-start;
          padding-top: 100px;
          padding-left: 100px;
        }

        .ab-p5-left {
          flex: 1;
          max-width: 500px;
        }

        .ab-p5-heading {
          font-family: var(--font-serif);
          font-size: clamp(36px, 4.5vw, 62px);
          color: #f7f4f1;
          font-style: italic;
          margin-bottom: 40px;
          line-height: 1.0;
        }
        .ab-p5-heading em { color: #f71422; font-style: normal; }

        .ab-strength-item {
          display: flex;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid rgba(247,244,241,0.06);
          align-items: flex-start;
        }
        .ab-strength-item:last-child { border-bottom: none; }

        .ab-strength-icon {
          color: #f71422;
          font-size: 8px;
          margin-top: 5px;
          flex-shrink: 0;
        }

        .ab-strength-title {
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 600;
          color: #f7f4f1;
          margin-bottom: 3px;
        }

        .ab-strength-desc {
          font-family: var(--font-sans);
          font-size: 13px;
          color: rgba(247,244,241,0.45);
          line-height: 1.5;
        }

        .ab-p5-right {
          flex: 0 0 auto;
          max-width: 320px;
          padding-top: 88px;
        }

        .ab-weakness-label {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(247,244,241,0.3);
          margin-bottom: 16px;
        }

        .ab-weakness-quote {
          font-family: var(--font-serif);
          font-size: clamp(17px, 2vw, 24px);
          font-style: italic;
          color: rgba(247,244,241,0.52);
          line-height: 1.6;
          border-left: 2px solid rgba(247,20,34,0.35);
          padding-left: 22px;
          margin: 0;
        }
        .ab-weakness-quote em {
          color: #f71422;
          font-style: normal;
        }

        /* ── Mobile — stack vertical ─────────────────────────── */
        @media (max-width: 767px) {
          .ab-section {
            height: auto;
            overflow: visible;
          }
          .ab-track {
            flex-direction: column;
            width: 100%;
            height: auto;
          }
          .ab-panel {
            width: 100%;
            height: auto;
            min-height: 100dvh;
            padding: 80px 24px 60px;
            flex-direction: column;
            gap: 40px;
          }
          .ab-p1 { flex-direction: column; gap: 40px; }
          .ab-video-wrap { width: 65%; align-self: center; }
          .ab-p2, .ab-p3, .ab-p4, .ab-p5 { padding-left: 24px; }
          .ab-stack-grid { grid-template-columns: 1fr 1fr; }
          .ab-stack-col { border-right: none; padding: 0 0 24px 0 !important; }
          .ab-skills-list { grid-template-columns: 1fr; }
          .ab-skill-item:nth-child(even) { border-left: none; padding-left: 0; }
          .ab-p5 { flex-direction: column; gap: 40px; padding-top: 80px; }
          .ab-p5-right { padding-top: 0; max-width: 100%; }
          .ab-panel-sep { display: none; }
          .ab-photo-grid { flex-wrap: wrap; }
          .ab-photo-item,
          .ab-photo-item:first-child { width: 100%; height: 240px; }
        }
      `}</style>

      {/* ── Track horizontal ──────────────────────────────────── */}
      <div ref={trackRef} className="ab-track">

        {/* ════════════════════════════════════════════════════════
            PANEL 1 — Bio + Video
        ════════════════════════════════════════════════════════ */}
        <div className="ab-panel ab-p1">
          <span className="ab-panel-num">01 / 05</span>

          <div className="ab-p1-text">
            <div className="ab-eyebrow ab-p1-reveal">Sobre mí</div>
            <h2 className="ab-p1-heading ab-p1-reveal">
              Construyo<br />
              productos que<br />
              <em>importan.</em>
            </h2>
            <p className="ab-p1-body ab-p1-reveal">
              Soy <strong>Gonzalo Palomo</strong>, desarrollador full-stack
              y diseñador de producto basado en Argentina.
              <br /><br />
              Disfruto de proyectos donde el diseño, la tecnología
              y la estrategia convergen — desde una landing que convierte
              hasta un SaaS que escala. Me muevo igual de cómodo
              en Figma que en una terminal.
              <br /><br />
              Trabajo de forma <strong>remota, autónoma y con enfoque en resultados</strong>.
              Si tenés una idea, yo te ayudo a convertirla en producto.
            </p>
          </div>

          <div className="ab-video-wrap ab-p1-reveal">
            <video
              className="ab-video"
              src={VIDEO_URL}
              autoPlay
              muted
              loop
              playsInline
            />
            <div className="ab-video-overlay" />
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════
            PANEL 2 — Tech Stack
        ════════════════════════════════════════════════════════ */}
        <div className="ab-panel ab-p2">
          <div className="ab-panel-sep" aria-hidden="true" />
          <span className="ab-panel-num">02 / 05</span>

          <div className="ab-eyebrow ab-reveal">Stack técnico</div>
          <h2 className="ab-p2-heading ab-reveal">
            Herramientas<br />
            que <em>domino.</em>
          </h2>

          <div className="ab-stack-grid">
            {TECH_STACK.map((col) => (
              <div key={col.col} className="ab-stack-col ab-reveal">
                <div className="ab-stack-col-title">{col.col}</div>
                {col.items.map((item) => (
                  <div key={item} className="ab-stack-item">{item}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════
            PANEL 3 — Soft Skills
        ════════════════════════════════════════════════════════ */}
        <div className="ab-panel ab-p3">
          <div className="ab-panel-sep" aria-hidden="true" />
          <span className="ab-panel-num">03 / 05</span>

          <div className="ab-eyebrow ab-reveal">Habilidades blandas</div>
          <h2 className="ab-p3-heading ab-reveal">
            Lo que no se<br />
            ve en el <em>código.</em>
          </h2>

          <div className="ab-skills-list">
            {SOFT_SKILLS.map((s) => (
              <div key={s.num} className="ab-skill-item ab-reveal">
                <span className="ab-skill-num">{s.num}</span>
                <span className="ab-skill-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════
            PANEL 4 — Fotografía
        ════════════════════════════════════════════════════════ */}
        <div className="ab-panel ab-p4">
          <div className="ab-panel-sep" aria-hidden="true" />
          <span className="ab-panel-num">04 / 05</span>

          <div className="ab-p4-top ab-reveal">
            <div>
              <div className="ab-eyebrow">Intereses & Hobbies</div>
              <h2 className="ab-p4-heading">
                Más allá<br />
                del <em>código.</em>
              </h2>
            </div>
          </div>

          <div className="ab-photo-grid ab-reveal">
            {allPhotos.slice(0, 5).map((photo, i) => {
              const isFeatured = photo.public_id.startsWith("featured-");
              return (
              <div key={photo.public_id + i} className={`ab-photo-item${isFeatured ? " ab-photo-featured" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={`Foto ${i + 1}`}
                  loading="lazy"
                />
                {isFeatured && (
                  <div className="ab-photo-badge">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={BADGE_URL} alt="Destacada" className="ab-badge-img" />
                    <span className="ab-badge-label">Destacada</span>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════
            PANEL 5 — Fortalezas + Debilidad
        ════════════════════════════════════════════════════════ */}
        <div className="ab-panel ab-p5">
          <div className="ab-panel-sep" aria-hidden="true" />
          <span className="ab-panel-num">05 / 05</span>

          <div className="ab-p5-left">
            <div className="ab-eyebrow ab-reveal">Fortalezas</div>
            <h2 className="ab-p5-heading ab-reveal">
              Lo que me<br />
              hace <em>diferente.</em>
            </h2>

            {STRENGTHS.map((s) => (
              <div key={s.title} className="ab-strength-item ab-reveal">
                <span className="ab-strength-icon">{s.icon}</span>
                <div>
                  <div className="ab-strength-title">{s.title}</div>
                  <div className="ab-strength-desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="ab-p5-right ab-reveal">
            <div className="ab-weakness-label">Mi debilidad honesta</div>
            <blockquote className="ab-weakness-quote">
              "Incomodidad inicial ante lo{" "}
              <em>desconocido</em>. Transformada en adaptación y aprendizaje continuo{" "}
              He aprendido que lo nuevo, por lo general aparece para expandir."
            </blockquote>
          </div>
        </div>



      </div>

      {/* ── Dots indicador ────────────────────────────────────── */}
      <div className="ab-dots" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="ab-dot" />
        ))}
      </div>
    </section>
  );
}
