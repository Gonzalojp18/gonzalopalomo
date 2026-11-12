// ── HERO ─────────────────────────────────────────────────────────────
// En 5 segundos un recruiter tiene que saber quién, qué hace y por qué
// creerle (prueba social + métricas reales). La entrada es CSS y arranca
// cuando el loader termina (.is-loaded en <html>).

import ContactButton from "./ContactButton";
import { DICT, type Lang } from "@/lib/i18n";
import { getCvUrl } from "@/lib/cv";
import styles from "./Hero.module.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Hero({ lang }: { lang: Lang }) {
  const t = DICT[lang].hero;
  const cv = getCvUrl(lang);
  const [p0, p1, p2, p3, p4] = t.pitch;

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.topbar}>
        <span className={styles.a} style={d(0)}>{t.city}</span>
        <span className={`${styles.status} ${styles.a}`} style={d(80)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.avatar}
            src="https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_160,h_160,c_thumb,g_face/v1774622861/gonzaloPalomopic_muhxyp.png"
            alt=""
            width={40}
            height={40}
          />
          <span className={styles.dot} aria-hidden="true" />
          {t.status}
        </span>
      </div>

      <div className={styles.main}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.name}>
            <span className={styles.line}><span className={styles.a} style={d(120)}>Gonzalo</span></span>
            <span className={styles.line}><span className={styles.a} style={d(200)}>Palomo</span></span>
          </h1>

          <p className={`${styles.role} ${styles.a}`} style={d(320)}>
            {t.role[0]} <em>&amp;</em> {t.role[1]}
          </p>

          <p className={`${styles.pitch} ${styles.a}`} style={d(420)}>
            {p0}<strong>{p1}</strong>{p2}<strong>{p3}</strong>{p4}
          </p>

          <div className={`${styles.ctas} ${styles.a}`} style={d(520)}>
            <a href="#proyectos" className="btn btn-primary">
              {t.seeWork} <span className="arrow" aria-hidden="true">↓</span>
            </a>
            <ContactButton className="btn btn-ghost">
              {t.contact} <span className="arrow" aria-hidden="true">↗</span>
            </ContactButton>
            {cv && (
              <a href={cv} className="btn btn-ghost" download>
                {t.cv} <span className="arrow" aria-hidden="true">↓</span>
              </a>
            )}
          </div>
        </div>

        <div className={`${styles.photo} ${styles.aPhoto}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_1100/v1774622861/gonzaloPalomopic_muhxyp.png"
            alt={t.photoAlt}
            width={1100}
            height={1375}
            fetchPriority="high"
            draggable={false}
          />
        </div>
      </div>

      <ul className={styles.metrics} aria-label={t.metricsLabel}>
        {t.metrics.map((m, i) => (
          <li key={m.label} className={`${styles.metric} ${styles.a}`} style={d(640 + i * 70)}>
            <span className={styles.metricValue}>{m.value}</span>
            <span className={styles.metricLabel}>{m.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
