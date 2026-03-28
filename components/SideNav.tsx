"use client";

import { useState, useRef, useEffect } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const NAV_LINKS = [
  { num: "I.", label: "INCIO",       href: "#hero"       },
  { num: "II.", label: "MANIFIESTO", href: "#manifesto"  },
  { num: "III.", label: "SOBRE MI",     href: "#about"      },
  { num: "IV.", label: "PROYECTOS", href: "#proyectos"  },
];

const SECTION_IDS = ["hero", "manifesto", "about", "proyectos"];

export default function SideNav() {
  const [isOpen, setIsOpen]       = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const overlayRef  = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const barFillRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // ── Scroll-driven: activa sección + llena la barra de progreso ───
  useEffect(() => {
    const triggers: ReturnType<typeof ScrollTrigger.create>[] = [];

    SECTION_IDS.forEach((id, i) => {
      const el = document.getElementById(id);
      if (!el) return;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end:   "bottom 55%",
        onEnter:     () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
        onUpdate: (self) => {
          const fill = barFillRefs.current[i];
          if (fill) gsap.set(fill, { scaleY: self.progress });
        },
        onLeave: () => {
          const fill = barFillRefs.current[i];
          if (fill) gsap.set(fill, { scaleY: 1 });
        },
        onLeaveBack: () => {
          const fill = barFillRefs.current[i];
          if (fill) gsap.set(fill, { scaleY: 0 });
        },
      });

      triggers.push(st);
    });

    return () => triggers.forEach((t) => t.kill());
  }, []);

  // ── Overlay animation ─────────────────────────────────────────────
  useGSAP(() => {
    if (!overlayRef.current) return;
    if (isOpen) {
      gsap.to(overlayRef.current, { autoAlpha: 1, duration: 0.6, ease: "power3.inOut" });
      gsap.fromTo(
        ".overlay-link",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
    } else {
      gsap.to(overlayRef.current, { autoAlpha: 0, duration: 0.5, ease: "power3.inOut" });
    }
  }, [isOpen]);

  // ── Scroll suave al hacer click ───────────────────────────────────
  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav ref={containerRef} className="side-nav-container">
      <style>{`
        /* ── Side Nav ── */
        .side-nav-container {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 80px;
          z-index: 50;
          display: flex;
          flex-direction: column;
          background-color: var(--color-dark);
          border-right: 1px solid rgba(247,244,241,0.05);
        }

        /* ── Hamburger ── */
        .menu-toggle-wrap {
          height: 100px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-bottom: 1px solid rgba(247,244,241,0.08);
          flex-shrink: 0;
        }

        .menu-toggle {
          width: 40px;
          height: 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          background: transparent;
          border: none;
          z-index: 60;
        }

        .menu-line {
          width: 30px;
          height: 2px;
          background-color: #f7f4f1;
          transition: transform 0.4s cubic-bezier(0.25,1,0.5,1), background-color 0.3s;
        }
        .menu-toggle:hover .menu-line { background-color: #f71422; }
        .menu-toggle.is-open .line-1 { transform: translateY(8px) rotate(45deg); }
        .menu-toggle.is-open .line-2 { transform: translateY(-8px) rotate(-45deg); }

        /* ── Links verticales ── */
        .vertical-links {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .v-link {
          position: relative;
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: rgba(247,244,241,0.28);
          text-transform: uppercase;
          cursor: pointer;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          padding: 24px 0;
          border-bottom: 1px solid rgba(247,244,241,0.06);
          transition: color 0.35s ease;
          user-select: none;
        }

        .v-link:hover,
        .v-link.is-active { color: #f7f4f1; }

        /* ── Barra de progreso ── */
        /* Track: línea sutil sobre el borde derecho del nav */
        .v-progress-track {
          position: absolute;
          right: 0;
          top: 0;
          width: 2px;
          height: 100%;
          background: rgba(247,244,241,0.06);
          overflow: hidden;
        }

        /* Fill: se escala de 0 → 1 en Y (transform-origin top) via GSAP */
        .v-progress-fill {
          position: absolute;
          inset: 0;
          background: #f71422;
          transform-origin: top center;
          transform: scaleY(0);
          will-change: transform;
        }

        /* ── Número ── */
        .v-num {
          display: inline-block;
          transform: rotate(180deg);
          color: #f71422;
          font-size: 9px;
          margin-bottom: 8px;
          opacity: 0.7;
        }
        .v-link.is-active .v-num { opacity: 1; }

        /* ── Label (expand on hover/active) ── */
        .v-label-wrap {
          display: inline-block;
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transform: rotate(180deg);
          transition:
            max-height 0.4s cubic-bezier(0.25,1,0.5,1),
            opacity 0.3s ease;
          margin-bottom: 0;
        }

        .v-link:hover .v-label-wrap,
        .v-link.is-active .v-label-wrap {
          max-height: 160px;
          opacity: 1;
          margin-bottom: 12px;
        }

        /* ── Connect block ── */
        .connect-block {
          height: 120px;
          background-color: #f71422;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          transition: background-color 0.3s ease, opacity 0.3s ease;
          text-decoration: none;
          flex-shrink: 0;
        }
        .connect-block:hover { opacity: 0.85; }

        .connect-text-wrap {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #f7f4f1;
        }

        .connect-arrow {
          display: inline-block;
          transform: rotate(45deg);
          font-weight: bold;
          font-size: 14px;
        }

        /* ── Fullscreen Overlay ── */
        .menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: #0d0b0a;
          z-index: 40;
          display: flex;
          align-items: center;
          justify-content: center;
          visibility: hidden;
          opacity: 0;
        }

        .overlay-nav {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .overlay-link {
          font-family: var(--font-serif);
          font-size: clamp(40px, 6vw, 80px);
          color: #f7f4f1;
          text-decoration: none;
          line-height: 1;
          display: flex;
          align-items: center;
          gap: 24px;
          opacity: 0;
        }

        .overlay-num {
          font-family: var(--font-sans);
          font-size: clamp(12px, 1.5vw, 18px);
          color: #f71422;
          font-weight: 500;
        }

        .overlay-link-text {
          position: relative;
          display: inline-block;
        }

        .overlay-link-text::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0%;
          height: 1px;
          background-color: #f71422;
          transition: width 0.45s cubic-bezier(0.25,0.1,0.25,1);
        }
        .overlay-link:hover .overlay-link-text::after { width: 100%; }

        /* ── Mobile ── */
        @media (max-width: 767px) {
          .side-nav-container { width: 52px; }
          .v-link { font-size: 9px; padding: 20px 0; }
          .connect-block { height: 90px; }
          .connect-text-wrap { font-size: 9px; }
        }
      `}</style>

      {/* ── Hamburger ── */}
      <div className="menu-toggle-wrap">
        <button
          className={`menu-toggle ${isOpen ? "is-open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <div className="menu-line line-1" />
          <div className="menu-line line-2" />
        </button>
      </div>

      {/* ── Links con barra de progreso ── */}
      <div className="vertical-links">
        {NAV_LINKS.map((link, i) => (
          <div
            key={link.num}
            className={`v-link ${activeIndex === i ? "is-active" : ""}`}
            onClick={() => handleNavClick(link.href)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && handleNavClick(link.href)}
          >
            {/* Barra de progreso — borde derecho */}
            <span className="v-progress-track">
              <span
                className="v-progress-fill"
                ref={(el) => { barFillRefs.current[i] = el; }}
              />
            </span>

            <span className="v-label-wrap">
              <span className="v-label">{link.label}</span>
            </span>
            <span className="v-num">{link.num}</span>
          </div>
        ))}
      </div>

      {/* ── Let's Connect ── */}
      <button
        className="connect-block"
        onClick={() => window.dispatchEvent(new Event("contact:open"))}
        aria-label="Abrir formulario de contacto"
      >
        <span className="connect-text-wrap">
          CONNECT <span className="connect-arrow">↗</span>
        </span>
      </button>

      {/* ── Overlay fullscreen ── */}
      <div ref={overlayRef} className="menu-overlay">
        <nav className="overlay-nav">
          {NAV_LINKS.map((link) => (
            <a
              key={link.num}
              href={link.href}
              className="overlay-link"
              onClick={() => handleNavClick(link.href)}
            >
              <span className="overlay-num">{link.num}</span>
              <span className="overlay-link-text">{link.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </nav>
  );
}
