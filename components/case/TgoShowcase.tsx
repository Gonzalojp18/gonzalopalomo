"use client";

// ── Tgo: demo interactiva de las decisiones de producto ──────────────
// 1. Barrio en vivo: los locales son caras con 3 estados que cambian.
// 2. Anillo de confianza (ICO): 4 niveles explorables.
// 3. Video del recorrido real dentro de un marco de teléfono.

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import type { Video } from "@/lib/cases";
import styles from "./TgoShowcase.module.css";

type Mood = "active" | "rest" | "wink";

const COPY = {
  es: {
    eyebrow: "Producto en detalle",
    title: ["Leer el barrio ", "sin leer una palabra."],
    mapText:
      "Cada local es una cara. Activo, descansando o con guiño cuando tiene una oferta. El círculo marca lo que tenés a 15 minutos caminando: lo que ves depende de la distancia, no de quién paga más.",
    moods: { active: ["Activo", "Recibiendo pedidos ahora"], rest: ["Descansando", "Fuera de horario"], wink: ["Con guiño", "Tiene una oferta activa"] },
    you: "Vos",
    walk: "15 min a pie",
    ringTitle: ["Confianza que se ", "gana."],
    ringText:
      "El anillo no es un rating: se calcula con datos operativos de TakeasyGO — entregas en tiempo y pedidos sin cancelar. Cuanto más consistente es el local, más sube de nivel.",
    levels: [
      ["En formación", "Recién empieza"],
      ["Consolidando", "Ganando ritmo"],
      ["Confiable", "Consistencia real"],
      ["Referente", "El mejor de su zona"],
    ],
    levelAria: "Nivel de confianza",
    videoTitle: ["El recorrido, ", "en vivo."],
  },
  en: {
    eyebrow: "Product deep dive",
    title: ["Read the neighborhood ", "without reading a word."],
    mapText:
      "Every venue is a face. Active, resting, or winking when it has a deal. The circle marks what's within a 15-minute walk: what you see depends on distance, not on who pays the most.",
    moods: { active: ["Active", "Taking orders now"], rest: ["Resting", "Outside opening hours"], wink: ["Winking", "Has an active deal"] },
    you: "You",
    walk: "15 min walk",
    ringTitle: ["Trust that's ", "earned."],
    ringText:
      "The ring isn't a rating: it's computed from TakeasyGO's operational data — on-time deliveries and non-cancelled orders. The more consistent the venue, the higher it levels up.",
    levels: [
      ["Getting started", "Just beginning"],
      ["Consolidating", "Building rhythm"],
      ["Reliable", "Real consistency"],
      ["Benchmark", "Best in the area"],
    ],
    levelAria: "Trust level",
    videoTitle: ["The journey, ", "live."],
  },
};

// Posiciones de los locales en el mapa (% del contenedor)
const PINS: { x: number; y: number; mood: Mood }[] = [
  { x: 22, y: 26, mood: "active" },
  { x: 41, y: 18, mood: "wink" },
  { x: 70, y: 24, mood: "rest" },
  { x: 80, y: 52, mood: "active" },
  { x: 63, y: 74, mood: "active" },
  { x: 33, y: 70, mood: "rest" },
  { x: 16, y: 55, mood: "wink" },
  { x: 52, y: 40, mood: "active" },
  { x: 88, y: 82, mood: "rest" },
  { x: 8, y: 86, mood: "active" },
];
const ORDER: Mood[] = ["active", "wink", "rest"];

const LEVEL_COLORS = ["#8a8f9c", "#f5b014", "#22b35e", "#f74a14"];
const LEVEL_FILL = [0.22, 0.5, 0.78, 1];

function Face({ mood }: { mood: Mood }) {
  return (
    <span className={`${styles.pin} ${styles[mood]}`} aria-hidden="true">
      <span className={styles.face}>
        <span className={`${styles.eye} ${styles.eyeL}`} />
        <span className={`${styles.eye} ${styles.eyeR}`} />
        <span className={styles.mouth} />
      </span>
    </span>
  );
}

export default function TgoShowcase({ lang, video }: { lang: Lang; video?: Video }) {
  const t = COPY[lang];
  const [moods, setMoods] = useState<Mood[]>(PINS.map((p) => p.mood));
  const [level, setLevel] = useState(0);
  const touched = useRef(false);

  // Barrio en vivo: cada 1.6 s un local cambia de estado
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setMoods((m) => {
        const next = [...m];
        const i = Math.floor(Math.random() * next.length);
        next[i] = ORDER[(ORDER.indexOf(next[i]) + 1) % ORDER.length];
        return next;
      });
    }, 1600);
    return () => clearInterval(id);
  }, []);

  // Anillo: avanza solo hasta que el usuario interactúa
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!touched.current) setLevel((l) => (l + 1) % 4);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const R = 70;
  const C = 2 * Math.PI * R;

  return (
    <section className={styles.wrap} aria-labelledby="tgo-showcase-title">
      <div className="container">
        <span className="eyebrow">{t.eyebrow}</span>
        <h2 id="tgo-showcase-title" className={styles.title}>
          {t.title[0]}<em>{t.title[1]}</em>
        </h2>

        {/* ── 1. Mapa ── */}
        <div className={styles.mapGrid}>
          <div className={styles.map} data-reveal>
            <div className={styles.streets} aria-hidden="true" />
            <div className={styles.radius} aria-hidden="true">
              <span className={styles.radiusLabel}>{t.walk}</span>
            </div>
            <span className={styles.you} aria-hidden="true">
              <span>{t.you}</span>
            </span>
            {PINS.map((p, i) => (
              <span key={i} className={styles.pinPos} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <Face mood={moods[i]} />
              </span>
            ))}
          </div>

          <div className={styles.mapCopy} data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <p>{t.mapText}</p>
            <ul className={styles.legend}>
              {(["active", "rest", "wink"] as Mood[]).map((m) => (
                <li key={m}>
                  <Face mood={m} />
                  <div>
                    <strong>{t.moods[m][0]}</strong>
                    <span>{t.moods[m][1]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── 2. Anillo de confianza ── */}
        <div className={styles.ringGrid}>
          <div className={styles.ringCopy} data-reveal>
            <h3 className={styles.subTitle}>
              {t.ringTitle[0]}<em>{t.ringTitle[1]}</em>
            </h3>
            <p>{t.ringText}</p>
            <div className={styles.levels} role="radiogroup" aria-label={t.levelAria}>
              {t.levels.map(([name, desc], i) => (
                <button
                  key={name}
                  role="radio"
                  aria-checked={level === i}
                  className={`${styles.level} ${level === i ? styles.levelOn : ""}`}
                  style={{ "--c": LEVEL_COLORS[i] } as React.CSSProperties}
                  onClick={() => {
                    touched.current = true;
                    setLevel(i);
                  }}
                  onMouseEnter={() => {
                    touched.current = true;
                    setLevel(i);
                  }}
                >
                  <span className={styles.levelBar}>
                    <span style={{ transform: `scaleX(${LEVEL_FILL[i]})` }} />
                  </span>
                  <strong>{name}</strong>
                  <span>{desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.ringStage} data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <svg viewBox="0 0 180 180" className={styles.ring} aria-hidden="true">
              <circle cx="90" cy="90" r={R} className={styles.ringTrack} />
              <circle
                cx="90"
                cy="90"
                r={R}
                className={styles.ringFill}
                style={{
                  stroke: LEVEL_COLORS[level],
                  strokeDasharray: C,
                  strokeDashoffset: C * (1 - LEVEL_FILL[level]),
                }}
              />
            </svg>
            <div className={styles.ringCenter} style={{ "--c": LEVEL_COLORS[level] } as React.CSSProperties}>
              <Face mood={level === 3 ? "wink" : level === 0 ? "rest" : "active"} />
              <strong aria-live="polite">{t.levels[level][0]}</strong>
            </div>
          </div>
        </div>

        {/* ── 3. Video ── */}
        {video && (
          <div className={styles.videoGrid}>
            <div className={styles.phone} data-reveal>
              <video src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="none" aria-label={video.caption} />
            </div>
            <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              <h3 className={styles.subTitle}>
                {t.videoTitle[0]}<em>{t.videoTitle[1]}</em>
              </h3>
              <p className={styles.videoCaption}>{video.caption}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
