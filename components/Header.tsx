"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["#funciones", "Funciones"],
  ["#como", "Cómo funciona"],
  ["#descargar", "Descargar"],
  ["#preguntas", "Preguntas"],
];

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [tema, setTema] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const actual = (document.documentElement.getAttribute("data-theme") as "dark" | "light") || "dark";
    setTema(actual);
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cambiarTema = () => {
    const nuevo = tema === "dark" ? "light" : "dark";
    setTema(nuevo);
    document.documentElement.setAttribute("data-theme", nuevo);
    try {
      localStorage.setItem("tarima-tema", nuevo);
    } catch {}
  };

  return (
    <header className={`header${stuck ? " stuck" : ""}`}>
      <div className="wrap header-in">
        <a href="#top" className="brand" aria-label="Tarima, inicio">
          <img className="sym only-dark" src="/img/tarima-simbolo.png" alt="" width={30} height={30} />
          <img className="sym only-light" src="/img/tarima-simbolo-claro.png" alt="" width={30} height={30} />
          <img className="word" src="/img/tarima-palabra.png" alt="Tarima" height={19} />
        </a>

        <nav className="nav">
          {LINKS.map(([href, txt]) => (
            <a key={href} href={href}>
              {txt}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <a href="#descargar" className="btn btn-accent btn-sm">
            Descargar
          </a>
          <button
            className="icon-btn theme-btn"
            type="button"
            onClick={cambiarTema}
            aria-label="Cambiar tema claro u oscuro"
          >
            <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
            </svg>
            <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2M12 19.5v2M4.6 4.6L6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
            </svg>
          </button>
          <button
            className="icon-btn menu-btn"
            type="button"
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav className={`mobile-nav${open ? " open" : ""}`} onClick={() => setOpen(false)}>
        {LINKS.map(([href, txt]) => (
          <a key={href} href={href}>
            {txt}
          </a>
        ))}
      </nav>
    </header>
  );
}
