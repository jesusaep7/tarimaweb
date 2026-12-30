"use client";
import { useEffect, useState } from "react";
import { Barras, Senal, Wifi } from "./Iconos";

// Barra de estado de Android, con la hora real de quien visita la página.
export default function Estado({ tablet }: { tablet?: boolean }) {
  const [d, setD] = useState<Date | null>(null);
  useEffect(() => {
    setD(new Date());
    const t = setInterval(() => setD(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const dia = d && `${d.toLocaleDateString("es", { weekday: "short" }).replace(".", "")}, ${d.getDate()} de ${d.toLocaleDateString("es", { month: "short" }).replace(".", "")}`;
  return (
    <div className="estado" aria-hidden="true">
      <span>{d ? `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}` : ""}</span>
      {tablet && <span className="fecha">{dia}</span>}
      <Barras />
      <span className="der" />
      <Wifi />{!tablet && <Senal />}
      <span className="pila">{tablet ? 90 : 71}</span>
    </div>
  );
}
