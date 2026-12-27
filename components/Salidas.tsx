"use client";
import * as m from "@/lib/motor";
import { useMotor } from "@/lib/useMotor";

export default function Salidas() {
  const s = useMotor();
  return (
    <div className="salidas">
      <div className="sal-l" data-on={s.lado !== "R"}>
        <b className="letra">L</b>
        <h3>Al oído del equipo</h3>
        <p>El click y la guía. Solo los oyen los músicos.</p>
        <button type="button" className="oir" aria-pressed={s.lado === "L"} disabled={s.cargando} onClick={() => m.oirLado("L")}>
          {s.lado === "L" ? "Oír todo otra vez" : "Oír lo que oye el baterista"}
        </button>
      </div>
      <div className="sal-r" data-on={s.lado !== "L"}>
        <b className="letra">R</b>
        <h3>A la consola</h3>
        <p>La banda. Es lo que escucha la iglesia.</p>
        <button type="button" className="oir" aria-pressed={s.lado === "R"} disabled={s.cargando} onClick={() => m.oirLado("R")}>
          {s.lado === "R" ? "Oír todo otra vez" : "Oír lo que oye la iglesia"}
        </button>
      </div>
    </div>
  );
}
