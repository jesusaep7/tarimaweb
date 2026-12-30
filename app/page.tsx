import Header from "@/components/Header";
import Demo from "@/components/Demo";
import Momentos from "@/components/Momentos";
import Equipos from "@/components/Equipos";
import Salidas from "@/components/Salidas";
import Remoto from "@/components/Remoto";
import MiniBarra from "@/components/MiniBarra";
import Downloads from "@/components/Downloads";
import { obtenerDescargas } from "@/lib/descargas";

const FUNCIONES: [string, [string, string][]][] = [
  ["Para tocar", [
    ["Cambio de tono", "Sube o baja con un toque; el click y la guía no cambian"],
    ["Cambio de tempo", "Para ensayar más lento"],
    ["Fundidos", "Pausa suave o una canción que entra mientras la otra baja"],
    ["Segundo plano", "En Android sigue sonando mientras ves los acordes en otra app"],
    ["Volumen parejo", "Ninguna canción entra más duro que la anterior"],
  ]],
  ["Para preparar", [
    ["Carga de una vez", "La carpeta de la canción, un .zip o un .rar"],
    ["Tono y BPM", "Los detecta al cargar la canción"],
    ["Setlists", "Cada domingo guarda su orden y su mezcla"],
    ["Charts en PDF", "Sueltos o unidos en uno solo para el domingo"],
    ["Afinador y metrónomo", "Guitarra, bajo de 4 o 5 cuerdas y compases de 2/4 a 6/8"],
  ]],
  ["Para el equipo", [
    ["Tu propio OneDrive", "Las canciones viven en tu nube, no en la nuestra"],
    ["Todo sincronizado", "Escenario, setlists y mezcla iguales en cada equipo"],
    ["Android y Windows", "La misma cuenta en la tablet, el celular y el computador"],
    ["Español e inglés", "Se cambia en Configuración"],
  ]],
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
        <section className="inicio">
          <div className="wrap inicio-txt">
            <h1>La banda completa, aunque hoy falten músicos.</h1>
            <div className="inicio-lado">
              <p>
                Tarima reproduce los multitracks de tu iglesia en vivo: cada instrumento con su fader, el click
                al oído y todo guardado en el equipo.
              </p>
              <a href="#descargar" className="btn">Descargar Tarima</a>
              <small>Gratis por 7 días, sin tarjeta. Android y Windows.</small>
            </div>
          </div>
          <div className="wrap">
            <Demo />
            <p className="demo-nota">Dale play: suena de verdad. Toca una parte de la canción para repetirla, o ponle mute a una pista y mira cómo se apaga su luz.</p>
          </div>
        </section>

        <section className="sec wrap" id="domingo">
          <h2>El domingo nunca sale como en el ensayo</h2>
          <Momentos />
        </section>

        <section className="sec wrap" id="equipos">
          <div className="sec-cab">
            <h2>La misma Tarima en la tablet y en el celular</h2>
            <p>Capturas de la app tal como se ve en el atril. Toca cualquiera para verla en grande.</p>
          </div>
          <Equipos />
        </section>

        <section className="sec" id="salidas">
          <div className="wrap sec-cab">
            <h2>Un cable, dos mezclas</h2>
            <p>
              Con un divisor en la salida de audífonos, un canal va al in-ear y el otro a la consola. No necesitas
              interfaz. Cada pista sale por L, por R o por los dos.
            </p>
          </div>
          <Salidas />
        </section>

        <section className="sec wrap remoto">
          <div>
            <h2>El master, en tu bolsillo</h2>
            <p>
              La tablet se queda en el atril y tú la manejas desde el celular: play, stop, fundido y el master para
              bajar en la ofrenda. Se conecta con un código que cambia cada 30 segundos, y solo entre equipos de tu
              cuenta.
            </p>
            <p className="tenue">Pruébalo: maneja la misma demo de arriba.</p>
          </div>
          <Remoto />
        </section>

        <section className="sec wrap" id="funciones">
          <h2>Lo demás que trae</h2>
          <div className="funciones">
            {FUNCIONES.map(([g, l]) => (
              <div key={g}>
                <h3>{g}</h3>
                <dl>{l.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
              </div>
            ))}
          </div>
        </section>

        <section className="sec descargar" id="descargar">
          <Downloads inicial={descargas} />
        </section>

        <section className="sec wrap preguntas" id="preguntas">
          <h2>Preguntas</h2>
          <div>
            {FAQ.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="wrap">
          <img src="/img/tarima-palabra.png" alt="Tarima" width={83} height={20} />
          <nav>
            <a href="/terminos">Términos y condiciones</a>
            <a href="mailto:jesusaep7@gmail.com">Contacto</a>
          </nav>
          <small>© {new Date().getFullYear()} Tarima</small>
        </div>
      </footer>
      <MiniBarra />
    </>
  );
}
