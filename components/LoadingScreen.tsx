"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function LoadingScreen() {
  const screenRef  = useRef<HTMLDivElement>(null);
  const numRef     = useRef<HTMLSpanElement>(null);
  const lineRef    = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const screen = screenRef.current;
    const num    = numRef.current;
    const line   = lineRef.current;
    if (!screen || !num || !line) return;

    const obj = { val: 0 };

    const tl = gsap.timeline();

    // Entrada de elementos decorativos
    tl.from(".ls-meta", {
      opacity: 0,
      y: 8,
      duration: 0.5,
      stagger: 0.08,
      ease: "power2.out",
    }, 0);

    tl.from(".ls-label", {
      opacity: 0,
      duration: 0.4,
      ease: "power2.out",
    }, 0.3);

    // Contador 0 → 100 con progreso de línea sincronizado
    tl.to(obj, {
      val: 100,
      duration: 2.6,
      ease: "power1.inOut",
      onUpdate: () => {
        const v = Math.round(obj.val);
        if (num)  num.textContent  = String(v).padStart(2, "0");
        if (line) gsap.set(line, { scaleX: obj.val / 100 });
      },
    }, 0.2);

    // Pausa breve en 100
    tl.to({}, { duration: 0.35 });

    // Exit: pantalla sube
    tl.to(screen, {
      yPercent: -100,
      duration: 0.9,
      ease: "power3.inOut",
      onComplete: () => setDone(true),
    });

    return () => { tl.kill(); };
  }, []);

  if (done) return null;

  return (
    <div ref={screenRef} className="ls-screen">
      <style>{`
        /* ── Loading Screen — prefijo .ls- ── */

        .ls-screen {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: #0d0b0a;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 32px 48px 40px;
          overflow: hidden;
          will-change: transform;
        }

        /* ── Top meta bar ── */
        .ls-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .ls-meta {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: rgba(247, 244, 241, 0.22);
        }

        .ls-meta-accent {
          color: rgba(247, 20, 34, 0.45);
        }

        /* ── Centro: número enorme ── */
        .ls-center {
          flex: 1;
          display: flex;
          align-items: flex-end;
          padding-bottom: 12px;
        }

        .ls-number-wrap {
          display: flex;
          align-items: flex-end;
          gap: 0;
          line-height: 0.85;
        }

        .ls-num {
          font-family: var(--font-sans);
          font-size: clamp(120px, 22vw, 280px);
          font-weight: 500;
          color: #f71422;
          letter-spacing: -0.04em;
          font-variant-numeric: tabular-nums;
          display: block;
          min-width: 2ch;
        }

        .ls-pct {
          font-family: var(--font-serif);
          font-size: clamp(36px, 6vw, 80px);
          font-style: italic;
          color: rgba(247, 20, 34, 0.5);
          padding-bottom: 0.12em;
          margin-left: 8px;
        }

        /* ── Bottom: línea de progreso + label ── */
        .ls-bottom {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .ls-label {
          font-family: var(--font-sans);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: rgba(247, 244, 241, 0.18);
        }

        /* Track de la línea */
        .ls-line-track {
          width: 100%;
          height: 1px;
          background: rgba(247, 20, 34, 0.1);
          position: relative;
          overflow: visible;
        }

        /* Fill de la línea — scaleX 0→1 via GSAP */
        .ls-line-fill {
          position: absolute;
          inset: 0;
          background: #f71422;
          transform-origin: left center;
          transform: scaleX(0);
          will-change: transform;
        }

        /* Dot en el extremo derecho de la línea */
        .ls-line-fill::after {
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #f71422;
          transform: translateY(-50%);
        }

        /* ── Mobile ── */
        @media (max-width: 767px) {
          .ls-screen { padding: 28px 28px 36px; }
          .ls-num { font-size: clamp(96px, 26vw, 160px); }
          .ls-pct { font-size: clamp(28px, 8vw, 48px); }
        }
      `}</style>

      {/* Top */}
      <div className="ls-top">
        <span className="ls-meta">gonzalopalomo.dev</span>
        <span className="ls-meta ls-meta-accent">Vol. 1 — 2026</span>
      </div>

      {/* Centro — número */}
      <div className="ls-center">
        <div className="ls-number-wrap">
          <span ref={numRef} className="ls-num">00</span>
          <span className="ls-pct">%</span>
        </div>
      </div>

      {/* Bottom — línea de progreso */}
      <div className="ls-bottom">
        <span className="ls-label">Cargando portfolio</span>
        <div className="ls-line-track">
          <span ref={lineRef} className="ls-line-fill" />
        </div>
      </div>
    </div>
  );
}
