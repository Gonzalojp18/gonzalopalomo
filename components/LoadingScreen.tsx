"use client";

// ── Loader ───────────────────────────────────────────────────────────
// Antes: 3.8 s en cada visita, mientras la animación del hero corría
// por detrás (nunca se veía). Ahora: ~1.3 s, una vez por sesión, y el
// hero arranca recién cuando el loader se va (.is-loaded en <html>).

import { useEffect, useRef, useState } from "react";
import { DICT, type Lang } from "@/lib/i18n";
import styles from "./LoadingScreen.module.css";

export default function LoadingScreen({ lang }: { lang: Lang }) {
  const [gone, setGone] = useState(false);
  const numRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      html.classList.add("is-loaded");
      try { sessionStorage.setItem("gp-loaded", "1"); } catch {}
      setGone(true);
    };

    if (html.classList.contains("is-loaded")) {
      setGone(true);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    let raf = 0;
    const start = performance.now();
    const DURATION = 850;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3);
      if (numRef.current) numRef.current.textContent = String(Math.round(eased * 100)).padStart(2, "0");
      rootRef.current?.style.setProperty("--p", String(eased));
      if (t < 1) raf = requestAnimationFrame(step);
      else {
        rootRef.current?.classList.add(styles.exit);
        // El hero empieza a entrar mientras la cortina sube
        setTimeout(() => html.classList.add("is-loaded"), 150);
        setTimeout(finish, 650);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  return (
    <div ref={rootRef} className={styles.screen} aria-hidden="true">
      <div className={styles.top}>
        <span>Gonzalo Palomo</span>
        <span className={styles.accent}>{DICT[lang].loader.right}</span>
      </div>
      <div className={styles.num}>
        <span ref={numRef}>00</span>
        <em>%</em>
      </div>
      <div className={styles.track}>
        <span className={styles.fill} />
      </div>
    </div>
  );
}
