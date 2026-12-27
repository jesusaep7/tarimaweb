"use client";
import { useEffect, useRef, useState } from "react";
import { DURACION } from "@/lib/demo-song";
import * as m from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";
import Fader from "./Fader";
import Onda from "./Onda";
import { Adelante, Atras, Baja, Fin, Pausa, Play, Stop } from "./Iconos";

const min = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type Modo = keyof typeof Fin;
const MODOS: Modo[] = ["stop", "repeat", "join", "cross", "next", "skip"];
const MODO: Record<Modo, [string, string]> = {
  stop: ["var(--dim)", "se detiene al terminar"],
  repeat: ["var(--ambar)", "vuelve a empezar"],
  join: ["#b18cff", "la siguiente arranca encima, antes del final"],
  cross: ["#2dd4bf", "baja mientras la siguiente sube"],
  next: ["#3dc7f5", "sigue con la próxima"],
  skip: ["#ff5a5f", "se omite, no suena"],
};
const LISTA: [string, string, number, Modo][] = [
  ["Canción de la demo", "D", 84, "cross"],
  ["Segunda de entrada", "D", 128, "next"],
  ["Adoración", "G", 68, "join"],
  ["Ofrenda", "C", 72, "stop"],
];

const SALIDAS: m.Salida[] = ["ST", "L", "R"];
const COLOR_SALIDA = { ST: "#b18cff", L: "#3dc7f5", R: "#ffb020" };

export default function Demo() {
  const s = useMotor();
  const caja = useRef<HTMLDivElement>(null);
  const reloj = useRef<HTMLSpanElement>(null);
  const [modos, setModos] = useState<Modo[]>(LISTA.map((x) => x[3]));
  const [aviso, setAviso] = useState("");
  const haySolo = s.pistas.some((x) => x.solo);

  // Medidores y luces: un solo ciclo que solo corre mientras algo suena.
  useEffect(() => {
    let cuadro = 0;
    const cont = caja.current!;
    const luces = Array.from(cont.querySelectorAll<HTMLElement>("[data-luz]"));
    const suave: Record<string, number> = {};
    const paso = () => {
      const vivo = m.activo();
      let queda = false;
      const nivelDe = (id: string) => {
        const v = vivo ? m.medir(id) : 0;
        const a = suave[id] ?? 0;
        return (suave[id] = v > a ? v : a * 0.9 < 0.004 ? 0 : a * 0.9);
      };
      const valores: Record<string, number> = {};
      document.querySelectorAll<HTMLElement>("[data-med]").forEach((n) => {
        const id = n.dataset.med!;
        const v = (valores[id] ??= nivelDe(id));
        if (v > 0) queda = true;
        n.style.setProperty("--m", v.toFixed(3));
      });
      luces.forEach((n) => n.style.setProperty("--m", (valores[n.dataset.luz!] ?? 0).toFixed(3)));
      if (reloj.current) reloj.current.textContent = min(m.posicion());
      cuadro = vivo || queda ? requestAnimationFrame(paso) : 0;
    };
    const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(paso); };
    const quitar = m.suscribir(pedir);
    return () => { quitar(); cancelAnimationFrame(cuadro); };
  }, []);

  return (
    <div className="demo" ref={caja} id="demo">
      <div className={`luces${s.sonando ? " vivo" : ""}`} aria-hidden="true">
        {s.pistas.map((t, i) => (
          <i key={t.id} data-luz={t.id} style={{ ["--c" as string]: t.color, ["--i" as string]: i, ["--on" as string]: m.nivel(s, t) > 0 ? 1 : 0 }} />
        ))}
      </div>

      <div className="app" role="group" aria-label="Demo de Tarima, con sonido">
        <div className="barra">
          <button type="button" className={`b-play${s.sonando ? " on" : ""}`} onClick={m.alternar} disabled={s.cargando} aria-label={s.sonando ? "Pausar" : "Reproducir la demo"}>
            {s.cargando ? <i className="girando" /> : s.sonando ? <Pausa /> : <Play />}
          </button>
          <button type="button" className="b" onClick={m.parar} aria-label="Detener"><Stop /></button>
          <button type="button" className={`b${s.bajando ? " amarillo" : ""}`} onClick={m.bajar} disabled={!s.sonando} aria-label="Pausar con fundido"><Baja /></button>
          <button type="button" className="b solo-ancho" onClick={() => m.ir(m.posicion() - 10)} aria-label="Atrás 10 segundos"><Atras /></button>
          <button type="button" className="b solo-ancho" onClick={() => m.ir(m.posicion() + 10)} aria-label="Adelante 10 segundos"><Adelante /></button>
          <span className="tiempo"><b ref={reloj}>0:00</b> / {min(DURACION)}</span>
          <span className="datos"><b>D</b> tono<b>84</b> BPM</span>
          <span className="pista-ayuda" role="status">
            {s.error ? "No cargó el audio. Revisa tu internet y vuelve a tocar play." : s.cargando ? "Cargando las pistas…" : aviso || (s.parte !== null ? "Repitiendo esa parte. Tócala otra vez para seguir." : "Toca una parte para repetirla")}
          </span>
        </div>

        <Onda />

        <div className="cuerpo">
          <div className="mezcla">
            {s.pistas.map((t) => {
              const off = t.mute || (haySolo && !t.solo) || m.nivel(s, t) === 0;
              return (
                <div className={`canal${off ? " off" : ""}`} key={t.id} style={{ ["--c" as string]: t.color }}>
                  <strong>{t.nombre}</strong>
                  <Fader valor={t.vol} color={t.color} nombre={t.nombre} apagado={off} medidor={t.id} onChange={(v) => m.cambiar(t.id, { vol: v })} />
                  <div className="tri">
                    <button type="button" aria-pressed={t.mute} aria-label={`Mute ${t.nombre}`} style={{ ["--a" as string]: "#ff5a5f" }} onClick={() => m.cambiar(t.id, { mute: !t.mute })}>M</button>
                    <button type="button" aria-pressed={t.solo} aria-label={`Solo ${t.nombre}`} style={{ ["--a" as string]: "#ffd84a" }} onClick={() => m.cambiar(t.id, { solo: !t.solo })}>S</button>
                    <button type="button" className="sal" aria-label={`Salida de ${t.nombre}: ${t.salida}`} style={{ ["--a" as string]: COLOR_SALIDA[t.salida] }} onClick={() => m.cambiar(t.id, { salida: SALIDAS[(SALIDAS.indexOf(t.salida) + 1) % 3] })}>{t.salida}</button>
                  </div>
                </div>
              );
            })}
            <div className="canal" style={{ ["--c" as string]: "#dde1ea" }}>
              <strong>Master</strong>
              <Fader valor={s.master} color="#dde1ea" nombre="Master" medidor="master" onChange={m.ponerMaster} />
              <div className="tri tri-vacio" />
            </div>
          </div>

          <div className="lado">
            <div className="panel lista">
              <h3>En el escenario <small>Domingo</small></h3>
              <ol>
                {LISTA.map(([n, k, bpm], i) => (
                  <li key={n} className={`${i === 0 ? "suena" : ""}${modos[i] === "skip" ? " omitida" : ""}`}>
                    <span className="n">{i + 1}</span>
                    <span className="nom">{n}</span>
                    <span className="k">{k}</span>
                    <span className="k">{bpm}</span>
                    <button
                      type="button"
                      aria-label={`Al terminar ${n}: ${MODO[modos[i]][1]}. Toca para cambiar`}
                      style={{ color: i === 0 ? "#000" : MODO[modos[i]][0] }}
                      onClick={() => {
                        const nuevo = MODOS[(MODOS.indexOf(modos[i]) + 1) % MODOS.length];
                        setModos(modos.map((x, j) => (j === i ? nuevo : x)));
                        setAviso(`${n}: ${MODO[nuevo][1]}`);
                      }}
                    >
                      {Fin[modos[i]]}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className={`panel pad${s.pad ? " on" : ""}`}>
              <h3>
                Pad de ambiente
                <button type="button" role="switch" aria-checked={s.pad} aria-label="Pad de ambiente" className="llave" onClick={m.alternarPad}><i /></button>
              </h3>
              <div className="teclas">
                {[1, 3, -1, 6, 8, 10, 0, 2, 4, 5, 7, 9, 11].map((k, i) =>
                  k < 0 ? <span key={i} /> : (
                    <button key={i} type="button" aria-pressed={s.tono === k} aria-label={`Pad en ${m.TONOS[k]}`} onClick={() => m.ponerTono(k)}>{m.TONOS[k]}</button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
