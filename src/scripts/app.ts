// Orquestación del sitio: Lenis (scroll suave), GSAP (ScrollTrigger + SplitText) y Barba (transiciones).
// Toda animación de página vive dentro de un gsap.context por contenedor de Barba, que se revierte
// al salir, así no quedan ScrollTriggers huérfanos entre páginas.
import Lenis from 'lenis';
import barba from '@barba/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { initServicesRoad } from './services-road';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Lenis ---------------- */
let lenis: Lenis | null = null;
if (!reduceMotion) {
  lenis = new Lenis({ duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------------- Header ---------------- */
// Arriba del todo: transparente sobre el hero, con la barra superior. Pasados 64 px: fondo sólido y
// fila más baja. Pasado el hero: se esconde al bajar y vuelve al subir.
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const FLIP = 64;
  let lastY = window.scrollY;
  const heroH = () => {
    const first = document.querySelector<HTMLElement>('[data-barba="container"] > :first-child');
    return first ? first.offsetHeight : 600;
  };
  const update = () => {
    const y = window.scrollY;
    header.dataset.state = y > FLIP ? 'solid' : 'top';
    syncHeaderTone();
    const body = document.body.classList;
    if (y <= heroH() || body.contains('mopen') || body.contains('ddon')) {
      header.dataset.hidden = 'false';
    } else if (Math.abs(y - lastY) > 6) {
      header.dataset.hidden = String(y > lastY);
    }
    lastY = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/** La fila del header es clara (texto papel) arriba porque casi toda página abre con un bloque oscuro. Si el primer
 *  bloque es claro (lo marca con data-header-light, p. ej. /contact-us/), arriba se pinta con texto de tinta. */
function syncHeaderTone() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  // Durante una transición de Barba conviven los dos contenedores: manda el último (la página nueva)
  const containers = document.querySelectorAll('[data-barba="container"]');
  const first = containers[containers.length - 1]?.firstElementChild;
  header.dataset.tone = first?.hasAttribute('data-header-light') ? 'light' : 'dark';
}

/* ---------------- Mega menú (escritorio) ---------------- */
function initMegaMenu() {
  const dd = document.querySelector<HTMLElement>('[data-dd]');
  const panel = document.querySelector<HTMLElement>('[data-ddpanel]');
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!dd || !panel || !header) return;
  const btns = [...dd.querySelectorAll<HTMLButtonElement>('.ddt')];
  const panes = [...panel.querySelectorAll<HTMLElement>('.ddp')];
  const bar = dd.querySelector<HTMLElement>('.ddbar');
  let cur: string | null = null;

  const measure = () => {
    panel.style.setProperty('--nav-bottom', Math.max(0, header.getBoundingClientRect().bottom + 12) + 'px');
    const pane = cur ? document.getElementById(cur) : null;
    if (pane) panel.style.setProperty('--ddh', pane.offsetHeight + 'px');
  };
  const barTo = (btn: HTMLElement | null) => {
    if (!bar) return;
    if (!btn) { bar.style.setProperty('--dw', '0'); return; }
    const a = dd.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    bar.style.setProperty('--dx', b.left - a.left + 'px');
    bar.style.setProperty('--dw', String(b.width - 18));
  };
  // Las miniaturas del panel empiezan a bajar cuando el cursor entra en el header (antes de llegar a la pestaña)
  const prime = () => { if (!panel.hasAttribute('data-primed')) panel.setAttribute('data-primed', ''); };
  header.addEventListener('pointerenter', prime);
  dd.addEventListener('focusin', prime);
  const set = (name: string | null) => {
    if (name === cur) return;
    if (name) prime();
    cur = name;
    const open = !!cur;
    let hit: HTMLElement | null = null;
    btns.forEach((b) => {
      const on = b.dataset.panel === cur;
      b.setAttribute('aria-expanded', String(on));
      if (on) hit = b;
    });
    panes.forEach((p) => {
      const active = p.id === cur;
      p.classList.toggle('on', active);
      p.inert = !active;
    });
    measure();
    panel.inert = !open;
    panel.classList.toggle('on', open);
    panel.setAttribute('aria-hidden', String(!open));
    dd.classList.toggle('open', open);
    document.body.classList.toggle('ddon', open);
    if (open) header.dataset.hidden = 'false';
    barTo(hit);
  };

  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let closeT = 0;
  let intentT = 0;
  const cancel = () => { clearTimeout(closeT); clearTimeout(intentT); };
  const closeSoon = () => {
    cancel();
    closeT = window.setTimeout(() => { if (!panel.contains(document.activeElement)) set(null); }, 240);
  };

  btns.forEach((b) => {
    const name = b.dataset.panel!;
    b.addEventListener('click', (e) => { e.stopPropagation(); cancel(); set(cur === name ? null : name); });
    if (hover) {
      b.addEventListener('mouseenter', () => { cancel(); intentT = window.setTimeout(() => set(name), 90); });
      b.addEventListener('mouseleave', () => clearTimeout(intentT));
    }
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey && cur === name)) {
        e.preventDefault();
        cancel();
        set(name);
        panel.querySelector<HTMLElement>('.ddp.on a')?.focus({ preventScroll: true });
      }
    });
  });
  if (hover) {
    dd.addEventListener('mouseleave', closeSoon);
    panel.addEventListener('mouseenter', cancel);
    panel.addEventListener('mouseleave', closeSoon);
  }
  document.addEventListener('focusin', (e) => {
    if (!cur) return;
    const t = e.target as Node;
    if (panel.contains(t)) cancel();
    if (!dd.contains(t) && !panel.contains(t)) { cancel(); set(null); }
  });
  window.addEventListener('click', (e) => {
    const t = e.target as Node;
    if (!dd.contains(t) && !panel.contains(t)) { cancel(); set(null); }
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cur) {
      const b = dd.querySelector<HTMLElement>('.ddt[aria-expanded="true"]');
      cancel();
      set(null);
      b?.focus();
    }
  });
  // Tab al final del panel: pasa a la siguiente pestaña y cierra
  panel.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !cur) return;
    const links = [...document.getElementById(cur)!.querySelectorAll<HTMLElement>('a[href]')];
    const trigger = dd.querySelector<HTMLElement>('.ddt[aria-expanded="true"]')!;
    if (e.shiftKey && document.activeElement === links[0]) {
      e.preventDefault();
      trigger.focus();
    } else if (!e.shiftKey && document.activeElement === links[links.length - 1]) {
      e.preventDefault();
      const next = trigger.nextElementSibling as HTMLElement | null;
      set(null);
      next?.focus();
    }
  });
  panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { cancel(); set(null); }));
  matchMedia('(min-width: 1080px)').addEventListener('change', (m) => { if (!m.matches) { cancel(); set(null); } });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(measure);
    panes.forEach((p) => ro.observe(p));
    ro.observe(header);
  }
  // El header cambia de alto al hacer scroll: el panel lo sigue
  window.addEventListener('scroll', () => { if (cur) measure(); }, { passive: true });
  window.addEventListener('resize', () => { measure(); barTo(dd.querySelector('.ddt[aria-expanded="true"]')); }, { passive: true });
  document.fonts?.ready.then(measure);
  // Barba: al cambiar de página se cierra
  closeMegaMenu = () => { cancel(); set(null); };
}
let closeMegaMenu = () => {};

/* ---------------- Menú móvil ---------------- */
function initMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const sheet = document.querySelector<HTMLElement>('[data-msheet]');
  if (!toggle || !sheet) return;
  const levels = [...sheet.querySelectorAll<HTMLElement>('.mlvl')];
  const root = sheet.querySelector<HTMLElement>('[data-level="root"]')!;
  let open = false;
  let hideT = 0;

  const showLevel = (name: string, back = false) => {
    levels.forEach((l) => {
      const on = l.dataset.level === name;
      l.classList.toggle('on', on);
      l.inert = !on;
      // El nivel que sale se va hacia el lado contrario del que entra
      l.classList.toggle('back', !on && (back ? false : l === root));
    });
    const target = levels.find((l) => l.dataset.level === name);
    target?.scrollTo(0, 0);
    target?.querySelector<HTMLElement>(name === 'root' ? 'a, button' : '[data-back]')?.focus({ preventScroll: true });
  };

  // Con el menú abierto, el resto de la página queda inerte: Tab no sale de la cabecera y la hoja (trampa de foco)
  // (solo los que no estaban ya inertes, como el panel del megamenú, y al cerrar se devuelven esos mismos)
  let inerted: HTMLElement[] = [];
  const setOpen = (v: boolean) => {
    if (v === open) return;
    open = v;
    if (v) {
      inerted = [...document.body.children].filter(
        (el): el is HTMLElement => el instanceof HTMLElement && !el.inert && !el.contains(toggle) && !el.contains(sheet),
      );
      inerted.forEach((el) => (el.inert = true));
    } else {
      inerted.forEach((el) => (el.inert = false));
      inerted = [];
    }
    clearTimeout(hideT);
    toggle.setAttribute('aria-expanded', String(v));
    toggle.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    if (v) {
      sheet.hidden = false;
      showLevel('root');
      void sheet.offsetWidth; // fuerza el estilo inicial para que la entrada anime
      document.body.classList.add('mopen');
      lenis?.stop();
    } else {
      document.body.classList.remove('mopen');
      lenis?.start();
      hideT = window.setTimeout(() => { sheet.hidden = true; showLevel('root'); }, reduceMotion ? 0 : 320);
    }
  };

  toggle.addEventListener('click', () => setOpen(!open));
  sheet.querySelectorAll<HTMLElement>('[data-go]').forEach((b) => b.addEventListener('click', () => showLevel(b.dataset.go!)));
  sheet.querySelectorAll<HTMLElement>('[data-back]').forEach((b) =>
    b.addEventListener('click', () => {
      const from = b.closest<HTMLElement>('.mlvl')!.dataset.level;
      showLevel('root', true);
      sheet.querySelector<HTMLElement>(`[data-go="${from}"]`)?.focus({ preventScroll: true });
    }),
  );
  sheet.querySelectorAll('[data-menu-close]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      toggle.focus();
    }
  });
  matchMedia('(min-width: 1080px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
  closeMobileMenu = () => setOpen(false);
}
let closeMobileMenu = () => {};

/* ---------------- Animaciones por página ---------------- */
let pageCtx: gsap.Context | null = null;

/* Entrada del hero. En la primera carga la hace el CSS (global.css, keyframes hero-*): el texto se pinta
   visible en el primer render, sin esperar a este script, y aquí solo se monta el parallax de la foto.
   Al navegar con Barba (`isNav`) la página nueva se prepara tapada por la cortina, así que la entrada
   completa (líneas con máscara, raya y fundidos) no retrasa ningún pintado que el visitante vea. */
function heroIntro(scope: Element, isNav: boolean) {
  const hero = scope.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const title = hero.querySelector<HTMLElement>('[data-hero-title]');
  const stripe = hero.querySelector<HTMLElement>('[data-hero-stripe]');
  const media = hero.querySelector<HTMLElement>('[data-hero-media]');

  if (media) {
    gsap.to(media, {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
  }
  if (!isNav) return;

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (media) tl.fromTo(media, { scale: 1.12 }, { scale: 1, duration: 2.2 }, 0);
  if (title) {
    SplitText.create(title, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        // autoSplit vuelve a partir al cargar la fuente: la animación va suelta, sincronizada con la línea de tiempo
        return gsap.from(self.lines, { yPercent: 105, duration: 1.2, stagger: 0.09, ease: 'expo.out', delay: Math.max(0, 0.25 - tl.time()) });
      },
    });
  }
  // La pasada de la máquina de striping: la raya se pinta de izquierda a derecha
  if (stripe) tl.fromTo(stripe, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power3.inOut' }, 0.7);
  tl.fromTo(hero.querySelectorAll('[data-hero-fade]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.9);
  tl.from(hero.querySelectorAll('[data-hero-card]'), { y: 40, opacity: 0, duration: 1.2 }, 1.1);
}

function splitHeadings(scope: Element) {
  scope.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    if (el.closest('[data-hero]')) return;
    gsap.set(el, { visibility: 'visible' });
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      },
    });
  });
  // Los títulos del footer viven fuera del contenedor de Barba
}

function reveals(scope: Element | Document) {
  const items = gsap.utils.toArray<HTMLElement>(scope.querySelectorAll('[data-reveal]'));
  if (!items.length) return;
  ScrollTrigger.batch(items, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }),
  });
}

function parallaxImages(scope: Element | Document) {
  scope.querySelectorAll<HTMLElement>('[data-parallax]').forEach((img) => {
    const frame = img.closest('figure') ?? img.parentElement!;
    gsap.fromTo(
      img,
      { yPercent: -6, scale: 1.12 },
      { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } }
    );
  });
}

// Tarjetas apiladas, idénticas a Miyerd (Webflow IX, interacción i-15793cca):
// cada tarjeta es sticky a 30px con 30px de separación, y TODAS escalan de 1 a 0.9
// de forma lineal mientras la sección recorre el viewport (top bottom → bottom top),
// con scrub de 0.8 s. Sin cambio de opacidad. En todos los tamaños de pantalla.
function serviceStack(scope: Element) {
  const stack = scope.querySelector<HTMLElement>('[data-stack]');
  if (!stack) return;
  const section = stack.closest('section') ?? stack;
  const cards = gsap.utils.toArray<HTMLElement>(stack.querySelectorAll('[data-stack-inner]'));
  gsap.fromTo(
    cards,
    { scale: 1 },
    { scale: 0.9, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.8 } },
  );
}

function marquee(scope: Element) {
  scope.querySelectorAll<HTMLElement>('[data-marquee]').forEach((wrap) => {
    const track = wrap.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track) return;
    const duration = Number(wrap.dataset.marqueeSpeed) || 38;
    const tween = gsap.to(track, { xPercent: -50, ease: 'none', duration, repeat: -1 });
    wrap.addEventListener('mouseenter', () => tween.timeScale(0.25));
    wrap.addEventListener('mouseleave', () => tween.timeScale(1));
  });
}

// Reseñas: rotan solas en bucle cada 3.5 s con fundido (sin pausa ni play). Los avatares saltan a una reseña y reinician el ciclo.
const REVIEW_INTERVAL = 3500;
function reviews(scope: Element) {
  const root = scope.querySelector<HTMLElement>('[data-reviews]');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  let current = 0;
  let timer = 0;
  const select = (index: number, focus = false) => {
    current = index;
    tabs.forEach((t, i) => {
      const on = i === index;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].dataset.active = String(on);
      if (on) panels[i].removeAttribute('aria-hidden');
      else panels[i].setAttribute('aria-hidden', 'true');
    });
    if (focus) tabs[index].focus();
  };
  const restart = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => {
      if (!root.isConnected) return window.clearInterval(timer);
      // Salta las reseñas cuyo avatar está oculto (en móvil solo se muestran 5)
      let next = current;
      for (let k = 0; k < tabs.length; k++) {
        next = (next + 1) % tabs.length;
        if (tabs[next].offsetParent !== null) break;
      }
      select(next);
    }, REVIEW_INTERVAL);
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      select(i);
      restart();
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { select((i + 1) % tabs.length, true); restart(); }
      if (e.key === 'ArrowLeft') { select((i - 1 + tabs.length) % tabs.length, true); restart(); }
    });
  });
  restart();
}

function faq(scope: Element) {
  scope.querySelectorAll<HTMLDetailsElement>('[data-faq] details').forEach((d) => {
    const summary = d.querySelector('summary')!;
    const body = d.querySelector<HTMLElement>('[data-faq-body]')!;
    summary.addEventListener('click', (e) => {
      if (reduceMotion) return;
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, duration: 0.45, ease: 'expo.out', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'height' }); ScrollTrigger.refresh(); } });
      } else {
        d.open = true;
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.6, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
      }
    });
  });
}

/* Patrones de fondo: aparecen con un fundido lento al entrar la sección */
function patterns(scope: Element) {
  scope.querySelectorAll<HTMLElement>('[data-pattern]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el.parentElement, start: 'top 85%' } },
    );
  });
}

/* Texto que se "escribe" con el scroll (Canopy): cada letra pasa de tenue a sólida */
function scrollWrite(scope: Element) {
  scope.querySelectorAll<HTMLElement>('[data-scroll-write]').forEach((el) => {
    // Accesibilidad: un <p> no admite aria-label (lo que pondría SplitText por defecto). El párrafo partido
    // queda oculto al lector de pantalla y una copia sr-only, justo detrás, conserva el texto de corrido.
    if (!el.nextElementSibling?.hasAttribute('data-scroll-write-text')) {
      const copy = document.createElement('p');
      copy.className = 'sr-only';
      copy.setAttribute('data-scroll-write-text', '');
      copy.textContent = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
      el.after(copy);
    }
    SplitText.create(el, {
      type: 'words,chars',
      aria: 'hidden',
      autoSplit: true,
      onSplit(self) {
        // Opacidad en vez de color: funciona igual en tema claro y oscuro
        gsap.set(self.chars, { opacity: 0.22 });
        return gsap.to(self.chars, {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 42%', scrub: 0.6 },
        });
      },
    });
  });
}

/* Carrusel 3D de "Our work". Corre también con movimiento reducido (sin tween). */
function workCarousel(scope: Element) {
  const root = scope.querySelector<HTMLElement>('[data-work]');
  if (!root) return () => {};
  const stage = root.querySelector<HTMLElement>('[data-work-stage]')!;
  const track = root.querySelector<HTMLElement>('[data-work-track]')!;
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-work-slide]'));
  const arrows = root.querySelector<HTMLElement>('[data-work-arrows]')!;
  const n = slides.length;
  let active = 0;
  arrows.hidden = false;

  const layout = (animate: boolean) => {
    const w = slides[0].offsetWidth;
    track.style.setProperty('--work-h', `${slides[0].offsetHeight}px`);
    slides.forEach((s, i) => {
      let d = i - active;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      const ad = Math.abs(d);
      const vars = {
        x: d * w * (window.innerWidth < 768 ? 0.88 : 1.0),
        rotationY: Math.sign(d) * Math.min(ad, 1) * 22,
        scale: ad === 0 ? 1 : 0.72,
        opacity: ad <= 1 ? 1 : 0,
        zIndex: 10 - ad,
      };
      const shade = s.querySelector('[data-work-shade]');
      const link = s.querySelector('a');
      s.setAttribute('aria-hidden', ad === 0 ? 'false' : 'true');
      link?.setAttribute('tabindex', ad === 0 ? '0' : '-1');
      s.style.pointerEvents = ad <= 1 ? 'auto' : 'none';
      if (animate && !reduceMotion) {
        gsap.to(s, { ...vars, duration: 0.95, ease: 'expo.out' });
        gsap.to(shade, { opacity: ad === 0 ? 0 : 0.7, duration: 0.6 });
      } else {
        gsap.set(s, vars);
        gsap.set(shade, { opacity: ad === 0 ? 0 : 0.7 });
      }
    });
  };
  // Avance automático cada 3.5 s; cualquier interacción reinicia la cuenta.
  // Con movimiento reducido no avanza solo.
  const WORK_INTERVAL = 3500;
  let auto = 0;
  const restartAuto = () => {
    window.clearInterval(auto);
    if (reduceMotion) return;
    auto = window.setInterval(() => {
      if (!root.isConnected) return window.clearInterval(auto);
      active = (active + 1) % n;
      layout(true);
    }, WORK_INTERVAL);
  };
  const go = (i: number) => {
    active = (i + n) % n;
    layout(true);
    restartAuto();
  };
  const prev = () => go(active - 1);
  const next = () => go(active + 1);
  root.querySelector('[data-work-prev]')!.addEventListener('click', prev);
  root.querySelector('[data-work-next]')!.addEventListener('click', next);
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
  // Clic en una tarjeta lateral la trae al frente en vez de abrir el enlace
  slides.forEach((s, i) =>
    s.addEventListener('click', (e) => {
      if (i !== active) {
        e.preventDefault();
        go(i);
      }
    })
  );
  // Deslizar con el dedo o el ratón
  let startX = 0;
  let dragging = false;
  stage.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    dragging = true;
  });
  stage.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  });
  stage.addEventListener('dragstart', (e) => e.preventDefault());

  layout(false);
  const onResize = () => layout(false);
  window.addEventListener('resize', onResize);
  // Las imágenes pueden cambiar la altura al cargar
  slides[0].querySelector('img')?.addEventListener('load', onResize, { once: true });
  restartAuto();
  return () => {
    window.removeEventListener('resize', onResize);
    window.clearInterval(auto);
  };
}

/* Mapa de áreas: la base aparece y las rutas salen hacia cada ciudad */
function areasMap(scope: Element) {
  const root = scope.querySelector<HTMLElement>('[data-areas]');
  if (!root) return;
  const fig = root.querySelector('figure')!;
  const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 75%', once: true } });
  tl.from(root.querySelectorAll('[data-area-base] > span'), { scale: 0.6, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'back.out(1.7)' }, 0.2)
    .from(root.querySelectorAll('[data-area-route]'), { opacity: 0, duration: 0.6, stagger: 0.08 }, 0.5)
    .from(root.querySelectorAll('[data-area-dot]'), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.08, ease: 'back.out(2)' }, 0.6)
    // Solo opacidad: las etiquetas se posicionan con la propiedad CSS translate, que GSAP reiniciaría
    .from(root.querySelectorAll('[data-area-pill]'), { opacity: 0, duration: 0.6, stagger: 0.08 }, 0.7);
}

/* Cloudflare Turnstile (anti-spam del formulario). El script se carga solo en páginas con formulario
   y en modo explícito, porque Barba no ejecuta scripts del HTML nuevo. */
type Turnstile = {
  render(el: HTMLElement, opts: Record<string, unknown>): string;
  getResponse(id: string): string | undefined;
  reset(id: string): void;
};
let turnstileReady: Promise<Turnstile> | null = null;
function loadTurnstile(): Promise<Turnstile> {
  const w = window as unknown as { turnstile?: Turnstile; onTurnstileLoad?: () => void };
  if (w.turnstile) return Promise.resolve(w.turnstile);
  turnstileReady ??= new Promise((resolve, reject) => {
    w.onTurnstileLoad = () => resolve(w.turnstile!);
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad';
    s.async = true;
    s.onerror = () => {
      turnstileReady = null;
      reject(new Error('turnstile'));
    };
    document.head.appendChild(s);
  });
  return turnstileReady;
}

/* Aviso a Tag Manager: Barba no recarga el <head>, así que el dataLayer se alimenta a mano. Nunca datos personales */
function pushDataLayer(event: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(event);
}

/* Formulario de presupuesto: una pregunta a la vez */
function estimateForm(scope: Element) {
  scope.querySelectorAll<HTMLFormElement>('[data-estimate]').forEach((form) => {
    const root = form.closest<HTMLElement>('[data-estimate-root]')!;
    const steps = Array.from(form.querySelectorAll<HTMLElement>('[data-step]'));
    const progress = form.querySelector<HTMLElement>('[data-progress]')!;
    const bar = form.querySelector<HTMLElement>('[data-progress-bar]')!;
    const num = form.querySelector<HTMLElement>('[data-step-num]')!;
    const back = form.querySelector<HTMLButtonElement>('[data-back]')!;
    const nextBtn = form.querySelector<HTMLButtonElement>('[data-next]')!;
    const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
    const err = form.querySelector<HTMLElement>('[data-estimate-error]')!;
    const done = root.querySelector<HTMLElement>('[data-estimate-done]')!;
    let cur = 0;
    let timer = 0;

    form.classList.add('is-stepper');
    progress.classList.remove('hidden');

    const valid = (i: number) => {
      const s = steps[i];
      if (s.querySelector('input[type="radio"]') && !s.querySelector('input[type="radio"]:checked')) return false;
      return Array.from(s.querySelectorAll<HTMLInputElement>('input[required]:not([type="radio"])')).every((f) => f.value.trim() !== '');
    };
    const showError = (msg: string) => {
      err.textContent = msg;
      err.classList.remove('hidden');
    };
    const show = (i: number, focus = true) => {
      cur = i;
      const last = i === steps.length - 1;
      steps.forEach((s, k) => s.classList.toggle('is-current', k === i));
      num.textContent = String(i + 1);
      bar.style.transform = `scaleX(${(i + 1) / steps.length})`;
      back.classList.toggle('hidden', i === 0);
      nextBtn.classList.toggle('hidden', last);
      submit.classList.toggle('hidden', !last);
      nextBtn.disabled = !valid(i);
      err.classList.add('hidden');
      // La primera pregunta ya está pintada desde el HTML: solo se animan los cambios de paso (sin parpadeo al cargar)
      if (!reduceMotion && focus) gsap.fromTo(steps[i], { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.55, ease: 'expo.out' });
      if (focus) {
        const target = steps[i].querySelector<HTMLInputElement>('input:checked') ?? steps[i].querySelector<HTMLInputElement>('input, textarea');
        target?.focus({ preventScroll: true });
      }
    };

    form.addEventListener('change', (e) => {
      const t = e.target as HTMLInputElement;
      nextBtn.disabled = !valid(cur);
      if (t.type === 'radio' && cur < steps.length - 1 && t.name !== 'city') {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => show(cur + 1), 320);
      }
    });
    form.addEventListener('input', () => {
      nextBtn.disabled = !valid(cur);
    });
    form.addEventListener('keydown', (e) => {
      const t = e.target as HTMLElement;
      if (e.key === 'Enter' && t.tagName === 'INPUT' && cur < steps.length - 1) {
        e.preventDefault();
        if (valid(cur)) show(cur + 1);
      }
    });
    nextBtn.addEventListener('click', () => valid(cur) && show(cur + 1));
    back.addEventListener('click', () => show(cur - 1));

    // Página desde la que se envía, para el correo del lead
    const pageField = form.querySelector<HTMLInputElement>('[data-estimate-page]');
    if (pageField) pageField.value = location.pathname;

    // Turnstile: se pinta en la última pregunta y solo se ve si Cloudflare necesita que la persona haga clic
    const tsSlot = form.querySelector<HTMLElement>('[data-turnstile]');
    let tsId: string | null = null;
    let ts: Turnstile | null = null;
    if (tsSlot) {
      loadTurnstile()
        .then((t) => {
          if (!tsSlot.isConnected) return;
          ts = t;
          tsId = t.render(tsSlot, {
            sitekey: tsSlot.dataset.sitekey,
            appearance: 'interaction-only',
            size: 'flexible',
            theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
            action: 'estimate',
          });
        })
        .catch(() => {});
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const missing = Array.from(form.querySelectorAll<HTMLInputElement>('input[required]:not([type="radio"])')).filter((f) => !f.value.trim());
      form.querySelectorAll('input').forEach((f) => f.removeAttribute('aria-invalid'));
      if (missing.length) {
        missing.forEach((f) => f.setAttribute('aria-invalid', 'true'));
        missing[0].focus();
        showError('Add your name and a phone number so we can call you back.');
        return;
      }
      if (tsSlot && ts && tsId && !ts.getResponse(tsId)) {
        showError('One moment, we’re checking the form is from a person. Try sending again in a few seconds.');
        return;
      }
      // Si la trampa está rellena el servidor responde "ok" sin enviar nada: ahí no se cuenta un lead
      const isBot = !!form.querySelector<HTMLInputElement>('[name="company-website"]')?.value.trim();
      const service = form.querySelector<HTMLInputElement>('input[name="service"]:checked')?.value;
      submit.disabled = true;
      submit.setAttribute('aria-busy', 'true');
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!res.ok) {
          const out = (await res.json().catch(() => null)) as { message?: string } | null;
          if (ts && tsId) ts.reset(tsId);
          showError(out?.message || 'We couldn’t send your request. Please call or text us at (208) 249-2183.');
          return;
        }
        err.classList.add('hidden');
        form.classList.add('hidden');
        done.classList.remove('hidden');
        done.focus();
        if (!reduceMotion) gsap.from(done, { opacity: 0, y: 16, duration: 0.7, ease: 'expo.out' });
        // Conversión: una vez por envío correcto, solo con valores no personales
        if (!isBot) pushDataLayer({ event: 'generate_lead', form_name: 'estimate', page_path: location.pathname, ...(service ? { service } : {}) });
      } catch {
        showError('We couldn’t send your request. Please call or text us at (208) 249-2183.');
      } finally {
        submit.disabled = false;
        submit.removeAttribute('aria-busy');
      }
    });

    show(0, false);
  });
}

/* ---------------- Video del hero ----------------
   Barba inserta el HTML nuevo sin ejecutar sus scripts, y un <video> insertado así no siempre arranca solo
   (el atributo muted no se aplica y el navegador bloquea el autoplay). Se arranca aquí en cada página.
   Con movimiento reducido, ahorro de datos o 2G queda el póster. */
function heroVideo(container: Element) {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const lowData = !!conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType ?? ''));
  container.querySelectorAll<HTMLVideoElement>('[data-hero-video]').forEach((v) => {
    if (reduceMotion || lowData) {
      v.removeAttribute('autoplay');
      v.pause();
      if (lowData) {
        v.querySelectorAll('source').forEach((s) => s.remove());
        v.preload = 'none';
        v.load();
      }
      return;
    }
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    if (v.readyState === 0) v.load();
    v.play()?.catch(() => {});
  });
}

function initPage(container: Element, isNav = false) {
  heroVideo(container);
  mobileBar(container);
  pageCtx?.revert();
  estimateForm(container);
  if (reduceMotion) {
    reviews(container);
    workCarousel(container);
    // Carretera de Services: con movimiento reducido queda dibujada y estática (no hay Barba que limpiar)
    initServicesRoad(container, () => lenis);
    return;
  }
  pageCtx = gsap.context(() => {
    // Primero la sección fijada (pin) de Services, para que los ScrollTrigger de debajo midan con su espacio
    const stopRoad = initServicesRoad(container, () => lenis);
    heroIntro(container, isNav);
    scrollWrite(container);
    patterns(container);
    areasMap(container);
    const stopWork = workCarousel(container);
    splitHeadings(container);
    reveals(container);
    parallaxImages(container);
    serviceStack(container);
    marquee(container);
    return () => {
      stopWork();
      stopRoad();
    };
  }, container);
  reviews(container);
  faq(container);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/* Animaciones del footer (fuera del contenedor de Barba): una sola vez */
function initFooter() {
  if (reduceMotion) return;
  const footer = document.querySelector('footer');
  if (!footer) return;
  splitHeadings(footer);
  reveals(footer);
  parallaxImages(footer);
}

/* ---------------- Barba ---------------- */
/** Pone en el <head> lo de la página de destino y espera a que carguen sus hojas de estilo nuevas,
 *  para no destapar la página sin estilos. */
function syncHead(html: string): Promise<void> {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const pending: Promise<void>[] = [];
  document.head.querySelectorAll('[data-head]').forEach((n) => n.remove());
  doc.head.querySelectorAll('[data-head]').forEach((n) => document.head.appendChild(n.cloneNode(true)));
  // Los <script type="application/ld+json"> clonados se vuelven a evaluar como datos, no como código

  // Estilos propios de la página de destino: Astro emite el CSS de cada componente solo en las páginas que lo usan,
  // así que al llegar con Barba hay que añadir los que falten (nunca se quitan: son reglas con ámbito propio).
  const styleKey = (n: Element) => n.getAttribute('href') ?? n.getAttribute('data-vite-dev-id') ?? n.textContent ?? '';
  const present = new Set([...document.head.querySelectorAll('link[rel="stylesheet"], style')].map(styleKey));
  doc.head.querySelectorAll('link[rel="stylesheet"], style').forEach((n) => {
    if (present.has(styleKey(n))) return;
    const clone = n.cloneNode(true) as HTMLElement;
    if (clone instanceof HTMLLinkElement) {
      pending.push(new Promise((done) => { clone.onload = clone.onerror = () => done(); }));
    }
    document.head.appendChild(clone);
  });
  // Nunca se bloquea más de 1,5 s por una hoja que tarda
  return Promise.race([Promise.all(pending).then(() => {}), new Promise<void>((r) => setTimeout(r, 1500))]);
}

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

function markCurrentNav() {
  const path = window.location.pathname;
  document.querySelectorAll<HTMLAnchorElement>('.header-link').forEach((a) => {
    if (a.getAttribute('href') === path) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function initBarba() {
  const band = document.querySelector<HTMLElement>('.page-wipe__band');
  const line = document.querySelector<HTMLElement>('.page-wipe__line');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  barba.init({
    preventRunning: true,
    prevent: ({ el }) => el.hasAttribute('data-barba-prevent'),
    transitions: [
      {
        name: 'stripe-pass',
        async leave() {
          // Desde aquí las entradas del hero las hace GSAP (tapadas por la cortina), no el CSS de primera carga
          document.documentElement.classList.add('is-nav');
          closeMegaMenu();
          closeMobileMenu();
          lenis?.stop();
          if (!band || !line) return;
          const tl = gsap.timeline();
          tl.set([band, line], { transformOrigin: 'left center' })
            .to(line, { scaleX: 1, duration: 0.45, ease: 'power3.in' })
            .to(band, { scaleX: 1, duration: 0.55, ease: 'expo.inOut' }, 0.15);
          await tl;
        },
        // La página nueva se prepara entera mientras la cortina la tapa (estilos, posición, animaciones,
        // video) y solo entonces se destapa: así el trabajo pesado no coincide con la animación.
        async enter({ current, next }) {
          // Deshacer las animaciones de la página anterior también se hace tapado: en el clic no se nota
          pageCtx?.revert();
          pageCtx = null;
          // Barba quita el contenedor anterior después de esta fase. Mientras siga en el flujo empuja hacia abajo
          // la página nueva, ScrollTrigger mide mal sus posiciones y el contenido no aparece al hacer scroll.
          (current.container as HTMLElement).style.display = 'none';
          await syncHead(next.html);
          lenis?.scrollTo(0, { immediate: true, force: true });
          window.scrollTo(0, 0);
          initPage(next.container, true);
          markCurrentNav();
          syncHeaderTone();
          if (document.fonts?.ready) await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]);
          await nextFrame();
          await nextFrame();
          lenis?.start();
          if (!band || !line) return;
          const tl = gsap.timeline();
          tl.set([band, line], { transformOrigin: 'right center' })
            .to(band, { scaleX: 0, duration: 0.7, ease: 'expo.inOut' })
            .to(line, { scaleX: 0, duration: 0.5, ease: 'power3.out' }, 0.2);
          await tl;
        },
      },
    ],
  });

  // Ya sin el contenedor anterior, se vuelven a medir las posiciones por si algo cambió de alto
  barba.hooks.after((data) => {
    // Tag Manager vive fuera del contenedor de Barba y no se vuelve a ejecutar: cada navegación avisa a mano.
    // La primera carga ya la cuenta GTM; aquí solo entran las transiciones (hay contenedor anterior).
    if (data?.current?.container) {
      pushDataLayer({ event: 'virtual_pageview', page_path: location.pathname, page_title: document.title });
    }
    ScrollTrigger.refresh();
    // Enlace con ancla (p. ej. /areas-we-serve/#cities): tras revelar la página, baja a esa sección
    const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
    if (target) {
      if (lenis) lenis.scrollTo(target, { offset: -90 });
      else target.scrollIntoView();
    }
  });
}

/* ---------------- Barra de contacto en móvil ----------------
   Se esconde mientras el hero está a la vista (ya muestra estimate y llamada).
   En páginas sin hero queda siempre visible. Se re-evalúa en cada página de Barba. */
let mobileBarObserver: IntersectionObserver | null = null;
function mobileBar(container: Element) {
  const bar = document.querySelector<HTMLElement>('[data-mobile-bar]');
  if (!bar) return;
  mobileBarObserver?.disconnect();
  const hero = container.querySelector('[data-hero]');
  if (!hero) {
    bar.dataset.hidden = 'false';
    return;
  }
  mobileBarObserver = new IntersectionObserver(
    ([entry]) => {
      // La raíz es la línea superior del viewport: mientras el hero la cruce, la barra se esconde
      bar.dataset.hidden = String(entry.isIntersecting);
    },
    { rootMargin: '0px 0px -100% 0px', threshold: 0 },
  );
  mobileBarObserver.observe(hero);
}

/* ---------------- Tema claro / oscuro ---------------- */
function initTheme() {
  const root = document.documentElement;
  const btns = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const sync = () => btns.forEach((b) => b.setAttribute('aria-pressed', String(root.dataset.theme === 'dark')));
  sync();
  btns.forEach((b) =>
    b.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch {}
      sync();
    }),
  );
  // Si el visitante nunca eligió, seguimos el tema del sistema
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved: string | null = null;
    try { saved = localStorage.getItem('theme'); } catch {}
    if (saved) return;
    root.dataset.theme = e.matches ? 'dark' : 'light';
    sync();
  });
}

/* ---------------- Arranque ---------------- */
initTheme();
initHeader();
initMegaMenu();
initMenu();
markCurrentNav();
const first = document.querySelector('[data-barba="container"]');
if (first) initPage(first);
initFooter();
if (!reduceMotion) initBarba();
