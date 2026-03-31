"use client";

/**
 * ── ARQUITECTURA: HERO — Editorial Name + Photo ───────────────────
 *
 * Problema: Necesitamos un hero de impacto inmediato que identifique
 *           a Gonzalo desde el primer frame, con personalidad visual
 *           fuerte y que soporte una foto recortada a la derecha.
 * Solución: Layout full-viewport dark con nombre tipográfico gigante
 *           (DM Serif Display italic/normal, dos colores), foto posicionada
 *           absolutamente bottom-right con fade de borde izquierdo,
 *           topbar y bottombar con metadata del portfolio.
 * Por qué no un hero con imagen de fondo: la foto recortada (sin bg)
 *           permite que el nombre "conviva" con la silueta — más editorial.
 */

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // ── ENTRADA — aparición inicial ───────────────────────────────
      // Secuencia: topbar → GONZALO → PALOMO → foto → separator → bottombar
      // Stagger -=0.65: PALOMO entra mientras GONZALO aún anima → continuidad fluida
      const entryTl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.15,
      });

      entryTl
        .from(".hero-topbar", { opacity: 0, y: -18, duration: 0.7 })
        .from(".hero-role-line", { opacity: 0, y: 50, duration: 1.0, stagger: 0.15 }, "-=0.3")
        .from(".hero-name-author", { opacity: 0, x: -20, duration: 1.0 }, "-=0.6")
        .from(".hero-quote", { opacity: 0, x: -14, duration: 0.9 }, "-=0.5")
        .from(".hero-photo-wrap", { opacity: 0, scale: 0.97, duration: 1.3 }, "-=0.9")
        .from(".hero-separator", { scaleX: 0, transformOrigin: "left center", duration: 0.9 }, "-=0.8")
        .from(".hero-bottombar", { opacity: 0, y: 14, duration: 0.7 }, "-=0.6");

      // ── SALIDA EN SCROLL — transición hacia la siguiente sección ──
      //
      // IMPORTANTE: immediateRender: false en TODOS los scroll-exit tweens.
      // Sin esto, GSAP captura el estado "from" de la animación de entrada
      // (opacity: 0) como estado inicial del exit tween, dejando los
      // elementos invisibles desde el primer frame. Con immediateRender: false
      // GSAP solo aplica valores cuando el scroll realmente progresa.

      gsap.set(".hero-roles", { transformPerspective: 900 });
      gsap.to(".hero-roles", {
        scale: 0.88,
        z: -60,
        opacity: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "55% top",
          scrub: 1.8,
        },
      });

      gsap.to(".hero-photo-wrap", {
        scale: 1.07,
        y: 38,
        opacity: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "72% top",
          scrub: 1.8,
        },
      });

      gsap.to([".hero-topbar", ".hero-bottombar", ".hero-separator", ".hero-glow", ".hero-edge-tag"], {
        opacity: 0,
        ease: "none",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "30% top",
          scrub: 1.2,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="hero-section">
      <style>{`
        /* ── Hero — prefijo .hero- ────────────────────────────────── */

        .hero-section {
          position: relative;
          min-height: 100vh;
          background-color: #f5f1eeff;
          display: flex;
          flex-direction: column;
          padding: 0 64px;
          overflow: hidden;
        }

        /* ── Top Bar ── */
        .hero-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 28px 0;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: rgba(247, 244, 241, 0.30);
          position: relative;
          z-index: 3;
        }

        .hero-topbar-accent {
          color: #f71422;
          letter-spacing: 0.18em;
        }

        /* ── Main area — crece para ocupar el espacio disponible ── */
        .hero-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          position: relative;
          padding-bottom: 68px;
        }

        /* ── Role & Name Layout ── */
        .hero-roles {
          line-height: 0.82;
          letter-spacing: -0.01em;
          position: relative;
          z-index: 2;
          font-family: var(--font-sans);
          font-weight: 500;
          text-transform: uppercase;
          margin: 0 0 0 64px;
        }

        .hero-role-line {
          font-size: clamp(38px, 7.5vw, 104px);
          white-space: nowrap;
          margin-bottom: -0.05em;
        }

        .hero-role-line--name {
          color: #0d0b0a;
        }

        .hero-role-line--sub {
          font-size: clamp(26px, 5.5vw, 76px);
          color: #f71422;
        }
        .hero-role-line--sub:nth-child(even) {
          color: rgba(247, 20, 34, 0.75);
        }

        /* ── Firma del Autor (Gonzalo Palomo) ── */
        .hero-name-author {
          font-family: var(--font-serif);
          font-size: clamp(18px, 2vw, 24px);
          font-style: italic;
          color: #f7f4f1;
          margin-top: 32px;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .hero-name-author::before {
          content: '';
          display: block;
          width: 32px;
          height: 1px;
          background-color: rgba(247, 244, 241, 0.3);
        }

        /* ── Foto ──────────────────────────────────────────────────
         * Posición absoluta bottom-right.
         * El ::before genera un gradiente que "funde" el borde
         * izquierdo de la foto con el background oscuro → integración
         * natural sin bordes duros.
         */
        .hero-photo-wrap {
          position: absolute;
          right: -48px;
          bottom: 0;
          height: 96%;
          display: flex;
          align-items: flex-end;
          z-index: 1;
          pointer-events: none;
        }

        .hero-photo-wrap::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 200px;
          height: 100%;
          // background: linear-gradient(to right, #0d0b0a 0%, rgba(13,11,10,0.5) 50%, transparent 100%);
          z-index: 2;
          pointer-events: none;
        }

        /* Gradiente superior para fundir la parte de arriba */
        .hero-photo-wrap::after {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 120px;
          // background: linear-gradient(to bottom, #0d0b0a 0%, transparent 100%);
          z-index: 2;
          pointer-events: none;
        }

        .hero-photo-img {
          height: 100%;
          width: auto;
          object-fit: contain;
          object-position: bottom center;
          display: block;
          user-select: none;
          -webkit-user-drag: none;
        }


        /* ── Separator line ── */
        /* scaleX: 0 → 1 en la animación de entrada.
         * transformOrigin: left para que crezca de izquierda a derecha. */
        .hero-separator {
          height: 1px;
          background: linear-gradient(
            90deg,
            rgba(247, 20, 34, 0.4) 0%,
            rgba(247, 244, 241, 0.06) 65%,
            transparent 100%
          );
          margin: 0 -64px;
          position: relative;
          z-index: 3;
        }

        /* ── Bottom Bar ── */
        .hero-bottombar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 0 26px;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          position: relative;
          z-index: 3;
        }

        .hero-page-num {
          color: rgba(247, 244, 241, 0.25);
        }

        .hero-bottom-right {
          display: flex;
          align-items: center;
          gap: 40px;
        }

        .hero-role {
          color: #f71422;
        }

        /* El scroll CTA pulsa en color acento — único elemento activo */
        .hero-scroll-cta {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #f71422;
          cursor: default;
        }

        /* CSS keyframe loop — float simple, no necesita GSAP */
        .hero-scroll-arrow {
          display: inline-block;
          animation: hero-arrow-float 2.2s ease-in-out infinite;
        }

        @keyframes hero-arrow-float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(5px); }
        }

        /* ── Quote ────────────────────────────────────────────── */
        .hero-quote {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: clamp(12px, 1.05vw, 15px);
          line-height: 1.65;
          color: rgba(13, 11, 10, 0.38);
          max-width: 360px;
          margin: 18px 0 0 64px;
          padding-left: 14px;
          border-left: 1px solid rgba(247, 20, 34, 0.35);
          position: relative;
          z-index: 3;
        }
        .hero-quote cite {
          display: block;
          font-style: normal;
          font-family: var(--font-sans);
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(13, 11, 10, 0.25);
          margin-top: 7px;
        }

        /* Remove unused hero-edge-tag CSS to avoid dead code */

        /* ── Mobile ─────────────────────────────────────────────── */
        @media (max-width: 767px) {
          .hero-section {
            padding: 0 24px;
          }

          .hero-separator {
            margin: 0 -24px;
          }

          /* En mobile: el texto queda arriba, la foto abajo como fondo tenue */
          .hero-main {
            justify-content: flex-start;
            padding-top: 24px;
            padding-bottom: 48px;
          }

          .hero-roles {
            margin: 0;
            position: relative;
            z-index: 3;
          }

          .hero-role-line{
          font-size: clamp(50px, 10vw, 120px)
          }

          .hero-role-line--sub{
          font-size: clamp(35px, 6vw, 90px)
          }

          .hero-name-author {
            position: relative;
            z-index: 3;
            margin-top: 20px;
            margin-bottom: 0;
          }

          .hero-quote {
            margin-left: 0;
            font-size: 12px;
          }

          /* Foto: abajo derecha, decorativa, muy baja opacidad */
          .hero-photo-wrap {
            right: -12px;
            height: 55%;
            bottom: 0;
            opacity: 0.18;
            z-index: 1;
          }

          .hero-photo-wrap::before {
            width: 100px;
          }

          .hero-edge-tag {
            display: none;
          }

          .hero-bottom-right {
            gap: 20px;
          }
        }
      `}</style>

      {/* ── Top Bar ─────────────────────────────────────────────── */}
      <div className="hero-topbar">
        <span>gonzalopalomo.dev</span>
        <span className="hero-topbar-accent">VOL. 1 / 2026</span>
      </div>

      {/* ── Main ────────────────────────────────────────────────── */}
      <div className="hero-main">

        {/* Título en la escala de la imagen de inspiración */}
        <div className="hero-roles">
          <div className="hero-role-line hero-role-line--name" style={{ overflow: 'hidden' }}><div style={{ display: 'inline-block' }}>GONZALO</div></div>
          <div className="hero-role-line hero-role-line--name" style={{ overflow: 'hidden' }}><div style={{ display: 'inline-block' }}>PALOMO</div></div>
          <div className="hero-role-line hero-role-line--sub" style={{ overflow: 'hidden' }}><div style={{ display: 'inline-block' }}>FULL STACK</div></div>
          <div className="hero-role-line hero-role-line--sub" style={{ overflow: 'hidden' }}><div style={{ display: 'inline-block' }}>DEVELOPER</div></div>
          <div className="hero-role-line hero-role-line--sub" style={{ overflow: 'hidden' }}><div style={{ display: 'inline-block' }}>PRODUCT</div></div>
          <div className="hero-role-line hero-role-line--sub" style={{ overflow: 'hidden' }}><div style={{ display: 'inline-block' }}>DESIGNER</div></div>
        </div>

        {/* Quote de autor */}
        <blockquote className="hero-quote">
          En la periferia de lo que ignoramos, está la sabiduría que realmente necesitamos.
          <cite>— Gonzalo Palomo</cite>
        </blockquote>

        {/* Glow decorativo detrás de la foto */}
        <div className="hero-glow" aria-hidden="true" />

        {/* Foto recortada — bottom-right, funde con el bg */}
        <div className="hero-photo-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero-photo-img"
            src="https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774622861/gonzaloPalomopic_muhxyp.png"
            alt="Gonzalo Palomo"
            draggable={false}
          />
        </div>

        {/* Tag editorial lateral removido ya que ahora los roles son el centro visual */}
      </div>

      {/* ── Separator ───────────────────────────────────────────── */}
      <div className="hero-separator" aria-hidden="true" />

      {/* ── Bottom Bar ──────────────────────────────────────────── */}
      <div className="hero-bottombar">
        <span className="hero-page-num">I.</span>
        <div className="hero-bottom-right">
          <span className="hero-role">/ Full Stack Developer</span>
          <span className="hero-scroll-cta">
            <span className="hero-scroll-arrow">↓</span>
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
