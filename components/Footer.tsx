"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const SOCIAL_LINKS = [
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/gonzalopalomo/" },
  { label: "GitHub",    href: "https://github.com/gonzalopalomo"           },
  { label: "Medium",    href: "https://medium.com/@gonzalopalomo"          },
  { label: "Instagram", href: "https://www.instagram.com/gonzalopalomo"    },
];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".ft-reveal", {
        opacity: 0,
        y: 22,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer ref={sectionRef} className="ft-section">
      <style>{`
        /* ── Footer — prefijo .ft- ── */

        .ft-section {
          position: relative;
          background: #f5f1ee;
          padding: 72px 64px 48px;
          overflow: hidden;
        }

        /* Línea superior */
        .ft-rule {
          position: absolute;
          top: 0; left: 64px; right: 64px;
          height: 1px;
          background: linear-gradient(
            90deg,
            rgba(247,20,34,0.5) 0%,
            rgba(13,11,10,0.1)  60%,
            transparent 100%
          );
        }

        /* ── Layout dos columnas ── */
        .ft-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }

        /* ── Columna izquierda ── */

        .ft-heading {
          font-family: var(--font-serif);
          font-size: clamp(52px, 7vw, 96px);
          font-style: italic;
          color: #0d0b0a;
          line-height: 0.92;
          margin-bottom: 28px;
          letter-spacing: -0.02em;
        }
        .ft-heading em {
          color: #f71422;
          font-style: normal;
        }

        .ft-sub {
          font-family: var(--font-sans);
          font-size: 14px;
          line-height: 1.75;
          color: rgba(13,11,10,0.52);
          max-width: 380px;
          margin-bottom: 32px;
        }

        /* Mail con flecha */
        .ft-mail {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 600;
          color: #0d0b0a;
          text-decoration: none;
          border-bottom: 1px solid rgba(13,11,10,0.2);
          padding-bottom: 4px;
          transition: color 0.2s, border-color 0.2s;
          margin-bottom: 48px;
        }
        .ft-mail:hover { color: #f71422; border-color: #f71422; }
        .ft-mail-arrow {
          font-size: 16px;
          transition: transform 0.25s ease;
        }
        .ft-mail:hover .ft-mail-arrow { transform: translate(3px, -3px); }

        /* Sección de redes */
        .ft-social-label {
          font-family: var(--font-sans);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(13,11,10,0.3);
          margin-bottom: 16px;
        }

        .ft-social-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .ft-social-link {
          font-family: var(--font-sans);
          font-size: 18px;
          font-weight: 500;
          color: rgba(13,11,10,0.55);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 0;
          border-bottom: 1px solid rgba(13,11,10,0.06);
          transition: color 0.2s ease;
          width: fit-content;
        }
        .ft-social-link:last-child { border-bottom: none; }
        .ft-social-link:hover { color: #f71422; }
        .ft-social-link-arrow {
          font-size: 12px;
          opacity: 0;
          transform: translate(-4px, 2px);
          transition: opacity 0.2s, transform 0.2s;
        }
        .ft-social-link:hover .ft-social-link-arrow {
          opacity: 1;
          transform: translate(0px, -1px);
        }

        /* ── Columna derecha ── */
        .ft-right {
          display: flex;
          flex-direction: column;
          gap: 32px;
          padding-top: 8px;
        }

        .ft-name-block {}

        .ft-name-eyebrow {
          font-family: var(--font-sans);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: rgba(247,20,34,0.6);
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .ft-name-eyebrow::before {
          content: '';
          display: block;
          width: 18px;
          height: 1px;
          background: #f71422;
        }

        .ft-name {
          font-family: var(--font-sans);
          font-size: clamp(28px, 3.5vw, 52px);
          font-weight: 500;
          text-transform: uppercase;
          color: #0d0b0a;
          letter-spacing: -0.01em;
          line-height: 1.0;
        }

        .ft-name-sub {
          font-family: var(--font-serif);
          font-size: clamp(14px, 1.4vw, 18px);
          font-style: italic;
          color: rgba(13,11,10,0.38);
          margin-top: 10px;
        }

        /* Back to top — centrado bajo el grid */
        .ft-back-wrap {
          display: flex;
          justify-content: center;
          margin-top: 48px;
          margin-bottom: 8px;
        }

        .ft-back {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(13,11,10,0.35);
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s;
        }
        .ft-back:hover { color: #f71422; }
        .ft-back-arrow {
          font-size: 14px;
          transition: transform 0.25s ease;
        }
        .ft-back:hover .ft-back-arrow { transform: translateY(-3px); }

        /* ── Copyright bar ── */
        .ft-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid rgba(13,11,10,0.07);
        }

        .ft-copy {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(13,11,10,0.3);
        }
        .ft-copy em { font-style: normal; color: rgba(13,11,10,0.45); }

        .ft-built {
          font-family: var(--font-sans);
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(13,11,10,0.2);
        }

        /* ── Mobile ── */
        @media (max-width: 767px) {
          .ft-section  { padding: 56px 24px 40px; }
          .ft-rule     { left: 24px; right: 24px; }
          .ft-grid     { grid-template-columns: 1fr; gap: 52px; }
          .ft-right    { padding-top: 0; }
          .ft-back     { margin-top: 32px; }
          .ft-bottom   { flex-direction: column; gap: 8px; align-items: flex-start; margin-top: 40px; }
        }
      `}</style>

      <div className="ft-rule" />

      <div className="ft-grid">

        {/* ── Columna izquierda ── */}
        <div>
          <h2 className="ft-heading ft-reveal">
            Conectemos<br />
            y creemos algo <em>real.</em>
          </h2>

          <p className="ft-sub ft-reveal">
            Contame tu proyecto. Trabajemos juntos para convertir tu idea en un producto que funcione, se vea bien y genere resultados.
          </p>

          <a
            href="mailto:gonzalopalomodev@gmail.com"
            className="ft-mail ft-reveal"
          >
            <span className="ft-mail-arrow">→</span>
            gonzalopalomodev@gmail.com
          </a>
        </div>

        {/* ── Columna derecha ── */}
        <div className="ft-right ft-reveal">
          <div className="ft-name-block">
            <p className="ft-name-eyebrow">Desarrollador & Diseñador</p>
            <div className="ft-name">
              Gonzalo<br />Palomo
            </div>
            <p className="ft-name-sub">Full Stack Developer — Product Designer</p>
          </div>

          <div>
            <p className="ft-social-label">Redes</p>
            <nav className="ft-social-list">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-social-link"
                >
                  {s.label}
                  <span className="ft-social-link-arrow">↗</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

      </div>

      {/* ── Volver al inicio — centrado ── */}
      <div className="ft-back-wrap ft-reveal">
        <button className="ft-back" onClick={scrollToTop}>
          Volver al inicio <span className="ft-back-arrow">↑</span>
        </button>
      </div>

      {/* ── Copyright ── */}
      <div className="ft-bottom ft-reveal">
        <p className="ft-copy">© 2026 <em>Gonzalo Palomo</em> — Todos los derechos reservados</p>
        <span className="ft-built">Diseñado & desarrollado en Argentina</span>
      </div>
    </footer>
  );
}
