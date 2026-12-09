"use client";

import { useEffect, useRef } from "react";

const DATOS = [
  { n: 3, unidad: "", txt: "equipos sincronizados\nWindows, celular y tablet" },
  { n: 12, unidad: "", txt: "tonos con un toque\nel click y la guía no cambian" },
  { n: 100, unidad: "%", txt: "sin internet en vivo\ntodo queda en tu equipo" },
  { n: 7, unidad: "", txt: "días gratis\ncon todas las funciones" },
];

export default function Stats() {
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animar = (el: HTMLElement, fin: number) => {
      if (reduce) {
        el.textContent = String(fin);
        return;
      }
      const dur = 1100;
      const t0 = performance.now();
      const paso = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(fin * e));
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    };
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((ent) => {
          if (ent.isIntersecting) {
            const el = ent.target as HTMLElement;
            animar(el, Number(el.dataset.n));
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="wrap">
      <div className="stats-in">
        {DATOS.map((d, i) => (
          <div className="stat" key={i}>
            <b>
              <span ref={(el) => { refs.current[i] = el; }} data-n={d.n}>
                0
              </span>
              {d.unidad && <span className="unit">{d.unidad}</span>}
            </b>
            <span>
              {d.txt.split("\n").map((l, j) => (
                <span key={j} style={{ display: "block" }}>
                  {l}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
