"use client";
import * as m from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";
import Fader from "./Fader";
import { Baja, Pausa, Play, Stop } from "./Iconos";

// Celular con Tarima Remote Control: mueve el mismo master de la demo.
export default function Remoto() {
  const s = useMotor();
  const click = s.pistas.find((x) => x.id === "click")!;
  return (
    <div className="cel" role="group" aria-label="Tarima Remote Control, conectado a la demo">
      <div className="cel-pant">
        <p><b>Tarima Remote Control</b><span>Conectado a la demo</span></p>
        <div className="cel-fad">
          <div><Fader valor={s.master} color="#ffb020" nombre="Master en el control remoto" medidor="master" onChange={m.ponerMaster} /><strong>Master</strong></div>
          <div><Fader valor={click.vol} color="#9aa0ae" nombre="Click en el control remoto" medidor="click" onChange={(v) => m.cambiar("click", { vol: v })} /><strong>Click</strong></div>
        </div>
        <div className="cel-bot">
          <button type="button" className="b" onClick={m.parar} aria-label="Detener"><Stop /></button>
          <button type="button" className={`b-play${s.sonando ? " on" : ""}`} onClick={m.alternar} disabled={s.cargando} aria-label={s.sonando ? "Pausar" : "Reproducir"}>{s.sonando ? <Pausa /> : <Play />}</button>
          <button type="button" className={`b${s.bajando ? " amarillo" : ""}`} onClick={m.bajar} disabled={!s.sonando} aria-label="Pausar con fundido"><Baja /></button>
        </div>
      </div>
    </div>
  );
}
