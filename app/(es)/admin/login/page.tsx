"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword]   = useState("");
  const [showPass, setShowPass]   = useState(false);
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Contraseña incorrecta.");
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0b0a",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-sans)",
      padding: "24px",
    }}>
      <div style={{ width: "100%", maxWidth: 360 }}>

        {/* Eyebrow */}
        <p style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "#f71422",
          marginBottom: 16,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}>
          <span style={{ display: "block", width: 20, height: 1, background: "#f71422" }} />
          Panel Privado
        </p>

        {/* Título */}
        <h1 style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(28px, 5vw, 36px)",
          fontStyle: "italic",
          color: "#f7f4f1",
          lineHeight: 1.1,
          marginBottom: 40,
        }}>
          Acceso<br />restringido.
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <label style={{
            display: "block",
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(247,244,241,0.38)",
            marginBottom: 8,
          }}>
            Contraseña
          </label>
          <div style={{ position: "relative", marginBottom: error ? 12 : 24 }}>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              required
              style={{
                width: "100%",
                background: "rgba(247,244,241,0.03)",
                border: "1px solid rgba(247,244,241,0.09)",
                borderRadius: 10,
                padding: "14px 48px 14px 16px",
                color: "#f7f4f1",
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                outline: "none",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(247,20,34,0.6)"; }}
              onBlur={(e)  => { e.target.style.borderColor = "rgba(247,244,241,0.09)"; }}
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              style={{
                position: "absolute",
                right: 14,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "rgba(247,244,241,0.4)",
                fontSize: 16,
                padding: 0,
                lineHeight: 1,
              }}
              aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
            >
              {showPass ? "🙈" : "👁"}
            </button>
          </div>

          {error && (
            <p style={{ color: "#f71422", fontSize: 12, marginBottom: 20 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px 24px",
              background: "#f71422",
              border: "none",
              borderRadius: 50,
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#f7f4f1",
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.5 : 1,
              transition: "opacity 0.2s",
            }}
          >
            {loading ? "Verificando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
