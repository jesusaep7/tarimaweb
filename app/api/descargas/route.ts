import { NextResponse } from "next/server";
import { obtenerDescargas } from "@/lib/descargas";

// GET /api/descargas → { version, fecha, android, androidAntiguos, windows, fuente }
// El frontend puede pedir esto para refrescar los enlaces sin recargar la página.
export async function GET() {
  const datos = await obtenerDescargas();
  return NextResponse.json(datos, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
  });
}
