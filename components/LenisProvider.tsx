"use client";

// ── ARQUITECTURA: LENIS SMOOTH SCROLL PROVIDER ────────────────────
//
// Problema: Next.js App Router no tiene un lugar centralizado para
//           inicializar librerías de cliente que afectan el scroll.
// Solución: Provider "use client" que envuelve el layout y registra
//           Lenis con el loop de animación de GSAP (RAF compartido).
// Por qué no: useEffect en cada componente — generaría múltiples
//              instancias de Lenis y conflictos de scroll.

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface LenisProviderProps {
  children: React.ReactNode;
}

export default function LenisProvider({ children }: LenisProviderProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    // ── Integración con GSAP RAF para sincronizar timelines ──
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // ── Notificar a ScrollTrigger en cada frame de Lenis ──────────
    // Necesario para que los ScrollTriggers (especialmente horizontal)
    // recalculen posiciones cuando Lenis interpola el scroll.
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
