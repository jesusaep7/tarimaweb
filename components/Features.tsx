"use client";

import { useState } from "react";

type Feat = { icon: keyof typeof ICONS; t: string; d: string };

const GRUPOS: { id: string; lbl: string; feats: Feat[] }[] = [
  {
    id: "vivo",
    lbl: "En vivo",
    feats: [
      { icon: "sliders", t: "Mezclador por pista", d: "Faders, mute, solo y salida por canal, con botones grandes para el dedo. El master del tamaño de un canal." },
      { icon: "music", t: "Tono y pad de ambiente", d: "Sube o baja el tono con un toque; el click y la guía no cambian. El pad sigue la tonalidad de la canción." },
      { icon: "wave", t: "Onda con secciones", d: "Intro, verso, coro… marcados en la onda. Toca una parte y queda en bucle para repetirla en el ensayo." },
      { icon: "fade", t: "Fundidos y uniones", d: "Pausa y stop con fundido, y une una canción con la siguiente cruzando el volumen, sin cortes bruscos." },
      { icon: "layers", t: "Suena en segundo plano", d: "En Android sigue sonando mientras ves los charts en otra app, con los controles en la notificación." },
      { icon: "split", t: "Salida L/R a la consola", d: "Con un cable divisor mandas el click y la guía al in-ear y la banda a la consola. Cada pista a L, R o estéreo." },
    ],
  },
  {
    id: "ensayo",
    lbl: "Ensayo",
    feats: [
      { icon: "upload", t: "Carga tus multitracks", d: "Elige la carpeta de la canción o un .zip / .rar y Tarima carga todas las pistas de una vez." },
      { icon: "target", t: "Detecta tono y BPM", d: "Al cargar la canción, Tarima reconoce la tonalidad y el tempo para dejarte todo listo." },
      { icon: "list", t: "Setlists con su mezcla", d: "Ordena las canciones del domingo, ajusta la mezcla (por ejemplo sin guitarras) y guarda. Cada setlist recuerda la suya." },
      { icon: "balance", t: "Nivela el volumen", d: "Iguala el volumen de todas las canciones para que ninguna entre más duro o más bajo que otra." },
      { icon: "tuner", t: "Afinador de guitarra y bajo", d: "4 o 5 cuerdas, afinación estándar, Drop D o medio tono abajo, con sonido de cuerda pulsada." },
      { icon: "doc", t: "Charts del domingo", d: "Guarda los PDF, arma el chart unificado del servicio y ábrelo en ventana aparte, ligado al setlist." },
    ],
  },
  {
    id: "equipos",
    lbl: "Tus equipos",
    feats: [
      { icon: "cloud", t: "Tu propia nube", d: "Las canciones se guardan en tu OneDrive, en su propia carpeta. Privado: Tarima no toca el resto de tu nube." },
      { icon: "download", t: "Listas sin internet", d: "Bájalas una vez en cada equipo y quedan guardadas para usarlas en el escenario aunque se caiga la red." },
      { icon: "sync", t: "Sincronización en vivo", d: "Escenario, setlists y mezcla iguales en Windows, celular y tablet. Los cambios pasan solos entre equipos." },
      { icon: "remote", t: "Control remoto", d: "Maneja Tarima desde el celular mientras la tablet toca en el atril. Conexión cifrada con código." },
      { icon: "shield", t: "Tu cuenta protegida", d: "Entras con tu cuenta Tarima y funciona hasta 24 horas sin internet. La misma cuenta sirve en todos tus equipos." },
      { icon: "devices", t: "Android y Windows", d: "Celulares y tablets con Android 7 o más, y computadores con Windows 10 u 11. iOS en camino." },
    ],
  },
];

const COLORES = ["var(--s1)", "var(--s2)", "var(--s3)", "var(--s4)", "var(--s5)", "var(--s6)"];

export default function Features() {
  const [tab, setTab] = useState(0);
  const grupo = GRUPOS[tab];

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Funciones">
        {GRUPOS.map((g, i) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={tab === i}
            className={`tab${tab === i ? " active" : ""}`}
            onClick={() => setTab(i)}
          >
            {g.lbl}
          </button>
        ))}
      </div>

      <div className="feat-list">
        {grupo.feats.map((f, i) => (
          <article className="feat" key={f.t} style={{ ["--fc" as string]: COLORES[i % COLORES.length] }}>
            <div className="fi">{ICONS[f.icon]}</div>
            <div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const ICONS = {
  sliders: (<svg viewBox="0 0 24 24" {...s}><path d="M5 21v-7M5 10V3M12 21v-9M12 8V3M19 21v-5M19 12V3M2 14h6M9 8h6M16 16h6" /></svg>),
  music: (<svg viewBox="0 0 24 24" {...s}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>),
  wave: (<svg viewBox="0 0 24 24" {...s}><path d="M3 12h2l2-6 3 14 3-10 2 5 2-3h4" /></svg>),
  fade: (<svg viewBox="0 0 24 24" {...s}><path d="M4 12h7M20 12h-3M12 4l4 8-4 8" /><path d="M8 8v8" opacity=".5" /></svg>),
  layers: (<svg viewBox="0 0 24 24" {...s}><path d="M12 2l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 17l9 5 9-5" /></svg>),
  split: (<svg viewBox="0 0 24 24" {...s}><path d="M6 3v6a3 3 0 003 3h6M6 21v-6M18 9l3-3-3-3M15 9h6" /></svg>),
  upload: (<svg viewBox="0 0 24 24" {...s}><path d="M12 16V4m0 0L8 8m4-4l4 4M4 20h16" /></svg>),
  target: (<svg viewBox="0 0 24 24" {...s}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></svg>),
  list: (<svg viewBox="0 0 24 24" {...s}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>),
  balance: (<svg viewBox="0 0 24 24" {...s}><path d="M12 3v18M5 8h14M7 8l-3 6a3 3 0 006 0zM17 8l-3 6a3 3 0 006 0z" /></svg>),
  tuner: (<svg viewBox="0 0 24 24" {...s}><path d="M9 3v8a3 3 0 006 0V3M12 14v7M9 21h6" /></svg>),
  doc: (<svg viewBox="0 0 24 24" {...s}><path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" /></svg>),
  cloud: (<svg viewBox="0 0 24 24" {...s}><path d="M7 18a4 4 0 01-.5-7.97A6 6 0 0118 9a3.5 3.5 0 01-.5 9z" /></svg>),
  download: (<svg viewBox="0 0 24 24" {...s}><path d="M12 4v10m0 0l-4-4m4 4l4-4M4 20h16" /></svg>),
  sync: (<svg viewBox="0 0 24 24" {...s}><path d="M4 11a8 8 0 0114-5l2 2M20 13a8 8 0 01-14 5l-2-2M18 3v5h-5M6 21v-5h5" /></svg>),
  remote: (<svg viewBox="0 0 24 24" {...s}><rect x="8" y="2" width="8" height="20" rx="3" /><path d="M12 6h.01" /><circle cx="12" cy="12" r="2" /></svg>),
  shield: (<svg viewBox="0 0 24 24" {...s}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" /></svg>),
  devices: (<svg viewBox="0 0 24 24" {...s}><rect x="2" y="4" width="14" height="10" rx="1.5" /><rect x="17" y="8" width="5" height="12" rx="1.5" /><path d="M6 18h6" /></svg>),
};
