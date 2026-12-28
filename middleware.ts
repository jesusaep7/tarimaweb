import { NextRequest, NextResponse } from "next/server";

// Content-Security-Policy con nonce por visita.
// Cada carga de página genera un número al azar (nonce); solo los scripts que
// lo llevan pueden ejecutarse. Así se quita 'unsafe-inline' de script-src: aunque
// alguien lograra inyectar un <script>, no tendría el nonce del momento y el
// navegador no lo correría. 'strict-dynamic' deja que los scripts de Next (que sí
// llevan el nonce) carguen los demás trozos de la app.
export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`,
    // Next inyecta estilos en línea; style es mucho menos peligroso que script.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self' https://api.github.com https://zmkxthfvyrgmsgxgejyu.supabase.co",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");

  // Next lee el nonce de la cabecera de la petición y se lo pone a sus scripts.
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);

  const res = NextResponse.next({ request: { headers } });
  res.headers.set("Content-Security-Policy", csp);
  return res;
}

export const config = {
  // Se aplica a las páginas HTML. Se saltan los archivos estáticos (no los
  // necesitan y así se sirven rápido): _next, imágenes, audio de la demo, íconos.
  matcher: [
    {
      source: "/((?!_next/static|_next/image|img/|demo/|favicon.png|apple-touch-icon.png).*)",
    },
  ],
};
