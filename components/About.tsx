"use client";

/**
 * ── ARQUITECTURA: ABOUT — Floating Panel + Corner Images ──────────
 *
 * Problema: Comunicar los tipos de proyecto que acepta Gonzalo sin
 *           que se lea como una lista de features genérica.
 * Solución: Panel oscuro "flotante" centrado sobre fondo off-white,
 *           con 4 tarjetas de imagen en las esquinas que se solapan
 *           con el panel — efecto de composición editorial/revista.
 *           El panel entra con animación de flotación al hacer scroll,
 *           y continúa flotando suavemente (float loop infinito).
 * Por qué dos divs (outer + inner) para el centro:
 *           El outer usa negative-margins para el centrado CSS.
 *           El inner es el target de GSAP para y/opacity/scale.
 *           Si GSAP tocara el outer, sobrescribiría el centrado CSS.
 */

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// ── Servicios — desde myself.md §9 ────────────────────────────────
const SERVICES = [
  "Landing pages de alto impacto con storytelling",
  "SaaS y productos web desde cero o desde MVP a v2",
  "Rediseños de apps existentes con problemas de UX",
  "Dashboards de admin y sistemas internos",
];

// ── Esquinas — orden: TL, TR, BL, BR ──────────────────────────────
// gradientFrom/To: paleta de grises cálidos — simula fotografía B&W
// x/y de animación: cada imagen entra desde su propia esquina
const CORNERS = [
  {
    cls: "ab-img-tl",
    tag: "Landing Pages",
    gFrom: "#1c1714",
    gTo: "#2e2926",
    entryX: -26,
    entryY: -20,
    delay: 0.12,
    tagPos: "bottom",
  },
  {
    cls: "ab-img-tr",
    tag: "SaaS",
    gFrom: "#232221",
    gTo: "#181412",
    entryX: 26,
    entryY: -20,
    delay: 0.22,
    tagPos: "bottom",
  },
  {
    cls: "ab-img-bl",
    tag: "UX Redesign",
    gFrom: "#1a1817",
    gTo: "#292422",
    entryX: -26,
    entryY: 20,
    delay: 0.32,
    tagPos: "top",
  },
  {
    cls: "ab-img-br",
    tag: "Dashboards",
    gFrom: "#201e1c",
    gTo: "#161311",
    entryX: 26,
    entryY: 20,
    delay: 0.42,
    tagPos: "top",
  },
] as const;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // ── Desktop: panel flotante + imágenes desde esquinas ──────
      mm.add("(min-width: 768px)", () => {
        // Centro: entrada + float loop
        gsap.from(".ab-center-inner", {
          opacity: 0,
          y: 70,
          scale: 0.93,
          duration: 1.2,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
          onComplete() {
            // Float loop: -10px arriba, 3.4s, sine suave, infinito
            gsap.to(".ab-center-inner", {
              y: -10,
              duration: 3.4,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          },
        });

        // Imágenes: cada una entra desde su esquina con stagger
        CORNERS.forEach(({ cls, entryX, entryY, delay }) => {
          gsap.from(`.${cls}`, {
            opacity: 0,
            x: entryX,
            y: entryY,
            duration: 0.95,
            delay,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              once: true,
            },
          });
        });
      });

      // ── Mobile: entrada simple, sin float loop ──────────────────
      mm.add("(max-width: 767px)", () => {
        gsap.from(".ab-center-inner", {
          opacity: 0,
          y: 40,
          duration: 1.0,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="ab-section">
      <style>{`
        /* ── About — prefijo .ab- ─────────────────────────────────── */

        .ab-section {
          position: relative;
          background-color: #f7f4f1;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          /* Más padding vertical — la sección necesita respiro para que
           * las cards esquina puedan sobresalir sin que la sección
           * se sienta aplastada por la siguiente */
          padding: 80px 0 80px 140px; /* Padding izquierdo para clearing the SideNav */
          overflow: hidden;
        }

        /* ── Label top-left ── */
        .ab-label {
          position: absolute;
          top: 28px;
          left: 140px; /* despejar SideNav */
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: rgba(13, 11, 10, 0.32);
        }

        /* ── Wrapper: contenedor de toda la composición ──
         * Dimensiones fijas para que las imágenes absolutas
         * tengan un punto de referencia preciso.
         * Las imágenes en esquinas se solapan con el panel central.
         */
        .ab-wrapper {
          position: relative;
          /* El wrapper es casi full-width — las cards esquina necesitan
           * espacio para sobresalir hacia los bordes del viewport.
           * max-width elevado para dar room a la composición. */
          width: calc(100% - 80px);
          max-width: 1280px;
          /* Altura aumentada: la referencia tiene cards que casi tocan
           * los bordes superior e inferior de la sección */
          height: 780px;
        }

        /* ── Centro outer: centrado con negative margins (NO transform)
         * GSAP anima el inner — si se usara transform en el outer
         * GSAP lo sobreescribiría al animar y/scale.
         * z-index: auto → no crea stacking context propio,
         * permitiendo que ab-center-content (z:4) supere a las imágenes (z:3).
         */
        .ab-center-outer {
          position: absolute;
          left: 50%;
          top: 50%;
          /* Panel dominante: 78% del wrapper — casi full-width como la referencia.
           * Las cards esquina quedan como detalle periférico, no como protagonistas. */
          width: 78%;
          height: 600px;
          margin-left: -39%;
          margin-top: -300px;
          z-index: auto;
        }

        /* ── Centro inner: GSAP target ──
         * Solo es contenedor de posición y animación.
         * El fondo y el contenido están en capas separadas para
         * resolver el z-index: imágenes (3) quedan entre el fondo (2)
         * y el texto (4), por eso el texto SIEMPRE está sobre las imágenes.
         */
        .ab-center-inner {
          position: relative;
          width: 100%;
          height: 100%;
        }

        /* Capa 1: fondo oscuro del panel (debajo de imágenes) */
        .ab-center-bg {
          position: absolute;
          inset: 0;
          background-color: #241f1d;
          border-radius: 20px;
          z-index: 2;
          box-shadow:
            0 2px 4px rgba(13,11,10,0.04),
            0 30px 80px rgba(13,11,10,0.18),
            0 60px 120px rgba(13,11,10,0.10);
        }

        /* Capa 2: contenido de texto (encima de imágenes) */
        .ab-center-content {
          position: relative;
          z-index: 4;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 24px;
          padding: 44px 60px;
        }

        /* ── Eyebrow ── */
        .ab-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #f71422;
        }

        .ab-eyebrow-line {
          display: inline-block;
          width: 18px;
          height: 1px;
          background: #f71422;
        }

        /* ── Heading ── */
        .ab-heading {
          font-family: var(--font-serif);
          font-size: clamp(28px, 2.8vw, 40px);
          font-weight: 400;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: #f7f4f1;
        }

        .ab-heading em {
          color: #f71422;
          font-style: italic;
        }

        /* ── Lista de servicios ── */
        .ab-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ab-list-item {
          display: flex;
          align-items: baseline;
          gap: 12px;
          font-family: var(--font-sans);
          font-size: clamp(12px, 1.1vw, 14px);
          font-weight: 300;
          line-height: 1.5;
          color: rgba(247, 244, 241, 0.65);
        }

        /* Guión decorativo en acento */
        .ab-list-dash {
          flex-shrink: 0;
          font-family: var(--font-sans);
          font-weight: 400;
          color: #f71422;
          font-size: 13px;
          line-height: 1;
          margin-top: 2px;
        }

        /* ── CTA Button — pill, inline ── */
        .ab-cta {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          align-self: flex-start;
          margin-top: 8px;
          background: transparent;
          border: 1px solid rgba(247, 244, 241, 0.18);
          color: #f7f4f1;
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 50px;
          transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
        }

        .ab-cta:hover {
          background: #f71422;
          border-color: #f71422;
          color: #f7f4f1;
        }

        .ab-cta-arrow {
          font-size: 13px;
          transition: transform 0.25s ease;
        }

        .ab-cta:hover .ab-cta-arrow {
          transform: translate(2px, -2px);
        }

        /* ── Corner image slots ──────────────────────────────────────
         * z-index: 3 → encima del fondo del panel (z:2)
         *             pero debajo del contenido de texto (z:4).
         * Así las imágenes se "enciman" visualmente al panel
         * sin cubrir el texto.
         */
        .ab-img-slot {
          position: absolute;
          z-index: 3;
          border-radius: 14px;
          overflow: hidden;
          box-shadow:
            0 4px 16px rgba(13,11,10,0.10),
            0 16px 48px rgba(13,11,10,0.12);
        }

        /* ── Dimensiones ajustadas — cards más chicas en relación al panel ──
         * El panel ahora es mucho más dominante (78%). Las cards son el
         * acento periférico, no el contrapeso. Reducción ~16-18px en ancho
         * y ~14px en alto respecto a la iteración anterior. */
        .ab-img-tl { left: -20px;  top: -20px;    width: 322px; height: 242px; }
        .ab-img-tr { right: -20px; top: -20px;    width: 342px; height: 258px; }
        .ab-img-bl { left: -20px;  bottom: -20px; width: 314px; height: 234px; }
        .ab-img-br { right: -20px; bottom: -20px; width: 332px; height: 248px; }

        /* ── Placeholder de imagen — dark gradient cálido ──
         * Simula fotografía B&W de alta calidad.
         * Reemplazar con next/image o <img> cuando haya screenshots reales.
         * El gradient usa los tonos de la paleta oscura (cálido, no frío).
         */
        .ab-img-placeholder {
          width: 100%;
          height: 100%;
          position: relative;
        }

        /* Gradientes distintos por slot */
        .ab-img-tl .ab-img-placeholder {
          background: linear-gradient(145deg, #1c1714 0%, #2e2926 55%, #201d1b 100%);
        }
        .ab-img-tr .ab-img-placeholder {
          background: linear-gradient(220deg, #181412 0%, #232221 50%, #1a1614 100%);
        }
        .ab-img-bl .ab-img-placeholder {
          background: linear-gradient(135deg, #1a1817 0%, #292422 60%, #161210 100%);
        }
        .ab-img-br .ab-img-placeholder {
          background: linear-gradient(160deg, #201e1c 0%, #161311 55%, #1e1b19 100%);
        }

        /* Textura sutil sobre el placeholder */
        .ab-img-placeholder::after {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-radial-gradient(
            circle at 30% 40%,
            rgba(247,244,241,0.018) 0px,
            transparent 2px
          );
          pointer-events: none;
        }

        /* ── Tag de tipo de proyecto ── */
        .ab-tag {
          position: absolute;
          background: #f71422;
          color: #f7f4f1;
          font-family: var(--font-sans);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          padding: 5px 10px;
          border-radius: 3px;
          left: 12px;
          white-space: nowrap;
          z-index: 3;
        }

        /* TL: tag arriba (visible desde el panel) */
        .ab-img-tl .ab-tag { bottom: 12px; }
        .ab-img-tr .ab-tag { bottom: 12px; }
        .ab-img-bl .ab-tag { top: 12px; }
        .ab-img-br .ab-tag { top: 12px; }

        /* ── Page number ── */
        .ab-page-num {
          position: absolute;
          bottom: 28px;
          left: 140px; /* despejar SideNav */
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(13, 11, 10, 0.22);
        }

        /* ── Tablet — reduce cards pero mantiene composición ─────── */
        @media (max-width: 1100px) {
          .ab-wrapper { height: 680px; }
          .ab-img-tl { width: 264px; height: 196px; }
          .ab-img-tr { width: 278px; height: 210px; }
          .ab-img-bl { width: 256px; height: 190px; }
          .ab-img-br { width: 270px; height: 202px; }
          .ab-center-outer { height: 520px; margin-top: -260px; }
        }

        /* ── Mobile ─────────────────────────────────────────────── */
        @media (max-width: 767px) {
          .ab-section {
            padding: 72px 24px 80px 80px;
          }

          .ab-label { left: 80px; }
          .ab-page-num { left: 80px; }

          /* En mobile: layout lineal, imágenes ocultas */
          .ab-wrapper {
            width: 100%;
            height: auto;
          }

          .ab-center-outer {
            position: relative;
            left: auto;
            top: auto;
            width: 100%;
            height: auto;
            margin: 0;
          }

          .ab-center-inner {
            height: auto;
          }

          .ab-center-bg {
            border-radius: 16px;
          }

          .ab-center-content {
            padding: 36px 28px;
          }

          .ab-img-slot {
            display: none;
          }
        }
      `}</style>

      {/* Label */}
      <span className="ab-label">III. ABOUT</span>

      {/* ── Composición principal ─────────────────────────────────── */}
      <div className="ab-wrapper">

        {/* ── Imágenes esquinas ── */}
        {CORNERS.map(({ cls, tag }) => (
          <div key={cls} className={`ab-img-slot ${cls}`}>
            {/* Reemplazar por <Image> de next/image con screenshot real */}
            <div className="ab-img-placeholder" aria-hidden="true" />
            <span className="ab-tag">• {tag}</span>
          </div>
        ))}

        {/* ── Panel central ── */}
        <div className="ab-center-outer">
          <div className="ab-center-inner">

            {/* Capa fondo — z:2, debajo de imágenes */}
            <div className="ab-center-bg" aria-hidden="true" />

            {/* Capa contenido — z:4, siempre sobre imágenes */}
            <div className="ab-center-content">

              {/* Eyebrow */}
              <span className="ab-eyebrow">
                <span className="ab-eyebrow-line" aria-hidden="true" />
                Sobre mí
                <span className="ab-eyebrow-line" aria-hidden="true" />
              </span>

              {/* Heading */}
              <h2 className="ab-heading">
                Disfruto de<br />
                <em>proyectos como</em>
              </h2>

              {/* Lista */}
              <ul className="ab-list">
                {SERVICES.map((service, i) => (
                  <li key={i} className="ab-list-item">
                    <span className="ab-list-dash" aria-hidden="true">—</span>
                    {service}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a href="#projects" className="ab-cta">
                Ver proyectos
                <span className="ab-cta-arrow">↗</span>
              </a>

            </div>
          </div>
        </div>

      </div>

      <span className="ab-page-num">III.</span>
    </section>
  );
}
