import Header from "@/components/Header";
import Console from "@/components/Console";
import Showcase from "@/components/Showcase";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Downloads from "@/components/Downloads";
import RevealInit from "@/components/RevealInit";
import { obtenerDescargas } from "@/lib/descargas";

const PASOS = [
  { c: "var(--s1)", t: "Carga tus multitracks", d: "Elige la carpeta de la canción o un .zip / .rar. Tarima carga todas las pistas de una vez y reconoce el tono y el BPM." },
  { c: "var(--s4)", t: "Súbelos a tu nube", d: "Se guardan en tu propio OneDrive. En los otros equipos los bajas una vez y quedan listos para usar sin internet." },
  { c: "var(--s3)", t: "Arma el setlist y la mezcla", d: "Ordena las canciones, ajusta la mezcla —por ejemplo, sin guitarras— y guarda. Cada setlist recuerda la suya." },
  { c: "var(--s6)", t: "El domingo, todo listo", d: "Abres el setlist en la tablet o el computador, tal como lo dejaste en el ensayo. Play y a tocar." },
];

const FAQ = [
  ["¿Necesito internet en el servicio?", "No. Las canciones quedan en tu equipo. Tarima confirma tu cuenta cuando hay internet y funciona hasta 24 horas sin conexión, así que si se cae la red de la iglesia, sigue sonando."],
  ["¿Cómo saco el audio a la consola?", "Con un cable divisor de la salida de audífonos a dos canales (L y R). Cada pista puede ir a la izquierda, a la derecha o en estéreo: por ejemplo, el click y la guía al in-ear y la banda a la consola."],
  ["¿Qué formatos de pistas acepta?", "WAV, MP3, M4A y FLAC, una pista por archivo. Puedes cargar la carpeta completa de la canción o un archivo .zip o .rar."],
  ["¿Se sincroniza la mezcla entre equipos?", "Sí. El escenario, los setlists y la mezcla de cada canción quedan iguales en todos tus equipos con tu cuenta. Los audios se bajan de tu OneDrive."],
  ["¿Puedo ver los acordes en otra app?", "Sí. En Android, Tarima sigue sonando en segundo plano, con los controles en la notificación, mientras ves los charts en otra app."],
  ["¿Tarima trae canciones?", "No. Tarima reproduce los multitracks que tú tienes. Usa solo contenido que hayas comprado o tengas permiso de usar."],
];

export default async function Home() {
  const descargas = await obtenerDescargas();

  return (
    <>
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-text reveal">
              <span className="status">
                <span className="live" /> Android y Windows
              </span>
              <h1>Multitracks en vivo, hechos para el escenario.</h1>
              <p className="lead">
                Carga las pistas, mézclalas a tu gusto, cambia el tono y arma tu setlist. En el ensayo y
                en vivo, aunque se caiga el internet.
              </p>
              <div className="hero-btns">
                <a href="#descargar" className="btn btn-accent btn-lg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v10m0 0l-4-4m4 4l4-4M4 20h16" />
                  </svg>
                  Descargar gratis
                </a>
                <a href="#funciones" className="btn btn-ghost btn-lg">Ver funciones</a>
              </div>
              <p className="note">Prueba completa de 7 días. Sin tarjeta.</p>
            </div>
            <Console />
          </div>
        </section>

        <div className="spectrum" />

        {/* RECORRIDO DEL PRODUCTO (mockups) */}
        <section className="section">
          <div className="wrap">
            <Showcase />
          </div>
        </section>

        {/* STATS */}
        <section className="section section-sep">
          <Stats />
        </section>

        {/* FUNCIONES */}
        <section className="section section-sep" id="funciones">
          <div className="wrap">
            <div className="head reveal">
              <span className="kicker">Funciones</span>
              <h2>Todo lo que necesita tu equipo de alabanza</h2>
              <p>Pensada para tocar en vivo: botones grandes, todo a la vista y nada que se mueva por accidente.</p>
            </div>
            <div className="reveal">
              <Features />
            </div>
          </div>
        </section>

        {/* CÓMO FUNCIONA */}
        <section className="section section-sep" id="como">
          <div className="wrap">
            <div className="head reveal">
              <span className="kicker">Cómo funciona</span>
              <h2>Del ensayo al domingo, sin sorpresas</h2>
            </div>
            <ol className="steps">
              {PASOS.map((p, i) => (
                <li className="step reveal" key={i} style={{ ["--sc" as string]: p.c }}>
                  <span className="num">{i + 1}</span>
                  <div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PRUEBA */}
        <section className="section section-sep">
          <div className="wrap">
            <div className="trial reveal">
              <div>
                <span className="kicker">Prueba gratis</span>
                <h2>7 días con todo, sin tarjeta</h2>
                <p>Crea tu cuenta con tu correo, confirma el código que te llega y empieza. La misma cuenta sirve en Android y en Windows.</p>
                <ul className="checks">
                  <li>Todas las funciones desde el primer día</li>
                  <li>Tu cuenta protegida con contraseña segura</li>
                  <li>Tus equipos sincronizados sin configurar nada</li>
                </ul>
              </div>
              <div className="trial-cta">
                <a href="#descargar" className="btn btn-accent btn-lg">Empezar la prueba</a>
              </div>
            </div>
          </div>
        </section>

        {/* DESCARGAR */}
        <section className="section section-sep" id="descargar">
          <Downloads inicial={descargas} />
        </section>

        {/* PREGUNTAS */}
        <section className="section section-sep" id="preguntas">
          <div className="wrap">
            <div className="head center reveal">
              <span className="kicker">Preguntas</span>
              <h2>Preguntas frecuentes</h2>
            </div>
            <div className="faq" style={{ margin: "0 auto" }}>
              {FAQ.map(([q, a], i) => (
                <details className="qa reveal" key={i}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <a href="#top" className="brand">
            <img className="sym only-dark" src="/img/tarima-simbolo.png" alt="" width={26} height={26} />
            <img className="sym only-light" src="/img/tarima-simbolo-claro.png" alt="" width={26} height={26} />
            <img className="word" src="/img/tarima-palabra.png" alt="Tarima" height={17} />
          </a>
          <nav>
            <a href="/terminos">Términos y condiciones</a>
            <a href="mailto:jesusaep7@gmail.com">Contacto</a>
          </nav>
          <small>© {new Date().getFullYear()} Tarima</small>
        </div>
      </footer>

      <RevealInit />
    </>
  );
}
