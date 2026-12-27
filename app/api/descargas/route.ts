import { NextResponse } from "next/server";
import { obtenerDescargas } from "@/lib/descargas";

// GET /api/descargas → { version, fecha, android, androidAntiguos, windows }
// El frontend puede pedir esto para refrescar los enlaces sin recargar la página.
export const dynamic = "force-dynamic";

export async function GET() {
  const datos = await obtenerDescargas(true);
  return NextResponse.json(datos, {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=30" },
  });
}
