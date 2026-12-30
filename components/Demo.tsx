"use client";
import { useEffect, useRef, useState } from "react";
import { DURACION } from "@/lib/demo-song";
import * as m from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";
import { CANCIONES, min, MODO } from "@/lib/escenario";
import Deslizador from "./Deslizador";
import Estado from "./Estado";
import Fader from "./Fader";
import Onda from "./Onda";
import { Abajo, Adelante, Agenda, Anterior, Atras, Baja, Biblioteca, Doc, Engranaje, Fin, Guardar, Lapiz, Lista, Mas, Menos, Menu, Pausa, Play, Puntos, Siguiente, Stop, Volumen } from "./Iconos";

const SALIDAS: m.Salida[] = ["ST", "L", "R"];
const COLOR_SALIDA = { ST: "#b18cff", L: "#3dc7f5", R: "#ffb020" };

export default function Demo() {
  const s = useMotor();
  const caja = useRef<HTMLDivElement>(null);
  const [domingo, setDomingo] = useState("Domingo");
  const [aviso, setAviso] = useState("");
  const sigue = CANCIONES.findIndex((_, i) => i > 0 && s.modos[i] !== "skip");
  const enApp = (t: string) => () => setAviso(t);

  // El próximo domingo, como lo pone la app en el setlist.
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
    setDomingo(`Domingo ${d.getDate()} de ${d.toLocaleDateString("es", { month: "long" })}`);
  }, []);
  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 3200);
    return () => clearTimeout(t);
  }, [aviso]);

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
      const pos = m.posicion(), hora = min(pos);
      document.querySelectorAll<HTMLElement>("[data-reloj]").forEach((n) => { if (n.textContent !== hora) n.textContent = hora; });
      document.querySelectorAll<HTMLInputElement>("[data-avance]").forEach((n) => {
        n.value = String(pos);
        n.style.setProperty("--p", (pos / DURACION).toFixed(4));
      });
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

      <div className="marco-tab"><div>
      <div className="pant app" role="group" aria-label="Demo de Tarima en una tablet, con sonido"><div className="app-in">
        <Estado tablet />
        <div className="barra">
          <button type="button" className="ic" onClick={enApp("En la app, aquí están Charts, Cuentas, Configuración y Herramientas")} aria-label="Menú"><Menu /></button>
          <button type="button" className="ic" onClick={() => m.ir(0)} aria-label="Volver al inicio"><Anterior /></button>
          <button type="button" className={`play${s.sonando ? " on" : ""}`} onClick={m.alternar} disabled={s.cargando} aria-label={s.sonando ? "Pausar" : "Reproducir la demo"}>
            {s.cargando ? <i className="girando" /> : s.sonando ? <Pausa /> : <Play />}
          </button>
          <button type="button" className="cj" onClick={m.parar} aria-label="Detener"><Stop /></button>
          <button type="button" className={`cj${s.bajando ? " amarillo" : ""}`} onClick={m.bajar} disabled={!s.sonando} aria-label="Pausar con fundido"><Baja /></button>
          <button type="button" className="ic" onClick={() => m.ir(m.posicion() - 10)} aria-label="Atrás 10 segundos"><Atras /></button>
          <button type="button" className="ic" onClick={() => m.ir(m.posicion() + 10)} aria-label="Adelante 10 segundos"><Adelante /></button>
          <button type="button" className="ic" onClick={enApp("La demo trae una sola canción")} aria-label="Siguiente canción"><Siguiente /></button>
          <span className="reloj"><b data-reloj>0:00</b>/ {min(DURACION)}</span>
          <div className="caja tono">
            <button type="button" onClick={enApp("El cambio de tono lo pruebas en la app")} aria-label="Bajar tono"><Menos /></button>
            <span><small>KEY · ORIG. D</small><b>0 · D</b></span>
            <button type="button" onClick={enApp("El cambio de tono lo pruebas en la app")} aria-label="Subir tono"><Mas /></button>
          </div>
          <div className="caja tempo"><span><small>TEMPO</small><b>84 BPM</b></span></div>
        </div>

        <div className="titulo">
          <b>1/{CANCIONES.length}</b><b>{CANCIONES[0][0]}</b><span>· D · 84 BPM</span>
          {sigue > 0 && <span className="sigue">Sigue: {CANCIONES[sigue][0]}</span>}
          <button type="button" className="edit" onClick={enApp("En la app puedes corregir las partes de cada canción")}><Lapiz />Partes</button>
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
            <div className="canal maestro" style={{ ["--c" as string]: "#dde1ea" }}>
              <strong>MASTER</strong>
              <Fader valor={s.master} color="#dde1ea" nombre="Master" medidor="master" onChange={m.ponerMaster} />
            </div>
          </div>

          <div className="lado">
            <div className="panel lista">
              <div className="lista-cab">
                <Lista />
                <h3>En el escenario · {CANCIONES.length}<small>{domingo}</small></h3>
                <button type="button" onClick={enApp("En la app, aquí abres el chart en PDF de ese domingo")} aria-label="Charts"><Doc /></button>
                <button type="button" onClick={enApp("En la app, aquí están tus setlists guardados")} aria-label="Setlists"><Agenda /></button>
                <button type="button" onClick={enApp("En la app, aquí guardas el setlist con su mezcla")} aria-label="Guardar setlist"><Guardar /></button>
                <button type="button" onClick={enApp("En la app, aquí eliges las canciones")} aria-label="Canciones"><Biblioteca /></button>
              </div>
              <div className="fila rot" aria-hidden="true"><span>#</span><span>CANCIÓN</span><span>TONO</span><span>BPM</span><span>FINAL</span></div>
              <ol>
                {CANCIONES.map(([n, autor, k, bpm], i) => {
                  const modo = s.modos[i];
                  return (
                    <li key={n} className={`fila${i === 0 ? " suena" : i === sigue ? " sigue" : ""}${modo === "skip" ? " omitida" : ""}`}>
                      <span className="n">{i + 1}</span>
                      <span className="nom">{n}<small>{i === 0 ? "SUENA" : i === sigue ? "SIGUE" : autor}</small></span>
                      <span>{k}</span>
                      <span className="bpm">{bpm}</span>
                      <button
                        type="button"
                        className={modo === "stop" ? "quieto" : ""}
                        aria-label={`Al terminar ${n}: ${MODO[modo][2]}. Toca para cambiar`}
                        style={{ color: i === 0 ? "#000" : MODO[modo][0] }}
                        onClick={() => setAviso(`${n}: ${MODO[m.siguienteModo(i)][2]}`)}
                      >
                        {Fin[modo]}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className={`panel pad${s.pad ? " on" : ""}`}>
              <div className="pad-cab">
                <Puntos /><h3>Pad de ambiente</h3>
                <button type="button" role="switch" aria-checked={s.pad} aria-label="Pad de ambiente" className="llave" onClick={m.alternarPad}><i /></button>
              </div>
              <div className="teclas">
                {[1, 3, -1, 6, 8, 10, 0, 2, 4, 5, 7, 9, 11].map((k, i) =>
                  k < 0 ? <span key={i} /> : (
                    <button key={i} type="button" aria-pressed={s.tono === k} aria-label={`Pad en ${m.TONOS[k]}`} onClick={() => m.ponerTono(k)}>{m.TONOS[k]}</button>
                  )
                )}
              </div>
              <div className="pad-pie">
                <button type="button" onClick={enApp("En la app hay 20 sonidos de pad")} aria-label="Sonido del pad: Cálido"><Engranaje />Cálido<Abajo /></button>
                <Volumen />
                <Deslizador valor={s.padVol} nombre="Volumen del pad" onChange={m.ponerPadVol} />
                <span>ST</span>
              </div>
            </div>
          </div>
        </div>
        <p className="aviso" role="status">{s.error ? "No cargó el audio. Revisa tu internet y vuelve a tocar play." : s.cargando ? "Cargando las pistas…" : aviso}</p>
        <i className="gesto" />
      </div></div>
      </div></div>
    </div>
  );
}
