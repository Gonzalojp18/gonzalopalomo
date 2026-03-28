/**
 * ── ARQUITECTURA: MARQUEE — Dual Track Infinite Scroll ────────────
 *
 * Problema: Comunicar el rango de servicios de una forma dinámica,
 *           que refuerce la sensación de movimiento y energía del portfolio.
 * Solución: Dos cintas de palabras con dirección opuesta (→ y ←)
 *           animadas con CSS keyframes puros. Cada cinta duplica su
 *           contenido para crear la ilusión de loop infinito sin saltos.
 * Por qué CSS puro y no GSAP: es un loop continuo y simple, sin
 *           lógica condicional ni scroll-trigger. CSS keyframes son
 *           más eficientes para animaciones perpetuas — se ejecutan
 *           en el compositor del browser sin tocar el JS thread.
 * Por qué duplicar el contenido (x2): al llegar al 50% del track,
 *           el segundo set de items es visualmente idéntico al primero.
 *           Al hacer translateX(-50%) el loop es perfecto — cero salto.
 */

// ── Palabras de cada cinta ──────────────────────────────────────────
// La cinta 1 alterna: italic serif (DM Serif) y normal sans (DM Sans)
// La cinta 2 alterna en orden inverso para romper la simetría visual

const ROW_1 = [
  { text: "UX/UI Design",              italic: true  },
  { text: "Development & Integration", italic: false },
  { text: "Thinking & Strategy",       italic: true  },
  { text: "Product Thinking & Flow Design",         italic: false },
  { text: "Digital Support",           italic: true  },
  { text: "Software Integration",      italic: false },
  { text: "Training",                  italic: true  },
  {text: "Product research",           italic: false },
  {text: "External API Integration",   italic: true  },
  {text: "Product Design",         italic: false },
];

const ROW_2 = [
  { text: "Software Integration",      italic: false },
  { text: "Training",                  italic: true  },
  { text: "Digital Support",           italic: false },
  { text: "Thinking & Strategy",       italic: true  },
  { text: "Product Thinking & Flow Design",         italic: false },
  { text: "UX/UI Design",              italic: true  },
  { text: "Development & Integration", italic: false },
  { text: "Product research",          italic: true  },
  { text: "External API Integration",  italic: false },
  { text: "Product Design",            italic: true  },
];

// ── Separador — dot rojo, como en la referencia ────────────────────
function Dot() {
  return <span className="mq-dot" aria-hidden="true">•</span>;
}

// ── Item individual — alterna serif italic y sans normal ───────────
function Item({ text, italic }: { text: string; italic: boolean }) {
  return (
    <span className={`mq-item ${italic ? "mq-item--italic" : "mq-item--normal"}`}>
      {text}
    </span>
  );
}

// ── Cinta — renderiza items + dots, duplicados para el loop ────────
function Track({
  items,
  direction,
}: {
  items: typeof ROW_1;
  direction: "left" | "right";
}) {
  // Duplicamos el array para que el loop sea invisible
  const doubled = [...items, ...items];

  return (
    <div className="mq-track-outer" aria-hidden="true">
      <div className={`mq-track ${direction === "right" ? "mq-track--right" : "mq-track--left"}`}>
        {doubled.map((item, i) => (
          <span key={i} className="mq-pair">
            <Item text={item.text} italic={item.italic} />
            <Dot />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="mq-section">
      <style>{`
        /* ── Marquee — prefijo .mq- ─────────────────────────────────── */

        .mq-section {
          position: relative;
          background-color: #f7f4f1;
          padding: 56px 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        /* Gradiente lateral que desvanece los extremos — efecto de cinta
         * que viene "de fuera de cuadro". No corta el overflow con clip,
         * sino que lo funde con el fondo — mucho más elegante. */
        .mq-section::before,
        .mq-section::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          width: 180px;
          z-index: 2;
          pointer-events: none;
        }

        .mq-section::before {
          left: 0;
          background: linear-gradient(to right, #f7f4f1 0%, transparent 100%);
        }

        .mq-section::after {
          right: 0;
          background: linear-gradient(to left, #f7f4f1 0%, transparent 100%);
        }

        /* ── Track outer — clip invisible ──
         * overflow: hidden en la sección rompería el pin de ScrollTrigger
         * del Manifesto. Por eso el clip está en el outer de cada track. */
        .mq-track-outer {
          overflow: hidden;
          width: 100%;
        }

        /* ── Track inner — el que se mueve ──
         * display: flex para que los items queden en línea.
         * width: max-content para que no se rompa en múltiples líneas.
         * Se anima translateX para que el GPU maneje la composición. */
        .mq-track {
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          will-change: transform;
        }

        /* ── Dirección → (cinta 1) ──────────────────────────────────
         * El track mide 2x el contenido. Al llegar a translateX(-50%)
         * el punto de inicio visual coincide con el original → loop perfecto.
         * Duración: 28s — calibrada para una velocidad de lectura cómoda
         * sin ser tan lenta que se sienta como un crawl. */
        .mq-track--right {
          animation: mq-scroll-right 28s linear infinite;
        }

        /* ── Dirección ← (cinta 2) ──────────────────────────────────
         * Empieza en -50% y termina en 0 → efecto de ir hacia la izquierda.
         * Velocidad levemente diferente (32s) para que las dos cintas
         * no se sincronicen visualmente — genera dinámica asimétrica. */
        .mq-track--left {
          animation: mq-scroll-left 32s linear infinite;
        }

        @keyframes mq-scroll-right {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        @keyframes mq-scroll-left {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }

        /* Pausa al hover sobre la sección — micro-interacción util */
        .mq-section:hover .mq-track {
          animation-play-state: paused;
        }

        /* ── Par item + dot ── */
        .mq-pair {
          display: inline-flex;
          align-items: center;
          gap: 20px;
          padding: 0 4px;
        }

        /* ── Dot separador ── */
        .mq-dot {
          color: #f71422;
          font-size: 18px;
          line-height: 1;
          flex-shrink: 0;
          /* Opacidad intermedia — el dot es puntuación, no protagonista */
          opacity: 0.85;
        }

        /* ── Item serif italic — para palabras con carácter editorial ── */
        .mq-item--italic {
          font-family: var(--font-serif);
          font-style: italic;
          font-weight: 400;
          font-size: clamp(22px, 2.2vw, 32px);
          letter-spacing: -0.01em;
          color: #0d0b0a;
        }

        /* ── Item sans normal — contraste directo con el italic ──
         * Un peso visual diferente al italic crea tensión tipográfica.
         * La misma técnica que usa Linear.app en sus cintas de features. */
        .mq-item--normal {
          font-family: var(--font-sans);
          font-style: normal;
          font-weight: 400;
          font-size: clamp(20px, 2vw, 28px);
          letter-spacing: 0.01em;
          color: rgba(13, 11, 10, 0.55);
        }

        /* ── Mobile ─────────────────────────────────────────────────
         * Velocidades más lentas en mobile para que sea legible al vuelo */
        @media (max-width: 767px) {
          .mq-section {
            padding: 44px 0;
            gap: 14px;
          }

          .mq-section::before,
          .mq-section::after {
            width: 60px;
          }

          .mq-track--right {
            animation-duration: 18s;
          }
          .mq-track--left {
            animation-duration: 22s;
          }

          .mq-item--italic {
            font-size: clamp(18px, 4.5vw, 26px);
          }
          .mq-item--normal {
            font-size: clamp(16px, 4vw, 22px);
          }
        }
      `}</style>

      {/* ── Cinta 1 — va hacia la derecha (→) ─────────────────────── */}
      <Track items={ROW_1} direction="right" />

      {/* ── Cinta 2 — va hacia la izquierda (←) ───────────────────── */}
      <Track items={ROW_2} direction="left" />
    </section>
  );
}
