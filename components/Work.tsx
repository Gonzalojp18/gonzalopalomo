// ── PROYECTOS ────────────────────────────────────────────────────────
// Server component: el trabajo principal se renderiza en el HTML inicial
// (antes dependía de un fetch a Mongo en el cliente + un pin de GSAP que
// se calculaba tarde y rompía el layout del resto de la página).

import Image from "next/image";
import Link from "next/link";
import { CASES } from "@/lib/cases";
import { DICT, caseHref, type Lang } from "@/lib/i18n";
import styles from "./Work.module.css";

export default function Work({ lang }: { lang: Lang }) {
  const t = DICT[lang].work;
  const [featured, ...rest] = CASES[lang];

  return (
    <section id="proyectos" className={`section on-dark ${styles.section}`} aria-labelledby="work-title">
      <div className="container">
        <header className={styles.header}>
          <div data-reveal>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 id="work-title" className="section-title">
              {t.title[0]}<br />{t.title[1]}<em>{t.title[2]}</em>
            </h2>
          </div>
          <p className={styles.intro} data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            {t.intro}
          </p>
        </header>

        {/* ── Featured: TakeasyGO ── */}
        <article className={styles.featured} data-reveal>
          <Link href={caseHref(lang, featured.slug)} className={styles.featuredLink} aria-label={`${t.caseAria} ${featured.name}`} />
          <div className={styles.featuredBody}>
            <div className={styles.metaRow}>
              <span className={styles.index}>{featured.index}</span>
              <span>{featured.status}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.year}</span>
            </div>

            {featured.award && (
              <p className={styles.award}>
                <span className={styles.awardIcon} aria-hidden="true">★</span>
                {featured.award.title}
              </p>
            )}

            <h3 className={styles.featuredName}>{featured.name}</h3>
            <p className={styles.featuredTagline}>{featured.tagline}</p>
            <p className={styles.featuredSummary}>{featured.summary}</p>

            <ul className={styles.chips} aria-label={t.capabilities}>
              {featured.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <dl className={styles.metrics}>
              {featured.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.value}</dt>
                  <dd>{m.label}</dd>
                </div>
              ))}
            </dl>

            <span className={styles.cta}>
              {t.seeFull} <span aria-hidden="true">→</span>
            </span>
          </div>

          <div className={styles.featuredMedia}>
            <Image
              src={featured.cover}
              alt={`${t.shotAlt} ${featured.name}`}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className={styles.img}
            />
          </div>
        </article>

        {/* ── Resto de los casos ── */}
        <div className={styles.grid}>
          {rest.map((c, i) => (
            <article
              key={c.slug}
              className={styles.card}
              data-reveal
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
            >
              <Link href={caseHref(lang, c.slug)} className={styles.featuredLink} aria-label={`${t.caseAria} ${c.name}`} />
              <div className={styles.cardMedia}>
                <Image
                  src={c.cover}
                  alt={`${t.shotAlt} ${c.name}`}
                  fill
                  sizes="(max-width: 899px) 100vw, 45vw"
                  className={styles.img}
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.metaRow}>
                  <span className={styles.index}>{c.index}</span>
                  <span>{c.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{c.role}</span>
                </div>
                <h3 className={styles.cardName}>{c.name}</h3>
                <p className={styles.cardTagline}>{c.tagline}</p>
                <p className={styles.cardSummary}>{c.summary}</p>
                <div className={styles.cardMetric}>
                  <strong>{c.metrics[0].value}</strong>
                  <span>{c.metrics[0].label}</span>
                </div>
                <span className={styles.cta}>
                  {t.see} <span aria-hidden="true">→</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
