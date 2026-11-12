"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { scrollToTarget, lockScroll, unlockScroll } from "@/lib/scroll";
import { DICT, homeHref, sectionHref, switchPath, type Lang } from "@/lib/i18n";
import styles from "./SideNav.module.css";

const IDS = ["inicio", "manifiesto", "proyectos", "sobre-mi", "contacto"];
const NUMS = ["I", "II", "III", "IV", "V"];

export default function SideNav({ lang, cvUrl }: { lang: Lang; cvUrl: string | null }) {
  const t = DICT[lang].nav;
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === homeHref(lang);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(isHome ? "inicio" : "proyectos");

  // Sección activa — IntersectionObserver sobre una franja central
  useEffect(() => {
    if (!isHome) {
      setActive("proyectos");
      return;
    }
    const sections = IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome]);

  // Menú overlay: bloquea scroll y cierra con Escape
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    const href = sectionHref(lang, id);
    if (isHome) {
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToTarget(id === "inicio" ? 0 : `#${id}`)));
      history.replaceState(null, "", href);
    } else {
      router.push(href);
    }
  };

  const openContact = () => {
    setOpen(false);
    window.dispatchEvent(new Event("contact:open"));
  };

  // Cambiar de idioma = cambiar de layout raíz → navegación completa
  const otherHref = switchPath(pathname);

  return (
    <>
      {/* ── Desktop rail ── */}
      <nav className={styles.rail} aria-label={t.main}>
        <Link href={homeHref(lang)} className={styles.mark} aria-label={t.home}>
          GP<span>.</span>
        </Link>

        <ul className={styles.links}>
          {IDS.map((id, i) => (
            <li key={id}>
              <a
                href={sectionHref(lang, id)}
                onClick={(e) => go(e, id)}
                className={`${styles.link} ${active === id ? styles.isActive : ""}`}
                aria-current={active === id ? "true" : undefined}
              >
                <span className={styles.num}>{NUMS[i]}</span>
                <span className={styles.label}>{t.links[i]}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.utils}>
          <a href={otherHref} className={styles.util} hrefLang={lang === "es" ? "en" : "es"} aria-label={t.switchLabel}>
            {t.switchShort}
          </a>
          {cvUrl && (
            <a href={cvUrl} className={styles.util} download aria-label={t.cv}>
              CV
            </a>
          )}
        </div>

        <button className={styles.connect} onClick={openContact}>
          <span>{t.talk}</span>
          <span aria-hidden="true">↗</span>
        </button>
      </nav>

      {/* ── Mobile topbar ── */}
      <header className={styles.topbar}>
        <Link href={homeHref(lang)} className={styles.topMark}>
          Gonzalo Palomo<span>.</span>
        </Link>
        <div className={styles.topRight}>
          <a href={otherHref} className={styles.topLang} hrefLang={lang === "es" ? "en" : "es"} aria-label={t.switchLabel}>
            {t.switchShort}
          </a>
          <button
            className={`${styles.burger} ${open ? styles.burgerOpen : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-overlay"
            aria-label={open ? t.close : t.open}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* ── Overlay (mobile) ── */}
      <div id="menu-overlay" className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`} aria-hidden={!open}>
        <ul>
          {IDS.map((id, i) => (
            <li key={id} style={{ "--i": i } as React.CSSProperties}>
              <a href={sectionHref(lang, id)} onClick={(e) => go(e, id)} tabIndex={open ? 0 : -1}>
                <span className={styles.overlayNum}>{NUMS[i]}.</span>
                {t.links[i]}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.overlayCtas}>
          <button className="btn btn-accent" onClick={openContact} tabIndex={open ? 0 : -1}>
            {t.writeMe} <span className="arrow">↗</span>
          </button>
          {cvUrl && (
            <a href={cvUrl} className="btn btn-ghost-dark" download tabIndex={open ? 0 : -1}>
              {t.cv} <span className="arrow">↓</span>
            </a>
          )}
        </div>
      </div>
    </>
  );
}
