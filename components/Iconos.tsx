const I = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
);
const L = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
export const Play = () => <I d="M8 5.2v13.6a1 1 0 001.5.86l11-6.8a1 1 0 000-1.72l-11-6.8A1 1 0 008 5.2z" />;
export const Pausa = () => <I d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />;
export const Stop = () => <I d="M6.5 6.5h11v11h-11z" />;
export const Baja = () => <L d="M3 7l6 6 4-4 8 8M21 11v6h-6" />;
const Diez = ({ girar }: { girar?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path transform={girar ? "matrix(-1 0 0 1 24 0)" : undefined} d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    <text x="12" y="15.6" textAnchor="middle" fontSize="7" fontWeight="800">10</text>
  </svg>
);
export const Atras = () => <Diez />;
export const Adelante = () => <Diez girar />;
export const Menu = () => <I d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />;
export const Anterior = () => <I d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />;
export const Siguiente = () => <I d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />;
export const Menos = () => <L d="M5 12h14" />;
export const Mas = () => <L d="M5 12h14M12 5v14" />;
export const Doc = () => <I d="M8 16h8v2H8zm0-4h8v2H8zm6-10H6c-1.1 0-2 .9-2 2v16c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z" />;
export const Agenda = () => <L d="M4 5h16v15H4zM4 7h16M8 3v3M16 3v3M8 12h8M8 16h5" />;
export const Guardar = () => <I d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm2 16H5V5h11.17L19 7.83V19zm-7-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zM6 6h9v4H6z" />;
export const Biblioteca = () => <I d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 5h-3v5.5c0 1.38-1.12 2.5-2.5 2.5S10 13.88 10 12.5s1.12-2.5 2.5-2.5c.57 0 1.08.19 1.5.51V5h4v2zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6z" />;
export const Lista = () => <I d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z" />;
export const Volumen = () => <I d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />;
export const Wifi = () => <I d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />;
export const Senal = () => <I d="M3 16h3v4H3zM8 12h3v8H8zM13 8h3v12h-3zM18 4h3v16h-3z" />;
export const Barras = () => <I d="M4 12h2.5v8H4zM9 5h2.5v15H9zM14 9h2.5v11H14zM19 14h2.5v6H19z" />;
export const Ajustes = () => <I d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z" />;
export const Volver = () => <I d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />;
export const Lapiz = () => <L d="M4 20l1-4L16 5l3 3L8 19z" />;
export const Abajo = () => <L d="M7 10l5 5 5-5" />;
export const Engranaje = () => <L d="M12 9a3 3 0 100 6 3 3 0 000-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2" />;
export const Control = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M8.5 9h7a1 1 0 011 1v12a1 1 0 01-1 1h-7a1 1 0 01-1-1V10a1 1 0 011-1zm3.5 2.2a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" /><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M8 6.3a5.6 5.6 0 018 0M5.3 3.6a9.4 9.4 0 0113.4 0" /></svg>
);
export const Puntos = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {[4, 8, 12, 16, 20].flatMap((x) => [4, 8, 12, 16, 20].map((y) => {
      const d = Math.hypot(x - 12, y - 12);
      return d > 10 ? null : <circle key={`${x}-${y}`} cx={x} cy={y} r={d < 5 ? 1.6 : 0.9} />;
    }))}
  </svg>
);
// Qué pasa al terminar cada canción
export const Fin = {
  stop: <Stop />,
  repeat: <L d="M17 3l3 3-3 3M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 01-3 3H4" />,
  join: <I d="M17 20.41L18.41 19 15 15.59 13.59 17 17 20.41zM7.5 8H11v5.59L5.59 19 7 20.41l6-6V8h3.5L12 3.5 7.5 8z" />,
  cross: <L d="M4 8h15l-3-3M20 16H5l3 3" />,
  next: <I d="M5 5.5v13l10-6.5zM16.5 5.5H19v13h-2.5z" />,
  skip: <L d="M12 3a9 9 0 100 18 9 9 0 000-18zM8 12h8" />,
};
