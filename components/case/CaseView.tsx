// ── Caso de estudio (vista compartida ES/EN) ─────────────────────────
import Image from "next/image";
import Link from "next/link";
import { CASES, type CaseStudy } from "@/lib/cases";
import { DICT, caseHref, sectionHref, type Lang } from "@/lib/i18n";
import Footer from "@/components/Footer";
import TgoShowcase from "./TgoShowcase";
import styles from "./CaseView.module.css";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function CaseView({ lang, c }: { lang: Lang; c: CaseStudy }) {
  const t = DICT[lang].case;
  const list = CASES[lang];
  const i = list.findIndex((x) => x.slug === c.slug);
  const next = list[(i + 1) % list.length];
  const desktopShots = c.gallery.filter((g) => !g.phone);
  const phoneShots = c.gallery.filter((g) => g.phone);

  return (
    <>
      <main className={styles.page}>
        {/* ── Header ── */}
        <header className={`container ${styles.header}`}>
          <Link href={sectionHref(lang, "proyectos")} className={styles.back}>
            <span aria-hidden="true">←</span> {t.back}
          </Link>

          <div className={styles.headMeta} data-reveal>
            <span className={styles.index}>
              {c.index} / {String(list.length).padStart(2, "0")}
            </span>
            <span>{c.status}</span>
            <span aria-hidden="true">·</span>
            <span>{c.year}</span>
          </div>

          <h1 className={styles.title} data-reveal style={d(60)}>{c.name}</h1>
          <p className={styles.tagline} data-reveal style={d(120)}>{c.tagline}</p>

          {c.award && (
            <div className={styles.award} data-reveal style={d(180)}>
              <span className={styles.awardIcon} aria-hidden="true">★</span>
              <div>
                <strong>{c.award.title}</strong>
                <p>{c.award.detail}</p>
              </div>
            </div>
          )}

          <div className={styles.intro} data-reveal style={d(220)}>
            <p className="lead">{c.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>{t.role}</dt>
                <dd>{c.role}</dd>
              </div>
              <div>
                <dt>{t.stack}</dt>
                <dd>{c.stack.join(" · ")}</dd>
              </div>
              {(c.liveUrl || c.repoUrl) && (
                <div>
                  <dt>{t.links}</dt>
                  <dd className={styles.links}>
                    {c.liveUrl && (
                      <a href={c.liveUrl} target="_blank" rel="noopener noreferrer">{t.live} ↗</a>
                    )}
                    {c.repoUrl && (
                      <a href={c.repoUrl} target="_blank" rel="noopener noreferrer">{t.repo} ↗</a>
                    )}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </header>

        {/* ── Cover ── */}
        <div className={`container ${styles.coverWrap}`} data-reveal>
          <div className={styles.cover}>
            <Image src={c.cover} alt={c.name} fill priority sizes="(max-width: 1300px) 100vw, 1240px" className={styles.coverImg} />
          </div>
        </div>

        {/* ── Métricas ── */}
        <section className={`container ${styles.metricsWrap}`} aria-label={t.results}>
          <dl className={styles.metrics}>
            {c.metrics.map((m, k) => (
              <div key={m.label} data-reveal style={d(k * 80)}>
                <dt>{m.value}</dt>
                <dd>{m.label}</dd>
              </div>
            ))}
          </dl>
          <ul className={styles.chips}>
            {c.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>

        {/* ── Contenido ── */}
        <div className={`container ${styles.body}`}>
          {c.sections.map((s, k) => (
            <section key={s.title} className={styles.block} data-reveal>
              <h2 className={styles.blockTitle}>
                <span className={styles.blockNum}>{String(k + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className={styles.blockBody}>
                {s.body?.map((p, j) => <p key={j}>{p}</p>)}
                {s.points && (
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* ── Comercios de la red ── */}
        {c.partners && (
          <section className={`container ${styles.partners}`} aria-labelledby="partners-title">
            <h2 id="partners-title" className={styles.partnersTitle} data-reveal>{c.partners.title}</h2>
            <ul className={styles.partnerList}>
              {c.partners.list.map((p, k) => (
                <li key={p.name} data-reveal style={d((k % 4) * 60)}>
                  <span className={styles.partnerLogo}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span>{p.name}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ── Demo interactiva (Tgo) ── */}
        {c.showcase === "tgo" && <TgoShowcase lang={lang} video={c.video} />}

        {/* ── Galería ── */}
        {desktopShots.length > 0 && (
          <section className={`container ${styles.gallery}`} aria-label={t.gallery}>
            {desktopShots.map((g, k) => (
              <figure key={g.src} data-reveal style={d((k % 2) * 100)}>
                <Image src={g.src} alt={g.caption} width={1600} height={1000} sizes="(max-width: 899px) 100vw, 620px" className={styles.galleryImg} />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </section>
        )}
        {phoneShots.length > 0 && (
          <section className={`container ${styles.phones}`} aria-label={t.gallery}>
            {phoneShots.map((g, k) => (
              <figure key={g.src} data-reveal style={d((k % 3) * 90)}>
                <div className={styles.phoneFrame}>
                  <Image src={g.src} alt={g.caption} width={780} height={1688} sizes="(max-width: 599px) 50vw, 260px" className={styles.phoneImg} />
                </div>
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </section>
        )}

        {/* ── Siguiente ── */}
        <nav className={`container ${styles.nextWrap}`} aria-label={t.next}>
          <Link href={caseHref(lang, next.slug)} className={styles.next}>
            <span className={styles.nextLabel}>{t.next}</span>
            <span className={styles.nextName}>
              {next.name} <span aria-hidden="true">→</span>
            </span>
            <span className={styles.nextTagline}>{next.tagline}</span>
          </Link>
        </nav>
      </main>
      <Footer lang={lang} />
    </>
  );
}
