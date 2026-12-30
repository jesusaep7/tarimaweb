"use client";
import { useState } from "react";
import { DURACION } from "@/lib/demo-song";
import { CANCIONES, min, MODO } from "@/lib/escenario";
import * as m from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";
import Deslizador from "./Deslizador";
import Estado from "./Estado";
import { Adelante, Anterior, Atras, Baja, Control, Fin, Pausa, Play, Puntos, Siguiente, Stop, Volver } from "./Iconos";

const pct = (v: number) => `${Math.round(m.curva(v) * 100)} %`;

// Tarima Remote Control, igual que en el celular: maneja la misma demo.
export default function Remoto() {
  const s = useMotor();
  const [mezcla, setMezcla] = useState(false);
  return (
    <div className="cel" role="group" aria-label="Tarima Remote Control, conectado a la demo">
      <div>
        <div className="pant cel-pant">
          <div className="cel-in">
            <Estado />
            <div className="cel-cab"><Volver /><Control /><div><b>Tarima Remote Control</b><span>Conectado</span></div></div>

            <div className="cel-caja cancion">
              <b>{CANCIONES[0][0]}</b>
              <small>D · 84 BPM</small>
              <div>
                <span data-reloj>0:00</span>
                <input type="range" className="desl" min={0} max={DURACION} step={0.1} defaultValue={0} data-avance aria-label="Posición de la canción" onChange={(ev) => m.ir(Number(ev.target.value))} />
                <span>{min(DURACION)}</span>
              </div>
            </div>

            <div className="cel-bot">
              <button type="button" onClick={() => m.ir(0)} aria-label="Volver al inicio"><Anterior /></button>
              <button type="button" onClick={() => m.ir(m.posicion() - 10)} aria-label="Atrás 10 segundos"><Atras /></button>
              <button type="button" className={`play${s.sonando ? " on" : ""}`} onClick={m.alternar} disabled={s.cargando} aria-label={s.sonando ? "Pausar" : "Reproducir"}>{s.cargando ? <i className="girando" /> : s.sonando ? <Pausa /> : <Play />}</button>
              <button type="button" className={s.bajando ? "amarillo" : ""} onClick={m.bajar} disabled={!s.sonando} aria-label="Pausar con fundido"><Baja /></button>
              <button type="button" onClick={m.parar} aria-label="Detener"><Stop /></button>
              <button type="button" onClick={() => m.ir(m.posicion() + 10)} aria-label="Adelante 10 segundos"><Adelante /></button>
              <button type="button" disabled aria-label="Siguiente canción (la demo trae una sola)"><Siguiente /></button>
            </div>

            <div className="cel-caja">
              <b>MASTER</b>
              <Deslizador clase="grueso" valor={m.aAltura(s.master)} nombre="Master en el control remoto" texto={pct(s.master)} onChange={(h) => m.ponerMaster(m.deAltura(h))} />
              <output>{pct(s.master)}</output>
            </div>

            <div className={`cel-caja cel-pad${s.pad ? " on" : ""}`}>
              <Puntos /><b>PAD</b><span>{m.TONOS[s.tono]} · Cálido</span>
              <button type="button" role="switch" aria-checked={s.pad} aria-label="Pad de ambiente en el control remoto" className="llave" onClick={m.alternarPad}><i /></button>
            </div>

            <div className="cel-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={!mezcla} onClick={() => setMezcla(false)}>Escenario</button>
              <button type="button" role="tab" aria-selected={mezcla} onClick={() => setMezcla(true)}>Mezcla</button>
            </div>

            {mezcla ? (
              <ul className="cel-lista mez">
                {s.pistas.map((t) => (
                  <li key={t.id} style={{ ["--c" as string]: t.color }}>
                    <b>{t.nombre}</b>
                    <Deslizador valor={m.aAltura(t.vol)} color={t.color} nombre={`${t.nombre} en el control remoto`} texto={`${m.enDb(t.vol)} dB`} onChange={(h) => m.cambiar(t.id, { vol: m.deAltura(h) })} />
                    <output>{m.enDb(t.vol)}</output>
                    <button type="button" aria-pressed={t.mute} aria-label={`Mute ${t.nombre} en el control remoto`} onClick={() => m.cambiar(t.id, { mute: !t.mute })}>M</button>
                  </li>
                ))}
              </ul>
            ) : (
              <ol className="cel-lista">
                {CANCIONES.map(([n, , k], i) => (
                  <li key={n} className={`${i === 0 ? "suena" : ""}${s.modos[i] === "skip" ? " omitida" : ""}`}>
                    <span className="num">{i + 1}</span>
                    <span className="nom">{n}<small>{k}</small></span>
                    <button type="button" className="fin" style={{ color: MODO[s.modos[i]][0] }} aria-label={`Al terminar ${n}: ${MODO[s.modos[i]][2]}. Toca para cambiar`} onClick={() => m.siguienteModo(i)}>{Fin[s.modos[i]]}{MODO[s.modos[i]][1]}</button>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <i className="gesto" />
        </div>
      </div>
    </div>
  );
}
