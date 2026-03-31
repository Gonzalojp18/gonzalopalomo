import { NextRequest, NextResponse } from "next/server";

/**
 * Verifica la cookie de sesión admin en API Routes.
 * Retorna null si la sesión es válida, o un NextResponse de error si no lo es.
 *
 * Uso:
 *   const auth = requireAdmin(req);
 *   if (auth) return auth;
 */
export function requireAdmin(req: NextRequest): NextResponse | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();

  // Si la env var no está configurada, bloqueo total
  if (!secret) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const sessionCookie = req.cookies.get("admin_session")?.value;

  if (sessionCookie === secret) {
    return null; // Sesión válida — el handler puede continuar
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
