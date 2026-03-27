// ── GSAP — Registro global de plugins ─────────────────────────────
//
// Problema: GSAP plugins (ScrollTrigger, useGSAP) deben registrarse
//           UNA sola vez antes de cualquier uso. Si se registran en
//           cada componente se generan warnings y posibles conflictos.
// Solución: Archivo centralizado importado en cada componente que
//           use GSAP. Tree-shaking garantiza que solo se incluye una vez.
// Por qué no layout.tsx: es Server Component — GSAP es client-only.

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };
