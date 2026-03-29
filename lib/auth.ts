import { NextRequest, NextResponse } from "next/server";

/**
 * Valida Basic Auth contra las mismas credenciales del middleware.
 * Retorna null si es válido, o un NextResponse 401/403 si no lo es.
 */
export function requireAdmin(req: NextRequest | Request): NextResponse | null {
  const validUser = process.env.ADMIN_USER;
  const validPass = process.env.ADMIN_PASSWORD;

  // Si las env vars no están configuradas, bloqueo total
  if (!validUser || !validPass) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const authHeader =
    req instanceof NextRequest
      ? req.headers.get("authorization")
      : (req as Request).headers.get("authorization");

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(" ");
    if (scheme === "Basic" && encoded) {
      const decoded = Buffer.from(encoded, "base64").toString("utf-8");
      const [user, ...passParts] = decoded.split(":");
      const pass = passParts.join(":");
      if (user === validUser && pass === validPass) {
        return null; // OK
      }
    }
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
