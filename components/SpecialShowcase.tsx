"use client";

import { useRef, useState, useEffect } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Project = {
  _id: string;
  name: string;
  details?: string;
  story?: string;
  client?: string;
  year: string;
  tags: string[];
  description: string;
  coverImage?: string;
  galleryImages?: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export default function SpecialShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const windowRef  = useRef<HTMLDivElement>(null);
  const scrollRef  = useRef<HTMLDivElement>(null);

  const [isOpen,    setIsOpen]    = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [projects,  setProjects]  = useState<Project[]>([]);
  const [bgIdx,     setBgIdx]     = useState(0);
  const [fading,    setFading]    = useState(false);

  useEffect(() => {
    fetch("/api/projects")
      .then(r => r.json())
      .then((data: (Project & { special?: boolean })[]) => {
        setProjects(data.filter(p => p.special).slice(0, 2));
      })
      .catch(() => {});
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const proj     = activeIdx !== null ? projects[activeIdx] : null;
  const bgImages = proj
    ? [proj.coverImage, ...(proj.galleryImages ?? [])].filter((x): x is string => Boolean(x))
    : [];

  // Cycle background images
  useEffect(() => {
    if (!proj || bgImages.length < 2) return;
    const id = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setBgIdx(i => (i + 1) % bgImages.length);
        setFading(false);
      }, 800);
    }, 5500);
    return () => clearInterval(id);
  }, [activeIdx, bgImages.length]);

  useEffect(() => { setBgIdx(0); setFading(false); }, [activeIdx]);

  // Scroll-reveal with IntersectionObserver rooted to the scroll container
  useEffect(() => {
    if (activeIdx === null) return;
    const root = scrollRef.current;
    if (!root) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("ss-in-view"); }),
      { root, threshold: 0.1 }
    );
    const t = setTimeout(() => {
      root.querySelectorAll<HTMLElement>(".ss-reveal").forEach(el => obs.observe(el));
    }, 100);
    return () => { clearTimeout(t); obs.disconnect(); };
  }, [activeIdx]);

  // Hero content entrance animation
  useEffect(() => {
    if (activeIdx === null) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const els = windowRef.current?.querySelectorAll<HTMLElement>(".ss-hero-enter");
      if (!els?.length) return;
      gsap.fromTo(els,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.1 }
      );
    }));
  }, [activeIdx]);

  useGSAP(() => {
    gsap.from([".ss-eyebrow", ".ss-btn", ".ss-subtitle"], {
      opacity: 0, y: 30, duration: 0.9, stagger: 0.15, ease: "power3.out",
      scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none reset" },
    });
  }, { scope: sectionRef });

  const q = (sel: string) =>
    windowRef.current ? Array.from(windowRef.current.querySelectorAll<HTMLElement>(sel)) : [];

  // Open showcase
  useEffect(() => {
    if (!isOpen) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const overlay = overlayRef.current;
      const win     = windowRef.current;
      if (!overlay || !win) return;
      gsap.set(overlay, { autoAlpha: 0 });
      gsap.set(win, { top: 0, left: 0, right: 0, bottom: 0, borderRadius: 0 });
      gsap.timeline()
        .to(overlay, { autoAlpha: 1, duration: 0.35, ease: "power2.out" })
        .to(win, { top: "3vh", left: "4vw", right: "4vw", bottom: "3vh", borderRadius: 16, duration: 0.65, ease: "power3.inOut" }, "-=0.05")
        .fromTo(q(".ss-cards-grid"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.08");
    }));
  }, [isOpen]);

  const openProject = (idx: number) => {
    const grid = q(".ss-cards-grid");
    if (!grid.length) { setActiveIdx(idx); return; }
    gsap.to(grid, { opacity: 0, y: -14, duration: 0.24, ease: "power2.in", onComplete: () => setActiveIdx(idx) });
  };

  const closeProject = () => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setActiveIdx(null);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const grid = q(".ss-cards-grid");
      if (grid.length) gsap.fromTo(grid, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" });
    }));
  };

  const closeShowcase = () => {
    const overlay = overlayRef.current;
    const win     = windowRef.current;
    if (!overlay || !win) return;
    gsap.timeline({ onComplete: () => { setIsOpen(false); setActiveIdx(null); } })
      .to(win, { top: 0, left: 0, right: 0, bottom: 0, borderRadius: 0, duration: 0.48, ease: "power3.inOut" })
      .to(overlay, { autoAlpha: 0, duration: 0.3 }, "-=0.18");
  };

  return (
    <>
      {/* ── Sección teaser ─────────────────────────────────────────── */}
      <section ref={sectionRef} className="ss-section">
        <style>{`
          /* ── SpecialShowcase — prefijo ss- ──────────────────────── */

          /* ── Teaser ────────────────────────────────────────────── */
          .ss-section {
            position: relative;
            min-height: 50vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 26px;
            padding: 80px 40px;
            background: #f7f4f1;
          }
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
          .ss-eyebrow-line { display: block; width: 24px; height: 1px; background: #f71422; }
          .ss-btn {
            background: transparent;
            border: 1px solid #0d0b0a;
            border-radius: 6px;
            padding: 12px 34px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
          }
          .ss-btn::before {
            content: '';
            position: absolute;
            inset: 0;
            background: #0d0b0a;
            transform: scaleX(0);
            transform-origin: left center;
            transition: transform 0.5s cubic-bezier(0.25,1,0.5,1);
          }
          .ss-btn:hover::before { transform: scaleX(1); }
          .ss-btn-inner {
            position: relative;
            z-index: 1;
            display: flex;
            align-items: center;
            gap: 20px;
            font-family: var(--font-serif);
            font-size: clamp(18px, 3vw, 32px);
            font-style: italic;
            color: #0d0b0a;
            transition: color 0.3s;
            white-space: nowrap;
          }
          .ss-btn:hover .ss-btn-inner { color: #f7f4f1; }
          .ss-btn-arrow { font-style: normal; display: inline-block; transition: transform 0.3s ease; }
          .ss-btn:hover .ss-btn-arrow { transform: translate(5px, -5px); }
          .ss-subtitle {
            font-family: var(--font-sans);
            font-size: 11px;
            letter-spacing: 0.18em;
            color: rgba(13,11,10,0.45);
            text-align: center;
            width: 50%;
          }

          /* ── Overlay ───────────────────────────────────────────── */
          .ss-overlay {
            position: fixed;
            inset: 0;
            z-index: 300;
            background: rgba(5,4,3,0.88);
            visibility: hidden;
            opacity: 0;
          }

          /* ── Ventana principal ─────────────────────────────────── */
          .ss-window {
            position: fixed;
            background: #0e0c0b;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            z-index: 310;
            /* La ventana ocupa su bounding box exacto — el scroll vive en .ss-inner */
            min-height: 0;
          }

          /* ── Topbar ────────────────────────────────────────────── */
          .ss-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 28px;
            height: 44px;
            flex-shrink: 0;
            border-bottom: 1px solid rgba(242,237,232,0.07);
            background: rgba(14,12,11,0.96);
            backdrop-filter: blur(10px);
            position: relative;
            z-index: 10;
          }
          .ss-topbar-label {
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: rgba(242,237,232,0.28);
          }
          .ss-topbar-label span {
            color: #f71422;
            margin-right: 4px;
          }
          .ss-topbar-btn {
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: rgba(242,237,232,0.35);
            background: none;
            border: none;
            cursor: pointer;
            padding: 6px 0;
            transition: color 0.2s;
          }
          .ss-topbar-btn:hover { color: #f2ede8; }

          /* ── Contenido (área scrollable bajo el topbar) ─────────── */
          .ss-inner {
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            scrollbar-width: none;
          }
          .ss-inner::-webkit-scrollbar { display: none; }

          /* ── Cards grid ────────────────────────────────────────── */
          .ss-cards-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1px;
            background: rgba(242,237,232,0.07);
            height: 100%;
          }
          .ss-card {
            background: #0e0c0b;
            display: flex;
            flex-direction: column;
            cursor: pointer;
            transition: background 0.3s;
          }
          .ss-card:hover { background: #131110; }
          .ss-card-img {
            width: 100%;
            aspect-ratio: 16/10;
            overflow: hidden;
            background: #1a1714;
            flex-shrink: 0;
            position: relative;
          }
          .ss-card-img img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.7s ease;
          }
          .ss-card:hover .ss-card-img img { transform: scale(1.04); }
          .ss-card-placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #131110;
          }
          .ss-card-placeholder span {
            font-family: var(--font-serif);
            font-style: italic;
            font-size: clamp(20px, 2.5vw, 36px);
            color: rgba(247,20,34,0.1);
          }
          .ss-card-body {
            padding: 28px 32px 36px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            flex: 1;
          }
          .ss-card-meta {
            display: flex;
            align-items: center;
            gap: 8px;
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: #f71422;
          }
          .ss-card-meta-sep { color: rgba(247,20,34,0.3); }
          .ss-card-name {
            font-family: var(--font-serif);
            font-size: clamp(22px, 2.4vw, 36px);
            font-weight: 400;
            color: #f2ede8;
            line-height: 1.08;
            letter-spacing: -0.02em;
            margin: 0;
          }
          .ss-card-desc {
            font-family: var(--font-sans);
            font-size: 13px;
            font-weight: 300;
            line-height: 1.7;
            color: rgba(242,237,232,0.45);
            margin: 0;
          }
          .ss-card-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 4px; }
          .ss-tag {
            font-family: var(--font-sans);
            font-size: 8px;
            font-weight: 600;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: rgba(242,237,232,0.35);
            border: 1px solid rgba(242,237,232,0.1);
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
            color: #f2ede8;
            background: transparent;
            border: 1px solid rgba(242,237,232,0.15);
            padding: 9px 20px;
            border-radius: 50px;
            cursor: pointer;
            transition: background 0.25s, border-color 0.25s;
          }
          .ss-card-cta:hover { background: #f71422; border-color: #f71422; }

          /* ── Detail: scroll container ─────────────────────────── */
          .ss-detail-scroll {
            min-height: 100%;
          }

          /* ── Hero ──────────────────────────────────────────────── */
          .ss-hero {
            position: relative;
            width: 100%;
            height: 88vh;
            overflow: hidden;
            background: #060504;
          }

          /* Image layers with pan animation */
          @keyframes ss-pan {
            from { transform: scale(1.1) translateY(0%); }
            to   { transform: scale(1.1) translateY(-7%); }
          }
          .ss-hero-layer {
            position: absolute;
            inset: 0;
            opacity: 0;
            transition: opacity 0.85s ease;
          }
          .ss-hero-layer.active { opacity: 1; }
          .ss-hero-layer.fading { opacity: 0; }
          .ss-hero-layer img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .ss-hero-layer.active img {
            animation: ss-pan 7s ease-in-out forwards;
          }

          /* Gradient overlay */
          .ss-hero-grad {
            position: absolute;
            inset: 0;
            background:
              linear-gradient(to top,  rgba(14,12,11,0.98) 0%,  rgba(14,12,11,0.55) 35%, transparent 65%),
              linear-gradient(to right, rgba(14,12,11,0.45) 0%, transparent 50%);
            pointer-events: none;
          }

          /* Metadata top strip */
          .ss-hero-top {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 20px 32px;
            z-index: 4;
          }
          .ss-hero-counter {
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.2em;
            color: #f71422;
          }
          .ss-hero-year-tags {
            display: flex;
            align-items: center;
            gap: 12px;
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: #f71422;
          }
          .ss-hero-tag-sep { color: rgba(247,20,34,0.3); font-size: 9px; }

          /* Hero content bottom */
          .ss-hero-body {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 0 48px 44px;
            z-index: 4;
          }
          .ss-hero-title {
            font-family: var(--font-sans);
            font-size: clamp(44px, 8vw, 96px);
            font-weight: 800;
            letter-spacing: -0.04em;
            line-height: 0.95;
            color: #f2ede8;
            margin: 0 0 16px;
            text-transform: uppercase;
            max-width: 85%;
          }
          .ss-hero-tagline {
            font-family: var(--font-serif);
            font-style: italic;
            font-size: clamp(14px, 1.6vw, 20px);
            font-weight: 400;
            color: #f71422;
            margin: 0;
            max-width: 600px;
          }

          /* Scroll cue */
          .ss-scroll-cue {
            position: absolute;
            bottom: 20px;
            right: 32px;
            font-family: var(--font-sans);
            font-size: 8px;
            letter-spacing: 0.28em;
            text-transform: uppercase;
            color: rgba(242,237,232,0.22);
            z-index: 4;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
          }

          /* ── Story section ─────────────────────────────────────── */
          .ss-story-wrap {
            background: #0e0c0b;
            padding: 80px 48px 100px;
          }
          .ss-story-grid {
            display: grid;
            grid-template-columns: 1fr 280px;
            gap: 64px;
            max-width: 1100px;
          }

          /* Main column */
          .ss-story-eyebrow {
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.3em;
            text-transform: uppercase;
            color: #f71422;
            margin: 0 0 32px;
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .ss-story-eyebrow::after {
            content: '';
            display: block;
            flex: 1;
            max-width: 48px;
            height: 1px;
            background: rgba(247,20,34,0.35);
          }
          .ss-story-para {
            font-family: var(--font-sans);
            font-size: 15px;
            font-weight: 300;
            line-height: 1.88;
            color: rgba(242,237,232,0.65);
            margin: 0 0 24px;
          }
          .ss-story-para:last-of-type { margin-bottom: 0; }

          /* Inline gallery within story */
          .ss-inline-gallery {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 48px;
          }
          .ss-inline-img {
            border-radius: 8px;
            overflow: hidden;
            background: #141210;
            aspect-ratio: 4/3;
          }
          .ss-inline-img img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.6s ease;
          }
          .ss-inline-img:hover img { transform: scale(1.03); }

          /* Sidebar */
          .ss-sidebar-block {
            padding-bottom: 28px;
            margin-bottom: 28px;
            border-bottom: 1px solid rgba(242,237,232,0.06);
          }
          .ss-sidebar-block:last-child { border-bottom: none; margin-bottom: 0; }
          .ss-sidebar-label {
            font-family: var(--font-sans);
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 0.3em;
            text-transform: uppercase;
            color: #f71422;
            margin: 0 0 12px;
          }
          .ss-sidebar-value {
            font-family: var(--font-sans);
            font-size: 14px;
            font-weight: 300;
            color: rgba(242,237,232,0.7);
            margin: 0;
            line-height: 1.6;
          }
          .ss-stack-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 6px;
          }
          .ss-stack-list li {
            font-family: var(--font-sans);
            font-size: 12px;
            font-weight: 400;
            color: rgba(242,237,232,0.55);
            letter-spacing: 0.02em;
          }
          .ss-site-link {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-family: var(--font-sans);
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: rgba(242,237,232,0.5);
            text-decoration: none;
            border-bottom: 1px solid rgba(242,237,232,0.2);
            padding-bottom: 3px;
            transition: color 0.2s, border-color 0.2s;
          }
          .ss-site-link:hover { color: #f71422; border-color: rgba(247,20,34,0.5); }

          /* ── Scroll reveal ─────────────────────────────────────── */
          .ss-reveal {
            opacity: 0;
            transform: translateY(22px);
            transition: opacity 0.75s ease, transform 0.75s ease;
          }
          .ss-reveal.ss-in-view {
            opacity: 1;
            transform: translateY(0);
          }
          .ss-reveal:nth-child(2) { transition-delay: 0.08s; }
          .ss-reveal:nth-child(3) { transition-delay: 0.16s; }
          .ss-reveal:nth-child(4) { transition-delay: 0.24s; }

          /* Hero enter (GSAP-driven, start invisible) */
          .ss-hero-enter { opacity: 0; }

          /* ── Mobile ────────────────────────────────────────────── */
          @media (max-width: 767px) {
            .ss-section  { padding: 60px 24px; min-height: 42vh; }
            .ss-hero     { height: 82vh; }
            .ss-hero-body { padding: 0 24px 36px; }
            .ss-hero-title { font-size: clamp(36px, 11vw, 60px); max-width: 100%; }
            .ss-cards-grid { grid-template-columns: 1fr; }
            .ss-card-body  { padding: 22px 22px 28px; }
            .ss-story-wrap { padding: 52px 24px 72px; }
            .ss-story-grid { grid-template-columns: 1fr; gap: 40px; }
            .ss-inline-gallery { grid-template-columns: 1fr; }
            .ss-hero-top { padding: 14px 22px; }
            .ss-hero-body { padding: 0 22px 28px; }
          }
        `}</style>

        <div className="ss-eyebrow">
          <span className="ss-eyebrow-line" />
          Casos de estudio
          <span className="ss-eyebrow-line" />
        </div>

        <button className="ss-btn" onClick={() => setIsOpen(true)}>
          <span className="ss-btn-inner">
            Eso no es todo!
            <span className="ss-btn-arrow">↗</span>
          </span>
        </button>

        <p className="ss-subtitle">
          Algunos proyectos no son solo código. Son el resultado de ver un problema real, hablar con quien lo sufre y construir algo que lo resuelva de verdad. Así nació lo más importante que hice hasta ahora.
        </p>
      </section>

      {/* ── Modal ─────────────────────────────────────────────────── */}
      {isOpen && (
        <>
          <div ref={overlayRef} className="ss-overlay" />

          <div ref={windowRef} className="ss-window">
            {/* ── Topbar ────────────────────────────────────────── */}
            <header className="ss-topbar">
              <span className="ss-topbar-label">
                <span>/</span>{" "}
                {activeIdx !== null ? "PROJECT VIEW" : "CASES"}
              </span>
              <button
                className="ss-topbar-btn"
                onClick={activeIdx !== null ? closeProject : closeShowcase}
              >
                {activeIdx !== null ? "← BACK" : "× CLOSE"}
              </button>
            </header>

            {/* ── Scroll inner ──────────────────────────────────── */}
            {/* data-lenis-prevent: le indica a Lenis que no intercepte */}
            {/* los eventos de wheel dentro de este contenedor          */}
            <div ref={activeIdx !== null ? scrollRef : undefined} className="ss-inner" data-lenis-prevent>

              {/* ── Cards view ──────────────────────────────────── */}
              {activeIdx === null && (
                <div className="ss-cards-grid">
                  {projects.map((p, i) => (
                    <div key={p._id} className="ss-card" onClick={() => openProject(i)}>
                      <div className="ss-card-img">
                        {p.coverImage
                          ? <img src={p.coverImage} alt={p.name} />
                          : <div className="ss-card-placeholder"><span>{p.name}</span></div>
                        }
                      </div>
                      <div className="ss-card-body">
                        <div className="ss-card-meta">
                          <span>{p.year}</span>
                          {p.client && (
                            <><span className="ss-card-meta-sep">·</span><span>{p.client}</span></>
                          )}
                        </div>
                        <h3 className="ss-card-name">{p.name}</h3>
                        <p className="ss-card-desc">{p.description}</p>
                        <div className="ss-card-tags">
                          {p.tags.slice(0, 4).map(t => (
                            <span key={t} className="ss-tag">{t}</span>
                          ))}
                        </div>
                        <button className="ss-card-cta">Ver proyecto ↗</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ── Detail view ─────────────────────────────────── */}
              {proj && (
                <div className="ss-detail-scroll">
                  {/* Hero */}
                  <div className="ss-hero">
                    {/* Background image layers */}
                    {bgImages.map((img, i) => (
                      <div
                        key={i}
                        className={`ss-hero-layer ${i === bgIdx ? (fading ? "fading" : "active") : ""}`}
                      >
                        <img src={img} alt="" />
                      </div>
                    ))}

                    {/* Fallback if no images */}
                    {bgImages.length === 0 && (
                      <div style={{ position: "absolute", inset: 0, background: "#131110" }} />
                    )}

                    <div className="ss-hero-grad" />

                    {/* Top metadata */}
                    <div className="ss-hero-top">
                      <span className="ss-hero-counter ss-hero-enter">
                        {String(bgIdx + 1).padStart(2, "0")} / {String(Math.max(bgImages.length, 1)).padStart(2, "0")}
                      </span>
                      <div className="ss-hero-year-tags ss-hero-enter">
                        <span>{proj.year}</span>
                        {proj.tags.slice(0, 2).map((t) => (
                          <span key={t}>
                            <span className="ss-hero-tag-sep">·</span> {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom content */}
                    <div className="ss-hero-body">
                      <h1 className="ss-hero-title ss-hero-enter">
                        {proj.details || proj.name}
                      </h1>
                      <p className="ss-hero-tagline ss-hero-enter">
                        {proj.description}
                      </p>
                    </div>

                    <div className="ss-scroll-cue">↓ scroll</div>
                  </div>

                  {/* Story */}
                  <div className="ss-story-wrap">
                    <div className="ss-story-grid">
                      {/* Main */}
                      <div>
                        <p className="ss-story-eyebrow ss-reveal">The Story</p>
                        {proj.story
                          ? proj.story.split("\n\n").map((para, i) => (
                              <p key={i} className="ss-story-para ss-reveal">{para}</p>
                            ))
                          : <p className="ss-story-para ss-reveal">{proj.description}</p>
                        }
                        {proj.galleryImages && proj.galleryImages.length > 0 && (
                          <div className="ss-inline-gallery ss-reveal">
                            {proj.galleryImages.slice(0, 4).map((img, i) => (
                              <div key={i} className="ss-inline-img">
                                <img src={img} alt="" />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Sidebar */}
                      <aside>
                        <div className="ss-sidebar-block ss-reveal">
                          <p className="ss-sidebar-label">The Stack</p>
                          <ul className="ss-stack-list">
                            {proj.tags.map(t => <li key={t}>· {t}</li>)}
                          </ul>
                        </div>
                        {proj.client && (
                          <div className="ss-sidebar-block ss-reveal">
                            <p className="ss-sidebar-label">Cliente</p>
                            <p className="ss-sidebar-value">{proj.client}</p>
                          </div>
                        )}
                        <div className="ss-sidebar-block ss-reveal">
                          <p className="ss-sidebar-label">Año</p>
                          <p className="ss-sidebar-value">{proj.year}</p>
                        </div>
                        {(proj.liveUrl || proj.repoUrl) && (
                          <div className="ss-sidebar-block ss-reveal">
                            <p className="ss-sidebar-label">Links</p>
                            {proj.liveUrl ? (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ss-site-link"
                              >
                                Visit site ↗
                              </a>
                            ) : null}
                            {proj.repoUrl ? (
                              <a
                                href={proj.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ss-site-link"
                                style={{ marginLeft: proj.liveUrl ? "16px" : undefined }}
                              >
                                GitHub ↗
                              </a>
                            ) : null}
                          </div>
                        )}
                      </aside>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
