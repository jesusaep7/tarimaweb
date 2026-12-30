// Motor de audio de la demo: mezcla las pistas en el navegador (Web Audio).
// Sigue las reglas de la app: click y guía salen por L, y ni el master ni el
// fundido bajan el click.
import { DURACION, PARTES } from "./demo-song";

export type Salida = "ST" | "L" | "R";
export type Pista = { id: string; nombre: string; color: string; vol: number; mute: boolean; solo: boolean; salida: Salida };
export type Modo = "stop" | "repeat" | "join" | "cross" | "next" | "skip";
export type Estado = {
  modos: Modo[]; // qué pasa al terminar cada canción del escenario
  padVol: number;
  cargando: boolean;
  error: boolean;
  sonando: boolean;
  bajando: boolean;
  parte: number | null; // parte que se repite
  master: number;
  lado: "L" | "R" | null; // oír solo lo que sale por ese lado
  pad: boolean;
  tono: number;
  pistas: Pista[];
};

const p = (id: string, nombre: string, color: string, vol = 0.8, salida: Salida = "ST"): Pista => ({
  id, nombre, color, vol, salida, mute: false, solo: false,
});

export const inicial: Estado = {
  modos: ["cross", "next", "join", "stop"], padVol: 0.75,
  cargando: false, error: false, sonando: false, bajando: false, parte: null, master: 0.8, lado: null, pad: false, tono: 2,
  pistas: [
    p("bateria", "Batería", "#ff5a5f"),
    p("bajo", "Bajo", "#ff8a3d"),
    p("teclas", "Teclas", "#6c8cff"),
    p("guitarra", "Guitarra", "#2bd47d"),
    p("cuerdas", "Cuerdas", "#b18cff"),
    p("click", "Click", "#9aa0ae", 0.55, "L"),
    p("guia", "Guía", "#3dc7f5", 0.65, "L"),
  ],
};

export const TONOS = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"];
const FUNDIDO = 4; // segundos

let e: Estado = inicial;
const oyentes = new Set<() => void>();
export const leer = () => e;
export const leerInicial = () => inicial;
export const suscribir = (f: () => void) => (oyentes.add(f), () => void oyentes.delete(f));
function poner(c: Partial<Estado>) {
  e = { ...e, ...c };
  mezclar();
  oyentes.forEach((f) => f());
}

type Canal = { vol: GainNode; pan: StereoPannerNode; med: AnalyserNode };
let ctx: AudioContext | null = null;
let canales: Record<string, Canal> = {};
let audios: Record<string, AudioBuffer> | null = null;
let fuentes: AudioBufferSourceNode[] = [];
let master: GainNode, fundido: GainNode, padVol: GainNode, medMaster: AnalyserNode;
let padNodos: { osc: OscillatorNode[]; g: GainNode } | null = null;
let desde = 0; // reloj del audio cuando arrancó
let punto = 0; // segundo de la canción donde arrancó
let finFundido: ReturnType<typeof setTimeout> | undefined;

export const curva = (v: number) => (v <= 0 ? 0 : Math.pow(v / 0.8, 2)); // 0.8 = 0 dB
export const enDb = (v: number) => {
  if (v <= 0.01) return "-∞";
  const d = 20 * Math.log10(curva(v));
  return Math.abs(d) < 0.05 ? "+0.0" : (d > 0 ? "+" : "-") + Math.abs(d).toFixed(1);
};

const limite = (parte: number) => [PARTES[parte][1], PARTES[parte + 1]?.[1] ?? DURACION] as const;

function armar() {
  if (ctx) return ctx;
  const c = (ctx = new AudioContext());
  const lim = c.createDynamicsCompressor();
  lim.threshold.value = -6; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.15;
  lim.connect(c.destination);
  medMaster = c.createAnalyser(); medMaster.fftSize = 1024;
  master = c.createGain(); fundido = c.createGain(); padVol = c.createGain();
  padVol.gain.value = 0;
  fundido.connect(master); padVol.connect(master); master.connect(lim); master.connect(medMaster);
  for (const t of e.pistas) {
    const vol = c.createGain(), pan = c.createStereoPanner(), med = c.createAnalyser();
    med.fftSize = 1024;
    vol.connect(med); vol.connect(pan); pan.connect(t.id === "click" ? lim : fundido);
    canales[t.id] = { vol, pan, med };
  }
  mezclar();
  return c;
}

/** Nivel con el que debe sonar cada pista, contando mute, solo y lado. */
export function nivel(s: Estado, t: Pista) {
  const haySolo = s.pistas.some((x) => x.solo);
  if (t.mute || (haySolo && !t.solo)) return 0;
  if (s.lado) {
    const oido = t.id === "click" || t.id === "guia";
    if ((s.lado === "L") !== oido) return 0;
  }
  return t.vol;
}

function mezclar() {
  if (!ctx) return;
  const t = ctx.currentTime;
  for (const x of e.pistas) {
    const k = canales[x.id];
    k.vol.gain.setTargetAtTime(curva(nivel(e, x)), t, 0.02);
    k.pan.pan.setTargetAtTime(x.salida === "L" ? -1 : x.salida === "R" ? 1 : 0, t, 0.02);
  }
  master.gain.setTargetAtTime(curva(e.master), t, 0.02);
  padVol.gain.setTargetAtTime(e.pad && e.lado !== "L" ? 0.16 * (e.padVol / 0.75) : 0, t, 0.5);
}

async function cargar() {
  if (audios) return true;
  poner({ cargando: true, error: false });
  try {
    const c = armar();
    const l = await Promise.all(
      e.pistas.map(async (x) => {
        const r = await fetch(`/demo/${x.id}.mp3`);
        if (!r.ok) throw new Error(String(r.status));
        return [x.id, await c.decodeAudioData(await r.arrayBuffer())] as const;
      })
    );
    audios = Object.fromEntries(l);
    poner({ cargando: false });
    return true;
  } catch {
    poner({ cargando: false, error: true });
    return false;
  }
}

export function posicion() {
  if (!ctx || !e.sonando) return punto;
  let s = punto + Math.max(0, ctx.currentTime - desde);
  if (e.parte !== null) {
    const [a, b] = limite(e.parte);
    if (s > a) s = a + ((s - a) % (b - a));
  }
  return Math.min(s, DURACION);
}

function callar() {
  fuentes.forEach((f) => { f.onended = null; try { f.stop(); } catch {} f.disconnect(); });
  fuentes = [];
}

function arrancar(seg: number) {
  if (!ctx || !audios) return;
  callar();
  const t = ctx.currentTime + 0.03;
  for (const x of e.pistas) {
    const f = ctx.createBufferSource();
    f.buffer = audios[x.id];
    if (e.parte !== null) {
      const [a, b] = limite(e.parte);
      f.loop = true; f.loopStart = a; f.loopEnd = b;
    }
    f.connect(canales[x.id].vol);
    f.start(t, seg);
    fuentes.push(f);
  }
  fuentes[0].onended = () => { punto = 0; callar(); poner({ sonando: false, bajando: false }); };
  desde = t; punto = seg;
}

function soltarFundido() {
  clearTimeout(finFundido);
  if (!ctx) return;
  fundido.gain.cancelScheduledValues(ctx.currentTime);
  fundido.gain.setTargetAtTime(1, ctx.currentTime, 0.02);
}

export async function play(seg?: number) {
  const c = armar();
  void c.resume(); // dentro del toque: así lo permite el navegador
  if (!(await cargar())) return;
  soltarFundido();
  const s = seg ?? (punto >= DURACION - 0.05 ? 0 : punto);
  arrancar(s);
  poner({ sonando: true, bajando: false });
}
export function pausa() {
  punto = posicion();
  callar(); soltarFundido();
  poner({ sonando: false, bajando: false });
}
export const alternar = () => (e.sonando ? pausa() : void play());
export function parar() {
  pausa();
  punto = 0;
  poner({ parte: null });
}
export function ir(seg: number) {
  const s = Math.max(0, Math.min(seg, DURACION - 0.1));
  if (e.parte !== null) {
    const [a, b] = limite(e.parte);
    if (s < a || s >= b) e = { ...e, parte: null };
  }
  punto = s;
  if (e.sonando) arrancar(s);
  poner({});
}
/** Repetir una parte (o dejar de repetirla). */
export function repetir(k: number) {
  if (e.parte === k) {
    const s = posicion();
    e = { ...e, parte: null };
    if (e.sonando) arrancar(s);
    return poner({});
  }
  e = { ...e, parte: k };
  void play(limite(k)[0]);
}
/** Baja la banda poco a poco y pausa; el click sigue igual hasta el final. */
export function bajar() {
  if (!ctx || !e.sonando) return;
  if (e.bajando) return pausa();
  const t = ctx.currentTime;
  fundido.gain.cancelScheduledValues(t);
  fundido.gain.setValueAtTime(fundido.gain.value, t);
  fundido.gain.linearRampToValueAtTime(0, t + FUNDIDO);
  poner({ bajando: true });
  finFundido = setTimeout(pausa, FUNDIDO * 1000);
}

export const cambiar = (id: string, c: Partial<Pista>) =>
  poner({ pistas: e.pistas.map((x) => (x.id === id ? { ...x, ...c } : x)) });
// Altura del fader en pantalla: como en la app, 0 dB queda al 70 %.
export const aAltura = (v: number) => (v <= 0.8 ? v * 0.875 : 0.7 + (v - 0.8) * 1.5);
export const deAltura = (h: number) => (h <= 0.7 ? h / 0.875 : 0.8 + (h - 0.7) / 1.5);
export const ponerPadVol = (v: number) => poner({ padVol: v });
const MODOS: Modo[] = ["stop", "repeat", "join", "cross", "next", "skip"];
export function siguienteModo(i: number) {
  const n = MODOS[(MODOS.indexOf(e.modos[i]) + 1) % MODOS.length];
  poner({ modos: e.modos.map((x, j) => (j === i ? n : x)) });
  return n;
}
export const ponerMaster = (v: number) => poner({ master: v });
export async function oirLado(l: "L" | "R") {
  poner({ lado: e.lado === l ? null : l });
  if (e.lado && !e.sonando) await play();
}

function tocarPad() {
  const c = armar();
  void c.resume();
  if (padNodos) {
    const v = padNodos;
    v.g.gain.setTargetAtTime(0, c.currentTime, 0.6);
    v.osc.forEach((o) => o.stop(c.currentTime + 4));
  }
  const g = c.createGain(), fil = c.createBiquadFilter();
  g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, 0.7);
  fil.type = "lowpass"; fil.frequency.value = 900; fil.Q.value = 0.4;
  fil.connect(g); g.connect(padVol);
  const osc: OscillatorNode[] = [];
  const raiz = 48 + e.tono;
  [0, 7, 12, 14, 19].forEach((n, i) =>
    [-5, 5].forEach((d) => {
      const o = c.createOscillator(), v = c.createGain(), pan = c.createStereoPanner();
      o.type = "sawtooth"; o.detune.value = d + i;
      o.frequency.value = 440 * Math.pow(2, (raiz + n - 69) / 12);
      v.gain.value = n === 0 ? 0.22 : 0.12; pan.pan.value = d / 8;
      o.connect(v); v.connect(pan); pan.connect(fil); o.start(); osc.push(o);
    })
  );
  padNodos = { osc, g };
}
export function alternarPad() {
  if (!e.pad) tocarPad();
  poner({ pad: !e.pad });
}
export function ponerTono(k: number) {
  e = { ...e, tono: k };
  if (e.pad) tocarPad();
  poner({});
}

// Medidores: nivel que está sonando en cada pista (0 a 1).
let mues: Float32Array<ArrayBuffer> | undefined;
function pico(a: AnalyserNode) {
  mues ??= new Float32Array(1024);
  a.getFloatTimeDomainData(mues);
  let m = 0;
  for (let i = 0; i < 1024; i++) { const v = Math.abs(mues[i]); if (v > m) m = v; }
  return Math.min(1, Math.pow(m * 1.9, 0.6));
}
export function medir(id: string) {
  if (!ctx) return 0;
  if (id === "master") return pico(medMaster);
  return canales[id] ? pico(canales[id].med) : 0;
}
export const activo = () => !!ctx && (e.sonando || e.pad);
