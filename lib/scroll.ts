// ── Scroll controller compartido ─────────────────────────────────────
//
// Una sola instancia de Lenis para toda la app. Los componentes no
// importan Lenis directamente: usan estas funciones. Así un modal puede
// bloquear el scroll de verdad (body overflow:hidden NO detiene a Lenis,
// que era la causa de que la página "siguiera scrolleando" detrás del
// formulario de contacto).

import type Lenis from "lenis";

let lenis: Lenis | null = null;
let locks = 0;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToTarget(target: string | HTMLElement | number, immediate = false) {
  const el =
    typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;

  // En mobile hay una topbar fija: compensamos su alto.
  const offset = typeof el === "number" || window.innerWidth >= 1024 ? 0 : -60;

  if (lenis) {
    lenis.scrollTo(el as HTMLElement | number, { immediate, offset, duration: 1.1 });
  } else if (typeof el === "number") {
    window.scrollTo({ top: el, behavior: immediate ? "auto" : "smooth" });
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

export function lockScroll() {
  locks += 1;
  if (locks === 1) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    document.documentElement.style.overflow = "";
    lenis?.start();
  }
}
