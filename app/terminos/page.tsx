import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y condiciones · Tarima",
  description: "Términos y condiciones de uso de Tarima.",
};

const SECCIONES: { h: string; p: string[] }[] = [
  {
    h: "1. Quiénes somos y qué es Tarima",
    p: [
      "1.1. Tarima es un programa para Windows y Android que permite cargar, organizar, mezclar y reproducir pistas de audio separadas (multitracks) de canciones, pensado para músicos y equipos de alabanza en ensayos y presentaciones en vivo.",
      "1.2. Tarima es desarrollado y distribuido por Jesus Espinoza (en adelante, «nosotros» o «el Desarrollador»).",
      "1.3. En estos Términos, «Usuario» o «usted» es toda persona que instale, abra o use Tarima, y «Contenido» es cualquier archivo de audio, multitrack, pista, canción, letra, partitura, imagen o dato que el Usuario cargue, importe, descargue, suba a la nube o reproduzca con Tarima.",
    ],
  },
  {
    h: "2. Licencia de uso",
    p: [
      "2.1. El Desarrollador le concede una licencia personal, limitada, no exclusiva, intransferible y revocable para instalar y usar Tarima de acuerdo con estos Términos.",
      "2.2. Tarima no se vende: se licencia. El programa, su código, su diseño, su nombre y sus logos son propiedad del Desarrollador y están protegidos por las normas de derechos de autor y propiedad industrial.",
      "2.3. Usted NO puede: a) copiar, vender, alquilar, sublicenciar ni distribuir Tarima sin autorización escrita del Desarrollador; b) descompilar, desensamblar, aplicar ingeniería inversa o intentar obtener el código fuente, salvo en lo que la ley aplicable lo permita expresamente; c) quitar, ocultar o cambiar avisos de propiedad, marcas o logos; d) usar Tarima para cualquier fin ilegal o contrario a estos Términos.",
    ],
  },
  {
    h: "3. El contenido es responsabilidad exclusiva del usuario",
    p: [
      "3.1. Tarima es solo una herramienta de reproducción y organización. Tarima NO incluye, NO vende, NO aloja, NO comparte y NO distribuye multitracks ni canciones. Todo el Contenido que se use en Tarima lo aporta el propio Usuario.",
      "3.2. Las canciones y sus multitracks están protegidos por derechos de autor y derechos conexos (de compositores, autores, intérpretes, productores y editoras), conforme a la Ley 23 de 1982, la Decisión Andina 351 de 1993 y demás normas aplicables en Colombia y en otros países.",
      "3.3. El Usuario declara y garantiza que: a) solo cargará, importará, subirá a la nube y reproducirá Contenido que haya adquirido de forma legal, que sea de su propia autoría, o sobre el cual tenga licencia o autorización del titular de los derechos; b) respetará los términos de la licencia con la que adquirió cada multitrack; c) cuenta con las licencias o autorizaciones necesarias cuando haga presentaciones públicas, transmisiones o grabaciones del Contenido.",
      "3.4. Está PROHIBIDO usar Tarima para: a) usar, cargar o reproducir multitracks descargados de sitios piratas, redes de intercambio, grupos o enlaces no autorizados, o copias obtenidas sin pagar la licencia correspondiente; b) compartir, vender, revender, regalar, enviar o publicar multitracks o pistas de terceros sin autorización; c) quitar o evadir protecciones técnicas, marcas de agua o sistemas de control de licencias del Contenido; d) cualquier otra infracción de derechos de autor, derechos conexos o derechos de terceros.",
      "3.5. El Desarrollador no revisa, no controla, no conoce y no tiene acceso al Contenido que el Usuario usa en Tarima. Por eso, el Usuario es el ÚNICO responsable, civil, penal y administrativamente, por el origen, la legalidad y el uso de su Contenido, y por cualquier daño o infracción que cause con él.",
    ],
  },
  {
    h: "4. La nube del usuario",
    p: [
      "4.1. La función de nube de Tarima guarda las canciones en la cuenta de almacenamiento propia del Usuario (por ejemplo, su cuenta de Microsoft OneDrive), dentro de la carpeta de la aplicación. El Desarrollador no guarda copias del Contenido en servidores propios.",
      "4.2. El uso de ese servicio de almacenamiento se rige además por los términos del proveedor (Microsoft u otro). El Usuario es responsable de su cuenta, de su contraseña, del espacio disponible y de con quién comparte su Contenido.",
      "4.3. Usar la nube no cambia en nada la sección 3: subir o descargar Contenido sin derechos sigue estando prohibido y sigue siendo responsabilidad exclusiva del Usuario.",
    ],
  },
  {
    h: "5. Exención de responsabilidad por mal uso",
    p: [
      "5.1. El Desarrollador no se hace responsable, en ningún caso, por el uso indebido, ilegal o no autorizado que el Usuario o terceros hagan de Tarima, ni por el Contenido que el Usuario use con ella, ni por reclamaciones de titulares de derechos de autor derivadas de ese Contenido.",
      "5.2. El Usuario se obliga a mantener indemne al Desarrollador, es decir, a responder y pagar por su cuenta cualquier reclamo, demanda, multa, sanción, daño, gasto o costo (incluidos honorarios de abogados) que se presente contra el Desarrollador por causa del Contenido del Usuario, de su mal uso de Tarima o de su incumplimiento de estos Términos.",
      "5.3. Si el Desarrollador recibe un aviso de un titular de derechos o de una autoridad sobre un uso ilícito de Tarima, podrá colaborar con la autoridad competente en lo que la ley exija y terminar la licencia del Usuario involucrado.",
    ],
  },
  {
    h: "6. Tarima se entrega «como está»",
    p: [
      "6.1. Tarima se ofrece «tal como está» y «según disponibilidad». Hacemos nuestro mejor esfuerzo para que funcione bien, pero no garantizamos que esté libre de errores, que funcione sin interrupciones ni que sea compatible con todos los equipos, tarjetas de sonido, cables o consolas.",
      "6.2. El Usuario es responsable de probar Tarima, su equipo y sus conexiones antes de cualquier presentación en vivo, y de guardar copias de respaldo de su Contenido.",
      "6.3. En la máxima medida que permita la ley, el Desarrollador no será responsable por daños indirectos, lucro cesante, pérdida de datos o archivos, fallas durante presentaciones o eventos, daños a equipos de sonido, ni por perjuicios derivados del uso o la imposibilidad de usar Tarima.",
      "6.4. Si una ley aplicable no permite alguna de estas limitaciones, la responsabilidad del Desarrollador se limitará a lo mínimo que esa ley permita y, cuando Tarima se haya pagado, nunca superará el valor que el Usuario pagó por ella en los últimos doce (12) meses. Nada de lo aquí dicho limita los derechos que el Estatuto del Consumidor (Ley 1480 de 2011) le reconozca al Usuario y que no puedan renunciarse.",
    ],
  },
  {
    h: "7. Datos personales",
    p: [
      "7.1. Tarima guarda las canciones en el equipo del Usuario y, si él lo decide, en su propia nube. Para conectar la nube, el inicio de sesión se hace directamente en la página del proveedor (por ejemplo, Microsoft); el Desarrollador no conoce ni guarda la contraseña de esa nube.",
      "7.2. Para usar Tarima se necesita una cuenta. Al crearla, el Usuario entrega su nombre, apellido y correo electrónico, que se guardan en los servidores del servicio de cuentas de Tarima junto con la fecha en que aceptó estos Términos, la fecha de su periodo de prueba y el estado de su acceso. La contraseña se guarda cifrada y el Desarrollador no puede verla.",
      "7.3. Para que Tarima quede igual en todos los equipos del Usuario, también se guardan en esos servidores el escenario, los setlists y los ajustes de cada canción (nombre, tono, tempo, mezcla y partes). Los archivos de audio no se guardan en esos servidores.",
      "7.4. Estos datos se usan solo para dar acceso a Tarima, sincronizar los equipos del Usuario y darle soporte; no se venden ni se comparten con terceros para publicidad. Se tratan conforme a la Ley 1581 de 2012. El Usuario puede pedir conocer, corregir o borrar sus datos y su cuenta escribiendo al correo de la sección 9.3.",
    ],
  },
  {
    h: "8. Actualizaciones, cambios y terminación",
    p: [
      "8.1. El Desarrollador puede actualizar, cambiar o dejar de ofrecer Tarima o algunas de sus funciones, y puede ofrecer versiones gratuitas y pagas con distintos límites.",
      "8.2. Estos Términos pueden cambiar. La versión vigente estará disponible con el programa. Si sigue usando Tarima después de un cambio, se entiende que acepta la nueva versión.",
      "8.3. Si el Usuario incumple estos Términos, en especial la sección 3, la licencia termina automáticamente y deberá dejar de usar Tarima y desinstalarla. Las secciones 3, 5, 6 y 9 siguen vigentes aun después de terminada la licencia.",
    ],
  },
  {
    h: "9. Ley aplicable y contacto",
    p: [
      "9.1. Estos Términos se rigen por las leyes de la República de Colombia. Cualquier diferencia se intentará resolver primero de forma directa y amistosa; si no es posible, se someterá a los jueces competentes de Bogotá D.C., Colombia, sin perjuicio de los derechos que la ley le dé al Usuario como consumidor.",
      "9.2. Si alguna parte de estos Términos resulta inválida, el resto sigue vigente.",
      "9.3. Para preguntas, avisos sobre derechos de autor o soporte, escriba a: jesusaep7@gmail.com",
    ],
  },
];

export default function Terminos() {
  return (
    <main className="wrap">
      <div className="doc">
        <a href="/" className="back">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Volver a Tarima
        </a>
        <h1>Términos y condiciones de uso de Tarima</h1>
        <p className="updated">Versión 1.1 · Última actualización: 6 de noviembre de 2026</p>
        <p>
          Lea con atención estos Términos y Condiciones antes de instalar o usar Tarima. Al marcar «Acepto el
          acuerdo» durante la instalación, al aceptarlos al crear su cuenta de Tarima, o al instalar, abrir o usar
          Tarima de cualquier forma, usted declara que los leyó, los entendió y los acepta en su totalidad. Si no
          está de acuerdo, no instale ni use Tarima.
        </p>

        {SECCIONES.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}
          </section>
        ))}

        <p style={{ marginTop: 32, fontWeight: 600, color: "var(--ink)" }}>
          AL HACER CLIC EN «ACEPTO EL ACUERDO» O AL ACEPTARLOS AL CREAR SU CUENTA, USTED CONFIRMA QUE ES MAYOR DE
          EDAD O CUENTA CON AUTORIZACIÓN DE SU REPRESENTANTE LEGAL, QUE LEYÓ ESTOS TÉRMINOS Y QUE SE COMPROMETE A
          USAR TARIMA SOLO CON CONTENIDO LEGAL.
        </p>
        <p className="updated" style={{ marginTop: 28 }}>© {new Date().getFullYear()} Tarima. Todos los derechos reservados.</p>
      </div>
    </main>
  );
}
