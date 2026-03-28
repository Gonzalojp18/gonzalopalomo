"use client";

import { useState, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const navLinks = [
  { num: "I.", label: "INTRO", href: "#hero" },
  { num: "II.", label: "MANIFESTO", href: "#manifesto" },
  { num: "III.", label: "ABOUT", href: "#about" },
  { num: "IV.", label: "WORK", href: "#work" },
  { num: "V.", label: "PROJECTS", href: "#projects" },
];

export default function SideNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(0); // Optional: sync with scroll later
  const overlayRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  // Initialize GSAP ScrollTrigger to update active link
  useGSAP(() => {
    // This can be enhanced later to detect actual sections if they have IDs
  }, { scope: containerRef });

  // Handle Menu Overlay Animation
  useGSAP(() => {
    if (!overlayRef.current) return;
    
    if (isOpen) {
      gsap.to(overlayRef.current, {
        autoAlpha: 1,
        duration: 0.6,
        ease: "power3.inOut"
      });
      gsap.fromTo(".overlay-link", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
    } else {
      gsap.to(overlayRef.current, {
        autoAlpha: 0,
        duration: 0.5,
        ease: "power3.inOut"
      });
    }
  }, [isOpen]);

  return (
    <nav ref={containerRef} className="side-nav-container">
      <style>{`
        /* ── Side Nav Fixed Bar ── */
        .side-nav-container {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 80px;
          z-index: 50;
          display: flex;
          flex-direction: column;
          background-color: var(--color-dark); /* Fondo oscuro como en la imagen */
          border-right: 1px solid rgba(247, 244, 241, 0.05);
        }

        /* ── Hamburger Icon ── */
        .menu-toggle-wrap {
          height: 100px; /* Alto fijo para el botón del menú */
          display: flex;
          justify-content: center;
          align-items: center;
          border-bottom: 1px solid rgba(247, 244, 241, 0.08); /* Línea divisoria sutil */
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
          background-color: #f7f4f1; /* Off-white */
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.4s;
        }

        .menu-toggle:hover .menu-line {
          background-color: var(--color-accent); /* Acento naranja */
        }

        .menu-toggle.is-open .line-1 {
          transform: translateY(8px) rotate(45deg);
        }
        .menu-toggle.is-open .line-2 {
          transform: translateY(-8px) rotate(-45deg);
        }

        /* ── Vertical Nav Links ── */
        .vertical-links {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .v-link {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-family: var(--font-sans);
          font-size: 14px; /* Un poco más grande para mejor lectura */
          font-weight: 600;
          letter-spacing: 0.15em;
          color: rgba(247, 244, 241, 0.3);
          text-transform: uppercase;
          cursor: pointer;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          padding: 24px 0;
          border-bottom: 1px solid rgba(247, 244, 241, 0.08); /* Línea divisoria */
          transition: color 0.4s ease, background-color 0.4s ease;
        }

        .v-link:hover, .v-link.is-active {
          color: #f7f4f1;
        }

        .v-num {
          display: inline-block;
          transform: rotate(180deg); /* Para que se lea bien en vertical-rl */
          text-orientation: sideways;
        }

        .v-label-wrap {
          display: inline-block;
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition: max-height 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease;
          transform: rotate(180deg);
          margin-bottom: 0;
        }

        .v-label {
          position: relative;
        }

        .v-link.is-active .v-label::after {
          content: "";
          position: absolute;
          right: -8px; /* Arriba del texto visualmente */
          top: 0;
          width: 2px;
          height: 100%;
          background-color: var(--color-accent);
        }

        .v-link:hover .v-label-wrap,
        .v-link.is-active .v-label-wrap {
          max-height: 140px;
          opacity: 1;
          margin-bottom: 16px;
        }
        
        /* ── Let's Connect Block ── */
        .connect-block {
          height: 160px;
          background-color: #ff9d5c; /* Color naranja suave de la imagen */
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        
        .connect-block:hover {
          background-color: #f71422; /* El accent al hacer hover */
          color: #f7f4f1;
        }
        
        .connect-text-wrap {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.1em;
          color: var(--color-dark);
        }
        
        .connect-block:hover .connect-text-wrap {
          color: #f7f4f1;
        }
        
        .connect-arrow {
          display: inline-block;
          transform: rotate(45deg); /* flecha apuntando top-right rel. al texto vertical */
          font-weight: bold;
          font-size: 16px;
        }
        .menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: #0d0b0a; /* Dark base */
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
          gap: 24px;
        }

        .overlay-link {
          font-family: var(--font-serif);
          font-size: clamp(40px, 6vw, 80px);
          color: #f7f4f1;
          text-decoration: none;
          line-height: 1;
          position: relative;
          display: flex;
          align-items: center;
          gap: 24px;
          opacity: 0;
        }

        .overlay-num {
          font-family: var(--font-sans);
          font-size: clamp(14px, 2vw, 20px);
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
          bottom: 0px;
          width: 0%;
          height: 1px;
          background-color: #f71422;
          transition: width 0.5s cubic-bezier(0.25, 0.1, 0.25, 1);
        }

        .overlay-link:hover .overlay-link-text::after {
          width: 100%;
        }

        /* Ocultar en mobile si se desea que el layout cambie drásticamente, 
           pero el requerimiento pide un menú pegado a la izq. Reducimos el ancho. */
        @media (max-width: 767px) {
          .side-nav-container {
            width: 56px;
            padding: 24px 0;
          }
          .v-link {
            font-size: 10px;
          }
        }
      `}</style>

      {/* Hamburger Menu Toggle */}
      <div className="menu-toggle-wrap">
        <button 
          className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <div className="menu-line line-1" />
          <div className="menu-line line-2" />
        </button>
      </div>

      {/* Vertical Navigation Lines */}
      <div className="vertical-links">
        {navLinks.map((link, index) => (
          <div 
            key={link.num} 
            className={`v-link ${activeLink === index ? 'is-active' : ''}`}
            onMouseEnter={() => setActiveLink(index)} // For preview effect
          >
            <span className="v-label-wrap">
              <span className="v-label">{link.label}</span>
            </span>
            <span className="v-num">{link.num}</span>
          </div>
        ))}
      </div>
      
      {/* Bottom Connect Block */}
      <Link href="#contact" className="connect-block">
        <span className="connect-text-wrap">
          LET'S CONNECT <span className="connect-arrow">↗</span>
        </span>
      </Link>

      {/* Fullscreen Overlay Menu */}
      <div ref={overlayRef} className="menu-overlay">
        <nav className="overlay-nav">
          {navLinks.map((link, index) => (
            <Link 
              key={link.num} 
              href={link.href} 
              className="overlay-link"
              onClick={() => setIsOpen(false)}
            >
              <span className="overlay-num">{link.num}</span>
              <span className="overlay-link-text">{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </nav>
  );
}
