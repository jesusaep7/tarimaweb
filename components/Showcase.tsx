// Recorrido visual del producto con mockups de la app (hechos en código).
// Mañana se reemplazan por pantallazos reales de Windows, tablet y celular.

const FADERS = [
  { k: "var(--s1)", h: 74 },
  { k: "var(--s6)", h: 60 },
  { k: "var(--s4)", h: 82 },
  { k: "var(--s3)", h: 54 },
  { k: "var(--s2)", h: 48 },
  { k: "var(--s5)", h: 44 },
  { k: "var(--accent)", h: 68 },
];
const LBL = ["AG", "BASS", "DRMS", "KEYS", "CLK", "GD", "MAST"];
const SEG = [
  ["var(--s1)", 10], ["var(--s2)", 18], ["var(--s3)", 10], ["var(--s4)", 16],
  ["var(--s2)", 14], ["var(--s4)", 16], ["var(--s5)", 16],
] as const;

function Tablet() {
  return (
    <div className="frame tablet" aria-hidden="true">
      <div className="screen">
        <div className="scr-top">
          <span className="dot3" /><span className="dot3" /><span className="dot3" />
          <span className="t">Escenario · Domingo 15</span>
          <span className="r">Way Maker · F</span>
        </div>
        <div className="scr-mix">
          {FADERS.map((f, i) => (
            <div className="scr-ch" key={i}>
              <div className="bar">
                <i style={{ height: `${f.h}%`, ["--k" as string]: f.k }} />
                <u style={{ bottom: `calc(${f.h}% - 1px)` }} />
              </div>
              <span className="l">{LBL[i]}</span>
            </div>
          ))}
        </div>
        <div className="scr-wave">
          {SEG.map(([c, w], i) => (
            <i key={i} style={{ width: `${w}%`, background: c as string, opacity: 0.85 }} />
          ))}
        </div>
        <div className="scr-tr">
          <span className="pl">▶</span>
          <span className="cp">TONO · F</span>
          <span className="cp">154 BPM</span>
          <span className="cp o">PAD · F</span>
        </div>
      </div>
    </div>
  );
}

const SONGS = [
  ["Way Maker", "F", "72"],
  ["Océanos", "D", "68"],
  ["Bondad de Dios", "A", "74"],
  ["Cristo Ya Resucitó", "G", "140"],
  ["Aquí Estoy", "C", "70"],
] as const;

function PhoneSetlist() {
  return (
    <div className="frame phone" aria-hidden="true">
      <div className="screen">
        <span className="notch" />
        <div className="scr-h">Domingo 15 de diciembre</div>
        <div className="scr-sub">5 canciones · mezcla guardada</div>
        {SONGS.map(([n, k, b], i) => (
          <div className={`song${i === 0 ? " on" : ""}`} key={n}>
            <span className="pg">{i === 0 ? "▶" : i + 1}</span>
            <span className="nm">{n}</span>
            <span className="meta">
              <span className="kc">{k}</span>
              <span className="kc">{b}</span>
            </span>
          </div>
        ))}
        <div className="scr-nowbar">
          <span className="pg">▶</span>
          <span className="nm">Way Maker<small>Sonando · F · 154 BPM</small></span>
        </div>
      </div>
    </div>
  );
}

function PhoneRemote() {
  return (
    <div className="frame phone" aria-hidden="true">
      <div className="screen">
        <span className="notch" />
        <div className="rem-h">Tarima Remote Control</div>
        <div className="rem-dev">Conectado a · Tab S10 FE</div>
        <div className="rem-fader">
          <div className="rem-col">
            <div className="track"><i style={{ height: "66%" }} /><u style={{ bottom: "calc(66% - 4px)" }} /></div>
            <span className="cl">MASTER</span>
          </div>
          <div className="rem-col">
            <div className="track"><i style={{ height: "40%", background: "linear-gradient(180deg,var(--s2),transparent)" }} /><u style={{ bottom: "calc(40% - 4px)" }} /></div>
            <span className="cl">CLICK</span>
          </div>
        </div>
        <div className="rem-btns">
          <b>⟲</b>
          <b className="main">▶</b>
          <b>■</b>
          <b className="amber">⤓</b>
        </div>
      </div>
    </div>
  );
}

const BLOCKS = [
  {
    sc: "var(--s4)",
    eyebrow: "El escenario",
    art: <Tablet />,
    h: "El mezclador completo, en la tablet acostada",
    sx: "Cada pista con su fader, su mute y su solo, y el master siempre a la vista. Botones grandes para el dedo, pensados para no fallar en vivo.",
    pts: [
      ["Tono y pad", "que siguen la canción; el click y la guía no cambian."],
      ["Onda con secciones", "para repetir el coro en el ensayo."],
      ["Salida L/R", "a la consola con un cable divisor."],
    ],
  },
  {
    sc: "var(--s3)",
    eyebrow: "El domingo",
    art: <PhoneSetlist />,
    h: "Tu setlist, tal como lo dejaste en el ensayo",
    sx: "Ordena las canciones, guarda la mezcla de cada una y ábrelo el domingo en cualquier equipo. Todo sincronizado con tu cuenta.",
    pts: [
      ["Mezcla por canción", "guardada en cada setlist."],
      ["Sin internet", "las canciones quedan en tu equipo."],
      ["Sigue sonando", "mientras ves los charts en otra app."],
    ],
  },
  {
    sc: "var(--accent)",
    eyebrow: "Desde el celular",
    art: <PhoneRemote />,
    h: "Controla Tarima sin soltar el instrumento",
    sx: "Maneja la tablet del atril desde tu celular: play, stop, el tono y el master para bajar el volumen en la ofrenda. Conexión cifrada con código.",
    pts: [
      ["Master a la mano", "para subir o bajar en vivo."],
      ["Conexión cifrada", "con código, solo tus equipos."],
      ["No se corta", "al pasar a otra app."],
    ],
  },
];

export default function Showcase() {
  return (
    <div className="showcase">
      {BLOCKS.map((b) => (
        <div className="show-block reveal" key={b.eyebrow} style={{ ["--sc" as string]: b.sc }}>
          <div className="show-art">{b.art}</div>
          <div>
            <span className="show-eyebrow"><i />{b.eyebrow}</span>
            <h3>{b.h}</h3>
            <p className="sx">{b.sx}</p>
            <ul className="show-pts">
              {b.pts.map(([t, d]) => (
                <li key={t}><span><b>{t}</b> {d}</span></li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
