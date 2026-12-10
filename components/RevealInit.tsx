"use client";

import { useEffect } from "react";

// Hace aparecer suavemente los elementos con clase .reveal al entrar en pantalla
// (una sola vez). Si el sistema pide reducir movimiento, se muestran de una.
export default function RevealInit() {
  useEffect(() => {
    const nodos = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodos.forEach((n) => n.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    nodos.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return null;
}
