"use client";
type Props = { valor: number; nombre: string; texto?: string; color?: string; clase?: string; onChange: (v: number) => void };

// Deslizador horizontal de la app, de 0 a 1.
export default function Deslizador({ valor, nombre, texto, color, clase = "", onChange }: Props) {
  return (
    <input
      type="range" min={0} max={1} step={0.005} value={valor}
      className={`desl ${clase}`}
      style={{ ["--p" as string]: valor, ...(color ? { ["--c" as string]: color, ["--bolac" as string]: color } : {}) }}
      aria-label={nombre} aria-valuetext={texto}
      onChange={(ev) => onChange(Number(ev.target.value))}
    />
  );
}
