// "La carretera que se construye": movimiento de src/components/sections/ServicesRoad.astro.
// Un solo trazado (la `d` se calcula una vez por medida) sirve para la carretera, su arcén, el asfalto recién puesto,
// la raya central y el recorrido de la máquina (MotionPathPlugin). Las paradas salen de longitudes sobre ese mismo
// trazado, así que no se descuadran al redimensionar. Tres modos con gsap.matchMedia():
//   road   ≥1080 px: la sección se fija; la carretera entra por arriba, el scroll la construye y una cámara la sigue en
//          horizontal; al final baja por debajo del pin hasta la fila de tarjetas compactas, donde la máquina se aparca.
//   track  <1080 px: sin pin; la carretera baja por el borde izquierdo como línea de tiempo.
//   reduce movimiento reducido: modo track ya dibujado, máquina aparcada al final y todas las tarjetas visibles.
// Por fotograma solo se escriben transform, opacity y stroke-dashoffset.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import type Lenis from 'lenis';

type RawPath = ReturnType<typeof MotionPathPlugin.getRawPath> & { totalLength?: number };
type Pt = { x: number; y: number; angle: number };
type Unit = 'roller' | 'striper';

const clamp = gsap.utils.clamp;
const pad = (n: number) => String(n).padStart(2, '0');
const K = 0.3642; // Bézier de medio coseno: tangentes horizontales en crestas y valles

/** Mínimo/máximo suaves: la cámara arranca y frena sin cambio brusco de velocidad */
function softClamp(v: number, min: number, max: number, k: number) {
  // softplus estable: ~0 por debajo, ~t por encima, con una curva de ancho k en medio
  const lo = (t: number) => (t > 0 ? t + k * Math.log1p(Math.exp(-t / k)) : k * Math.log1p(Math.exp(t / k))) - k * Math.LN2;
  if (max <= min) return min;
  const a = min + lo(v - min);
  return clamp(min, max, max - lo(max - a));
}

function measure(d: string) {
  const raw = MotionPathPlugin.stringToRawPath(d) as RawPath;
  MotionPathPlugin.cacheRawPathMeasurements(raw, 12);
  return raw;
}
const at = (raw: RawPath, len: number, angle = false) =>
  MotionPathPlugin.getPositionOnPath(raw, clamp(0, 1, len / raw.totalLength!), angle) as Pt;

interface Parts {
  root: HTMLElement;
  pin: HTMLElement;
  stage: HTMLElement;
  world: HTMLElement;
  list: HTMLElement;
  bg: HTMLElement | null;
  svg: SVGSVGElement;
  edge: SVGPathElement;
  base: SVGPathElement;
  fresh: SVGPathElement[];
  paint: HTMLElement;
  paintInner: HTMLElement;
  paintSvg: SVGSVGElement;
  paintLine: SVGPathElement;
  machine: HTMLElement;
  body: HTMLElement;
  shadow: HTMLElement | null;
  wheels: HTMLElement[];
  drums: HTMLElement[];
  units: Record<Unit, HTMLElement>;
  stops: HTMLElement[];
  dots: HTMLElement[];
  rings: HTMLElement[];
  posts: HTMLElement[];
  titles: string[];
  count: HTMLElement | null;
  name: HTMLElement | null;
  bar: HTMLElement | null;
}

function parts(root: HTMLElement): Parts | null {
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s);
  const $$ = <T extends Element>(s: string) => gsap.utils.toArray<T>(root.querySelectorAll(s));
  const striper = $<HTMLElement>('[data-machine-unit="striper"]');
  // Sin el render del rodillo, la pintadora hace todo el recorrido
  const roller = $<HTMLElement>('[data-machine-unit="roller"]') ?? striper;
  const base = $<SVGPathElement>('[data-road-base]');
  const edge = $<SVGPathElement>('[data-road-edge]');
  if (!roller || !striper || !base || !edge) return null;
  const stops = $$<HTMLElement>('[data-road-stop]');
  return {
    root,
    pin: $('[data-road-pin]')!,
    stage: $('[data-road-stage]')!,
    world: $('[data-road-world]')!,
    list: $('[data-road-stops]')!,
    bg: $('[data-road-bg]'),
    svg: $('[data-road-svg]')!,
    edge,
    base,
    fresh: $$<SVGPathElement>('[data-road-fresh]'),
    paint: $('[data-road-paint]')!,
    paintInner: $('[data-road-paint-inner]')!,
    paintSvg: $('[data-road-paint-svg]')!,
    paintLine: $('[data-road-paint-line]')!,
    machine: $('[data-road-machine]')!,
    body: $('[data-machine-body]')!,
    shadow: $('[data-machine-shadow]'),
    wheels: $$<HTMLElement>('[data-machine-wheel]'),
    drums: $$<HTMLElement>('[data-machine-drum]'),
    units: { roller, striper },
    stops,
    dots: $$<HTMLElement>('[data-road-dot]'),
    rings: $$<HTMLElement>('[data-road-ring]'),
    posts: $$<HTMLElement>('[data-road-post]'),
    titles: stops.map((li) => li.querySelector('[data-card-title]')?.textContent?.trim() ?? ''),
    count: $('[data-road-count]'),
    name: $('[data-road-name]'),
    bar: $('[data-road-bar]'),
  };
}

/* ---------- Entrada de una tarjeta: poste, máscara de la foto, número, título y frase por líneas ---------- */
interface Card {
  show(): void;
  hide(): void;
  kill(): void;
  shown: boolean;
}
function makeCard(li: HTMLElement, post: HTMLElement, from: () => number): Card {
  const card = li.querySelector<HTMLElement>('[data-card]')!;
  const mask = li.querySelector<HTMLElement>('[data-card-mask]')!;
  const inner = li.querySelector<HTMLElement>('[data-card-mask-inner]')!;
  const img = inner.querySelector('img');
  const num = li.querySelector<HTMLElement>('[data-card-num]');
  const title = li.querySelector<HTMLElement>('[data-card-title]');
  const arrow = li.querySelector<HTMLElement>('[data-card-arrow]');
  const text = li.querySelector<HTMLElement>('[data-card-text]');
  const horizontal = () => post.dataset.side === 'right';

  // Entradas con salida fuerte (expo/power3.out) y cortas; el poste sale de la carretera y la tarjeta llega desde él
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  tl.fromTo(post, { scaleX: () => (horizontal() ? 0 : 1), scaleY: () => (horizontal() ? 1 : 0) }, { scaleX: 1, scaleY: 1, duration: 0.45, ease: 'power3.out' }, 0)
    .fromTo(card, { opacity: 0, x: () => (horizontal() ? -14 : 0), y: () => (horizontal() ? 0 : from()) }, { opacity: 1, x: 0, y: 0, duration: 0.6 }, 0.12)
    // La foto se destapa de izquierda a derecha, como la pasada de la máquina: máscara y contenido en sentidos
    // opuestos (dos transform), la imagen queda quieta mientras el borde avanza
    .fromTo(mask, { xPercent: -100 }, { xPercent: 0, duration: 0.75, ease: 'power3.out' }, 0.14)
    .fromTo(inner, { xPercent: 100 }, { xPercent: 0, duration: 0.75, ease: 'power3.out' }, 0.14);
  if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 0.9 }, 0.14);
  if (num) tl.fromTo(num, { yPercent: 110 }, { yPercent: 0, duration: 0.55 }, 0.32);
  if (title) tl.fromTo(title, { yPercent: 105 }, { yPercent: 0, duration: 0.65 }, 0.26);
  if (arrow) tl.fromTo(arrow, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 }, 0.4);

  let textTl: gsap.core.Tween | null = null;
  const state: Card = {
    shown: false,
    show() {
      if (state.shown) return;
      state.shown = true;
      tl.timeScale(1).play();
      textTl?.timeScale(1).play();
    },
    hide() {
      if (!state.shown) return;
      state.shown = false;
      // Salir es más rápido que entrar, por el mismo camino
      tl.timeScale(1.8).reverse();
      textTl?.timeScale(1.8).reverse();
    },
    kill() {
      textTl?.kill();
      textTl = null;
      // Al volver a modo sin partir, el párrafo vuelve a leerse solo: fuera la copia
      copy?.remove();
    },
  };
  // Accesibilidad (como scrollWrite en app.ts): un <p> no admite aria-label, que es lo que pondría SplitText por
  // defecto. El párrafo partido queda oculto al lector de pantalla y una copia sr-only, justo detrás, lleva el texto.
  let copy: HTMLElement | null = null;
  if (text) {
    copy = document.createElement('p');
    copy.className = 'sr-only';
    copy.textContent = (text.textContent ?? '').replace(/\s+/g, ' ').trim();
    text.after(copy);
    SplitText.create(text, {
      type: 'lines',
      mask: 'lines',
      aria: 'hidden',
      autoSplit: true,
      // La animación de las líneas se gestiona aquí (no se devuelve a SplitText): al volver a partir por un
      // cambio de ancho, la tarjeta que ya estaba a la vista se queda a la vista
      onSplit(self) {
        textTl?.kill();
        textTl = gsap.fromTo(
          self.lines,
          { yPercent: 105 },
          { yPercent: 0, duration: 0.7, stagger: 0.05, ease: 'expo.out', delay: 0.32, paused: true },
        );
        if (state.shown) textTl.progress(1);
      },
    });
  }
  return state;
}

/* ---------- Contador de la columna izquierda: número grande y servicio activo, con cambio vertical ---------- */
function counter(p: Parts) {
  let cur = 1;
  const roll = (el: HTMLElement | null, txt: string, dir: number) => {
    if (!el) return;
    gsap.killTweensOf(el);
    gsap
      .timeline()
      .to(el, { yPercent: -100 * dir, opacity: 0, duration: 0.18, ease: 'power2.in' })
      .call(() => { el.textContent = txt; })
      .fromTo(el, { yPercent: 100 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, ease: 'expo.out' });
  };
  return (i: number, progress: number) => {
    if (p.bar) p.bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    const n = clamp(1, p.stops.length, i);
    if (n === cur) return;
    const dir = n > cur ? 1 : -1;
    cur = n;
    roll(p.count, pad(n), dir);
    roll(p.name, p.titles[n - 1], dir);
  };
}

/* ---------- Motor común ---------- */
interface Geo {
  raw: RawPath;
  total: number;
  stopLen: number[];
  lead: number; // la tarjeta empieza a entrar un poco antes de que llegue la máquina
  striperFrom: number;
  striperTo: number;
  fresh: number[]; // largo de cada tramo de asfalto recién puesto (de más largo y claro a más corto y oscuro)
}

/** Relevo rodillo ↔ pintadora: fundido cruzado ligado al scroll (reversible), las dos en el mismo punto de apoyo y con
 *  la misma inclinación (comparten el cuerpo que gira); la que entra pasa de 0,96 a 1 de escala. w = peso de la
 *  pintadora en [0, 1]. Sin tiempo propio: si el scroll se para a mitad, el cruce se queda a mitad. */
function machineMixer(p: Parts) {
  const { roller, striper } = p.units;
  gsap.set([roller, striper], { transformOrigin: '47% 91%' });
  const set = {
    rO: gsap.quickSetter(roller, 'opacity') as (v: number) => void,
    rS: gsap.quickSetter(roller, 'scale') as (v: number) => void,
    sO: gsap.quickSetter(striper, 'opacity') as (v: number) => void,
    sS: gsap.quickSetter(striper, 'scale') as (v: number) => void,
  };
  let last = -1;
  return (w: number) => {
    const k = Math.round(w * 1000) / 1000;
    if (k === last) return;
    last = k;
    set.rO(1 - k);
    set.rS(1 - 0.04 * k);
    set.sO(k);
    set.sS(0.96 + 0.04 * k);
  };
}
/** Peso de la pintadora según la longitud: cruce corto (F de largo) al entrar y al salir del tramo de striping */
const smooth01 = (x: number) => { const t = clamp(0, 1, x); return t * t * (3 - 2 * t); };
const striperMix = (len: number, from: number, to: number, F: number) =>
  smooth01((len - from) / F + 0.5) * (1 - smooth01((len - to) / F + 0.5));

/** Visibilidad de un punto de parada: 0 mientras queda bajo la máquina (tramo [lo, hi] de la carretera) */
const dotVis = (l: number, lo: number, hi: number, fade: number) => clamp(0, 1, Math.max(lo - l, l - hi) / fade);

/* ---------- La máquina como objeto con peso ----------
   Las ruedas giran según la distancia recorrida (ángulo = distancia / radio; al subir el scroll, marcha atrás).
   Un reloj (gsap.ticker, solo con la sección activa y mientras algo se mueve) integra:
   - velocidad y aceleración de la máquina → cabeceo con un muelle (arranca: se asienta atrás; frena: el morro baja
     y recupera), con la sombra de contacto que se estira o se encoge un poco;
   - la inclinación según la pendiente, con retardo (el chasis no gira al instante);
   - una vibración de motor de ≤ 0,5 px, solo en marcha. Con movimiento reducido no hay reloj. */
const TIRE_R = 148 / 1024; // radio del neumático de la pintadora, en anchos de render
const DRUM_TILE = 256 / 1024; // periodo vertical de la textura del tambor, en anchos de render
interface Rig {
  set(dist: number, tilt: number): void;
  size(mw: number): void;
  active(on: boolean): void;
  reset(): void;
  kill(): void;
}
function machineRig(p: Parts, setTilt: (deg: number) => void): Rig {
  const wheelR = p.wheels.map((el) => gsap.quickSetter(el, 'rotation', 'deg') as (v: number) => void);
  const drumY = p.drums.map((el) => gsap.quickSetter(el, 'y', 'px') as (v: number) => void);
  const bodyR = gsap.quickSetter(p.body, 'rotation', 'deg') as (v: number) => void;
  const bodyY = gsap.quickSetter(p.body, 'y', 'px') as (v: number) => void;
  const shSX = p.shadow ? (gsap.quickSetter(p.shadow, 'scaleX') as (v: number) => void) : () => {};
  const shX = p.shadow ? (gsap.quickSetter(p.shadow, 'x', 'px') as (v: number) => void) : () => {};
  let mw = 200;
  let dist = 0;
  let prev = 0;
  let v = 0;
  let acc = 0;
  let pitch = 0;
  let pv = 0;
  let tilt = 0;
  let tiltT = 0;
  let t = 0;
  let on = false;
  let running = false;
  let fresh = true;
  const step = (_time: number, dtMs: number) => {
    const dt = clamp(1 / 240, 1 / 20, dtMs / 1000 || 1 / 60);
    const vPrev = v;
    v += ((dist - prev) / dt - v) * Math.min(1, dt * 10);
    prev = dist;
    acc += ((v - vPrev) / dt - acc) * Math.min(1, dt * 6);
    // Aceleración en anchos de máquina/s²: arranca → morro arriba (negativo, mirando a la derecha), frena → abajo
    // Muy sutil (corrección de William, 2026-12-09: nada que se lea como tirón): ±0,6° como mucho, muelle blando
    const target = clamp(-0.6, 0.6, (-acc / mw) * 0.025);
    pv += (60 * (target - pitch) - 16 * pv) * dt;
    pitch += pv * dt;
    tilt += (tiltT - tilt) * (1 - Math.exp(-dt / 0.2));
    t += dt;
    const moving = Math.abs(v) > mw * 0.05;
    const vib = moving ? Math.sin(t * 131.9) * 0.28 + Math.sin(t * 211.8) * 0.14 : 0;
    setTilt(tilt);
    bodyR(pitch);
    bodyY(vib);
    shSX(1 - Math.abs(pitch) * 0.014);
    shX(pitch * mw * 0.005);
    const settled = !moving && Math.abs(acc) < mw * 0.02 && Math.abs(pitch - target) < 0.004 && Math.abs(pv) < 0.01 && Math.abs(tilt - tiltT) < 0.01;
    if (settled) sleep();
  };
  const wake = () => {
    if (running || !on) return;
    running = true;
    gsap.ticker.add(step);
  };
  const sleep = () => {
    if (!running) return;
    running = false;
    gsap.ticker.remove(step);
    bodyY(0);
  };
  return {
    set(d, tiltTarget) {
      dist = d;
      tiltT = tiltTarget;
      if (fresh) {
        // primera medida o tras un salto (recarga, cambio de tamaño): sin inercia falsa
        fresh = false;
        prev = d;
        tilt = tiltTarget;
        setTilt(tilt);
      }
      const deg = (-d / (TIRE_R * mw)) * (180 / Math.PI);
      wheelR.forEach((set) => set(deg));
      const P = DRUM_TILE * mw;
      const y = ((d % P) + P) % P;
      drumY.forEach((set) => set(y));
      wake();
    },
    size(w) {
      mw = w;
    },
    active(v2) {
      on = v2;
      if (on) wake();
      else sleep();
    },
    reset() {
      fresh = true;
      v = acc = pv = pitch = 0;
    },
    kill() {
      sleep();
      on = false;
    },
  };
}

/** Perfil entre paradas casi lineal: la máquina siempre avanza con el scroll y solo afloja un poco al pasar por
 *  cada parada (velocidad ×0,8 en la parada, ×1,2 a mitad de tramo; nunca 0). Corrección de William, 2026-12-09:
 *  nada de mesetas donde el usuario gira la rueda y la máquina no avanza. */
function soft(u: number, k = 0.2) {
  return u - (k * Math.sin(2 * Math.PI * u)) / (2 * Math.PI);
}
/** Avance → longitud. `lenOf(q)` es el reparto base (continuo, creciente y sin cambios bruscos de pendiente); `qs` son
 *  los avances en que la máquina pasa por cada parada. Entre dos paradas el avance se deforma con `soft`, que tiene la
 *  misma pendiente en los dos extremos: la curva sigue siendo suave (C1) y estrictamente creciente. */
function stopsMap(qs: number[], lenOf: (q: number) => number) {
  const k = [0, ...qs.filter((q) => q > 0 && q < 1), 1];
  const lenAt = (q: number) => {
    const c = clamp(0, 1, q);
    for (let i = 1; i < k.length; i++) {
      if (c <= k[i]) {
        const qa = k[i - 1];
        const qb = k[i];
        return lenOf(qb <= qa ? qb : qa + (qb - qa) * soft((c - qa) / (qb - qa)));
      }
    }
    return lenOf(1);
  };
  /** Avance en que la máquina llega a la parada i (para el teclado) */
  const qStop = (i: number) => qs[i] ?? 1;
  return { lenAt, qStop };
}
/** Inversa numérica de una función creciente f: [a, b] → [0, 1] */
function invert(f: (l: number) => number, a: number, b: number) {
  return (q: number) => {
    let lo = a;
    let hi = b;
    for (let n = 0; n < 32; n++) {
      const m = (lo + hi) / 2;
      if (f(m) < q) lo = m;
      else hi = m;
    }
    return (lo + hi) / 2;
  };
}

/** Puntos de parada: al llegar se encienden (escala por CSS) y un anillo se expande una vez */
function dotSetters(p: Parts) {
  const on = p.dots.map(() => false);
  return (i: number, v: boolean, near: boolean, ring: boolean) => {
    p.dots[i].classList.toggle('is-near', near || v);
    if (on[i] === v) return;
    on[i] = v;
    p.dots[i].classList.toggle('is-on', v);
    if (v && ring) gsap.fromTo(p.rings[i], { scale: 1, opacity: 0.8 }, { scale: 3.2, opacity: 0, duration: 0.9, ease: 'expo.out', overwrite: true });
  };
}

/** Lo que escriben los quickSetter y el render no lo deshace matchMedia: se limpia a mano al cambiar de modo */
function clearMotion(p: Parts) {
  gsap.set(
    [p.world, p.machine, p.body, p.paint, p.paintInner, p.units.roller, p.units.striper, p.bar, p.bg, ...p.posts, ...p.rings].filter(Boolean),
    { clearProps: 'all' },
  );
  gsap.set([p.shadow, ...p.wheels, ...p.drums].filter(Boolean), { clearProps: 'all' });
  [p.edge, p.base, ...p.fresh].forEach((el) => { el.style.strokeDasharray = ''; el.style.strokeDashoffset = ''; });
  p.posts.forEach((el) => { el.removeAttribute('style'); delete el.dataset.side; });
  p.dots.forEach((d) => { d.classList.remove('is-on', 'is-near'); d.style.removeProperty('--vis'); });
  if (p.count) p.count.textContent = '01';
  if (p.name) p.name.textContent = p.titles[0];
}

/** Trazos con dasharray fijo: por fotograma solo cambia stroke-dashoffset */
function strokeSetters(p: Parts) {
  let total = 0;
  let fresh: number[] = [];
  return {
    prepare(t: number, f: number[]) {
      total = t;
      fresh = f;
      const full = `${(t + 2).toFixed(1)} ${(t + 2).toFixed(1)}`;
      p.edge.style.strokeDasharray = full;
      p.base.style.strokeDasharray = full;
      p.fresh.forEach((el, k) => { el.style.strokeDasharray = `${(f[k] ?? 0).toFixed(1)} ${(t * 2 + 10).toFixed(1)}`; });
    },
    set(len: number, freshTip = len) {
      const off = (total - len).toFixed(1);
      p.edge.style.strokeDashoffset = off;
      p.base.style.strokeDashoffset = off;
      // Cada tramo fresco termina justo detrás de la máquina: de lejos se "seca" al tono normal (tres capas)
      p.fresh.forEach((el, k) => { el.style.strokeDashoffset = (fresh[k] - Math.max(0, freshTip)).toFixed(1); });
    },
  };
}

function setPaths(p: Parts, d: string, w: number, h: number) {
  for (const s of [p.svg, p.paintSvg]) {
    s.setAttribute('width', String(Math.round(w)));
    s.setAttribute('height', String(Math.round(h)));
    s.setAttribute('viewBox', `0 0 ${Math.round(w)} ${Math.round(h)}`);
  }
  [p.edge, p.base, ...p.fresh, p.paintLine].forEach((el) => el.setAttribute('d', d));
}

/* =====================================================================
   Modo road (escritorio)
   ===================================================================== */
function roadMode(p: Parts, getLenis: () => Lenis | null) {
  const { root, pin, stage, world, bg, paint, paintInner, machine, body, stops, dots, posts } = p;
  root.dataset.mode = 'road';
  let geo: Geo | null = null;
  let cards: Card[] = [];
  const tick = counter(p);
  const mix = machineMixer(p);
  const dotSet = dotSetters(p);
  const strokes = strokeSetters(p);
  let W = 0;
  let worldW = 0;
  let anchorX = 0;
  let camMax = 0;
  let ahead = 0;
  let mw = 200;
  let fadeW = 0; // ancho del fundido del borde izquierdo del escenario
  let cardLeft: number[] = [];
  let start = 0; // longitud ya construida al fijarse la sección
  let lastLen = -1;
  let dir = 1;
  let exitScroll = 0;
  let map = stopsMap([], (q) => q);
  const pinDist = () => Math.round(window.innerHeight * 4.2);

  const setWorldX = gsap.quickSetter(world, 'x', 'px') as (v: number) => void;
  const setBgX = bg ? (gsap.quickSetter(bg, 'x', 'px') as (v: number) => void) : () => {};
  const setMX = gsap.quickSetter(machine, 'x', 'px') as (v: number) => void;
  const setMY = gsap.quickSetter(machine, 'y', 'px') as (v: number) => void;
  const setMR = gsap.quickSetter(machine, 'rotation', 'deg') as (v: number) => void;
  const rig = machineRig(p, setMR);
  const setPaintX = gsap.quickSetter(paint, 'x', 'px') as (v: number) => void;
  const setPaintInnerX = gsap.quickSetter(paintInner, 'x', 'px') as (v: number) => void;

  /** Trazado y posiciones: se rehace en cada refresh (resize, fuentes) antes de medir los ScrollTrigger */
  function build() {
    gsap.set(world, { x: 0 });
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const padT = Math.round(5 * rem);
    const padB = Math.round(2.5 * rem);
    // Al refrescar tras un resize, el pin aún lleva en línea el ancho y el alto fijados con la ventana anterior:
    // se sueltan para medir y se devuelven (los rehace el propio refresh)
    const props = ['width', 'height', 'max-width', 'max-height', 'padding'] as const;
    const saved = props.map((k) => pin.style.getPropertyValue(k));
    props.forEach((k) => pin.style.removeProperty(k));
    // La sección va a todo el ancho: fijada (position: fixed) mide como la ventana
    if (pin.style.position === 'fixed') pin.style.width = `${document.documentElement.clientWidth}px`;
    W = stage.clientWidth;
    const pinH = pin.clientHeight;
    props.forEach((k, i) => (saved[i] ? pin.style.setProperty(k, saved[i]) : pin.style.removeProperty(k)));
    const H = pinH - padT - padB; // alto útil del escenario
    const roadW = Math.round(clamp(60, 160, H * 0.112));
    // Render 3D: ~180–260 px de ancho; la máquina sube ~0,86 de su ancho sobre el suelo
    mw = Math.round(clamp(180, 260, H * 0.26));
    rig.size(mw);
    rig.reset();
    fadeW = clamp(4 * rem, 11 * rem, W * 0.12);
    const mh = mw * 0.86;
    const edgeW = Math.max(2, Math.round(roadW * 0.035));
    const exitH = Math.round(mh + roadW + 56);
    const css: Record<string, string> = {
      '--road-w': `${roadW}px`,
      '--edge-w': `${edgeW}px`,
      '--paint-w': `${Math.max(3, Math.round(roadW * 0.06))}px`,
      '--paint-dash': `${Math.round(roadW * 0.42)} ${Math.round(roadW * 0.36)}`,
      '--mw': `${mw}px`,
      '--dot': `${Math.round(roadW * 0.32)}px`,
      '--pad-t': `${padT}px`,
      '--exit-h': `${exitH}px`,
    };
    Object.entries(css).forEach(([k, v]) => root.style.setProperty(k, v));
    const gapBelow = roadW / 2 + edgeW + 26; // tarjeta bajo una cresta: la máquina va por encima
    const gapAbove = roadW / 2 + mh + 14; // tarjeta sobre un valle: la máquina pasa por debajo, entera

    // Tarjeta vertical (foto arriba) si cabe; si el alto no da, en fila (foto a la izquierda), más baja.
    // Cada tarjeta se mete en el hueco de su curva: bajo la cresta o sobre el valle, centrada en su parada.
    const colMax = Math.round(clamp(300, 640, Math.min(H * 0.42, W * 0.42)));
    const rowMax = Math.round(clamp(380, 640, Math.min(H * 0.6, W * 0.5)));
    const candidates: [string, number][] = [['col', colMax], ['col', colMax * 0.9], ['row', rowMax], ['row', rowMax * 0.88], ['row', rowMax * 0.78]];
    type Plan = { cw: number; S: number; xs: number[]; ys: number[]; mid: number; A: number; chs: number[]; tops: number[] };
    let plan: Plan | null = null;
    for (const [layout, w] of candidates) {
      const cw = Math.round(Math.max(280, w));
      root.dataset.cards = layout;
      root.style.setProperty('--cw', `${cw}px`);
      const chs = stops.map((li) => li.offsetHeight);
      const S = Math.round(cw / (layout === 'col' ? 0.7 : 0.72)); // separación entre paradas
      // Amplitud de la S: pendiente máxima ≈ 25° (π·A/S), para que el render en 3/4, que solo se inclina ±8°,
      // siga apoyando las ruedas sobre la carretera en las curvas
      const A = Math.round(Math.min(S * 0.15, H * 0.2));
      // La cámara deja la máquina aquí: lo bastante a la izquierda para que la tarjeta que entra quepa entera
      anchorX = Math.round(Math.max(W * 0.45, W - S * 0.3 - cw / 2 - 64));
      const xs = stops.map((_, i) => anchorX + i * S);
      // Alto de la carretera bajo cada tarjeta, para una S de amplitud A centrada en 0 (cos entre paradas)
      const tops0 = stops.map((_, i) => {
        const below = i % 2 === 0;
        const reach = cw / 2 + (below ? 16 : mw * 0.3);
        const u = Math.min(1, reach / S); // fracción de medio periodo que cubre la tarjeta
        const edgeY = A * Math.cos(Math.PI * u); // cresta en -A, valle en +A
        return below ? -edgeY + gapBelow : edgeY - gapAbove - chs[i];
      });
      const above = Math.min(...tops0.filter((_, i) => i % 2 === 1)); // con mid = 0
      const room = Math.min(...tops0.map((t, i) => (i % 2 === 0 ? H - (t + chs[i]) : Infinity)));
      const last = w === candidates[candidates.length - 1][1];
      // mid ∈ [-above, room]: hace falta que el intervalo exista
      if (-above > room && !last) continue;
      const mid = Math.round(-above <= room ? (-above + room) / 2 : H / 2);
      plan = { cw, S, xs, ys: stops.map((_, i) => mid + (i % 2 === 0 ? -A : A)), mid, A, chs, tops: tops0.map((t) => clamp(0, H, t + mid)) };
      break;
    }
    const { cw, S, xs, ys, chs, tops } = plan!;

    // Trazado: entra por el borde superior, recorre las seis paradas y baja por debajo del pin hasta la fila final
    const x0 = Math.round(W * 0.2);
    const y0 = -padT - 4;
    const yBand = H + padB + exitH - roadW / 2 - edgeW - 22;
    const i5 = xs.length - 1;
    // Bajada a la franja final con la misma pendiente máxima (≈ 25°)
    const dxDown = Math.round(Math.max(S * 1.15, (yBand - ys[i5]) * 3.4));
    const xDown = xs[i5] + dxDown;
    const xe = xDown + Math.round(W * 0.5);
    const pts: [number, number][] = xs.map((x, i) => [x, ys[i]]);
    let d = `M${x0},${y0} C${x0 + (xs[0] - x0) * 0.08},${(y0 + ys[0]) / 2} ${xs[0] - (xs[0] - x0) * 0.5},${ys[0]} ${xs[0]},${ys[0]}`;
    const stopLen: number[] = [measure(d).totalLength!];
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1];
      const [bx, by] = pts[i];
      const dx = bx - ax;
      d += ` C${(ax + dx * K).toFixed(1)},${ay} ${(bx - dx * K).toFixed(1)},${by} ${bx},${by}`;
      stopLen.push(measure(d).totalLength!);
    }
    d += ` C${(xs[i5] + dxDown * K).toFixed(1)},${ys[i5]} ${(xDown - dxDown * K).toFixed(1)},${yBand} ${xDown},${yBand} L${xe},${yBand}`;
    const raw = measure(d);
    const total = raw.totalLength!;
    worldW = xe + 160;
    const worldH = H + padB + exitH;
    world.style.setProperty('--world-w', `${worldW}px`);
    world.style.setProperty('--world-h', `${worldH}px`);
    setPaths(p, d, worldW, worldH);

    cardLeft = xs.map((x) => Math.round(x - cw / 2));
    stops.forEach((li, i) => {
      li.style.left = `${Math.round(xs[i] - cw / 2)}px`;
      li.style.top = `${Math.round(tops[i])}px`;
      gsap.set(dots[i], { x: xs[i], y: ys[i] });
      // Poste: del borde de la carretera al borde de la tarjeta
      const below = i % 2 === 0;
      const road = roadW / 2 + edgeW;
      const y1 = below ? ys[i] + road : tops[i] + chs[i];
      const y2 = below ? tops[i] : ys[i] - road;
      posts[i].dataset.side = below ? 'below' : 'above';
      posts[i].style.left = `${xs[i]}px`;
      posts[i].style.top = `${Math.round(y1)}px`;
      posts[i].style.height = `${Math.max(0, Math.round(y2 - y1))}px`;
    });

    // La punta de la carretera queda bajo el morro de la máquina (el apoyo va `ahead` por detrás)
    ahead = mw * 0.42;
    // Arranque: lo bastante dentro para que la máquina ya vaya casi horizontal
    start = stopLen[0] * 0.45;
    for (let l = 0; l < stopLen[0]; l += 6) {
      if (Math.abs(at(raw, l, true).angle) < 20) { start = l + ahead; break; }
    }
    const lenPin = stopLen[i5] + S * 0.45;
    exitScroll = Math.round(exitH + window.innerHeight * 0.32);
    const pPin = pinDist() / (pinDist() + exitScroll);
    // Reparto base: una velocidad mientras está fijada y otra en la bajada final, con el cambio de pendiente
    // repartido en una ventana ancha (pendiente interpolada) para que no se note el paso de una a otra
    const a1 = pPin / (lenPin - start);
    const a2 = (1 - pPin) / (total - lenPin);
    const dl = Math.min(lenPin - start, total - lenPin) * 0.6;
    const linQ = (len: number) => {
      if (len <= lenPin - dl) return (len - start) * a1;
      if (len >= lenPin + dl) return pPin + (len - lenPin) * a2;
      const x = len - (lenPin - dl);
      return (lenPin - dl - start) * a1 + a1 * x + ((a2 - a1) * x * x) / (4 * dl);
    };
    // La máquina pasa por cada parada (morro pasada la parada) sin detenerse: solo afloja un poco (soft)
    const park = stopLen.map((l) => l + mw * 0.1);
    map = stopsMap(park.map(linQ), invert(linQ, start, total));
    const si = stops.findIndex((li) => li.dataset.machine === 'striper');
    geo = {
      raw,
      total,
      stopLen,
      lead: S * 0.3,
      // La pintadora sale mientras la parada de striping es la actual
      striperFrom: si >= 0 ? stopLen[si] - S * 0.3 : Infinity,
      striperTo: si >= 0 ? (stopLen[si + 1] ?? total) - S * 0.3 : -Infinity,
      fresh: Array.from({ length: 12 }, (_, k) => mw * (0.3 + k * 0.29)),
    };
    strokes.prepare(total, geo.fresh);
    // Aparcamiento: al final la cámara se queda quieta y la máquina sigue hasta quedar sobre la fila compacta,
    // con el morro hacia su borde derecho
    const list = root.querySelector<HTMLElement>('[data-road-more-list]');
    const sr = stage.getBoundingClientRect();
    const lr = list?.getBoundingClientRect();
    const targetX = lr && lr.width ? lr.right - sr.left - mw * 0.6 : anchorX;
    camMax = Math.max(0, at(raw, total - ahead).x - Math.max(anchorX, targetX));
    lastLen = -1;
  }

  /** Ramp 0→1 de la pintadora (para la raya: sale de la pistola mientras está la pintadora) */
  const striperW = (len: number) => {
    if (!geo) return 0;
    const up = clamp(0, 1, (len - (geo.striperFrom - mw * 0.3)) / (mw * 0.6));
    const down = clamp(0, 1, (len - geo.striperTo) / (mw * 1.8));
    return up * (1 - down);
  };

  function render(q: number) {
    if (!geo) return;
    const len = map.lenAt(clamp(0, 1, q));
    if (lastLen >= 0 && len !== lastLen) dir = len > lastLen ? 1 : -1;
    lastLen = len;
    const contact = Math.max(0, len - ahead);
    const pt = at(geo.raw, contact, true);
    setMX(pt.x);
    setMY(pt.y);
    // Render en 3/4: erguida, con ±8° como mucho según la pendiente (con retardo, en el rig); las ruedas giran
    rig.set(contact, clamp(-8, 8, pt.angle * 0.3));
    const cam = softClamp(pt.x - anchorX, 0, camMax, W * 0.06);
    setWorldX(-cam);
    setBgX(-cam * 0.12);
    // Asfalto recién extendido: más oscuro en la punta, bajo la máquina, y se seca hacia atrás en degradado
    strokes.set(len);
    // La raya: con la pintadora sale de su pistola (delante, a la derecha); con el rodillo queda detrás
    const tip = clamp(0, worldW, pt.x + mw * (-0.42 + 0.93 * striperW(len)));
    setPaintX(tip - worldW);
    setPaintInnerX(worldW - tip);
    mix(striperMix(len, geo.striperFrom, geo.striperTo, mw * 0.45));
    let r = 0;
    geo.stopLen.forEach((l, i) => {
      const on = len >= l - geo!.lead;
      if (on) r = i + 1;
      // Una tarjeta que llega al fundido del borde izquierdo sale entera (con su animación), nunca recortada
      if (on && cardLeft[i] - cam >= fadeW) cards[i].show();
      else cards[i].hide();
      dotSet(i, len >= l - ahead, len >= l - geo!.lead * 1.6, true);
      // La máquina tapa la carretera más o menos de contact − 0,5·mw a contact + 0,55·mw
      dots[i].style.setProperty('--vis', dotVis(l, contact - mw * 0.55, contact + mw * 0.6, mw * 0.12).toFixed(3));
    });
    stops.forEach((li, i) => {
      li.classList.toggle('is-past', i < r - 1);
    });
    tick(r, clamp(0, 1, (len - start) / (geo.stopLen[geo.stopLen.length - 1] - start)));
  }

  build();
  // Las tarjetas se crean tras la primera medida: el poste ya sabe hacia dónde crece
  cards = stops.map((li, i) => makeCard(li, posts[i], () => (i % 2 === 0 ? -16 : 16)));
  // Ancla en el punto de apoyo del render (centro entre ruedas, ya en espejo): 47 % del ancho, 91 % del alto
  gsap.set(machine, { xPercent: -47, yPercent: -91, transformOrigin: '47% 91%' });
  gsap.set(body, { transformOrigin: '47% 91%' });
  const layers = [world, machine, paint, paintInner, bg].filter(Boolean);
  // Pin solo durante la parte fijada; la animación sigue un poco más, con la sección ya suelta
  const pinST = ScrollTrigger.create({
    trigger: pin,
    start: 'top top',
    end: () => `+=${pinDist()}`,
    pin: true,
    // Sin anticipatePin: con Lenis el scroll ya va por JS y la anticipación fijaba la sección antes de tiempo,
    // con un salto de 10–47 px según la velocidad (regla de §14: sin tirones)
    invalidateOnRefresh: true,
    // Se puede crear después que los ScrollTrigger de más abajo (montaje diferido): que mida antes que ellos
    refreshPriority: 1,
    onRefreshInit: build,
  });
  const state = { q: 0 };
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: pin,
      start: 'top top',
      end: () => `+=${pinDist() + exitScroll}`,
      scrub: 0.3,
      invalidateOnRefresh: true,
      onRefresh: () => render(state.q),
      onToggle: (self) => {
        gsap.set(layers, { willChange: self.isActive ? 'transform' : 'auto' });
        root.toggleAttribute('data-active', self.isActive);
        rig.active(self.isActive);
      },
    },
    onUpdate: () => render(state.q),
  });
  tl.fromTo(state, { q: 0 }, { q: 1, duration: 1 });
  render(0);

  // Teclado: al enfocar una tarjeta, el scroll va a su parada (y así se ve)
  const st = tl.scrollTrigger!;
  const onFocus = (e: FocusEvent) => {
    const li = (e.target as Element).closest<HTMLElement>('[data-road-stop]');
    if (!li || !geo) return;
    const i = stops.indexOf(li);
    const q = clamp(0, 1, map.qStop(i));
    const y = st.start + q * (st.end - st.start);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 0.9, force: true });
    else window.scrollTo({ top: y });
  };
  root.addEventListener('focusin', onFocus);

  return () => {
    root.removeEventListener('focusin', onFocus);
    rig.kill();
    root.removeAttribute('data-active');
    pinST.kill();
    cards.forEach((c) => c.kill());
    clearMotion(p);
    delete root.dataset.mode;
    delete root.dataset.cards;
    ['--cw', '--road-w', '--edge-w', '--paint-w', '--paint-dash', '--mw', '--dot', '--pad-t', '--exit-h'].forEach((v) => root.style.removeProperty(v));
    stops.forEach((li) => {
      li.style.left = '';
      li.style.top = '';
      li.classList.remove('is-past', 'is-gone');
    });
  };
}

/* =====================================================================
   Modo track (móvil, tableta y movimiento reducido)
   ===================================================================== */
function trackMode(p: Parts, reduce: boolean) {
  const { root, list, machine, paint, paintInner, stops, dots, posts } = p;
  root.dataset.mode = 'track';
  let cards: Card[] = [];
  const mix = machineMixer(p);
  const dotSet = dotSetters(p);
  const strokes = strokeSetters(p);
  let geo: Geo | null = null;
  let listH = 0;
  let GX = 30;
  let mw = 84;
  let lastLen = -1;
  let dir = 1;
  let map = stopsMap([], (q) => q);

  const setMX = gsap.quickSetter(machine, 'x', 'px') as (v: number) => void;
  const setMY = gsap.quickSetter(machine, 'y', 'px') as (v: number) => void;
  const setPaintY = gsap.quickSetter(paint, 'y', 'px') as (v: number) => void;
  const setPaintInnerY = gsap.quickSetter(paintInner, 'y', 'px') as (v: number) => void;
  const setMR = gsap.quickSetter(machine, 'rotation', 'deg') as (v: number) => void;
  const rig = reduce ? null : machineRig(p, setMR);

  function build() {
    // Carril izquierdo en el que la máquina cabe entera (corrección de William, 2026-12-09: nunca medio tapada por
    // las tarjetas). La silueta ocupa del 1 % al 99 % del ancho del render (la pintadora; el rodillo, del 8 al 92 %)
    // con el apoyo al 47 %: puede asomar al margen del contenedor (hasta 14 px) y se queda 6 px antes de la tarjeta.
    const lane = Math.round(clamp(80, 96, window.innerWidth * 0.22));
    mw = Math.floor((lane + 8) / 0.98) - 2;
    const roadW = Math.round(clamp(40, 48, lane * 0.52));
    const edgeW = 2;
    const gxMin = 0.46 * mw - 14;
    const gxMax = lane - 6 - 0.52 * mw;
    GX = Math.round(Math.max(roadW / 2 + edgeW + 2, (gxMin + gxMax) / 2));
    rig?.size(mw);
    rig?.reset();
    const css: Record<string, string> = {
      '--road-w': `${roadW}px`,
      '--edge-w': `${edgeW}px`,
      '--paint-w': '3px',
      '--paint-dash': '11 10',
      '--mw': `${mw}px`,
      '--dot': `${Math.round(roadW * 0.34)}px`,
      '--lane': `${lane}px`,
    };
    Object.entries(css).forEach(([k, v]) => root.style.setProperty(k, v));
    listH = list.offsetHeight;
    // La parada queda a la altura del número de su tarjeta
    const top = list.getBoundingClientRect().top;
    const ys = stops.map((li) => {
      const num = li.querySelector<HTMLElement>('.road-card__num');
      const r = (num ?? li).getBoundingClientRect();
      return Math.round(r.top - top + (num ? r.height / 2 : 26));
    });
    // Carretera casi recta con un vaivén leve entre paradas
    const pts = [0, ...ys, listH];
    const wig = Math.round(roadW * 0.16);
    // Un tramo recto al principio: el arranque queda horizontal, sin bisel
    let d = `M${GX},-24 L${GX},0`;
    const stopLen: number[] = [];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      // Vaivén proporcional al tramo (el primero, corto, va recto)
      const w = (i % 2 ? 1 : -1) * Math.min(wig, (b - a) * 0.03) * (i === 1 ? 0 : 1);
      d += ` C${GX + w},${(a + (b - a) / 3).toFixed(1)} ${GX + w},${(b - (b - a) / 3).toFixed(1)} ${GX},${b}`;
      if (i <= stops.length) stopLen.push(measure(d).totalLength!);
    }
    setPaths(p, d, GX * 2 + 8, listH);
    const raw = measure(d);
    const total = raw.totalLength!;
    stops.forEach((_, i) => {
      gsap.set(dots[i], { x: GX, y: ys[i] });
      const x1 = GX + roadW / 2 + edgeW;
      posts[i].dataset.side = 'right';
      posts[i].style.left = `${x1}px`;
      posts[i].style.top = `${ys[i]}px`;
      posts[i].style.width = `${Math.max(0, Math.round(lane - x1))}px`;
    });
    const si = stops.findIndex((li) => li.dataset.machine === 'striper');
    geo = {
      raw,
      total,
      stopLen,
      lead: 90,
      striperFrom: si >= 0 ? stopLen[si] - 30 : Infinity,
      striperTo: si >= 0 ? (stopLen[si + 1] ?? total) - 120 : -Infinity,
      fresh: Array.from({ length: 12 }, (_, k) => mw * (0.25 + k * 0.23)),
    };
    strokes.prepare(total, geo.fresh);
    // La máquina se para justo debajo de cada parada (su silueta empieza ~0,85 de su ancho por encima del apoyo)
    const park = stopLen.map((l) => Math.min(total, l + mw * 0.85 + 10));
    // Arranque con la máquina entera por debajo del título (su silueta sube ~0,95 de su ancho desde el apoyo):
    // la carretera ya viene hecha hasta ahí
    const lo = Math.max(0, Math.min(park[0] - 1, mw * 0.95));
    map = stopsMap(park.map((l) => (l - lo) / (total - lo)), (q) => lo + q * (total - lo));
    lastLen = -1;
  }

  const striperW = (len: number) => {
    if (!geo) return 0;
    const up = clamp(0, 1, (len - (geo.striperFrom - mw * 0.3)) / (mw * 0.6));
    const down = clamp(0, 1, (len - geo.striperTo) / (mw * 1.2));
    return up * (1 - down);
  };

  function render(progress: number) {
    if (!geo) return;
    const len = reduce ? progress * geo.total : map.lenAt(clamp(0, 1, progress));
    if (lastLen >= 0 && len !== lastLen) dir = len > lastLen ? 1 : -1;
    lastLen = len;
    const pt = at(geo.raw, len);
    setMX(pt.x);
    setMY(pt.y);
    rig?.set(len, 0);
    strokes.set(len);
    // La raya: con la pintadora sale de su pistola, casi a ras de suelo; con el rodillo, bajo la máquina
    const tip = clamp(0, listH, pt.y + mw * (-0.3 + 0.27 * striperW(len)));
    setPaintY(tip - listH);
    setPaintInnerY(listH - tip);
    mix(striperMix(len, geo.striperFrom, geo.striperTo, mw * 0.45));
    geo.stopLen.forEach((l, i) => {
      const on = len >= l - geo!.lead;
      if (cards[i]) (on ? cards[i].show() : cards[i].hide());
      dotSet(i, len >= l - 4, len >= l - 40, !reduce);
      // En vertical la máquina queda por encima del apoyo: tapa de len − 0,95·mw a len + 0,1·mw
      p.dots[i].style.setProperty('--vis', dotVis(l, len - mw * 0.95, len + mw * 0.1, mw * 0.1).toFixed(3));
    });
  }

  build();
  if (!reduce) cards = stops.map((li, i) => makeCard(li, posts[i], () => 0));
  // Vista lateral, derecha, con las ruedas sobre la punta del trazo y el apoyo (47 %) sobre el eje de la carretera
  gsap.set(machine, { xPercent: -47, yPercent: -91 });
  gsap.set(p.body, { transformOrigin: '47% 91%' });

  if (reduce) {
    // Carretera dibujada, máquina aparcada al final, todo visible. Se recoloca si cambia el alto de la lista.
    const still = () => { build(); render(1); };
    still();
    ScrollTrigger.addEventListener('refreshInit', still);
    const ro = new ResizeObserver(() => still());
    ro.observe(list);
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', still);
      ro.disconnect();
      clearMotion(p);
      delete root.dataset.mode;
      ['--road-w', '--edge-w', '--paint-w', '--paint-dash', '--mw', '--dot', '--lane'].forEach((v) => root.style.removeProperty(v));
    };
  }

  const layers = [machine, paint, paintInner];
  const state = { q: 0 };
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: list,
      start: 'top 70%',
      end: 'bottom 70%',
      scrub: 0.3,
      invalidateOnRefresh: true,
      onRefreshInit: build,
      onRefresh: () => render(state.q),
      onToggle: (self) => {
        gsap.set(layers, { willChange: self.isActive ? 'transform' : 'auto' });
        root.toggleAttribute('data-active', self.isActive);
        rig?.active(self.isActive);
      },
    },
    onUpdate: () => render(state.q),
  });
  tl.fromTo(state, { q: 0 }, { q: 1, duration: 1 });
  render(0);

  return () => {
    rig?.kill();
    root.removeAttribute('data-active');
    cards.forEach((c) => c.kill());
    clearMotion(p);
    delete root.dataset.mode;
    ['--road-w', '--edge-w', '--paint-w', '--paint-dash', '--mw', '--dot', '--lane'].forEach((v) => root.style.removeProperty(v));
  };
}

/** Punto de entrada (lo llama initPage en app.ts). Devuelve la limpieza para el gsap.context de la página. */
export function initServicesRoad(scope: Element, getLenis: () => Lenis | null): () => void {
  const root = scope.querySelector<HTMLElement>('[data-road]');
  if (!root) return () => {};
  const p = parts(root);
  if (!p) return () => {};
  let mm: gsap.MatchMedia | null = null;
  const start = () => {
    mm = gsap.matchMedia();
    mm.add(
      {
        road: '(min-width: 1080px) and (prefers-reduced-motion: no-preference)',
        track: '(max-width: 1079.98px) and (prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
      },
      (ctx) => {
        const { road, reduce } = ctx.conditions as Record<string, boolean>;
        return road ? roadMode(p, getLenis) : trackMode(p, !!reduce);
      },
    );
    // Las fuentes cambian el alto del texto (y con él las paradas en móvil)
    document.fonts?.ready.then(() => { if (root.isConnected) ScrollTrigger.refresh(); });
  };
  // Fuera de la carga: si la sección está lejos (la home la tiene a varias pantallas del hero), se monta cuando
  // queda a pantalla y media, para que su trabajo no compita con el primer pintado ni sume tiempo de bloqueo.
  // Montarla cambia su alto (el pin añade espacio): si ya quedó por encima de la pantalla (salto a un ancla de más
  // abajo), se compensa el scroll para que no se mueva lo que se está viendo.
  const r = root.getBoundingClientRect();
  if (r.top < innerHeight * 2.5 && r.bottom > -innerHeight * 1.5) {
    start();
    return () => mm?.revert();
  }
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const next = root.nextElementSibling ?? root;
      const above = root.getBoundingClientRect().bottom <= 0;
      const before = next.getBoundingClientRect().top;
      start();
      ScrollTrigger.refresh();
      if (above) {
        const shift = next.getBoundingClientRect().top - before;
        if (shift) {
          const lenis = getLenis();
          if (lenis) lenis.scrollTo(window.scrollY + shift, { immediate: true, force: true });
          else window.scrollBy(0, shift);
        }
      }
    },
    { rootMargin: '150% 0px' },
  );
  io.observe(root);
  return () => {
    io.disconnect();
    mm?.revert();
  };
}
