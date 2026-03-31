import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "admin_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 días en segundos

// POST /api/admin-auth → Login: valida password y setea cookie de sesión
export async function POST(req: NextRequest) {
  const { password } = await req.json();

  const validPassword = process.env.ADMIN_PASSWORD?.trim();
  const sessionSecret = process.env.ADMIN_SESSION_SECRET?.trim();

  if (!validPassword || !sessionSecret) {
    return NextResponse.json({ error: "Servidor mal configurado" }, { status: 500 });
  }

  if (password.trim() !== validPassword) {
    return NextResponse.json({ error: "Contraseña incorrecta" }, { status: 401 });
  }

  // Credenciales correctas: setear cookie httpOnly
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, sessionSecret, {
    httpOnly: true,                                      // No accesible desde JS del browser
    secure: process.env.NODE_ENV === "production",       // Solo HTTPS en producción
    sameSite: "strict",                                  // No se envía en requests cross-site
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });

  return res;
}

// DELETE /api/admin-auth → Logout: elimina la cookie de sesión
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 0, // Expira inmediatamente
    path: "/",
  });
  return res;
}
