"use client";

// ── Smooth scroll + reveal observer ──────────────────────────────────
//
// Lenis se sincroniza con el ticker de GSAP (un solo RAF) y notifica a
// ScrollTrigger en cada frame. Ya no hay secciones pinneadas, así que no
// existen spacers que se inserten tarde y desplacen el resto del layout
// (origen de los "saltos" entre secciones).
//
// Además: respeta prefers-reduced-motion, vuelve arriba al cambiar de
// ruta y observa los [data-reveal] de cada página.

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { registerLenis, scrollToTarget } from "@/lib/scroll";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // ── Lenis (una sola vez) ──
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      anchors: { offset: window.innerWidth < 1024 ? -60 : 0 },
    });
    registerLenis(lenis);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      registerLenis(null);
    };
  }, []);

  // ── Cambio de ruta: arriba o al ancla ──
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && document.querySelector(hash)) {
      requestAnimationFrame(() => scrollToTarget(hash, true));
    } else {
      scrollToTarget(0, true);
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  // ── Reveal observer ──
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return <>{children}</>;
}
