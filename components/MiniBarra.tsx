"use client";
import { useEffect, useState } from "react";
import * as m from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";
import { Pausa, Play } from "./Iconos";

// Si la demo sigue sonando y ya no se ve, queda este control abajo.
export default function MiniBarra() {
  const s = useMotor();
  const [lejos, setLejos] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => setLejos(!x.isIntersecting));
    const d = document.querySelector("#demo .app");
    if (d) io.observe(d);
    return () => io.disconnect();
  }, []);
  if (!lejos || !(s.sonando || s.pad)) return null;
  const que = s.lado === "L" ? "Solo click y guía" : s.lado === "R" ? "Solo la banda" : s.bajando ? "Bajando la banda" : s.sonando ? "Suena la demo" : "Suena el pad";
  return (
    <div className="mini" role="region" aria-label="Demo sonando">
      {s.sonando
        ? <button type="button" className="b-play" onClick={m.pausa} aria-label="Pausar la demo"><Pausa /></button>
        : <button type="button" className="b-play" onClick={() => void m.play()} aria-label="Reproducir la demo"><Play /></button>}
      <span>{que}</span>
      {s.pad && <button type="button" className="mini-b" onClick={m.alternarPad}>Apagar pad</button>}
      <a className="mini-b" href="#demo">Ver mezclador</a>
    </div>
  );
}
