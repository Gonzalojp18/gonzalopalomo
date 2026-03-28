"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".ft-reveal", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(".ft-name", {
        opacity: 0,
        y: 40,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={sectionRef} className="ft-section">
      <style>{`
        /* ── Footer — prefijo .ft- ──────────────────────────────── */

        .ft-section {
          position: relative;
          min-height: 50vh;
          background: #f5f1ee;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 60px 64px 40px;
          overflow: hidden;
        }

        /* ── Línea superior ─────────────────────────────────────── */
        .ft-rule {
          position: absolute;
          top: 0;
          left: 64px;
          right: 64px;
          height: 1px;
          background: linear-gradient(
            90deg,
            rgba(13,11,10,0.15) 0%,
            rgba(247,20,34,0.35) 40%,
            rgba(13,11,10,0.08) 100%
          );
        }

        /* ── Nombre grande ──────────────────────────────────────── */
        .ft-name-wrap {
          overflow: hidden;
          line-height: 0.88;
          margin-bottom: auto;
        }

        .ft-name {
          font-family: var(--font-sans);
          font-size: clamp(30px, 9vw, 100px);
          font-style: normal;
          font-weight: 500;
          text-transform: uppercase;
          color: #1d1b1b;
          white-space: nowrap;
          letter-spacing: -0.01em;
          line-height: 0.88;
          display: block;
          text-align: center;

        }

        /* ── Fila central: links + back to top ─────────────────── */
        .ft-mid {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: 40px;
          margin-bottom: 32px;
        }

        .ft-links {
          display: flex;
          gap: 36px;
          align-items: center;
        }

        .ft-link {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #0d0b0a;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s ease;
        }
        .ft-link:hover { color: #f71422; }

        .ft-link-arrow {
          font-size: 10px;
          opacity: 0.5;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .ft-link:hover .ft-link-arrow {
          opacity: 1;
          transform: translate(2px, -2px);
        }

        /* ── Back to top ────────────────────────────────────────── */
        .ft-back {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(13,11,10,0.45);
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0;
          transition: color 0.2s ease;
        }
        .ft-back:hover { color: #f71422; }
        .ft-back-arrow {
          font-size: 14px;
          transition: transform 0.25s ease;
        }
        .ft-back:hover .ft-back-arrow { transform: translateY(-3px); }

        /* ── Bottom bar: copyright ──────────────────────────────── */
        .ft-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 1px solid rgba(13,11,10,0.08);
        }

        .ft-copy {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(13,11,10,0.38);
        }

        .ft-copy em {
          font-style: normal;
          color: rgba(13,11,10,0.55);
        }

        .ft-built {
          font-family: var(--font-sans);
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(13,11,10,0.25);
        }

        /* ── Mobile ─────────────────────────────────────────────── */
        @media (max-width: 767px) {
          .ft-section {
            padding: 48px 24px 32px;
            min-height: 50vh;
          }
          .ft-rule { left: 24px; right: 24px; }
          .ft-name { font-size: clamp(40px, 13vw, 72px); }
          .ft-mid {
            flex-direction: column;
            align-items: flex-start;
            gap: 28px;
            margin-top: 32px;
            margin-bottom: 24px;
          }
          .ft-links { flex-wrap: wrap; gap: 20px; }
          .ft-bottom { flex-direction: column; gap: 8px; align-items: flex-start; }
        }
      `}</style>

      <div className="ft-rule" />

      {/* ── Nombre grande ─────────────────────────────────────── */}
      <div className="ft-name-wrap">
        <span className="ft-name">Gonzalo Palomo</span>
      </div>

      {/* ── Links + Back to top ───────────────────────────────── */}
      <div className="ft-mid ft-reveal">
        <nav className="ft-links" aria-label="Redes y contacto">
          <a
            href="https://www.linkedin.com/in/gonzalopalomo/"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-link"
          >
            LinkedIn <span className="ft-link-arrow">↗</span>
          </a>
          <a
            href="https://github.com/gonzalopalomo"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-link"
          >
            GitHub <span className="ft-link-arrow">↗</span>
          </a>
          <a
            href="https://medium.com/@gonzalopalomo"
            target="_blank"
            rel="noopener noreferrer"
            className="ft-link"
          >
            Medium <span className="ft-link-arrow">↗</span>
          </a>
        </nav>

        <button className="ft-back" onClick={scrollToTop} aria-label="Volver al inicio">
          Back to top <span className="ft-back-arrow">↑</span>
        </button>
      </div>

      {/* ── Copyright ─────────────────────────────────────────── */}
      <div className="ft-bottom ft-reveal">
        <p className="ft-copy">
          © 2026 <em>Gonzalo Palomo</em> — Todos los derechos reservados
        </p>
        <span className="ft-built">Diseñado & desarrollado en Argentina</span>
      </div>
    </footer>
  );
}
