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
export const Atras = () => <L d="M11 7L6 12l5 5M18 7l-5 5 5 5" />;
export const Adelante = () => <L d="M13 7l5 5-5 5M6 7l5 5-5 5" />;
// Qué pasa al terminar cada canción
export const Fin = {
  stop: <Stop />,
  repeat: <L d="M17 3l3 3-3 3M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 01-3 3H4" />,
  join: <L d="M12 21v-8M5 4l7 9 7-9" />,
  cross: <L d="M4 8h15l-3-3M20 16H5l3 3" />,
  next: <I d="M5 5.5v13l10-6.5zM16.5 5.5H19v13h-2.5z" />,
  skip: <L d="M12 3a9 9 0 100 18 9 9 0 000-18zM8 12h8" />,
};
