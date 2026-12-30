"use client";
import { useRef } from "react";
import { aAltura, deAltura, enDb } from "@/lib/motor";

type Props = { valor: number; color: string; nombre: string; apagado?: boolean; medidor: string; onChange: (v: number) => void };

// Fader como el de la app: se arrastra desde cualquier punto y dos toques lo
// devuelven a 0 dB. Con teclado: flechas, inicio y fin.
export default function Fader({ valor, color, nombre, apagado, medidor, onChange }: Props) {
  const arr = useRef<{ y: number; v: number; h: number } | null>(null);
  const lim = (v: number) => Math.max(0, Math.min(1, v));
  return (
    <div
      className={`fader${apagado ? " off" : ""}`}
      style={{ ["--c" as string]: color, ["--v" as string]: aAltura(valor).toFixed(4) }}
      data-med={medidor}
      role="slider"
      tabIndex={0}
      aria-label={`Volumen de ${nombre}`}
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(valor * 100)}
      aria-valuetext={`${enDb(valor)} dB`}
      onPointerDown={(ev) => {
        ev.currentTarget.setPointerCapture(ev.pointerId);
        arr.current = { y: ev.clientY, v: aAltura(valor), h: Math.max(ev.currentTarget.clientHeight, 160) };
      }}
      onPointerMove={(ev) => {
        const a = arr.current;
        if (a) onChange(deAltura(lim(a.v + (a.y - ev.clientY) / a.h)));
      }}
      onPointerUp={() => (arr.current = null)}
      onPointerCancel={() => (arr.current = null)}
      onDoubleClick={() => onChange(0.8)}
      onKeyDown={(ev) => {
        const d = { ArrowUp: 0.04, ArrowRight: 0.04, ArrowDown: -0.04, ArrowLeft: -0.04, PageUp: 0.15, PageDown: -0.15 }[ev.key];
        if (d) onChange(lim(valor + d));
        else if (ev.key === "Home") onChange(0);
        else if (ev.key === "End") onChange(1);
        else return;
        ev.preventDefault();
      }}
    >
      <i className="fader-lleno" />
      <i className="fader-med" />
      <span>{enDb(valor)}</span>
    </div>
  );
}
