"use client";

/**
 * ── ARQUITECTURA: MANIFESTO — Scroll Word Highlight ───────────────
 *
 * Problema: Comunicar la filosofía de conversión de Gonzalo de forma
 *           memorable. No como un párrafo de body text, sino como
 *           una declaración que el usuario "descubre" activamente.
 * Solución: Sección pinned (ScrollTrigger pin:true) con el texto en
 *           pantalla completa. Las palabras están todas visibles pero
 *           casi invisibles (opacity muy baja). A medida que el usuario
 *           scrollea, cada palabra "aparece" secuencialmente:
 *           el color pasa de ghost → full dark, y una barra roja
 *           crece de izquierda a derecha debajo de cada palabra.
 * Por qué no reveal letra-a-letra: el usuario pidió explícitamente
 *           word-by-word. Las palabras como unidad semántica completa
 *           son más impactantes — el cerebro procesa el significado
 *           mientras ocurre la animación.
 * Por qué pin + scrub en vez de whileInView: whileInView dispara una
 *           sola vez y no se puede controlar la velocidad con el scroll.
 *           Con ScrollTrigger scrub, el usuario CONTROLA el ritmo de
 *           lectura — si para de scrollear, la animación para.
 *           Es interactividad narrativa real.
 */

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// ── Texto del manifesto — separado por palabras ───────────────────
// La coma en "presión," y el punto en "historia." quedan pegados
// a la palabra para que el underline los incluya (tipográficamente correcto)
const WORDS = [
  "El", "producto", "no", "es",
  "la", "interfaces,", "es", "el",
  "recorrido",
];

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const wordTexts = gsap.utils.toArray<HTMLElement>(".ms-word-text");
      const wordBars = gsap.utils.toArray<HTMLElement>(".ms-word-bar");

      // ── Timeline scrubbeada — 1 timeline, N palabras ──────────────
      // Cada palabra ocupa un slot proporcional del scroll total.
      // end: "+=2000" → 2000px de scroll para 11 palabras ≈ 182px/palabra.
      // scrub: 1.4 → el usuario siente que "controla" el reveal,
      //              con suficiente suavidad para que no sea brusco.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: "+=2200",
          scrub: 1.4,
          anticipatePin: 1,       // previene flash de posición al entrar en el pin
        },
      });

      wordTexts.forEach((textEl, i) => {
        const barEl = wordBars[i];

        // color: ghost → dark (texto "aparece")
        tl.to(
          textEl,
          { color: "#0d0b0a", duration: 0.55, ease: "none" },
          i === 0 ? 0.1 : ">-0.08"   // leve overlap para fluidez
        );

        // bar: scaleX 0→1 (underline rojo crece de izquierda a derecha)
        // Empieza cuando el texto ya está a ~40% de su reveal
        tl.to(
          barEl,
          { scaleX: 1, duration: 0.32, ease: "power1.out" },
          "<0.22"
        );
      });

      // Pausa al final — mantiene el estado completo visible un momento
      tl.to({}, { duration: 0.6 });

      return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="ms-section">
      <style>{`
        /* ── Manifesto — prefijo .ms- ─────────────────────────────── */

        .ms-section {
          position: relative;
          min-height: 100vh;
          background-color: #f7f4f1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px 64px 80px 140px; /* Mas padding a la izquierda para el nav */
          /* NO overflow: hidden — ScrollTrigger pin necesita el contexto exterior */
        }

        /* ── Label top-left ── */
        .ms-label {
          position: absolute;
          top: 28px;
          left: 140px; /* Corrección de overlap */
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #f71422;
          opacity: 0.9;
        }

        /* ── Contenedor del texto ── */
        /* max-width generous — queremos que el texto se rompa en pocas líneas
           y que cada una tenga peso visual. No queremos 4+ líneas cortas. */
        .ms-content {
          max-width: 1060px;
          /* line-height aplicado aquí para que aplique al bloque total */
        }

        /* ── Wrapper por palabra — inline-block permite el underline bar ──
         * Si usáramos display:inline el bar no podría tener width 100% del
         * contenedor padre de la palabra. Con inline-block, el word-wrap
         * ocupa exactamente el ancho del texto de esa palabra.
         */
        .ms-word-wrap {
          display: inline-block;
          vertical-align: bottom;         /* alinea todos los words en baseline */
          margin-right: 0.35em;           /* espacio entre palabras */
          margin-bottom: 0.2em;           /* espacio entre líneas */
          position: relative;
        }

        /* ── Texto de la palabra ──
         * color inicial: rgba(..., 0.11) — apenas visible sobre #f7f4f1.
         * Este valor está calibrado para que se "adivine" el texto sin
         * leerlo claramente. Fuerza al usuario a seguir el scroll para
         * revelar el contenido — intención narrativa pura.
         */
        .ms-word-text {
          display: block;
          font-family: var(--font-serif);
          font-style: italic;
          font-size: clamp(44px, 6.2vw, 90px);
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: 0.1em;
          word-spacing: 0.2em;
          color: rgba(13, 11, 10, 0.11);
          white-space: nowrap;
          transition: none; /* GSAP maneja todo — no queremos CSS transition interferiendo */
        }

        /* ── Barra roja underline ──
         * scaleX: 0 inicial → GSAP anima a scaleX: 1
         * transformOrigin: left center → crece de izquierda a derecha
         * border-radius: 1px → suaviza los extremos de la barra
         */
        .ms-word-bar {
          display: block;
          height: 3px;
          width: 100%;
          background-color: #f71422;
          transform: scaleX(0);
          transform-origin: left center;
          margin-top: 4px;
          border-radius: 1px;
        }

        /* ── Page number bottom-left ── */
        .ms-page-num {
          position: absolute;
          bottom: 28px;
          left: 140px; /* Corrección de overlap */
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(13, 11, 10, 0.22);
        }

        /* ── Línea decorativa top ── */
        .ms-top-line {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(13,11,10,0.06) 20%, rgba(13,11,10,0.06) 80%, transparent 100%);
        }

        /* ── Mobile ── */
        @media (max-width: 767px) {
          .ms-section {
            padding: 72px 24px 72px 80px;
          }
          .ms-label {
            left: 80px;
          }
          .ms-page-num {
            left: 80px;
          }
          .ms-word-wrap {
            margin-right: 0.22em;
            margin-bottom: 0.18em;
          }
        }
      `}</style>

      {/* Línea superior sutil */}
      <div className="ms-top-line" aria-hidden="true" />

      {/* Label */}
      <span className="ms-label">II. MANIFESTO</span>

      {/* ── Texto principal — cada palabra es un bloque animable ── */}
      <div className="ms-content">
        {WORDS.map((word, i) => (
          <span key={i} className="ms-word-wrap">
            <span className="ms-word-text">{word}</span>
            <span className="ms-word-bar" aria-hidden="true" />
          </span>
        ))}
      </div>

      {/* Page number */}
      <span className="ms-page-num">II.</span>
    </section>
  );
}
