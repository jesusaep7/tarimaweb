"use client";
import * as m from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";

// Lo que pasa un domingo de verdad. Cada botón actúa sobre la misma demo.
export default function Momentos() {
  const s = useMotor();
  const coro = s.parte === 2 && s.sonando;
  const guit = s.pistas.find((x) => x.id === "guitarra")!;
  const filas: { q: string; r: string; b?: string; on?: boolean; f?: () => void }[] = [
    {
      q: "Hoy sí vino el guitarrista",
      r: "Le pones mute a la guitarra y toca él. Esa mezcla queda guardada en el setlist de este domingo y no cambia la de los demás.",
      b: guit.mute ? "Volver a poner la guitarra" : "Quitar la guitarra",
      on: guit.mute,
      f: () => { m.cambiar("guitarra", { mute: !guit.mute }); if (!guit.mute && !s.sonando) void m.play(); },
    },
    {
      q: "El director quiere otro coro",
      r: "Tocas el coro en la onda y se queda repitiendo hasta que lo sueltes. También puedes elegir varias partes y saltar entre ellas.",
      b: coro ? "Soltar el coro" : "Repetir el coro",
      on: coro,
      f: () => (s.parte === 2 && !s.sonando ? void m.play() : m.repetir(2)),
    },
    {
      q: "Alguien pasa a orar",
      r: "La banda baja poco a poco y queda el pad, en el tono de la canción. Nadie tiene que correr a tocar acordes.",
      b: s.pad ? "Apagar el pad" : "Dejar solo el pad",
      on: s.pad,
      f: () => { if (!s.pad && s.sonando && !s.bajando) m.bajar(); m.alternarPad(); },
    },
    {
      q: "Se cae el internet del templo",
      r: "No pasa nada. Las canciones se bajan de tu OneDrive una sola vez y quedan en el equipo. Tarima funciona hasta 24 horas sin conexión.",
    },
  ];
  return (
    <ul className="momentos">
      {filas.map((x) => (
        <li key={x.q}>
          <h3>{x.q}</h3>
          <div>
            <p>{x.r}</p>
            {x.b && <button type="button" className="oir" aria-pressed={!!x.on} disabled={s.cargando} onClick={x.f}>{x.b}</button>}
          </div>
        </li>
      ))}
    </ul>
  );
}
