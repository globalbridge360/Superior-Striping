#!/usr/bin/env node
// Imágenes de dist/:
//   - todo <img> de cada página lleva alt (vacío vale para las decorativas), width y height;
//   - ningún archivo de imagen pasa de BUDGET (500 KB), salvo las excepciones de EXCEPTIONS, cada una con su
//     motivo y su propio tope (si crece por encima del tope, vuelve a ser error).
//
// Uso: npm run build && node scripts/checks/check-images.mjs
import fs from 'node:fs';
import path from 'node:path';
import { DIST, SITIO, listPages, readPage, report } from './lib.mjs';

export const BUDGET = 500 * 1024;
// `match` se compara con el nombre del archivo (sin el hash de Astro, que cambia con cada ajuste).
export const EXCEPTIONS = [
  {
    match: /^svc-patching\.[\w-]+_[\w-]+\.(avif|webp)$/,
    max: 600 * 1024,
    why: 'Foto a sangre del hero de /asphalt-patching/ a 2160 px (asfalto con mucho grano). Solo la piden pantallas de 1920 px o retina; regla del cliente: hero de buena calidad.',
  },
  {
    match: /^lot-asphalt-patching-rake-hot-mix\.[\w-]+_[\w-]+\.(avif|webp)$/,
    max: 600 * 1024,
    why: 'Foto a sangre de un hero (PageHero / PostHero) a 2160 px, mismo caso que svc-patching.',
  },
];

const IMG = /\.(avif|webp|jpe?g|png|gif|svg)$/i;
const errors = [];
const warnings = [];
const info = [];

// 1. <img> con alt, width y height
let imgs = 0;
const pages = [...listPages(), '/404.html'];
for (const route of pages) {
  const html = route === '/404.html' ? fs.readFileSync(path.join(DIST, '404.html'), 'utf8') : readPage(route);
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    imgs++;
    const tag = m[0];
    const src = tag.match(/\ssrc="([^"]*)"/)?.[1] ?? '(sin src)';
    const miss = ['alt', 'width', 'height'].filter((a) => !new RegExp(`\\s${a}(=|\\s|>|/)`, 'i').test(tag));
    if (miss.length) errors.push(`${route}: <img src="${src.slice(0, 90)}"> sin ${miss.join(', ')}`);
  }
}

// 2. Presupuesto por archivo
const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (IMG.test(e.name)) files.push({ p, size: fs.statSync(p).size });
  }
};
walk(DIST);
const total = files.reduce((s, f) => s + f.size, 0);
const kb = (n) => `${Math.round(n / 1024)} KB`;
let excepted = 0;
for (const f of files.filter((x) => x.size > BUDGET).sort((a, b) => b.size - a.size)) {
  const rel = path.relative(DIST, f.p);
  const ex = EXCEPTIONS.find((e) => e.match.test(path.basename(f.p)));
  if (ex && f.size <= ex.max) {
    excepted++;
    info.push(`excepción  ${rel} (${kb(f.size)}): ${ex.why}`);
  } else if (ex) errors.push(`${rel} pesa ${kb(f.size)}: pasa del tope de su excepción (${kb(ex.max)})`);
  else errors.push(`${rel} pesa ${kb(f.size)} (presupuesto ${kb(BUDGET)})`);
}
for (const ex of EXCEPTIONS) {
  if (!files.some((f) => f.size > BUDGET && ex.match.test(path.basename(f.p)))) warnings.push(`la excepción ${ex.match} ya no hace falta: quítala`);
}

// 3. Ilustraciones 3D con transparencia (src/assets/illustrations/*.png): ningún derivado en JPG, que aplana el
//    alfa y deja fondo sólido o halo (regla del cliente 2026-12-09, DESIGN.md §14). Se reconocen por el nombre del
//    original, que Astro conserva delante del hash.
{
  const illDir = path.join(SITIO, 'src', 'assets', 'illustrations');
  const bases = fs.existsSync(illDir) ? fs.readdirSync(illDir).filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4)) : [];
  const astroDir = path.join(DIST, '_astro');
  const jpgs = fs.existsSync(astroDir) ? fs.readdirSync(astroDir).filter((f) => /\.jpe?g$/i.test(f) && bases.some((b) => f.startsWith(`${b}.`))) : [];
  for (const f of jpgs) errors.push(`ilustración con transparencia servida en JPG (sin alfa): _astro/${f}. Usa fallbackFormat="png" (o webp) en Media/Picture`);
  info.push(`${bases.length} ilustraciones con alfa; ${jpgs.length} derivados JPG`);
}

info.unshift(
  `${imgs} <img> en ${pages.length} páginas; ${files.length} archivos de imagen en dist/ (${(total / 1048576).toFixed(1)} MB); ` +
    `${files.filter((f) => f.size > BUDGET).length} por encima de ${kb(BUDGET)} (${excepted} en excepciones)`,
);
report('check-images', errors, warnings, info);
