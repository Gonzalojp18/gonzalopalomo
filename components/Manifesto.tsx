"use client";

// ── MANIFIESTO ───────────────────────────────────────────────────────
// La frase se "escribe" palabra por palabra mientras la sección cruza el
// viewport (scrub sin pin: nunca congela el scroll ni inserta spacers).
// Debajo, el recorrido real que conecta los tres proyectos.
//
// Bug anterior corregido: el cleanup hacía ScrollTrigger.getAll().kill(),
// destruyendo los triggers de TODAS las secciones.

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { DICT, type Lang } from "@/lib/i18n";
import styles from "./Manifesto.module.css";

export default function Manifesto({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const t = DICT[lang].manifesto;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray<HTMLElement>("[data-word]");
        const bars = gsap.utils.toArray<HTMLElement>("[data-bar]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-phrase]",
            start: "top 85%",
            end: "bottom 45%",
            scrub: 0.6,
          },
        });
        words.forEach((w, i) => {
          tl.to(w, { color: "#0d0b0a", duration: 1, ease: "none" }, i * 0.7);
          tl.to(bars[i], { scaleX: 1, duration: 0.8, ease: "power1.out" }, i * 0.7 + 0.3);
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section id="manifiesto" ref={ref} className={`section ${styles.section}`} aria-labelledby="manifesto-title">
      <div className="container">
        <span className="eyebrow">{t.eyebrow}</span>

        <h2 id="manifesto-title" className={styles.phrase} data-phrase>
          {t.words.map((w, i) => (
            <span key={i} className={styles.word}>
              <span data-word className={styles.wordText}>{w}</span>
              <span data-bar className={styles.bar} aria-hidden="true" />
            </span>
          ))}
        </h2>

        <div className={styles.story}>
          <div className={styles.storyIntro} data-reveal>
            <p className={styles.storyKicker}>{t.kicker}</p>
            <p className={styles.storyBig}>
              {t.big[0]}<em>{t.big[1]}</em>
            </p>
            <p className="lead">{t.lead}</p>
          </div>

          <ol className={styles.journey}>
            {t.journey.map((j, i) => (
              <li
                key={j.title}
                className={styles.step}
                data-reveal
                style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
              >
                <span className={styles.stepYear}>{j.year}</span>
                <h3 className={styles.stepTitle}>{j.title}</h3>
                <p className={styles.stepText}>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
