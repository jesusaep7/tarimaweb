// Descargas de Tarima.
// Los botones apuntan directo al release "descargas" de este repo en GitHub,
// con nombres de archivo fijos: no dependen de ninguna consulta, así que
// siempre bajan lo último que publicó el flujo "Actualizar descargas".
// La versión y la fecha se leen de version.json, en ese mismo release (no se
// usa la API de GitHub porque limita las consultas).

const RELEASE = "https://github.com/jesusaep7/tarimaweb/releases/download/descargas";

export type Descargas = {
  version: string | null;
  fecha: string | null;
  android: string;
  androidAntiguos: string;
  windows: string;
};

async function leerVersion(): Promise<{ version: string | null; fecha: string | null }> {
  try {
    const r = await fetch(`${RELEASE}/version.json`, { next: { revalidate: 300 } }); // cada 5 minutos
    if (!r.ok) return { version: null, fecha: null };
    const j = (await r.json()) as { version?: string; fecha?: string };
    return { version: j.version ?? null, fecha: j.fecha ?? null };
  } catch {
    return { version: null, fecha: null };
  }
}

export async function obtenerDescargas(): Promise<Descargas> {
  return {
    ...(await leerVersion()),
    android: `${RELEASE}/Tarima-Android.apk`,
    androidAntiguos: `${RELEASE}/Tarima-Android-antiguos.apk`,
    windows: `${RELEASE}/Tarima-Windows.exe`,
  };
}
