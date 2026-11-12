"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import { DICT, type Lang } from "@/lib/i18n";

type ProjectType = string;

interface FormState {
  firstName: string;
  lastName: string;
  phone: string;
  projectType: ProjectType | "";
  message: string;
}

const EMPTY_FORM: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  projectType: "",
  message: "",
};

export default function ContactModal({ lang }: { lang: Lang }) {
  const t = DICT[lang].contact;
  const [isOpen, setIsOpen]   = useState(false);
  const [form, setForm]       = useState<FormState>(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [sent, setSent]       = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef   = useRef<HTMLDivElement>(null);

  // Listen for external open event dispatched by SideNav
  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener("contact:open", open);
    return () => window.removeEventListener("contact:open", open);
  }, []);

  // Bloquea el scroll (incluido Lenis) mientras está abierto; Escape cierra
  useEffect(() => {
    if (!isOpen) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { unlockScroll(); window.removeEventListener("keydown", onKey); };
  }, [isOpen]);

  // GSAP animations
  useGSAP(() => {
    const overlay = overlayRef.current;
    const panel   = panelRef.current;
    if (!overlay || !panel) return;

    if (isOpen) {
      gsap.set(overlay, { display: "flex" });
      gsap.to(overlay, { autoAlpha: 1, duration: 0.4, ease: "power2.out" });
      gsap.fromTo(panel,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", delay: 0.1 }
      );
    } else {
      gsap.to(panel,   { y: 40, opacity: 0, duration: 0.3, ease: "power2.in" });
      gsap.to(overlay, {
        autoAlpha: 0, duration: 0.35, ease: "power2.in", delay: 0.1,
        onComplete: () => { gsap.set(overlay, { display: "none" }); },
      });
    }
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    setSent(false);
    setError(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.projectType) { setError(t.selectType); return; }
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        let msg = t.sendError;
        try { const d = await res.json(); msg = d.error || msg; } catch {}
        throw new Error(msg);
      }
      setSent(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : t.sendError);
    } finally {
      setSending(false);
    }
  };

  const set = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <>
      <style>{`
        /* ── ContactModal — prefijo .cm- ── */

        .cm-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(13,11,10,0.88);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: none;
          align-items: center;
          justify-content: center;
          padding: 24px;
          opacity: 0;
        }

        .cm-panel {
          background: #141210;
          border: 1px solid rgba(247,244,241,0.08);
          border-radius: 24px;
          width: 100%;
          max-width: 620px;
          max-height: 90vh;
          overflow-y: auto;
          padding: 48px 48px 40px;
          position: relative;
          scrollbar-width: none;
        }
        .cm-panel::-webkit-scrollbar { display: none; }

        /* Close */
        .cm-close {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(247,244,241,0.12);
          background: transparent;
          color: rgba(247,244,241,0.5);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          transition: border-color 0.2s, color 0.2s;
        }
        .cm-close:hover { border-color: #f71422; color: #f71422; }

        /* Header */
        .cm-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #f71422;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .cm-eyebrow::before {
          content: '';
          display: block;
          width: 20px;
          height: 1px;
          background: #f71422;
        }

        .cm-title {
          font-family: var(--font-serif);
          font-size: clamp(28px, 4vw, 40px);
          font-style: italic;
          color: #f7f4f1;
          line-height: 1.05;
          margin-bottom: 36px;
        }
        .cm-title em { color: #f71422; font-style: normal; }

        /* Form grid */
        .cm-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .cm-field {
          margin-bottom: 20px;
        }

        .cm-label {
          display: block;
          font-family: var(--font-sans);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(247,244,241,0.38);
          margin-bottom: 8px;
        }

        .cm-input,
        .cm-select,
        .cm-textarea {
          width: 100%;
          background: rgba(247,244,241,0.03);
          border: 1px solid rgba(247,244,241,0.09);
          border-radius: 10px;
          padding: 14px 16px;
          color: #f7f4f1;
          font-family: var(--font-sans);
          font-size: 14px;
          transition: border-color 0.2s ease;
          outline: none;
          appearance: none;
          -webkit-appearance: none;
        }
        .cm-input::placeholder,
        .cm-textarea::placeholder { color: rgba(247,244,241,0.2); }

        .cm-input:focus,
        .cm-select:focus,
        .cm-textarea:focus { border-color: rgba(247,20,34,0.6); background: rgba(247,20,34,0.03); }

        /* Custom select wrapper */
        .cm-select-wrap {
          position: relative;
        }
        .cm-select-wrap::after {
          content: '↓';
          position: absolute;
          right: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(247,244,241,0.3);
          pointer-events: none;
          font-size: 12px;
        }
        .cm-select { cursor: pointer; padding-right: 36px; }
        .cm-select option { background: #141210; color: #f7f4f1; }

        .cm-textarea { resize: vertical; min-height: 100px; line-height: 1.6; }

        /* Project type pills */
        .cm-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 2px;
        }
        .cm-pill {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.06em;
          padding: 8px 14px;
          border-radius: 50px;
          border: 1px solid rgba(247,244,241,0.1);
          background: transparent;
          color: rgba(247,244,241,0.45);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .cm-pill:hover { border-color: rgba(247,244,241,0.25); color: #f7f4f1; }
        .cm-pill.is-selected {
          border-color: #f71422;
          background: rgba(247,20,34,0.1);
          color: #f7f4f1;
        }

        /* Submit */
        .cm-submit {
          width: 100%;
          margin-top: 28px;
          padding: 16px 24px;
          background: #f71422;
          border: none;
          border-radius: 50px;
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #f7f4f1;
          cursor: pointer;
          transition: opacity 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .cm-submit:hover:not(:disabled) { opacity: 0.88; }
        .cm-submit:disabled { opacity: 0.45; cursor: default; }

        /* Error */
        .cm-error {
          font-family: var(--font-sans);
          font-size: 12px;
          color: #f71422;
          margin-top: 12px;
          text-align: center;
        }

        /* Success */
        .cm-success {
          text-align: center;
          padding: 40px 0;
        }
        .cm-success-icon {
          font-size: 40px;
          margin-bottom: 20px;
          display: block;
        }
        .cm-success-title {
          font-family: var(--font-serif);
          font-size: 28px;
          font-style: italic;
          color: #f7f4f1;
          margin-bottom: 12px;
        }
        .cm-success-sub {
          font-family: var(--font-sans);
          font-size: 13px;
          color: rgba(247,244,241,0.45);
          line-height: 1.6;
        }
        .cm-success-close {
          margin-top: 32px;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #f71422;
          background: none;
          border: 1px solid rgba(247,20,34,0.4);
          border-radius: 50px;
          padding: 10px 24px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .cm-success-close:hover { background: rgba(247,20,34,0.1); }

        @media (max-width: 600px) {
          .cm-panel { padding: 36px 24px 32px; border-radius: 16px; }
          .cm-row { grid-template-columns: 1fr; gap: 0; }
        }
      `}</style>

      <div ref={overlayRef} className="cm-overlay" onClick={(e) => { if (e.target === overlayRef.current) close(); }}>
        <div ref={panelRef} className="cm-panel" role="dialog" aria-modal="true" aria-label={t.dialog} data-lenis-prevent>
          <button className="cm-close" onClick={close} aria-label={t.close}>✕</button>

          {sent ? (
            <div className="cm-success">
              <span className="cm-success-icon">◆</span>
              <div className="cm-success-title">{t.sentTitle}</div>
              <p className="cm-success-sub">
                {t.sentSub[0]}<br />
                {t.sentSub[1]}
              </p>
              <button className="cm-success-close" onClick={close}>{t.close}</button>
            </div>
          ) : (
            <>
              <div className="cm-eyebrow">{t.eyebrow}</div>
              <h2 className="cm-title">
                {t.title[0]}<br />
                {t.title[1]}<em>{t.title[2]}</em>
              </h2>

              <form onSubmit={handleSubmit} noValidate>
                <div className="cm-row">
                  <div className="cm-field">
                    <label className="cm-label">{t.first}</label>
                    <input
                      className="cm-input"
                      type="text"
                      placeholder={lang === "es" ? "Ana" : "Jane"}
                      value={form.firstName}
                      onChange={(e) => set("firstName", e.target.value)}
                      required
                    />
                  </div>
                  <div className="cm-field">
                    <label className="cm-label">{t.last}</label>
                    <input
                      className="cm-input"
                      type="text"
                      placeholder={lang === "es" ? "García" : "Doe"}
                      value={form.lastName}
                      onChange={(e) => set("lastName", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="cm-field">
                  <label className="cm-label">{t.phone}</label>
                  <input
                    className="cm-input"
                    type="text"
                    placeholder={t.phonePh}
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    required
                  />
                </div>

                <div className="cm-field">
                  <label className="cm-label">{t.type}</label>
                  <div className="cm-pills">
                    {t.types.map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={`cm-pill ${form.projectType === value ? "is-selected" : ""}`}
                        onClick={() => set("projectType", value)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cm-field">
                  <label className="cm-label">{t.message}</label>
                  <textarea
                    className="cm-textarea"
                    placeholder={t.messagePh}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    required
                  />
                </div>

                {error && <p className="cm-error">{error}</p>}

                <button className="cm-submit" type="submit" disabled={sending}>
                  {sending ? t.sending : <>{t.send} <span>↗</span></>}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}
