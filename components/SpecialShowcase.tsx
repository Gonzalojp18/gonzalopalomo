"use client";

import { useRef, useState, useEffect } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Project = {
  _id: string;
  name: string;
  details?: string;
  client?: string;
  year: string;
  tags: string[];
  description: string;
  coverImage?: string;
  liveUrl?: string;
  featured?: boolean;
};

export default function SpecialShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const windowRef  = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen]       = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [projects, setProjects]   = useState<Project[]>([]);

  // Fetch: solo proyectos marcados como "special"
  useEffect(() => {
    fetch("/api/projects")
      .then(r => r.json())
      .then((data: (Project & { special?: boolean })[]) => {
        const special = data.filter(p => p.special);
        setProjects(special.slice(0, 2));
      })
      .catch(() => {});
  }, []);

  // Entrada de la sección al scroll
  useGSAP(() => {
    gsap.from([".ss-eyebrow", ".ss-btn", ".ss-subtitle"], {
      opacity: 0,
      y: 30,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 65%",
        toggleActions: "play none none reset",
      },
    });
  }, { scope: sectionRef });

  // ── Abrir showcase ────────────────────────────────────────────────
  const openShowcase = () => setIsOpen(true);

  // ── Helpers: selectores siempre dentro de windowRef ──────────────
  const q = (sel: string) => windowRef.current
    ? Array.from(windowRef.current.querySelectorAll<HTMLElement>(sel))
    : [];

  // Animación de apertura: la "pantalla" encoge de 100% a 80%
  useEffect(() => {
    if (!isOpen) return;
    const overlay = overlayRef.current;
    const win     = windowRef.current;
    if (!overlay || !win) return;

    // Doble rAF: React commit → browser paint → GSAP
    requestAnimationFrame(() => requestAnimationFrame(() => {
      gsap.set(overlay, { autoAlpha: 0 });
      gsap.set(win, { top: 0, left: 0, right: 0, bottom: 0, borderRadius: 0 });

      const cards   = q(".ss-card");
      const header  = q(".ss-win-header");

      const tl = gsap.timeline();
      tl
        .to(overlay, { autoAlpha: 1, duration: 0.4, ease: "power2.out" })
        .to(win, {
          top: "5vh", left: "10vw", right: "10vw", bottom: "5vh",
          borderRadius: 20,
          duration: 0.78,
          ease: "power3.inOut",
        }, "-=0.15")
        .from(header, { opacity: 0, duration: 0.35 }, "-=0.2");

      if (cards.length) {
        tl.from(cards, { opacity: 0, y: 30, stagger: 0.15, duration: 0.6, ease: "power3.out" }, "-=0.3");
      }
    }));
  }, [isOpen]);

  // ── Abrir detalle de un proyecto ──────────────────────────────────
  const openProject = (idx: number) => {
    const grid = q(".ss-cards-grid");
    if (!grid.length) { setActiveIdx(idx); return; }

    gsap.to(grid, {
      opacity: 0, y: -18, scale: 0.98,
      duration: 0.3, ease: "power2.in",
      onComplete: () => {
        setActiveIdx(idx);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          const detail = q(".ss-detail");
          if (detail.length) {
            gsap.fromTo(detail, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" });
          }
        }));
      },
    });
  };

  // ── Volver a las dos cards ────────────────────────────────────────
  const closeProject = () => {
    const detail = q(".ss-detail");
    if (!detail.length) { setActiveIdx(null); return; }

    gsap.to(detail, {
      opacity: 0, y: -16,
      duration: 0.28, ease: "power2.in",
      onComplete: () => {
        setActiveIdx(null);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          const grid = q(".ss-cards-grid");
          if (grid.length) {
            gsap.fromTo(grid, { opacity: 0, y: 22, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" });
          }
        }));
      },
    });
  };

  // ── Cerrar showcase: la pantalla vuelve a 100% ────────────────────
  const closeShowcase = () => {
    const overlay = overlayRef.current;
    const win     = windowRef.current;
    if (!overlay || !win) return;

    const inner = [
      ...q(".ss-cards-grid"),
      ...q(".ss-detail"),
      ...q(".ss-win-header"),
    ].filter(Boolean);

    const tl = gsap.timeline({
      onComplete: () => { setIsOpen(false); setActiveIdx(null); },
    });
    if (inner.length) {
      tl.to(inner, { opacity: 0, duration: 0.22, ease: "power2.in" });
    }
    tl
      .to(win, {
        top: 0, left: 0, right: 0, bottom: 0, borderRadius: 0,
        duration: 0.6, ease: "power3.inOut",
      }, inner.length ? "-=0.05" : 0)
      .to(overlay, { autoAlpha: 0, duration: 0.35, ease: "power2.in" }, "-=0.25");
  };

  const proj = activeIdx !== null ? projects[activeIdx] : null;

  return (
    <>
      {/* ── Sección con el botón ──────────────────────────────── */}
      <section ref={sectionRef} className="ss-section">
        <style>{`
          /* ── SpecialShowcase — prefijo .ss- ─────────────────── */

          .ss-section {
            position: relative;
            min-height: 55vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 28px;
            padding: 60px 40px;
          }

          /* Eyebrow */
          .ss-eyebrow {
            display: flex;
            align-items: center;
            gap: 12px;
            font-family: var(--font-sans);
            font-size: 10px;
            font-weight: 600;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: #f71422;
          }
          .ss-eyebrow-line {
            display: block;
            width: 24px;
            height: 1px;
            background: #f71422;
          }

          /* Botón principal */
          .ss-btn {
            background: transparent;
            border: 1px solid #f71422;
            border-radius: 6px;
            padding: 10px 30px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: border-color 0.4s ease;
          }
          .ss-btn::before {
            content: '';
            position: absolute;
            inset: 0;
            background: #f71422;
            transform: scaleX(0);
            transform-origin: left center;
            transition: transform 0.55s cubic-bezier(0.25,1,0.5,1);
          }
          .ss-btn:hover::before { transform: scaleX(1); }
          .ss-btn:hover { border-color: #f71422; }

          .ss-btn-inner {
            position: relative;
            z-index: 1;
            display: flex;
            align-items: center;
            gap: 20px;
            font-family: var(--font-serif);
            font-size: clamp(16px, 3vw, 30px);
            font-style: italic;
            color: #2e292a;
            white-space: nowrap;
          }
          .ss-btn-arrow {
            font-style: normal;
            display: inline-block;
            transition: transform 0.35s ease;
          }
          .ss-btn:hover .ss-btn-arrow { transform: translate(5px, -5px); }

          .ss-subtitle {
            font-family: var(--font-sans);
            font-size: 11px;
            letter-spacing: 0.18em;
            color: #f71422;
            text-align: center;
            width: 40%;
          }

          /* ── Overlay oscuro ──────────────────────────────────── */
          .ss-overlay {
            position: fixed;
            inset: 0;
            z-index: 300;
            background: rgba(5,4,3,0.9);
            visibility: hidden;
            opacity: 0;
          }

          /* ── Ventana que encoge / crece ──────────────────────── */
          .ss-window {
            position: fixed;
            background: #141210;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            z-index: 310;
            border: 1px solid rgba(247,244,241,0.06);
          }

          /* Header de la ventana */
          .ss-win-header {
            padding: 22px 40px 18px;
            border-bottom: 1px solid rgba(247,244,241,0.05);
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-shrink: 0;
          }
          .ss-win-eyebrow {
            display: flex;
            align-items: center;
            gap: 10px;
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: rgba(247,244,241,0.25);
          }
          .ss-win-eyebrow-line {
            display: block;
            width: 12px;
            height: 1px;
            background: #f71422;
          }

          /* Botón cerrar */
          .ss-close {
            position: absolute;
            top: 14px;
            right: 18px;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 1px solid rgba(247,244,241,0.1);
            background: transparent;
            color: rgba(247,244,241,0.32);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 13px;
            transition: border-color 0.2s, color 0.2s, background 0.2s;
            z-index: 10;
          }
          .ss-close:hover {
            border-color: #f71422;
            color: #f71422;
            background: rgba(247,20,34,0.08);
          }

          /* ── Cards: dos proyectos lado a lado ─────────────────── */
          .ss-cards-grid {
            flex: 1;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            padding: 28px 40px 36px;
            overflow: hidden;
          }

          .ss-card {
            border: 1px solid rgba(247,244,241,0.06);
            border-radius: 14px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            background: rgba(13,11,10,0.8);
            transition: border-color 0.35s ease;
          }
          .ss-card:hover { border-color: rgba(247,20,34,0.22); }

          .ss-card-img {
            width: 100%;
            aspect-ratio: 16/9;
            overflow: hidden;
            background: #1a1614;
            flex-shrink: 0;
          }
          .ss-card-img img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.65s ease;
          }
          .ss-card:hover .ss-card-img img { transform: scale(1.04); }

          .ss-card-placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #1a1614 0%, #231e1b 100%);
          }
          .ss-card-placeholder-name {
            font-family: var(--font-serif);
            font-style: italic;
            font-size: clamp(18px, 2vw, 30px);
            color: rgba(247,20,34,0.1);
            letter-spacing: -0.02em;
          }

          .ss-card-body {
            padding: 20px 24px 24px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            flex: 1;
          }
          .ss-card-meta { display: flex; align-items: center; gap: 8px; }
          .ss-card-year, .ss-card-client {
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 500;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: rgba(247,244,241,0.25);
          }
          .ss-card-sep { color: rgba(247,244,241,0.12); font-size: 9px; }
          .ss-card-name {
            font-family: var(--font-serif);
            font-size: clamp(20px, 2vw, 32px);
            font-weight: 400;
            color: #f7f4f1;
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
          }
          .ss-card-tags { display: flex; flex-wrap: wrap; gap: 5px; }

          .ss-tag {
            font-family: var(--font-sans);
            font-size: 8px;
            font-weight: 600;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: rgba(247,244,241,0.32);
            border: 1px solid rgba(247,244,241,0.08);
            padding: 3px 8px;
            border-radius: 3px;
          }

          .ss-card-cta {
            margin-top: auto;
            align-self: flex-start;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: #f7f4f1;
            background: transparent;
            border: 1px solid rgba(247,244,241,0.13);
            padding: 9px 18px;
            border-radius: 50px;
            cursor: pointer;
            transition: background 0.28s ease, border-color 0.28s ease;
          }
          .ss-card-cta:hover { background: #f71422; border-color: #f71422; }

          /* ── Vista de detalle / storytelling ─────────────────── */
          .ss-detail {
            flex: 1;
            padding: 0 40px 36px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            scrollbar-width: none;
          }
          .ss-detail::-webkit-scrollbar { display: none; }

          .ss-back {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: rgba(247,244,241,0.3);
            background: none;
            border: none;
            cursor: pointer;
            padding: 0;
            margin: 22px 0 28px;
            transition: color 0.2s;
          }
          .ss-back:hover { color: #f7f4f1; }

          .ss-detail-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 52px;
            flex: 1;
            align-items: start;
          }

          .ss-detail-left {
            display: flex;
            flex-direction: column;
            gap: 22px;
          }

          .ss-detail-eyebrow {
            display: flex;
            align-items: center;
            gap: 10px;
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: #f71422;
          }
          .ss-detail-eyebrow-line {
            display: block;
            width: 12px;
            height: 1px;
            background: #f71422;
          }

          .ss-detail-title {
            font-family: var(--font-serif);
            font-size: clamp(28px, 3vw, 52px);
            font-weight: 400;
            color: #f7f4f1;
            line-height: 1.04;
            letter-spacing: -0.03em;
            margin: 0;
          }

          .ss-detail-desc {
            font-family: var(--font-sans);
            font-size: 14px;
            font-weight: 300;
            line-height: 1.85;
            color: rgba(247,244,241,0.55);
          }

          .ss-detail-tags { display: flex; flex-wrap: wrap; gap: 7px; }

          .ss-detail-sep {
            height: 1px;
            background: linear-gradient(90deg, rgba(247,20,34,0.25) 0%, transparent 70%);
          }

          .ss-detail-cta {
            align-self: flex-start;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: #f71422;
            color: #f7f4f1;
            font-family: var(--font-sans);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            text-decoration: none;
            padding: 14px 28px;
            border-radius: 50px;
            transition: opacity 0.2s, transform 0.2s;
          }
          .ss-detail-cta:hover { opacity: 0.84; transform: translateY(-2px); }

          .ss-detail-img-wrap {
            border-radius: 14px;
            overflow: hidden;
            background: #1a1614;
            aspect-ratio: 4/3;
          }
          .ss-detail-img-wrap img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .ss-detail-img-placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #1a1614 0%, #201b18 100%);
          }
          .ss-detail-img-placeholder span {
            font-family: var(--font-serif);
            font-style: italic;
            font-size: clamp(22px, 2.5vw, 40px);
            color: rgba(247,20,34,0.1);
          }

          /* Mobile */
          @media (max-width: 767px) {
            .ss-section { padding: 60px 24px; min-height: 45vh; }
            .ss-btn { padding: 20px 28px; }
            .ss-win-header { padding: 16px 20px 12px; }
            .ss-cards-grid {
              grid-template-columns: 1fr;
              overflow-y: auto;
              padding: 18px 18px 22px;
              gap: 14px;
            }
            .ss-card-img { aspect-ratio: 16/7; }
            .ss-detail { padding: 0 18px 22px; }
            .ss-detail-grid { grid-template-columns: 1fr; gap: 20px; }
            .ss-detail-right { display: none; }
          }
        `}</style>

        {/* Eyebrow */}
        <div className="ss-eyebrow">
          <span className="ss-eyebrow-line" />
          Casos de estudio
          <span className="ss-eyebrow-line" />
        </div>

        {/* Botón principal */}
        <button className="ss-btn" onClick={openShowcase}>
          <span className="ss-btn-inner">
            Eso no es todo!
            <span className="ss-btn-arrow">↗</span>
          </span>
        </button>

        <p className="ss-subtitle">
          Algunos proyectos no son solo código. Son el resultado de ver un problema real, hablar con quien lo sufre, y construir algo que lo resuelva de verdad. Así nació lo más importante que hice hasta ahora.
        </p>
      </section>

      {/* ── Overlay + Ventana (fuera del flujo, position: fixed) ──── */}
      {isOpen && (
        <>
          <div ref={overlayRef} className="ss-overlay" />

          <div ref={windowRef} className="ss-window">
            <button className="ss-close" onClick={closeShowcase} aria-label="Cerrar">
              ✕
            </button>

            {/* Header de la ventana */}
            <div className="ss-win-header">
              <span className="ss-win-eyebrow">
                <span className="ss-win-eyebrow-line" />
                {activeIdx !== null && proj
                  ? `${proj.year}${proj.client ? ` · ${proj.client}` : ""}`
                  : "Casos de estudio"}
              </span>
            </div>

            {/* Vista de las dos cards */}
            {activeIdx === null && (
              <div className="ss-cards-grid">
                {projects.map((p, i) => (
                  <div key={p._id} className="ss-card">
                    <div className="ss-card-img">
                      {p.coverImage
                        ? <img src={p.coverImage} alt={p.name} />
                        : <div className="ss-card-placeholder">
                            <span className="ss-card-placeholder-name">{p.name}</span>
                          </div>
                      }
                    </div>
                    <div className="ss-card-body">
                      <div className="ss-card-meta">
                        <span className="ss-card-year">{p.year}</span>
                        {p.client && (
                          <>
                            <span className="ss-card-sep">·</span>
                            <span className="ss-card-client">{p.client}</span>
                          </>
                        )}
                      </div>
                      <h3 className="ss-card-name">{p.name}</h3>
                      <div className="ss-card-tags">
                        {p.tags.slice(0, 3).map(t => (
                          <span key={t} className="ss-tag">{t}</span>
                        ))}
                      </div>
                      <button className="ss-card-cta" onClick={() => openProject(i)}>
                        Ver proyecto ↗
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Vista de detalle: storytelling */}
            {proj && (
              <div className="ss-detail">
                <button className="ss-back" onClick={closeProject}>
                  ← Volver
                </button>
                <div className="ss-detail-grid">
                  {/* Columna izquierda: texto */}
                  <div className="ss-detail-left">
                    <div className="ss-detail-eyebrow">
                      <span className="ss-detail-eyebrow-line" />
                      {proj.year}{proj.client ? ` · ${proj.client}` : ""}
                    </div>
                    <h2 className="ss-detail-title">{proj.details || proj.name}</h2>
                    <div className="ss-detail-sep" />
                    <p className="ss-detail-desc">{proj.description}</p>
                    <div className="ss-detail-tags">
                      {proj.tags.map(t => (
                        <span key={t} className="ss-tag">{t}</span>
                      ))}
                    </div>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ss-detail-cta"
                      >
                        Ver proyecto live ↗
                      </a>
                    )}
                  </div>
                  {/* Columna derecha: imagen */}
                  <div className="ss-detail-right">
                    <div className="ss-detail-img-wrap">
                      {proj.coverImage
                        ? <img src={proj.coverImage} alt={proj.name} />
                        : <div className="ss-detail-img-placeholder">
                            <span>{proj.name}</span>
                          </div>
                      }
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
