"use client";

/**
 * ── ARQUITECTURA: STACKING PROJECTS — Folder Cards ────────────────
 *
 * Problema: Mostrar proyectos de manera memorable, no como una grid
 *           genérica de cards, sino como una experiencia de descubrimiento.
 * Solución: Sección pinned (ScrollTrigger pin:true) con un master
 *           timeline scrubbeado. Las cards representan "carpetas" y
 *           se apilan una sobre otra a medida que el usuario scrollea.
 *           Cada nueva card entra desde y:100% y las anteriores se
 *           escalan levemente hacia atrás — efecto de deck acumulativo.
 * Modal: Framer Motion AnimatePresence para el modal fullscreen.
 *        Permite preview + info del proyecto sin salir del portfolio.
 *
 * ── CÓMO AGREGAR PROYECTOS ────────────────────────────────────────
 * Solo editar el array PROJECTS más abajo. Cada objeto Project acepta:
 *   name        → Nombre visible en la card y en el modal
 *   client      → Cliente / contexto (línea info inferior)
 *   year        → Año del proyecto
 *   tags        → Array de tecnologías (pills rojas)
 *   description → Descripción para el modal (2-3 líneas)
 *   coverImage  → URL de imagen de portada (opcional, para el modal)
 *   liveUrl     → URL del proyecto live (botón "Ver proyecto" en modal)
 */

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// ── Type — editar los proyectos en el array PROJECTS ─────────────
export type Project = {
  id: string;
  name: string;
  client?: string;
  year: string;
  tags: string[];
  description: string;
  coverImage?: string;   // URL imagen de portada (modal)
  liveUrl?: string;      // URL del proyecto live
};

// ── PROJECTS — ✏️  EDITAR AQUÍ para agregar o modificar proyectos ──
const PROJECTS: Project[] = [
  {
    id: "takeasygo",
    name: "TakeasyGO",
    client: "Proyecto Propio",
    year: "2024",
    tags: ["Next.js", "TypeScript", "MongoDB", "GSAP", "MercadoPago", "NextAuth"],
    description:
      "SaaS de gestión gastronómica end-to-end. POS digital, menú QR, canal de pedidos propio y dashboard de admin multi-sede. De cero a producción, con sistema de autenticación, roles y pagos integrados.",
    liveUrl: "https://takeasygo.com",
  },
  {
    id: "portfolio",
    name: "gonzalopalomo.dev",
    client: "Portfolio Personal",
    year: "2026",
    tags: ["Next.js", "TypeScript", "GSAP", "Framer Motion", "Lenis", "Tailwind v4"],
    description:
      "Portfolio personal con scroll animations de nivel senior. Arquitectura editorial con tipografía dual DM Serif + DM Sans, paleta neutra-cálida y transiciones de scroll narrativas.",
  },
  {
    id: "project-3",
    name: "Próximo Proyecto",
    client: "En construcción",
    year: "2026",
    tags: ["Next.js", "TypeScript", "MongoDB"],
    description:
      "Descripción del proyecto. Editar en el array PROJECTS dentro de StackingProjects.tsx.",
  },
];

// ── CONSTANTES DE CALIBRACIÓN ──────────────────────────────────────
const SCROLL_PER_CARD = 720;  // px de scroll por transición de card
const SCALE_STEP      = 0.03; // cuánto escala hacia atrás cada card
const Y_STEP_PX       = 18;   // px que sube cada card detrás de la activa

// ── ProjectModal ──────────────────────────────────────────────────
function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="pm-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
      onClick={onClose} // Click fuera = cerrar
    >
      <style>{`
        /* ── Modal — prefijo .pm- ──────────────────────────────────── */

        .pm-overlay {
          position: fixed;
          inset: 0;
          z-index: 900;
          background: rgba(13, 11, 10, 0.82);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        /* El panel interior intercepta los clicks para no cerrar */
        .pm-panel {
          background: #1a1614;
          border-radius: 20px;
          width: 100%;
          max-width: 980px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow:
            0 40px 100px rgba(0,0,0,0.5),
            0 0 0 1px rgba(247,244,241,0.06);
        }

        /* Scrollbar del modal */
        .pm-panel::-webkit-scrollbar { width: 4px; }
        .pm-panel::-webkit-scrollbar-track { background: transparent; }
        .pm-panel::-webkit-scrollbar-thumb { background: rgba(247,244,241,0.12); border-radius: 2px; }

        /* ── Header ── */
        .pm-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          padding: 44px 52px 0;
          gap: 20px;
        }

        .pm-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #f71422;
          margin-bottom: 12px;
        }

        .pm-eyebrow-line {
          display: inline-block;
          width: 16px;
          height: 1px;
          background: #f71422;
        }

        .pm-title {
          font-family: var(--font-serif);
          font-size: clamp(30px, 3.8vw, 52px);
          font-weight: 400;
          letter-spacing: -0.02em;
          line-height: 1.06;
          color: #f7f4f1;
          max-width: 600px;
        }

        /* Botón cerrar — X minimalista */
        .pm-close {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(247,244,241,0.06);
          border: 1px solid rgba(247,244,241,0.1);
          color: rgba(247,244,241,0.6);
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
          margin-top: 4px;
        }

        .pm-close:hover {
          background: rgba(247,20,34,0.15);
          border-color: rgba(247,20,34,0.3);
          color: #f71422;
        }

        /* ── Body — dos columnas ── */
        .pm-body {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          padding: 36px 52px 52px;
        }

        .pm-left {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .pm-description {
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 300;
          line-height: 1.78;
          color: rgba(247,244,241,0.65);
        }

        /* Meta: cliente + año en línea */
        .pm-meta {
          display: flex;
          align-items: center;
          gap: 24px;
          padding-top: 4px;
          border-top: 1px solid rgba(247,244,241,0.07);
        }

        .pm-meta-item {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(247,244,241,0.32);
        }

        .pm-meta-value {
          color: rgba(247,244,241,0.6);
          font-weight: 400;
          letter-spacing: 0;
          text-transform: none;
          margin-top: 3px;
          display: block;
          font-size: 13px;
        }

        /* Tech tags */
        .pm-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .pm-tag {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(247,244,241,0.55);
          border: 1px solid rgba(247,244,241,0.12);
          padding: 6px 12px;
          border-radius: 6px;
          background: rgba(247,244,241,0.03);
        }

        /* Botón CTA */
        .pm-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          align-self: flex-start;
          background: #f71422;
          color: #f7f4f1;
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 50px;
          transition: background 0.22s ease, box-shadow 0.22s ease, transform 0.18s ease;
          margin-top: 4px;
          cursor: pointer;
          border: none;
        }

        .pm-cta:hover {
          background: #d90f1a;
          box-shadow: 0 8px 24px rgba(247,20,34,0.3);
          transform: translateY(-1px);
        }

        .pm-cta-disabled {
          background: rgba(247,244,241,0.06);
          color: rgba(247,244,241,0.25);
          cursor: not-allowed;
          border: 1px solid rgba(247,244,241,0.1);
        }

        .pm-cta-disabled:hover {
          background: rgba(247,244,241,0.06);
          box-shadow: none;
          transform: none;
        }

        /* ── Preview right column ── */
        .pm-right {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pm-preview {
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          background: linear-gradient(135deg, #201b18 0%, #2e2926 50%, #1a1614 100%);
        }

        .pm-preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* Placeholder si no hay imagen */
        .pm-preview-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 12px;
        }

        .pm-preview-badge {
          font-family: var(--font-sans);
          font-size: 9px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(247,244,241,0.2);
        }

        .pm-preview-name {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: clamp(22px, 2.5vw, 36px);
          color: rgba(247,244,241,0.12);
          letter-spacing: -0.02em;
        }

        /* Separador naranja bottom del modal panel */
        .pm-bottom-line {
          height: 1px;
          background: linear-gradient(90deg, rgba(247,20,34,0.3) 0%, transparent 60%);
          margin: 0 52px;
        }

        /* ── Mobile modal ── */
        @media (max-width: 767px) {
          .pm-overlay { padding: 16px; }
          .pm-header { padding: 28px 24px 0; }
          .pm-body {
            grid-template-columns: 1fr;
            padding: 24px 24px 36px;
            gap: 28px;
          }
          .pm-bottom-line { margin: 0 24px; }
        }
      `}</style>

      {/* Panel — click no propaga al overlay */}
      <motion.div
        className="pm-panel"
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="pm-header">
          <div>
            <div className="pm-eyebrow">
              <span className="pm-eyebrow-line" />
              Proyecto
              <span className="pm-eyebrow-line" />
            </div>
            <h2 className="pm-title">{project.name}</h2>
          </div>
          <button className="pm-close" onClick={onClose} aria-label="Cerrar modal">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="pm-body">
          {/* Left — info */}
          <div className="pm-left">
            <p className="pm-description">{project.description}</p>

            {/* Meta */}
            <div className="pm-meta">
              {project.client && (
                <div>
                  <span className="pm-meta-item">Cliente</span>
                  <span className="pm-meta-value">{project.client}</span>
                </div>
              )}
              <div>
                <span className="pm-meta-item">Año</span>
                <span className="pm-meta-value">{project.year}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="pm-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="pm-tag">{tag}</span>
              ))}
            </div>

            {/* CTA */}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-cta"
              >
                Ver proyecto ↗
              </a>
            ) : (
              <span className="pm-cta pm-cta-disabled">
                En construcción
              </span>
            )}
          </div>

          {/* Right — preview */}
          <div className="pm-right">
            <div className="pm-preview">
              {project.coverImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="pm-preview-img"
                  src={project.coverImage}
                  alt={`Preview de ${project.name}`}
                />
              ) : (
                <div className="pm-preview-placeholder">
                  <span className="pm-preview-badge">Preview</span>
                  <span className="pm-preview-name">{project.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Línea naranja bottom — firma visual */}
        <div className="pm-bottom-line" />
        <div style={{ height: 24 }} />
      </motion.div>
    </motion.div>
  );
}

// ── StackingProjects — componente principal ───────────────────────
export default function StackingProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const N = PROJECTS.length;

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".pj-card");
      if (cards.length <= 1) return;

      // ── Estado inicial: todas las cards excepto la primera debajo ──
      // y: "110%" → 110% de la altura de la card (fuera del track)
      // Se usa 110 y no 100 para que el tab de la carpeta también quede oculto
      gsap.set(cards.slice(1), { y: "110%" });

      /**
       * ── MASTER TIMELINE CON PIN ────────────────────────────────────
       *
       * Un solo ScrollTrigger controla todo el stack.
       * Total de scroll = (N - 1) * SCROLL_PER_CARD
       * Cada unidad de la timeline = 1 transición de card (1 card entra)
       * La posición en el timeline es (i - 1) para la card i (0-indexed)
       */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          anticipatePin: 1,
          start: "top top",
          end: `+=${(N - 1) * SCROLL_PER_CARD}`,
          scrub: 1.8,
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;

        // ── Card i sube desde abajo ──────────────────────────────────
        // duration: 1 = 1/(N-1) del total del timeline
        // ease: "none" porque el scrub ya provee suavizado
        tl.to(
          card,
          { y: "0%", duration: 1, ease: "none" },
          i - 1 // posición en el timeline (empieza inmediatamente después de la anterior)
        );

        // ── Cards anteriores: escala y traslación acumulativa ────────
        // Cuando la card i llega, todas las anteriores (j < i) retroceden
        // un nivel más. La profundidad de j es (i - j).
        for (let j = 0; j < i; j++) {
          const depth = i - j; // niveles de profundidad que tendrá j cuando i llegue
          tl.to(
            cards[j],
            {
              scale: 1 - depth * SCALE_STEP,
              y: -depth * Y_STEP_PX,
              duration: 1,
              ease: "none",
            },
            i - 1 // misma posición → simultáneo con la entrada de la card i
          );
        }
      });

      return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    },
    { scope: sectionRef }
  );

  return (
    <>
      <section ref={sectionRef} className="pj-section" id="projects">
        <style>{`
          /* ── StackingProjects — prefijo .pj- ─────────────────────────

             LAYOUT:
             .pj-section  → sección pinned (100vh)
               .pj-header → título, queda visible durante todo el pin
               .pj-track  → contenedor de las cards (overflow:hidden)
                 .pj-card × N → todas absolutas, apiladas en el mismo origen
          */

          .pj-section {
            position: relative;
            min-height: 100vh;
            background-color: #f7f4f1;
            display: flex;
            flex-direction: column;
            /* No overflow:hidden en la sección padre —
               overflow:hidden en un ancestro de pin rompería el
               cálculo del pin spacer de ScrollTrigger */
          }

          /* ── Header — siempre visible, al top ── */
          .pj-header {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 72px 64px 48px;
            position: relative;
            z-index: 10;
            flex-shrink: 0;
          }

          /* Label eyebrow */
          .pj-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            font-family: var(--font-sans);
            font-size: 10px;
            font-weight: 500;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: #f71422;
            margin-bottom: 14px;
          }

          .pj-eyebrow-line {
            display: inline-block;
            width: 18px;
            height: 1px;
            background: #f71422;
          }

          /* Heading — serif italic "projects" como en la referencia */
          .pj-heading {
            font-family: var(--font-sans);
            font-size: clamp(28px, 3vw, 42px);
            font-weight: 300;
            letter-spacing: -0.01em;
            color: #0d0b0a;
            text-align: center;
          }

          .pj-heading em {
            font-family: var(--font-serif);
            font-style: italic;
            font-weight: 400;
            color: #f71422;
          }

          /* ── Track — el contenedor de las cards ──
           * overflow:hidden aquí (NO en la sección) para que las cards
           * que arrancan en y:110% no sean visibles hasta que ScrollTrigger
           * las anime. La sección sin overflow:hidden permite que el
           * pin spacer funcione correctamente.
           * flex:1 hace que el track ocupe todo el espacio restante de la sección. */
          .pj-track {
            flex: 1;
            position: relative;
            overflow: hidden;
            margin: 0 48px 48px;
          }

          /* ── Card principal — la "carpeta" ──────────────────────────
           * Todas las cards son absolutas y se apilan en el mismo origen.
           * z-index progresivo para que las últimas cards queden encima.
           * El stacking visual lo crea GSAP con scale + y. */
          .pj-card {
            position: absolute;
            inset: 0;
            /* El tab de la carpeta necesita espacio arriba */
            top: 24px;
            will-change: transform;
          }

          /* z-index progresivo: card N está sobre card N-1 */
          ${PROJECTS.map((_, i) => `.pj-card:nth-child(${i + 1}) { z-index: ${i + 1}; }`).join("\n          ")}

          /* ── Tab de carpeta — pseudo-elemento ::before ──────────────
           * Simula el tab físico de una carpeta manila.
           * Usa el mismo background que la card body.
           * Posicionado arriba a la izquierda.
           * La card body tiene border-radius: 0 en la esquina TL
           * para que el tab y el body sean visualmente continuos. */
          .pj-card::before {
            content: '';
            position: absolute;
            top: -24px;
            left: 0;
            width: clamp(90px, 10vw, 130px);
            height: 26px;
            background: #0d0b0a;
            border-radius: 10px 10px 0 0;
            z-index: 0;
          }

          /* ── Card body — el rectángulo principal ── */
          .pj-card-body {
            position: absolute;
            inset: 0;
            background: #0d0b0a;
            /* Sin border-radius en TL para conectar con el tab */
            border-radius: 0 20px 20px 20px;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            padding: 40px 56px 44px;
            overflow: hidden;
          }

          /* Textura de fondo sutil en la card */
          .pj-card-body::before {
            content: '';
            position: absolute;
            inset: 0;
            background:
              radial-gradient(ellipse at 80% 20%, rgba(247,20,34,0.04) 0%, transparent 50%),
              radial-gradient(ellipse at 20% 80%, rgba(247,244,241,0.03) 0%, transparent 40%);
            pointer-events: none;
          }

          /* Número decorativo de fondo — DM Serif Display grande */
          .pj-card-num {
            position: absolute;
            right: 48px;
            top: 30px;
            font-family: var(--font-serif);
            font-size: clamp(100px, 14vw, 180px);
            color: rgba(247,20,34,0.06);
            line-height: 1;
            user-select: none;
            pointer-events: none;
            letter-spacing: -0.04em;
          }

          /* ── Card content ── */
          .pj-card-content {
            position: relative;
            z-index: 2;
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          /* Nombre del proyecto — heading principal */
          .pj-card-name {
            font-family: var(--font-serif);
            font-size: clamp(34px, 4.5vw, 68px);
            font-weight: 400;
            letter-spacing: -0.03em;
            line-height: 1.0;
            color: #f7f4f1;
          }

          /* Row inferior: meta izquierda + tags + cta derecha */
          .pj-card-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            flex-wrap: wrap;
          }

          .pj-card-meta {
            display: flex;
            align-items: center;
            gap: 20px;
          }

          .pj-card-client {
            font-family: var(--font-sans);
            font-size: 12px;
            font-weight: 400;
            color: rgba(247,244,241,0.35);
            letter-spacing: 0.04em;
          }

          .pj-meta-sep {
            width: 1px;
            height: 12px;
            background: rgba(247,244,241,0.12);
          }

          .pj-card-year {
            font-family: var(--font-sans);
            font-size: 12px;
            font-weight: 500;
            color: rgba(247,244,241,0.35);
            letter-spacing: 0.08em;
          }

          /* Tags */
          .pj-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            align-items: center;
          }

          .pj-tag {
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: rgba(247,244,241,0.5);
            border: 1px solid rgba(247,244,241,0.12);
            padding: 4px 10px;
            border-radius: 4px;
          }

          /* Botón Ver Proyecto */
          .pj-cta {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: transparent;
            border: 1px solid rgba(247,244,241,0.18);
            color: #f7f4f1;
            font-family: var(--font-sans);
            font-size: 10px;
            font-weight: 500;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            padding: 11px 22px;
            border-radius: 50px;
            cursor: pointer;
            white-space: nowrap;
            transition: background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
            flex-shrink: 0;
          }

          .pj-cta:hover {
            background: #f71422;
            border-color: #f71422;
            box-shadow: 0 8px 24px rgba(247,20,34,0.25);
          }

          /* Línea bottom de cada card — firma visual */
          .pj-card-line {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 1px;
            background: linear-gradient(90deg, rgba(247,20,34,0.22) 0%, transparent 60%);
          }

          /* Contador de proyectos — top right */
          .pj-counter {
            position: absolute;
            top: 28px;
            right: 56px;
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 500;
            letter-spacing: 0.26em;
            text-transform: uppercase;
            color: rgba(247,244,241,0.2);
            z-index: 2;
          }

          /* Page number */
          .pj-page-num {
            position: absolute;
            bottom: 22px;
            left: 64px;
            font-family: var(--font-sans);
            font-size: 10px;
            font-weight: 500;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: rgba(13,11,10,0.22);
            z-index: 15;
          }

          /* ── Mobile ──────────────────────────────────────────────── */
          @media (max-width: 767px) {
            .pj-header {
              padding: 56px 24px 36px;
            }

            .pj-track {
              margin: 0 16px 32px;
            }

            .pj-card-body {
              padding: 28px 28px 32px;
              border-radius: 0 16px 16px 16px;
            }

            .pj-card-num {
              right: 20px;
              top: 16px;
              font-size: clamp(70px, 20vw, 110px);
            }

            .pj-card-bottom {
              flex-direction: column;
              align-items: flex-start;
              gap: 14px;
            }

            .pj-page-num { left: 24px; }
          }
        `}</style>

        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="pj-header">
          <span className="pj-eyebrow">
            <span className="pj-eyebrow-line" />
            Proyectos
            <span className="pj-eyebrow-line" />
          </span>
          <h2 className="pj-heading">
            Mis <em>proyectos</em>
          </h2>
        </div>

        {/* ── Track — contenedor de cards ────────────────────────── */}
        <div className="pj-track">
          {PROJECTS.map((project, i) => (
            <div key={project.id} className="pj-card">
              {/* Tab de carpeta (via ::before CSS) */}
              <div className="pj-card-body">
                {/* Número decorativo de fondo */}
                <span className="pj-card-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Contador top-right */}
                <span className="pj-counter" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                </span>

                {/* Contenido principal */}
                <div className="pj-card-content">
                  <h3 className="pj-card-name">{project.name}</h3>

                  <div className="pj-card-bottom">
                    {/* Meta izq: cliente + año */}
                    <div className="pj-card-meta">
                      {project.client && (
                        <span className="pj-card-client">{project.client}</span>
                      )}
                      {project.client && <span className="pj-meta-sep" />}
                      <span className="pj-card-year">{project.year}</span>
                    </div>

                    {/* Tags */}
                    <div className="pj-tags">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="pj-tag">{tag}</span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="pj-tag">+{project.tags.length - 4}</span>
                      )}
                    </div>

                    {/* CTA */}
                    <button
                      className="pj-cta"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Ver proyecto ${project.name}`}
                    >
                      Ver proyecto ↗
                    </button>
                  </div>
                </div>

                {/* Línea bottom firma */}
                <div className="pj-card-line" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        {/* Page number */}
        <span className="pj-page-num">P. 004</span>
      </section>

      {/* ── Modal ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
