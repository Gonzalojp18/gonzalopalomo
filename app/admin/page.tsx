"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

// ── Photography Upload (Cloudinary) ──────────────────────────────────
interface UploadedPhoto {
  url: string;
  public_id: string;
  width: number;
  height: number;
}

function PhotoUploadPanel() {
  const [uploading, setUploading] = useState(false);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/photos")
      .then((r) => r.json())
      .then((data) => setPhotos(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  async function handleUpload(files: FileList) {
    setUploading(true);
    setUploadError(null);
    const fresh: UploadedPhoto[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) { setUploadError(`Error: ${file.name}`); continue; }
      fresh.push(await res.json());
    }
    setPhotos((prev) => [...fresh, ...prev]);
    setUploading(false);
  }

  return (
    <div style={{ marginTop: 60 }}>
      <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 24, fontStyle: "italic", marginBottom: 8 }}>
        Fotografía — About Panel
      </h2>
      <p style={{ fontSize: 12, color: "rgba(247,244,241,0.4)", marginBottom: 24 }}>
        Sube fotos a <span style={{ color: "#f71422" }}>portfolio/photography</span>. Aparecerán en el panel de About.
      </p>

      <div
        style={{ border: "2px dashed rgba(247,20,34,0.35)", borderRadius: 12, padding: "40px 24px", textAlign: "center", cursor: "pointer", marginBottom: 32 }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files.length) handleUpload(e.dataTransfer.files); }}
      >
        <input ref={inputRef} type="file" accept="image/*" multiple style={{ display: "none" }} onChange={(e) => e.target.files && handleUpload(e.target.files)} />
        <p style={{ fontSize: 16 }}>{uploading ? "Subiendo..." : "Click o arrastrá imágenes acá"}</p>
        <p style={{ fontSize: 12, color: "rgba(247,244,241,0.3)", marginTop: 6 }}>JPG · PNG · WEBP — múltiples archivos</p>
      </div>

      {uploadError && <p style={{ color: "#f71422", fontSize: 13, marginBottom: 16 }}>{uploadError}</p>}

      {photos.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
          {photos.map((p) => (
            <div key={p.public_id} style={{ borderRadius: 8, overflow: "hidden", background: "rgba(247,244,241,0.04)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block" }} />
              <p style={{ fontSize: 10, color: "rgba(247,244,241,0.3)", padding: "6px 8px", wordBreak: "break-all" }}>{p.width}×{p.height}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type Project = {
  _id?: string;
  name: string;
  details?: string;
  story?: string;
  client?: string;
  year: string;
  tags: string[];
  description: string;
  coverImage?: string;
  galleryImages?: string[];
  liveUrl?: string;
  repoUrl?: string;
  order: number;
  special: boolean;
};

// ── Contacts Panel ────────────────────────────────────────────────────
interface Contact {
  _id: string;
  firstName: string;
  lastName: string;
  phone: string;
  projectType: string;
  message: string;
  status: 'nuevo' | 'visto' | 'respondido';
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  nuevo: '#f71422',
  visto: '#f0a500',
  respondido: '#22c55e',
};

function ContactsPanel() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/contacts');
      const data = await res.json();
      setContacts(Array.isArray(data) ? data : []);
    } catch { setContacts([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchContacts(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/contacts/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    setContacts((prev) => prev.map((c) => c._id === id ? { ...c, status: status as Contact['status'] } : c));
  };

  const deleteContact = async (id: string) => {
    if (!confirm('¿Eliminar este contacto?')) return;
    await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
    setContacts((prev) => prev.filter((c) => c._id !== id));
  };

  return (
    <div style={{ marginTop: 60 }}>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontStyle: 'italic', marginBottom: 8 }}>
        Contactos recibidos
      </h2>
      <p style={{ fontSize: 12, color: 'rgba(247,244,241,0.4)', marginBottom: 24 }}>
        Formularios enviados desde el portfolio — {contacts.length} total
      </p>

      {loading ? (
        <div style={{ opacity: 0.4, fontSize: 12 }}>Cargando...</div>
      ) : contacts.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', opacity: 0.3, fontSize: 12, border: '1px dashed rgba(247,244,241,0.1)', borderRadius: 12 }}>
          Aún no hay contactos.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {contacts.map((c) => (
            <div key={c._id} style={{ background: '#1a1614', borderRadius: 12, border: '1px solid rgba(247,244,241,0.06)', overflow: 'hidden' }}>
              {/* Header row */}
              <div
                style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                onClick={() => setExpanded(expanded === c._id ? null : c._id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_COLORS[c.status], flexShrink: 0, display: 'inline-block' }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17 }}>{c.firstName} {c.lastName}</div>
                    <div style={{ fontSize: 11, color: 'rgba(247,244,241,0.4)', marginTop: 2 }}>
                      {c.projectType} · {c.phone} · {new Date(c.createdAt).toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: STATUS_COLORS[c.status] }}>
                    {c.status}
                  </span>
                  <span style={{ color: 'rgba(247,244,241,0.3)', fontSize: 12 }}>{expanded === c._id ? '▲' : '▼'}</span>
                </div>
              </div>

              {/* Expanded detail */}
              {expanded === c._id && (
                <div style={{ padding: '0 20px 20px', borderTop: '1px solid rgba(247,244,241,0.05)' }}>
                  <p style={{ fontSize: 14, color: 'rgba(247,244,241,0.7)', lineHeight: 1.7, marginTop: 16, marginBottom: 20 }}>
                    {c.message}
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {(['nuevo', 'visto', 'respondido'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(c._id, s)}
                        style={{
                          padding: '6px 14px', borderRadius: 50, fontSize: 10, fontWeight: 600,
                          letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer',
                          border: `1px solid ${c.status === s ? STATUS_COLORS[s] : 'rgba(247,244,241,0.12)'}`,
                          background: c.status === s ? `${STATUS_COLORS[s]}22` : 'transparent',
                          color: c.status === s ? STATUS_COLORS[s] : 'rgba(247,244,241,0.4)',
                          transition: 'all 0.2s',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                    <button
                      onClick={() => deleteContact(c._id)}
                      style={{ marginLeft: 'auto', padding: '6px 14px', borderRadius: 50, fontSize: 10, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', border: '1px solid rgba(247,20,34,0.3)', background: 'transparent', color: '#f71422' }}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Special Showcase Editor ───────────────────────────────────────────
function SpecialEditPanel() {
  const [projects, setProjects]   = useState<Project[]>([]);
  const [selected, setSelected]   = useState<Project | null>(null);
  const [saving,   setSaving]     = useState(false);
  const [saved,    setSaved]      = useState(false);
  const [imgInput, setImgInput]   = useState("");

  useEffect(() => {
    fetch("/api/projects")
      .then(r => r.json())
      .then((data: Project[]) => {
        const specials = data.filter(p => p.special);
        setProjects(specials);
        if (specials.length > 0) setSelected({ ...specials[0] });
      })
      .catch(() => {});
  }, []);

  const selectProject = (id: string) => {
    const found = projects.find(p => p._id === id);
    if (found) setSelected({ ...found });
  };

  const save = async () => {
    if (!selected?._id) return;
    setSaving(true);
    await fetch(`/api/projects/${selected._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    setProjects(prev => prev.map(p => p._id === selected._id ? { ...selected } : p));
  };

  const addGalleryImage = () => {
    if (!imgInput.trim() || !selected) return;
    setSelected({ ...selected, galleryImages: [...(selected.galleryImages ?? []), imgInput.trim()] });
    setImgInput("");
  };

  const removeGalleryImage = (url: string) => {
    if (!selected) return;
    setSelected({ ...selected, galleryImages: (selected.galleryImages ?? []).filter(u => u !== url) });
  };

  if (projects.length === 0) return (
    <div style={{ marginTop: 60, padding: "32px", border: "1px dashed rgba(247,244,241,0.1)", borderRadius: 12, textAlign: "center", fontSize: 12, opacity: 0.4 }}>
      No hay proyectos marcados como Especial aún.
    </div>
  );

  return (
    <div style={{ marginTop: 64 }}>
      <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 26, fontStyle: "italic", marginBottom: 6 }}>
        Casos de Estudio — Editor
      </h2>
      <p style={{ fontSize: 12, color: "rgba(247,244,241,0.4)", marginBottom: 28 }}>
        Edita la narrativa y galería de cada proyecto especial. Esto controla la vista de detalle dentro de{" "}
        <span style={{ color: "#f71422" }}>"Eso no es todo!"</span>
      </p>

      {/* Project selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {projects.map(p => (
          <button
            key={p._id}
            onClick={() => selectProject(p._id!)}
            style={{
              padding: "8px 18px",
              borderRadius: 50,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              border: `1px solid ${selected?._id === p._id ? "#f71422" : "rgba(247,244,241,0.15)"}`,
              background: selected?._id === p._id ? "rgba(247,20,34,0.12)" : "transparent",
              color: selected?._id === p._id ? "#f71422" : "rgba(247,244,241,0.5)",
              transition: "all 0.2s",
            }}
          >
            {p.name}
          </button>
        ))}
      </div>

      {selected && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 32 }}>
          {/* Left: narrative */}
          <div style={{ background: "#1a1614", borderRadius: 16, padding: 28, border: "1px solid rgba(247,244,241,0.05)", display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 8 }}>
                Título narrativo <span style={{ color: "#f71422" }}>*</span>
              </label>
              <input
                type="text"
                value={selected.details ?? ""}
                onChange={e => setSelected({ ...selected, details: e.target.value })}
                placeholder="Ej: Cómo transformé la operación gastronómica..."
                style={{ width: "100%", background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "11px 14px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 14 }}
              />
              <p style={{ fontSize: 10, color: "rgba(247,244,241,0.25)", marginTop: 5 }}>
                Aparece como título grande en el hero de la vista de detalle.
              </p>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 8 }}>
                Descripción corta (tagline)
              </label>
              <input
                type="text"
                value={selected.description}
                onChange={e => setSelected({ ...selected, description: e.target.value })}
                placeholder="Una línea que resuma el proyecto"
                style={{ width: "100%", background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "11px 14px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 14 }}
              />
              <p style={{ fontSize: 10, color: "rgba(247,244,241,0.25)", marginTop: 5 }}>
                Aparece debajo del título en el hero y en la card de selección.
              </p>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 8 }}>
                Historia completa <span style={{ color: "rgba(247,244,241,0.2)" }}>(separar párrafos con línea en blanco)</span>
              </label>
              <textarea
                rows={10}
                value={selected.story ?? ""}
                onChange={e => setSelected({ ...selected, story: e.target.value })}
                placeholder={"Párrafo 1...\n\nPárrafo 2...\n\nPárrafo 3..."}
                style={{ width: "100%", background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "12px 14px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 13, lineHeight: 1.7, resize: "vertical" }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 8 }}>
                URL Proyecto Live
              </label>
              <input
                type="text"
                value={selected.liveUrl ?? ""}
                onChange={e => setSelected({ ...selected, liveUrl: e.target.value })}
                placeholder="https://..."
                style={{ width: "100%", background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "11px 14px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 14 }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 8 }}>
                URL Repositorio GitHub
              </label>
              <input
                type="text"
                value={selected.repoUrl ?? ""}
                onChange={e => setSelected({ ...selected, repoUrl: e.target.value })}
                placeholder="https://github.com/..."
                style={{ width: "100%", background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "11px 14px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 14 }}
              />
            </div>
          </div>

          {/* Right: gallery */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ background: "#1a1614", borderRadius: 16, padding: 24, border: "1px solid rgba(247,244,241,0.05)" }}>
              <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 16 }}>
                Imagen portada (hero bg)
              </label>
              {selected.coverImage && (
                <div style={{ borderRadius: 8, overflow: "hidden", marginBottom: 12, aspectRatio: "16/9", background: "#0d0b0a" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={selected.coverImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
              )}
              <input
                type="text"
                value={selected.coverImage ?? ""}
                onChange={e => setSelected({ ...selected, coverImage: e.target.value })}
                placeholder="URL imagen portada"
                style={{ width: "100%", background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "10px 12px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 12 }}
              />
            </div>

            <div style={{ background: "#1a1614", borderRadius: 16, padding: 24, border: "1px solid rgba(247,244,241,0.05)", flex: 1 }}>
              <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 16 }}>
                Galería de interfaces
                <span style={{ marginLeft: 8, color: "rgba(247,244,241,0.2)", fontWeight: 400 }}>
                  ({(selected.galleryImages ?? []).length} imgs)
                </span>
              </label>
              <p style={{ fontSize: 10, color: "rgba(247,244,241,0.25)", marginBottom: 14 }}>
                Se muestran como fondo animado en el hero y en la galería dentro de la historia.
              </p>

              {/* Thumbnails */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                {(selected.galleryImages ?? []).map((url, i) => (
                  <div key={url} style={{ display: "flex", alignItems: "center", gap: 10, background: "#0d0b0a", borderRadius: 8, padding: "8px 10px" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt="" style={{ width: 44, height: 32, objectFit: "cover", borderRadius: 4, flexShrink: 0 }} />
                    <span style={{ fontSize: 10, color: "rgba(247,244,241,0.3)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {i + 1}. {url}
                    </span>
                    <button
                      onClick={() => removeGalleryImage(url)}
                      style={{ background: "none", border: "none", color: "#f71422", cursor: "pointer", fontSize: 13, flexShrink: 0 }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              {/* Add image */}
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="text"
                  value={imgInput}
                  onChange={e => setImgInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addGalleryImage())}
                  placeholder="URL imagen..."
                  style={{ flex: 1, background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "9px 12px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 12 }}
                />
                <button
                  onClick={addGalleryImage}
                  style={{ padding: "9px 16px", borderRadius: 8, background: "rgba(247,20,34,0.15)", border: "1px solid rgba(247,20,34,0.3)", color: "#f71422", cursor: "pointer", fontSize: 13 }}
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={save}
              disabled={saving}
              style={{
                padding: "14px 24px",
                borderRadius: 50,
                background: saved ? "#22c55e" : "#f71422",
                border: "none",
                color: "#f7f4f1",
                fontFamily: "inherit",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: saving ? "not-allowed" : "pointer",
                opacity: saving ? 0.7 : 1,
                transition: "background 0.3s",
              }}
            >
              {saving ? "Guardando..." : saved ? "✓ Guardado" : "Guardar cambios"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Site Settings Panel ───────────────────────────────────────────────
function SiteSettingsPanel() {
  const [caption, setCaption] = useState("");
  const [saving,  setSaving]  = useState(false);
  const [saved,   setSaved]   = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then(r => r.json())
      .then(data => setCaption(data.hobbyCaption ?? ""))
      .catch(() => {});
  }, []);

  const save = async () => {
    setSaving(true);
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ hobbyCaption: caption }),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ marginTop: 64 }}>
      <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 26, fontStyle: "italic", marginBottom: 6 }}>
        About — Intereses & Hobbies
      </h2>
      <p style={{ fontSize: 12, color: "rgba(247,244,241,0.4)", marginBottom: 28 }}>
        Descripción que aparece debajo del título{" "}
        <span style={{ color: "#f71422" }}>"Más allá del código"</span>{" "}
        en la sección Sobre mí.
      </p>
      <div style={{ background: "#1a1614", borderRadius: 16, padding: 28, border: "1px solid rgba(247,244,241,0.05)", maxWidth: 680 }}>
        <label style={{ display: "block", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.14em", color: "rgba(247,244,241,0.35)", marginBottom: 10 }}>
          Descripción / Leyenda
        </label>
        <textarea
          rows={4}
          value={caption}
          onChange={e => setCaption(e.target.value)}
          placeholder="Ej: Fuera del código encuentro mi pausa en la fotografía callejera..."
          style={{ width: "100%", background: "#0d0b0a", border: "1px solid rgba(247,244,241,0.1)", padding: "12px 14px", borderRadius: 8, color: "#f7f4f1", fontFamily: "inherit", fontSize: 13, lineHeight: 1.7, resize: "vertical" }}
        />
        <button
          onClick={save}
          disabled={saving}
          style={{
            marginTop: 16,
            padding: "12px 28px",
            borderRadius: 50,
            background: saved ? "#22c55e" : "#f71422",
            border: "none",
            color: "#f7f4f1",
            fontFamily: "inherit",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            cursor: saving ? "not-allowed" : "pointer",
            opacity: saving ? 0.7 : 1,
            transition: "background 0.3s",
          }}
        >
          {saving ? "Guardando..." : saved ? "✓ Guardado" : "Guardar"}
        </button>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleLogout = async () => {
    await fetch("/api/admin-auth", { method: "DELETE" });
    router.push("/admin/login");
  };
  
  // Form State
  const [formData, setFormData] = useState<Project>({
    name: "",
    details: "",
    story: "",
    client: "",
    year: new Date().getFullYear().toString(),
    tags: [],
    description: "",
    coverImage: "",
    galleryImages: [],
    liveUrl: "",
    repoUrl: "",
    order: 0,
    special: false,
  });

  const [tagInput, setTagInput] = useState("");

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects");
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Fallo loading projects");
      }
      const data = await res.json();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/projects/${editingId}` : "/api/projects";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        resetForm();
        fetchProjects();
        alert(editingId ? "Proyecto actualizado" : "Proyecto creado");
      }
    } catch (err) {
      console.error("Error saving project:", err);
    }
  };

  const handleEdit = (project: Project) => {
    setEditingId(project._id!);
    setFormData(project);
    setTagInput("");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este proyecto?")) return;
    try {
      const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
      if (res.ok) fetchProjects();
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: "",
      details: "",
      story: "",
      client: "",
      year: new Date().getFullYear().toString(),
      tags: [],
      description: "",
      coverImage: "",
      galleryImages: [],
      liveUrl: "",
      repoUrl: "",
      order: 0,
      special: false,
    });
    setTagInput("");
  };

  const addTag = () => {
    if (!tagInput) return;
    if (!formData.tags.includes(tagInput)) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput] });
    }
    setTagInput("");
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tagToRemove),
    });
  };

  const handleSeed = async () => {
    if (!confirm("¿Cargar proyectos iniciales? Esto creará registros nuevos.")) return;
    const initialProjects = [
      { name: "TakeasyGO", client: "Proyecto Propio", year: "2024", tags: ["Next.js", "TypeScript", "MongoDB"], description: "SaaS de gestión gastronómica...", order: 1 },
      { name: "gonzalopalomo.dev", client: "Portfolio Personal", year: "2026", tags: ["Next.js", "GSAP", "Tailwind"], description: "Portfolio personal editorial...", order: 2 }
    ];

    try {
      for (const proj of initialProjects) {
        await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(proj),
        });
      }
      fetchProjects();
      alert("Proyectos iniciales cargados.");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-container">
      <style>{`
        /* ... mismo CSS ... */
        .admin-container {
          min-height: 100vh;
          background: #0d0b0a;
          color: #f7f4f1;
          padding: 60px 40px;
          font-family: var(--font-sans);
        }
        .admin-header { margin-bottom: 40px; border-bottom: 1px solid rgba(247,244,241,0.1); padding-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
        .admin-title { font-family: var(--font-serif); font-size: 32px; font-style: italic; }
        
        .admin-layout { display: grid; grid-template-columns: 1fr 1.2fr; gap: 40px; }
        
        .card-panel { background: #1a1614; padding: 30px; border-radius: 16px; border: 1px solid rgba(247,244,241,0.05); }
        .form-group { margin-bottom: 20px; }
        label { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: rgba(247,244,241,0.4); margin-bottom: 8px; }
        input, textarea { width: 100%; background: #0d0b0a; border: 1px solid rgba(247,244,241,0.1); padding: 12px; border-radius: 8px; color: #f7f4f1; font-family: inherit; }
        input:focus, textarea:focus { outline: none; border-color: #f71422; }
        
        .btn-primary { background: #f71422; color: #f7f4f1; border: none; padding: 12px 24px; border-radius: 50px; cursor: pointer; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; font-size: 11px; }
        .btn-secondary { background: transparent; border: 1px solid rgba(247,244,241,0.2); color: #f7f4f1; padding: 12px 24px; border-radius: 50px; cursor: pointer; font-size: 11px; margin-left: 10px; }
        
        .tags-container { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
        .tag-badge { background: rgba(247,20,34,0.15); color: #f71422; padding: 4px 10px; border-radius: 4px; font-size: 10px; font-weight: 600; display: flex; align-items: center; gap: 5px; }
        .tag-remove { cursor: pointer; opacity: 0.6; }
        
        .project-list { display: flex; flex-direction: column; gap: 12px; }
        .project-item { background: #1a1614; padding: 16px 20px; border-radius: 12px; border: 1px solid rgba(247,244,241,0.05); display: flex; justify-content: space-between; align-items: center; transition: transform 0.2s ease; }
        .project-item:hover { transform: translateX(8px); border-color: rgba(247,244,241,0.1); }
        .proj-name { font-family: var(--font-serif); font-size: 18px; }
        .proj-info { font-size: 12px; color: rgba(247,244,241,0.4); }
        .actions { display: flex; gap: 10px; }
        .btn-action { background: none; border: none; color: rgba(247,244,241,0.6); cursor: pointer; font-size: 12px; text-decoration: underline; }
        .btn-delete { color: #f71422; }

        @media (max-width: 900px) { .admin-layout { grid-template-columns: 1fr; } }
      `}</style>

      <div className="admin-header">
        <h1 className="admin-title">Panel de Control — Proyectos</h1>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-secondary" onClick={handleSeed}>Cargar Proyectos Iniciales</button>
          <button className="btn-secondary" onClick={handleLogout} style={{ borderColor: "rgba(247,20,34,0.4)", color: "#f71422" }}>
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className="admin-layout">
        {/* FORM PANEL */}
        <section className="card-panel">
          <label style={{ fontSize: "14px", color: "#f7f4f1", marginBottom: "24px" }}>
            {editingId ? "Editar Proyecto" : "Nuevo Proyecto"}
          </label>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nombre del Proyecto</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            {formData.special && (
              <div className="form-group">
                <label style={{ color: "#f71422" }}>Título narrativo — Special Showcase</label>
                <input
                  type="text"
                  value={formData.details ?? ""}
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                  placeholder="Ej: Cómo rediseñé la experiencia de delivery end-to-end"
                />
                <p style={{ fontSize: 10, color: "rgba(247,244,241,0.3)", marginTop: 6 }}>
                  Aparece como título principal al abrir el proyecto en la ventana especial.
                </p>
              </div>
            )}
            <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div>
                <label>Cliente</label>
                <input 
                  type="text" 
                  value={formData.client} 
                  onChange={(e) => setFormData({...formData, client: e.target.value})} 
                />
              </div>
              <div>
                <label>Año</label>
                <input 
                  type="text" 
                  value={formData.year} 
                  onChange={(e) => setFormData({...formData, year: e.target.value})} 
                  required 
                />
              </div>
            </div>
            <div className="form-group">
              <label>Descripción (Modal)</label>
              <textarea 
                rows={4} 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Tecnologías (Enter para agregar)</label>
              <div style={{ display: "flex", gap: "10px" }}>
                <input 
                  type="text" 
                  value={tagInput}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                  onChange={(e) => setTagInput(e.target.value)} 
                  placeholder="Ej: Next.js"
                />
                <button type="button" onClick={addTag} className="btn-secondary" style={{ margin: 0 }}>+</button>
              </div>
              <div className="tags-container">
                {formData.tags.map(tag => (
                  <span key={tag} className="tag-badge">
                    {tag} <span className="tag-remove" onClick={() => removeTag(tag)}>✕</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>URL Imagen Portada (Opcional)</label>
              <input 
                type="text" 
                value={formData.coverImage} 
                onChange={(e) => setFormData({...formData, coverImage: e.target.value})} 
              />
            </div>
            <div className="form-group">
              <label>URL Proyecto Live (Opcional)</label>
              <input 
                type="text" 
                value={formData.liveUrl} 
                onChange={(e) => setFormData({...formData, liveUrl: e.target.value})} 
              />
            </div>
            <div className="form-group">
              <label>URL Repositorio GitHub (Opcional)</label>
              <input 
                type="text" 
                value={formData.repoUrl ?? ""} 
                onChange={(e) => setFormData({...formData, repoUrl: e.target.value})} 
              />
            </div>
            <div className="form-group" style={{ maxWidth: "200px" }}>
              <label>Orden de aparición</label>
              <input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({...formData, order: parseInt(e.target.value) || 0})}
              />
            </div>

            {/* ── Special Project toggle ── */}
            <div className="form-group">
              <label style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer", textTransform: "none", letterSpacing: 0, fontSize: 13, color: formData.special ? "#f71422" : "rgba(247,244,241,0.5)" }}>
                <div
                  onClick={() => setFormData({...formData, special: !formData.special})}
                  style={{
                    width: 44, height: 24, borderRadius: 50,
                    background: formData.special ? "#f71422" : "rgba(247,244,241,0.08)",
                    border: `1px solid ${formData.special ? "#f71422" : "rgba(247,244,241,0.14)"}`,
                    position: "relative", flexShrink: 0, cursor: "pointer",
                    transition: "background 0.25s, border-color 0.25s",
                  }}
                >
                  <div style={{
                    position: "absolute", top: 2,
                    left: formData.special ? "calc(100% - 22px)" : 2,
                    width: 18, height: 18, borderRadius: "50%",
                    background: "#f7f4f1",
                    transition: "left 0.25s cubic-bezier(0.25,1,0.5,1)",
                  }} />
                </div>
                <span>
                  <strong style={{ display: "block", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Proyecto Especial
                  </strong>
                  <span style={{ fontSize: 11, color: "rgba(247,244,241,0.3)", fontWeight: 400 }}>
                    {formData.special
                      ? "Aparece en Special Showcase — NO en la vista de proyectos"
                      : "Aparece en la vista de proyectos normal"}
                  </span>
                </span>
              </label>
            </div>

            <div style={{ marginTop: "32px" }}>
              <button type="submit" className="btn-primary">
                {editingId ? "Actualizar Proyecto" : "Guardar Proyecto"}
              </button>
              {editingId && (
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        {/* LIST PANEL */}
        <section className="card-panel">
          <label style={{ fontSize: "14px", color: "#f7f4f1", marginBottom: "24px" }}>
            Proyectos en Base de Datos ({projects.length})
          </label>
          {loading ? (
            <div style={{ opacity: 0.4, fontSize: "12px" }}>Cargando...</div>
          ) : (
            <div className="project-list">
              {projects.length === 0 && (
                <div style={{ padding: "40px", textAlign: "center", opacity: 0.3, fontSize: "12px", border: "1px dashed rgba(247,244,241,0.1)", borderRadius: "12px" }}>
                  Aún no hay proyectos. Agregá el primero desde el formulario.
                </div>
              )}
              {projects.map((proj) => (
                <div key={proj._id} className="project-item">
                  <div>
                    <div className="proj-name" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      {proj.name}
                      {proj.special && (
                        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#f71422", border: "1px solid rgba(247,20,34,0.35)", borderRadius: 4, padding: "2px 7px" }}>
                          especial
                        </span>
                      )}
                    </div>
                    <div className="proj-info">{proj.client} • {proj.year} • Orden: {proj.order}</div>
                  </div>
                  <div className="actions">
                    <button className="btn-action" onClick={() => handleEdit(proj)}>Editar</button>
                    <button className="btn-action btn-delete" onClick={() => handleDelete(proj._id!)}>Borrar</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <PhotoUploadPanel />

      {/* Separador */}
      <div style={{ height: 1, background: "rgba(247,20,34,0.15)", margin: "60px 0 0" }} />

      <SpecialEditPanel />

      <div style={{ height: 1, background: "rgba(247,244,241,0.06)", margin: "60px 0 0" }} />

      <SiteSettingsPanel />

      <div style={{ height: 1, background: "rgba(247,244,241,0.06)", margin: "60px 0 0" }} />

      <ContactsPanel />
    </div>
  );
}
