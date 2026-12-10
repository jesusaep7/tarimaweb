"use client";

import { useEffect, useRef } from "react";

// Consola de mezcla animada: faders con medidores que se mueven y la onda con
// la cabeza de reproducción recorriendo las secciones. Es solo visual (una
// muestra de cómo se ve Tarima en el escenario). Respeta "reducir movimiento".

const CANALES = [
  { lbl: "AG", c: "var(--s1)", nivel: 0.72 },
  { lbl: "BASS", c: "var(--s6)", nivel: 0.64 },
  { lbl: "DRUMS", c: "var(--s4)", nivel: 0.8 },
  { lbl: "KEYS", c: "var(--s3)", nivel: 0.58 },
  { lbl: "CLICK", c: "var(--s2)", nivel: 0.5 },
  { lbl: "GUIDE", c: "var(--s5)", nivel: 0.44 },
];

const SECCIONES = [
  { l: "I", w: 9, c: "var(--s1)" },
  { l: "V1", w: 17, c: "var(--s2)" },
  { l: "PC", w: 9, c: "var(--s3)" },
  { l: "C1", w: 16, c: "var(--s4)" },
  { l: "V2", w: 13, c: "var(--s2)" },
  { l: "C2", w: 16, c: "var(--s4)" },
  { l: "P", w: 11, c: "var(--s5)" },
  { l: "F", w: 9, c: "var(--s6)" },
];

export default function Console() {
  const metros = useRef<(HTMLDivElement | null)[]>([]);
  const cabeza = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      metros.current.forEach((m, i) => {
        if (m) m.style.height = `${CANALES[i].nivel * 100}%`;
      });
      if (cabeza.current) cabeza.current.style.left = "34%";
      return;
    }

    const estado = CANALES.map((c) => ({ v: c.nivel, obj: c.nivel }));
    let t0 = performance.now();
    let cambio = 0;
    let raf = 0;

    const tick = (t: number) => {
      const dt = (t - t0) / 1000;
      t0 = t;
      // nuevos objetivos cada ~0.5 s para que los medidores "respiren"
      cambio -= dt;
      if (cambio <= 0) {
        cambio = 0.45;
        estado.forEach((e, i) => {
          const base = CANALES[i].nivel;
          e.obj = Math.max(0.12, Math.min(0.98, base + (Math.random() - 0.5) * 0.4));
        });
      }
      estado.forEach((e, i) => {
        e.v += (e.obj - e.v) * Math.min(1, dt * 7);
        const m = metros.current[i];
        if (m) m.style.height = `${e.v * 100}%`;
      });
      // cabeza de reproducción: recorre en ~13 s y vuelve
      const prog = ((t / 13000) % 1) * 100;
      if (cabeza.current) cabeza.current.style.left = `${prog}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="console reveal" aria-hidden="true">
      <div className="console-top">
        <span className="led" />
        <span className="led" />
        <span className="led" />
        <span className="ttl">Escenario · Domingo 8</span>
        <span className="now">Way Maker</span>
      </div>

      <div className="mixer">
        {CANALES.map((c, i) => (
          <div className="ch" key={c.lbl}>
            <div className="fader" style={{ ["--chc" as string]: c.c }}>
              <div className="fill" ref={(el) => { metros.current[i] = el; }} style={{ height: `${c.nivel * 100}%` }} />
              <div className="knob" style={{ bottom: `calc(${c.nivel * 100}% - 2px)` }} />
            </div>
            <span className="lbl">{c.lbl}</span>
          </div>
        ))}
        <div className="ch master">
          <div className="fader">
            <div className="fill" style={{ height: "68%" }} />
            <div className="knob" style={{ bottom: "calc(68% - 2px)" }} />
          </div>
          <span className="lbl">MAST</span>
        </div>
      </div>

      <div className="wave">
        {SECCIONES.map((s, i) => (
          <div className="seg" key={i} style={{ width: `${s.w}%`, background: s.c, opacity: 0.85 }}>
            <span>{s.l}</span>
          </div>
        ))}
        <div className="playhead" ref={cabeza} />
      </div>

      <div className="transport">
        <span className="play">▶</span>
        <span className="tbtn">■</span>
        <span className="tbtn">⟲</span>
        <span className="readout">TONO · <b>F</b></span>
        <span className="readout">154 BPM</span>
        <span className="readout pad">PAD · F</span>
      </div>
    </div>
  );
}
