"use client";

/**
 * ── ARQUITECTURA: STACKING PROJECTS — Dynamic Folder Cards ────────
 *
 * Versión DB: Este componente ahora consume datos de MongoDB Atlas
 * vía la API REST (/api/projects).
 */

import { useRef, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// ── Type dinámico desde la BD ──────────────────────────────────
export type Project = {
  _id: string;
  name: string;
  client?: string;
  year: string;
  tags: string[];
  description: string;
  coverImage?: string;
  liveUrl?: string;
};

// ── CONSTANTES DE CALIBRACIÓN ──────────────────────────────────────
const SCROLL_PER_CARD = 720;
const SCALE_STEP      = 0.03;
const Y_STEP_PX       = 18;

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
      onClick={onClose}
    >
      <style>{`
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

        .pm-panel {
          background: #1a1614;
          border-radius: 20px;
          width: 100%;
          max-width: 980px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 40px 100px rgba(0,0,0,0.5), 0 0 0 1px rgba(247,244,241,0.06);
        }

        .pm-panel::-webkit-scrollbar { width: 4px; }
        .pm-panel::-webkit-scrollbar-track { background: transparent; }
        .pm-panel::-webkit-scrollbar-thumb { background: rgba(247,244,241,0.12); border-radius: 2px; }

        .pm-header { display: flex; align-items: flex-start; justify-content: space-between; padding: 44px 52px 0; gap: 20px; }
        .pm-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-sans); font-size: 10px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: #f71422; margin-bottom: 12px; }
        .pm-eyebrow-line { display: inline-block; width: 16px; height: 1px; background: #f71422; }
        .pm-title { font-family: var(--font-serif); font-size: clamp(30px, 3.8vw, 52px); font-weight: 400; letter-spacing: -0.02em; line-height: 1.06; color: #f7f4f1; max-width: 600px; }
        .pm-close { flex-shrink: 0; width: 40px; height: 40px; border-radius: 50%; background: rgba(247,244,241,0.06); border: 1px solid rgba(247,244,241,0.1); color: rgba(247,244,241,0.6); font-size: 18px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.2s ease, color 0.2s ease; margin-top: 4px; }
        .pm-close:hover { background: rgba(247,20,34,0.15); border-color: rgba(247,20,34,0.3); color: #f71422; }

        .pm-body { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding: 36px 52px 52px; }
        .pm-left { display: flex; flex-direction: column; gap: 28px; }
        .pm-description { font-family: var(--font-sans); font-size: 15px; font-weight: 300; line-height: 1.78; color: rgba(247,244,241,0.65); }
        .pm-meta { display: flex; align-items: center; gap: 24px; padding-top: 4px; border-top: 1px solid rgba(247,244,241,0.07); }
        .pm-meta-item { font-family: var(--font-sans); font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(247,244,241,0.32); }
        .pm-meta-value { color: rgba(247,244,241,0.6); font-weight: 400; letter-spacing: 0; text-transform: none; margin-top: 3px; display: block; font-size: 13px; }
        .pm-tags { display: flex; flex-wrap: wrap; gap: 8px; }
        .pm-tag { font-family: var(--font-sans); font-size: 10px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(247,244,241,0.55); border: 1px solid rgba(247,244,241,0.12); padding: 6px 12px; border-radius: 6px; background: rgba(247,244,241,0.03); }
        .pm-cta { display: inline-flex; align-items: center; gap: 10px; align-self: flex-start; background: #f71422; color: #f7f4f1; font-family: var(--font-sans); font-size: 11px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; text-decoration: none; padding: 14px 28px; border-radius: 50px; transition: background 0.22s ease, box-shadow 0.22s ease, transform 0.18s ease; margin-top: 4px; cursor: pointer; border: none; }
        .pm-cta:hover { background: #d90f1a; box-shadow: 0 8px 24px rgba(247,20,34,0.3); transform: translateY(-1px); }
        .pm-cta-disabled { background: rgba(247,244,241,0.06); color: rgba(247,244,241,0.25); cursor: not-allowed; border: 1px solid rgba(247,244,241,0.1); }
        .pm-right { display: flex; flex-direction: column; gap: 16px; }
        .pm-preview { width: 100%; aspect-ratio: 16 / 10; border-radius: 12px; overflow: hidden; position: relative; background: linear-gradient(135deg, #201b18 0%, #2e2926 50%, #1a1614 100%); }
        .pm-preview-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .pm-preview-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 12px; }
        .pm-preview-badge { font-family: var(--font-sans); font-size: 9px; letter-spacing: 0.3em; text-transform: uppercase; color: rgba(247,244,241,0.2); }
        .pm-preview-name { font-family: var(--font-serif); font-style: italic; font-size: clamp(22px, 2.5vw, 36px); color: rgba(247,244,241,0.12); letter-spacing: -0.02em; }
        .pm-bottom-line { height: 1px; background: linear-gradient(90deg, rgba(247,20,34,0.3) 0%, transparent 60%); margin: 0 52px; }

        @media (max-width: 767px) {
          .pm-overlay { padding: 16px; }
          .pm-header { padding: 28px 24px 0; }
          .pm-body { grid-template-columns: 1fr; padding: 24px 24px 36px; gap: 28px; }
          .pm-bottom-line { margin: 0 24px; }
        }
      `}</style>

      <motion.div
        className="pm-panel"
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.32, ease: [0.25, 0.1, 0.25, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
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

        <div className="pm-body">
          <div className="pm-left">
            <p className="pm-description">{project.description}</p>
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
            <div className="pm-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="pm-tag">{tag}</span>
              ))}
            </div>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="pm-cta">
                Ver proyecto ↗
              </a>
            ) : (
              <span className="pm-cta pm-cta-disabled">En construcción</span>
            )}
          </div>
          <div className="pm-right">
            <div className="pm-preview">
              {project.coverImage ? (
                <img className="pm-preview-img" src={project.coverImage} alt={`Preview de ${project.name}`} />
              ) : (
                <div className="pm-preview-placeholder">
                  <span className="pm-preview-badge">Preview</span>
                  <span className="pm-preview-name">{project.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="pm-bottom-line" />
        <div style={{ height: 24 }} />
      </motion.div>
    </motion.div>
  );
}

// ── Fallback data por si la API falla o está vacía ──────────────────────────
const FALLBACK_PROJECTS: Project[] = [
  { _id: "f1", name: "Cargando Proyectos", client: "Portfolio", year: "2026", tags: ["GSAP", "Next.js"], description: "Verificá la conexión a MongoDB Atlas en .env.local" },
];

export default function StackingProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        if (!res.ok) {
          throw new Error(`API Error ${res.status}`);
        }
        const data = await res.json();
        const normal = Array.isArray(data) ? data.filter((p: Project & { special?: boolean }) => !p.special) : [];
        setProjects(normal.length > 0 ? normal : FALLBACK_PROJECTS);
      } catch (err) {
        console.error("Fetch error:", err);
        setProjects(FALLBACK_PROJECTS);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const N = projects.length;

  useGSAP(
    () => {
      if (loading || projects.length < 2 || projects[0]._id === "f1") return;

      const cards = gsap.utils.toArray<HTMLElement>(".pj-card");
      gsap.set(cards.slice(1), { y: "110%" });

      const moreBtn = document.querySelector(".pj-more-projects") as HTMLElement;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          anticipatePin: 1,
          start: "top top",
          end: () => `+=${(N - 1) * SCROLL_PER_CARD}`,
          scrub: 1.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (moreBtn) {
              if (self.progress > 0.85) {
                moreBtn.classList.add("is-visible");
              } else {
                moreBtn.classList.remove("is-visible");
              }
            }
          },
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;
        tl.to(card, { y: "0%", duration: 1, ease: "none" }, i - 1);
        for (let j = 0; j < i; j++) {
          const depth = i - j;
          tl.to(cards[j], { scale: 1 - depth * SCALE_STEP, y: -depth * Y_STEP_PX, duration: 1, ease: "none" }, i - 1);
        }
      });

    },
    { scope: sectionRef, dependencies: [projects, loading] }
  );

  // Una vez que los datos cargaron (y useGSAP ya insertó el spacer del pin),
  // notificamos a About para que registre sus propios ScrollTriggers con las
  // posiciones correctas del DOM. Se dispara siempre, tenga o no proyectos.
  useEffect(() => {
    if (loading) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        window.dispatchEvent(new Event("projects:pinned"));
      });
    });
  }, [loading]);

  return (
    <>
      <section ref={sectionRef} className="pj-section" id="projects">
        <style>{`
          .pj-section { position: relative; min-height: 100vh; background-color: #f7f4f1; display: flex; flex-direction: column; }
          .pj-header { display: flex; flex-direction: column; align-items: center; padding: 72px 64px 48px 140px; position: relative; z-index: 10; flex-shrink: 0; }
          .pj-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-sans); font-size: 10px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: #f71422; margin-bottom: 14px; }
          .pj-eyebrow-line { display: inline-block; width: 18px; height: 1px; background: #f71422; }
          .pj-heading { font-family: var(--font-sans); font-size: clamp(28px, 3vw, 42px); font-weight: 300; letter-spacing: -0.01em; color: #0d0b0a; text-align: center; }
          .pj-heading em { font-family: var(--font-serif); font-style: italic; font-weight: 400; color: #f71422; }
          .pj-track { flex: 1; position: relative; overflow: hidden; margin: 0 48px 48px 140px; }
          .pj-card { position: absolute; inset: 0; top: 24px; will-change: transform; }
          
          /* Z-index dinámico basado en index */
          ${projects.map((_, i) => `.pj-card:nth-child(${i + 1}) { z-index: ${i + 1}; }`).join("\n")}

          .pj-card::before { content: ''; position: absolute; top: -24px; left: 0; width: clamp(90px, 10vw, 130px); height: 26px; background: #0d0b0a; border-radius: 10px 10px 0 0; z-index: 0; }
          .pj-card-body { position: absolute; inset: 0; background: #0d0b0a; border-radius: 0 20px 20px 20px; display: flex; flex-direction: column; justify-content: flex-end; padding: 40px 56px 44px; overflow: hidden; }
          .pj-card-body::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 20%, rgba(247,20,34,0.04) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(247,244,241,0.03) 0%, transparent 40%); pointer-events: none; }
          .pj-card-num { position: absolute; right: 48px; top: 30px; font-family: var(--font-serif); font-size: clamp(100px, 14vw, 180px); color: rgba(247,20,34,0.06); line-height: 1; user-select: none; pointer-events: none; letter-spacing: -0.04em; }
          .pj-card-content { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 20px; }
          .pj-card-name { font-family: var(--font-serif); font-size: clamp(34px, 4.5vw, 68px); font-weight: 400; letter-spacing: -0.03em; line-height: 1.0; color: #f7f4f1; }
          .pj-card-bottom { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
          .pj-card-meta { display: flex; align-items: center; gap: 20px; }
          .pj-card-client { font-family: var(--font-sans); font-size: 12px; font-weight: 400; color: rgba(247,244,241,0.35); letter-spacing: 0.04em; }
          .pj-meta-sep { width: 1px; height: 12px; background: rgba(247,244,241,0.12); }
          .pj-card-year { font-family: var(--font-sans); font-size: 12px; font-weight: 500; color: rgba(247,244,241,0.35); letter-spacing: 0.08em; }
          .pj-tags { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
          .pj-tag { font-family: var(--font-sans); font-size: 9px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(247,244,241,0.5); border: 1px solid rgba(247,244,241,0.12); padding: 4px 10px; border-radius: 4px; }
          .pj-cta { display: inline-flex; align-items: center; gap: 8px; background: transparent; border: 1px solid rgba(247,244,241,0.18); color: #f7f4f1; font-family: var(--font-sans); font-size: 10px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; padding: 11px 22px; border-radius: 50px; cursor: pointer; white-space: nowrap; transition: background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease; flex-shrink: 0; }
          .pj-cta:hover { background: #f71422; border-color: #f71422; box-shadow: 0 8px 24px rgba(247,20,34,0.25); }
          .pj-card-line { position: absolute; bottom: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, rgba(247,20,34,0.22) 0%, transparent 60%); }
          .pj-counter { position: absolute; top: 28px; right: 56px; font-family: var(--font-sans); font-size: 9px; font-weight: 500; letter-spacing: 0.26em; text-transform: uppercase; color: rgba(247,244,241,0.2); z-index: 2; }
          .pj-page-num { position: absolute; bottom: 22px; left: 140px; font-family: var(--font-sans); font-size: 10px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: rgba(13,11,10,0.22); z-index: 15; }

          .pj-more-projects {
            position: absolute;
            bottom: 32px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 20;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.5s ease;
          }
          .pj-more-projects.is-visible {
            opacity: 1;
            pointer-events: auto;
          }
          .pj-more-btn {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: transparent;
            border: 1px solid rgba(13,11,10,0.2);
            border-radius: 50px;
            padding: 12px 28px;
            cursor: pointer;
            text-decoration: none;
            transition: background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
          }
          .pj-more-btn:hover {
            background: #0d0b0a;
            border-color: #0d0b0a;
            box-shadow: 0 8px 24px rgba(13,11,10,0.2);
          }
          .pj-more-btn-text {
            font-family: var(--font-sans);
            font-size: 10px;
            font-weight: 600;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: #0d0b0a;
            transition: color 0.22s ease;
          }
          .pj-more-btn:hover .pj-more-btn-text {
            color: #f7f4f1;
          }
          .pj-more-btn-arrow {
            font-size: 14px;
            color: #0d0b0a;
            transition: color 0.22s ease, transform 0.25s ease;
          }
          .pj-more-btn:hover .pj-more-btn-arrow {
            color: #f7f4f1;
            transform: translateY(3px);
          }

          @media (max-width: 767px) {
            .pj-header { padding: 56px 24px 36px 80px; }
            .pj-track { margin: 0 16px 32px 80px; }
            .pj-card-body { padding: 28px 28px 32px; border-radius: 0 16px 16px 16px; }
            .pj-card-num { right: 20px; top: 16px; font-size: clamp(70px, 20vw, 110px); }
            .pj-card-bottom { flex-direction: column; align-items: flex-start; gap: 14px; }
            .pj-page-num { left: 80px; }
            .pj-more-projects { bottom: 20px; }
          }
        `}</style>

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

        <div className="pj-track">
          {projects.map((project, i) => (
            <div key={project._id} className="pj-card">
              <div className="pj-card-body">
                <span className="pj-card-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pj-counter" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                </span>
                <div className="pj-card-content">
                  <h3 className="pj-card-name">{project.name}</h3>
                  <div className="pj-card-bottom">
                    <div className="pj-card-meta">
                      {project.client && <span className="pj-card-client">{project.client}</span>}
                      {project.client && <span className="pj-meta-sep" />}
                      <span className="pj-card-year">{project.year}</span>
                    </div>
                    <div className="pj-tags">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="pj-tag">{tag}</span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="pj-tag">+{project.tags.length - 4}</span>
                      )}
                    </div>
                    <button className="pj-cta" onClick={() => setActiveProject(project)}>
                      Ver proyecto ↗
                    </button>
                  </div>
                </div>
                <div className="pj-card-line" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
        <div className="pj-more-projects" id="pj-more-projects">
          <a href="#about" className="pj-more-btn">
            <span className="pj-more-btn-text">Ver más sobre mí</span>
            <span className="pj-more-btn-arrow">↓</span>
          </a>
        </div>
        <span className="pj-page-num">V.</span>
      </section>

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
