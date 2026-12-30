import type { Modo } from "./motor";

// Canciones del escenario de la demo: nombre, autor, tono y BPM.
export const CANCIONES: [string, string, string, number][] = [
  ["Canción de la demo", "7 pistas", "D", 84],
  ["Segunda de entrada", "12 pistas", "D", 128],
  ["Adoración", "9 pistas", "G", 68],
  ["Ofrenda", "6 pistas", "C", 72],
];
// Color, nombre del botón en la app y qué hace.
export const MODO: Record<Modo, [string, string, string]> = {
  stop: ["#a3a9b7", "Stop", "se detiene al terminar"],
  repeat: ["#ffb020", "Repeat", "vuelve a empezar"],
  join: ["#b18cff", "Join 4 s", "la siguiente arranca encima, antes del final"],
  cross: ["#2dd4bf", "Fade 4 s", "baja mientras la siguiente sube"],
  next: ["#3dc7f5", "Continue", "sigue con la próxima"],
  skip: ["#ff5a5f", "Skip", "se omite, no suena"],
};
export const min = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
