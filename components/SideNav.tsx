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
          align-items: center;
          padding: 40px 0;
          border-right: 1px solid rgba(247, 244, 241, 0.05);
          /* Subtle background if needed, but transparent lets hero show through */
        }

        /* ── Hamburger Icon ── */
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
          width: 24px;
          height: 1px;
          background-color: #f7f4f1; /* Off-white */
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.4s;
        }

        .menu-toggle:hover .menu-line {
          background-color: #f71422; /* Acento naranja */
        }

        .menu-toggle.is-open .line-1 {
          transform: translateY(7px) rotate(45deg);
        }
        .menu-toggle.is-open .line-2 {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* ── Vertical Nav Links ── */
        .vertical-links {
          margin-top: auto;
          margin-bottom: auto;
          display: flex;
          flex-direction: column;
          gap: 32px;
          align-items: center;
        }

        .v-link {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          color: rgba(247, 244, 241, 0.4);
          text-transform: uppercase;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: color 0.4s ease;
        }

        .v-link:hover, .v-link.is-active {
          color: #f7f4f1;
        }

        .v-num {
          display: inline-block;
        }

        .v-label-wrap {
          display: inline-block;
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.6s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.4s ease;
          opacity: 0;
          margin-top: 0;
        }

        .v-link:hover .v-label-wrap,
        .v-link.is-active .v-label-wrap {
          max-height: 120px;
          opacity: 1;
          margin-top: 12px;
        }

        /* ── Fullscreen Overlay Menu ── */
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
      <button 
        className={`menu-toggle ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        <div className="menu-line line-1" />
        <div className="menu-line line-2" />
      </button>

      {/* Vertical Navigation Lines */}
      <div className="vertical-links">
        {navLinks.map((link, index) => (
          <div 
            key={link.num} 
            className={`v-link ${activeLink === index ? 'is-active' : ''}`}
            onMouseEnter={() => setActiveLink(index)} // For preview effect
          >
            <span className="v-num">{link.num}</span>
            <span className="v-label-wrap">
              <span className="v-label">{link.label}</span>
            </span>
          </div>
        ))}
      </div>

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
