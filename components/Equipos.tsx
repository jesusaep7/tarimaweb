// Capturas reales de Tarima, dentro de un Galaxy Tab S10 FE y un Galaxy S24 Ultra.
const EQUIPOS = [
  { img: "tablet", clase: "tab", w: 2304, h: 1440, m: 1280, tam: "(max-width: 860px) 92vw, 980px",
    alt: "Tarima en una Galaxy Tab S10 FE: partes de la canción, mezclador, repertorio y pad de ambiente",
    t: "El escenario completo", d: "Partes, mezcla, repertorio y pad en la misma pantalla. Galaxy Tab S10 FE." },
  { img: "remoto", clase: "tel", w: 1189, h: 2576, m: 600, tam: "290px",
    alt: "Tarima Remote Control en un Galaxy S24 Ultra, conectado a la tablet",
    t: "El control remoto", d: "Maneja la tablet desde el celular. Galaxy S24 Ultra." },
  { img: "celular-vertical", clase: "tel", w: 1189, h: 2576, m: 600, tam: "290px",
    alt: "Tarima en vertical en un Galaxy S24 Ultra: mezclador a la izquierda, repertorio y pad a la derecha",
    t: "En vertical", d: "Mezcla a un lado, repertorio al otro." },
  { img: "celular-horizontal", clase: "tel acostado", w: 2576, h: 1189, m: 1280, tam: "(max-width: 860px) 92vw, 1070px",
    alt: "Tarima en horizontal en un Galaxy S24 Ultra, con todas las pistas en una sola fila",
    t: "En horizontal", d: "Lo mismo de la tablet, en el celular." },
];

export default function Equipos() {
  return (
    <div className="equipos">
      {EQUIPOS.map((e) => (
        <figure key={e.img} className={e.clase.includes("acostado") || e.clase === "tab" ? "eq-ancho" : "eq-alto"}>
          <a href={`/img/capturas/${e.img}.webp`} target="_blank" rel="noopener" className={`eq ${e.clase}`} aria-label={`Ver en grande: ${e.t}`}>
            <span className="eq-pant">
              <img
                src={`/img/capturas/${e.img}-m.webp`}
                srcSet={`/img/capturas/${e.img}-m.webp ${e.m}w, /img/capturas/${e.img}.webp ${e.w}w`}
                sizes={e.tam} width={e.w} height={e.h} alt={e.alt} loading="lazy" decoding="async"
              />
            </span>
          </a>
          <figcaption><b>{e.t}</b>{e.d}</figcaption>
        </figure>
      ))}
    </div>
  );
}
