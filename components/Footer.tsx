// ── CONTACTO + FOOTER ────────────────────────────────────────────────
import ContactButton from "./ContactButton";
import { DICT, type Lang } from "@/lib/i18n";
import { getCvUrl } from "@/lib/cv";
import styles from "./Footer.module.css";

const EMAIL = "gonzalopalomodev@gmail.com";

const SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gonzalopalomo/" },
  { label: "GitHub", href: "https://github.com/Gonzalojpweb" },
  { label: "Medium", href: "https://medium.com/@pgonzalojose" },
  { label: "Instagram", href: "https://www.instagram.com/gonzalojp.18" },
];

export default function Footer({ lang }: { lang: Lang }) {
  const t = DICT[lang].footer;
  const cv = getCvUrl(lang);

  return (
    <footer id="contacto" className={`on-dark ${styles.footer}`} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.grid}>
          <div data-reveal>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 id="contact-title" className={styles.heading}>
              {t.title[0]}<em>{t.title[1]}</em>
            </h2>
            <p className={styles.sub}>{t.sub}</p>
            <div className={styles.ctas}>
              <ContactButton className="btn btn-accent">
                {t.write} <span className="arrow" aria-hidden="true">↗</span>
              </ContactButton>
              {cv && (
                <a href={cv} className="btn btn-ghost-dark" download>
                  {DICT[lang].nav.cv} <span className="arrow" aria-hidden="true">↓</span>
                </a>
              )}
              <a href={`mailto:${EMAIL}`} className="btn btn-ghost-dark">
                {EMAIL}
              </a>
            </div>
          </div>

          <div className={styles.side} data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
            <p className={styles.label}>{t.web}</p>
            <ul className={styles.social}>
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.bigName} aria-hidden="true">
            Gonzalo Palomo<span>.</span>
          </p>
          <div className={styles.copy}>
            <span>© {new Date().getFullYear()} Gonzalo Palomo</span>
            <span>{t.made}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
