// ── Cinta de capacidades — CSS puro, se pausa con reduced-motion ──
import { DICT, type Lang } from "@/lib/i18n";
import styles from "./Marquee.module.css";

function Track({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={styles.outer}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {doubled.map((t, i) => (
          <span key={i} className={styles.pair}>
            <span className={i % 2 ? styles.sans : styles.serif}>{t}</span>
            <span className={styles.dot}>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee({ lang }: { lang: Lang }) {
  const t = DICT[lang].marquee;
  return (
    <section className={styles.section} aria-label={t.label}>
      <p className="sr-only">{[...t.row1, ...t.row2].join(", ")}</p>
      <div aria-hidden="true">
        <Track items={t.row1} />
        <Track items={t.row2} reverse />
      </div>
    </section>
  );
}
