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
    ? new Date(d.fecha).toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" })
    : "";
  const versionLinea = d.version ? `Versión ${d.version}${fecha ? ` · ${fecha}` : ""}` : "Versión de prueba";

  return (
    <div className="wrap">
      <div className="head center reveal">
        <span className="kicker">Descargar</span>
        <h2>Instala Tarima</h2>
        <p>{versionLinea}</p>
      </div>

      <div className="dl-grid">
        <article className="dl reveal">
          <div className="dl-head">
            <div className="dl-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 4l1.3 2.2M17 4l-1.3 2.2M5 11a7 7 0 0114 0v1H5zM6 13h12v5a2 2 0 01-2 2H8a2 2 0 01-2-2z" />
                <path d="M9.5 9h.01M14.5 9h.01" />
              </svg>
            </div>
            <div>
              <h3>Android</h3>
              <p className="sub" style={{ margin: 0 }}>Celulares y tablets con Android 7 o más</p>
            </div>
          </div>
          <div className="tiers">
            <a className="btn btn-accent btn-block" href={d.android}>
              <span className="tier">
                Gama alta
                <small>Galaxy S24, Tab S10 y equipos recientes</small>
              </span>
            </a>
            <a className="btn btn-ghost btn-block" href={d.androidAntiguos}>
              <span className="tier">
                Gama media y baja
                <small>Equipos de entrada o de hace algunos años</small>
              </span>
            </a>
          </div>
          <details className="how">
            <summary>¿Cómo se instala?</summary>
            <ol>
              <li>Toca <b>Descargar</b> y abre el archivo <b>Tarima-Android.apk</b>.</li>
              <li>Si el equipo pregunta, permite <b>instalar apps desconocidas</b> para el navegador.</li>
              <li>Toca <b>Instalar</b> y abre Tarima.</li>
            </ol>
            <p className="how-note">Si sale "no es compatible" o no abre, prueba la otra versión. Las dos necesitan Android 7 o más.</p>
          </details>
        </article>

        <article className="dl reveal">
          <div className="dl-head">
            <div className="dl-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 5.1l7.5-1v7.3H3zM3 12.6h7.5v7.3L3 18.9zM11.4 4l9.6-1.3v9.3h-9.6zM11.4 12.6H21v9.4l-9.6-1.3z" />
              </svg>
            </div>
            <div>
              <h3>Windows</h3>
              <p className="sub" style={{ margin: 0 }}>Computadores con Windows 10 u 11</p>
            </div>
          </div>
          <a className="btn btn-accent btn-block" href={d.windows} style={{ marginTop: 4 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v10m0 0l-4-4m4 4l4-4M4 20h16" />
            </svg>
            Descargar para Windows
          </a>
          <details className="how">
            <summary>¿Cómo se instala?</summary>
            <ol>
              <li>Abre <b>Tarima-Windows.exe</b>.</li>
              <li>Si sale "Windows protegió su PC", toca <b>Más información</b> y <b>Ejecutar de todas formas</b>.</li>
              <li>Acepta los términos y sigue el instalador.</li>
            </ol>
          </details>
        </article>
      </div>
    </div>
  );
}
