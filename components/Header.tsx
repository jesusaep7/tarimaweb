"use client";
import { useState } from "react";

const LINKS = [
  ["#domingo", "En el culto"],
  ["#equipos", "La app"],
  ["#salidas", "Sonido"],
  ["#funciones", "Funciones"],
  ["#preguntas", "Preguntas"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="cab">
      <div className="wrap cab-in">
        <a href="#top" className="marca" aria-label="Tarima, inicio">
          <img src="/img/tarima-simbolo.png" alt="" width={34} height={34} />
          <img src="/img/tarima-palabra.png" alt="Tarima" width={83} height={20} />
        </a>
        <nav className={open ? "abierto" : ""} id="menu" onClick={() => setOpen(false)}>
          {LINKS.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
        </nav>
        <a href="#descargar" className="btn btn-chico">Descargar</a>
        <button type="button" className="hamb" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>
    </header>
  );
}
