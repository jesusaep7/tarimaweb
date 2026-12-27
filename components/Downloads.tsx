"use client";

import { useEffect, useState } from "react";
import type { Descargas } from "@/lib/descargas";

export default function Downloads({ inicial }: { inicial: Descargas }) {
  const [d, setD] = useState<Descargas>(inicial);

  // Refresca los enlaces al abrir, por si salió una versión nueva.
  useEffect(() => {
    fetch("/api/descargas")
      .then((r) => (r.ok ? r.json() : null))
      .then((j: Descargas | null) => j && setD(j))
      .catch(() => {});
  }, []);

  const fecha = d.fecha
    ? new Date(d.fecha).toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Bogota" })
    : "";
  const version = d.version ? ` ${d.version}` : "";

  return (
    <div className="wrap bajar">
      <div>
        <h2>Instálala y pruébala 7 días</h2>
        <p>Con todas las funciones y sin tarjeta. Creas tu cuenta con tu correo y la usas en todos tus equipos.</p>
        {d.version && <p className="tenue">Versión {d.version}{fecha && `, del ${fecha}`}</p>}
      </div>
      <div className="bajar-l">
        <article>
          <a className="btn btn-gr" href={d.android}><span>Descargar para Android{version}</span><small>Celulares y tablets con Android 7 o más</small></a>
          <details>
            <summary>Cómo se instala en Android</summary>
            <ol>
              <li>Abre el archivo <b>Tarima-Android.apk</b> que se descargó.</li>
              <li>Si el equipo pregunta, permite <b>instalar apps desconocidas</b> para el navegador.</li>
              <li>Toca <b>Instalar</b> y abre Tarima.</li>
            </ol>
          </details>
        </article>
        <article>
          <a className="btn btn-gr btn-linea" href={d.windows}><span>Descargar para Windows{version}</span><small>Computadores con Windows 10 u 11</small></a>
          <details>
            <summary>Cómo se instala en Windows</summary>
            <ol>
              <li>Abre <b>Tarima-Windows.exe</b>.</li>
              <li>Si sale &quot;Windows protegió su PC&quot;, toca <b>Más información</b> y <b>Ejecutar de todas formas</b>.</li>
              <li>Acepta los términos y sigue el instalador.</li>
            </ol>
          </details>
        </article>
      </div>
    </div>
  );
}
