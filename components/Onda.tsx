"use client";
import { useEffect, useRef } from "react";
import { DURACION, ONDA, PARTES } from "@/lib/demo-song";
import { ir, medir, posicion, repetir, suscribir, leer } from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";

export const COLOR_PARTE: Record<string, string> = {
  Intro: "#3dc7f5", Verso: "#ffd84a", Coro: "#ff8a3d", Puente: "#ff6fb5", Final: "#2dd4bf",
};
const PASOS = [[61, 199, 245], [177, 140, 255], [255, 176, 32], [255, 90, 95]];
const tinte = (v: number) => {
  const x = Math.min(0.999, v) * 3, i = Math.floor(x), f = x - i;
  return PASOS[i].map((c, k) => Math.round(c + (PASOS[i + 1][k] - c) * f)).join(",");
};

export default function Onda() {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const s = useMotor();

  useEffect(() => {
    const cv = lienzo.current!;
    const g = cv.getContext("2d")!;
    let cuadro = 0;
    const pintar = () => {
      cuadro = 0;
      const W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      const cab = (posicion() / DURACION) * W;
      const vivo = leer().sonando ? medir("master") : 0;
      const n = Math.floor(W / 3.2), fase = performance.now() / 1000;
      for (let i = 0; i < n; i++) {
        const x = i * 3.2;
        const v = Math.max(0.05, ONDA[Math.floor((i / n) * ONDA.length)]);
        let h = v * (H / 2 - 3);
        const d = Math.abs(x + 1 - cab);
        if (vivo > 0.01 && d < 46) {
          const c = 1 - d / 46;
          const b = vivo * (0.55 + 0.45 * Math.sin(fase * 13 + i * 1.9) * Math.cos(fase * 7.3 + i * 0.7)) * (H / 2 - 3);
          h += (Math.max(h, b) - h) * c * c;
        }
        g.fillStyle = `rgba(${tinte(v)},${x + 1 <= cab ? 1 : 0.38})`;
        g.fillRect(x, H / 2 - h, 2, h * 2);
      }
      g.fillStyle = "#f2f3f5";
      g.fillRect(cab - 1, 0, 2, H);
      if (leer().sonando) cuadro = requestAnimationFrame(pintar);
    };
    const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(pintar); };
    pedir();
    const quitar = suscribir(pedir);
    const ro = new ResizeObserver(pedir);
    ro.observe(cv);
    return () => { quitar(); ro.disconnect(); cancelAnimationFrame(cuadro); };
  }, []);

  return (
    <div className="onda">
      <div className="onda-fondo" aria-hidden="true">
        {PARTES.map(([n, a], k) => (
          <i key={k} style={{ width: `${(((PARTES[k + 1]?.[1] ?? DURACION) - a) / DURACION) * 100}%`, ["--c" as string]: COLOR_PARTE[n] }} />
        ))}
      </div>
      <div className="partes">
        {PARTES.map(([n, a], k) => {
          const b = PARTES[k + 1]?.[1] ?? DURACION;
          return (
            <button
              key={k}
              type="button"
              className="parte"
              aria-pressed={s.parte === k}
              aria-label={`Repetir ${n}`}
              style={{ width: `${((b - a) / DURACION) * 100}%`, ["--c" as string]: COLOR_PARTE[n] }}
              onClick={() => repetir(k)}
            >
              <span>{n}</span>
            </button>
          );
        })}
      </div>
      <canvas
        ref={lienzo}
        onClick={(ev) => {
          const r = ev.currentTarget.getBoundingClientRect();
          ir(((ev.clientX - r.left) / r.width) * DURACION);
        }}
      />
    </div>
  );
}
