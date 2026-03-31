import { NextRequest, NextResponse } from "next/server";

const SARCASTIC_PAGE = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Uh... no.</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #0d0b0a;
      color: #f7f4f1;
      font-family: system-ui, sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .wrap { text-align: center; max-width: 480px; }
    .code { font-size: 96px; font-weight: 900; color: #f71422; line-height: 1; letter-spacing: -0.04em; }
    h1 { font-size: 22px; font-weight: 700; margin: 16px 0 12px; letter-spacing: -0.01em; }
    p { font-size: 14px; color: rgba(247,244,241,0.45); line-height: 1.7; }
    .hint { margin-top: 32px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(247,244,241,0.18); }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="code">403</div>
    <h1>Mirá qué curioso apareciste por acá.</h1>
    <p>
      Esto es un panel privado.<br />
      No es para vos. No era para vos. Nunca va a ser para vos.<br />
      Podés quedarte mirando la pantalla todo lo que quieras,<br />
      el resultado va a ser el mismo.
    </p>
    <p class="hint">— gonzalopalomo.dev</p>
  </div>
</body>
</html>`;

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // La página de login es la única ruta de /admin accesible sin sesión
  if (pathname === "/admin/login" || pathname === "/admin/login/") {
    return NextResponse.next();
  }

  const secret = process.env.ADMIN_SESSION_SECRET?.trim();

  // Si la env var no está configurada, bloqueo total
  if (!secret) {
    return new NextResponse(SARCASTIC_PAGE, {
      status: 403,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  const sessionCookie = req.cookies.get("admin_session")?.value;

  if (sessionCookie === secret) {
    return NextResponse.next(); // Sesión válida
  }

  // Sin cookie o cookie inválida — página sarcástica, sin popup
  return new NextResponse(SARCASTIC_PAGE, {
    status: 403,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export const config = {
  matcher: ["/admin/:path*"],
};
