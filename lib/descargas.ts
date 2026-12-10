// Backend de descargas de Tarima.
// Fuente principal: el release "descargas" del repo jesusaep7/tarimaweb en
// GitHub (donde el flujo de GitHub deja la última versión). Si todavía no
// existe, se cae con gracia a los archivos en Supabase Storage, para que los
// botones nunca queden rotos.

const SUPABASE = "https://zmkxthfvyrgmsgxgejyu.supabase.co";
const STORAGE = `${SUPABASE}/storage/v1/object/public/descargas`;
const RELEASE = "https://api.github.com/repos/jesusaep7/tarimaweb/releases/tags/descargas";

// Nombres fijos de cada archivo (iguales en GitHub y en Supabase).
const ARCHIVOS = {
  android: "Tarima-Android.apk",
  androidAntiguos: "Tarima-Android-antiguos.apk",
  windows: "Tarima-Windows.exe",
} as const;

export type Descargas = {
  version: string | null;
  fecha: string | null;
  android: string;
  androidAntiguos: string;
  windows: string;
  fuente: "github" | "supabase";
};

type GithubAsset = { name: string; browser_download_url: string; updated_at: string };
type GithubRelease = { name?: string; assets?: GithubAsset[] };

function respaldoSupabase(version: string | null, fecha: string | null): Descargas {
  return {
    version,
    fecha,
    android: `${STORAGE}/${ARCHIVOS.android}`,
    androidAntiguos: `${STORAGE}/${ARCHIVOS.androidAntiguos}`,
    windows: `${STORAGE}/${ARCHIVOS.windows}`,
    fuente: "supabase",
  };
}

async function versionSupabase(): Promise<{ version: string | null; fecha: string | null }> {
  try {
    const r = await fetch(`${STORAGE}/version.json`, { next: { revalidate: 300 } });
    if (!r.ok) return { version: null, fecha: null };
    const j = (await r.json()) as { version?: string; fecha?: string };
    return { version: j.version ?? null, fecha: j.fecha ?? null };
  } catch {
    return { version: null, fecha: null };
  }
}

export async function obtenerDescargas(): Promise<Descargas> {
  try {
    const r = await fetch(RELEASE, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 300 }, // se revisa cada 5 minutos
    });
    if (r.ok) {
      const rel = (await r.json()) as GithubRelease;
      const assets = rel.assets ?? [];
      const url = (nombre: string) => assets.find((a) => a.name === nombre)?.browser_download_url;
      const a = url(ARCHIVOS.android);
      const b = url(ARCHIVOS.androidAntiguos);
      const w = url(ARCHIVOS.windows);
      if (a && b && w) {
        const version = (rel.name ?? "").replace(/^Tarima\s*/i, "").trim() || null;
        const fecha = assets.map((x) => x.updated_at).sort().pop() ?? null;
        return { version, fecha, android: a, androidAntiguos: b, windows: w, fuente: "github" };
      }
    }
  } catch {
    // sin conexión a GitHub: se usa el respaldo
  }
  const { version, fecha } = await versionSupabase();
  return respaldoSupabase(version, fecha);
}
