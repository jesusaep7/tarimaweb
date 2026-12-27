// Descargas de Tarima.
// Fuente principal: el release "descargas" de este repo en GitHub, con nombres
// de archivo fijos. Solo se puede bajar de ahí si el repo es PÚBLICO.
// Se comprueba leyendo version.json de ese release; si no responde (por
// ejemplo, con el repo privado), se usan los archivos de Supabase Storage para
// que los botones nunca queden rotos.

const RELEASE = "https://github.com/jesusaep7/tarimaweb/releases/download/descargas";
const SUPABASE = "https://zmkxthfvyrgmsgxgejyu.supabase.co/storage/v1/object/public/descargas";

export type Descargas = {
  version: string | null;
  fecha: string | null;
  android: string;
  androidAntiguos: string;
  windows: string;
};

type Version = { version: string | null; fecha: string | null };

async function leerVersion(base: string, alDia: boolean): Promise<Version | null> {
  try {
    // alDia: lee la versión publicada en este momento, sin la copia guardada.
    const r = await fetch(`${base}/version.json`, alDia ? { cache: "no-store" } : { next: { revalidate: 300 } });
    if (!r.ok) return null;
    const j = (await r.json()) as { version?: string; fecha?: string };
    return { version: j.version ?? null, fecha: j.fecha ?? null };
  } catch {
    return null;
  }
}

export async function obtenerDescargas(alDia = false): Promise<Descargas> {
  const github = await leerVersion(RELEASE, alDia);
  const base = github ? RELEASE : SUPABASE;
  const datos = github ?? (await leerVersion(SUPABASE, alDia)) ?? { version: null, fecha: null };
  return {
    ...datos,
    android: `${base}/Tarima-Android.apk`,
    androidAntiguos: `${base}/Tarima-Android-antiguos.apk`,
    windows: `${base}/Tarima-Windows.exe`,
  };
}
