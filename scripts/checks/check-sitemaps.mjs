#!/usr/bin/env node
// Sitemaps XML, llms.txt y robots.txt de dist/:
//   - sitemap.xml es un índice válido y cada sitemap hijo existe y es un <urlset> válido (XML bien formado,
//     <loc> absoluta con el dominio y barra final, <lastmod> AAAA-MM-DD);
//   - toda URL de los sitemaps existe en dist/, no lleva noindex y su canonical es ella misma; ninguna repetida;
//   - toda página indexable de dist/ está en algún sitemap;
//   - el <lastmod> de cada post es el dateModified de su BlogPosting (una sola fecha por post);
//   - llms.txt existe y cada URL del dominio que cita existe en dist/;
//   - robots.txt existe, no bloquea el sitio y su línea Sitemap apunta al índice real.
//
// Uso: npm run build && node scripts/checks/check-sitemaps.mjs
import fs from 'node:fs';
import path from 'node:path';
import { DIST, ORIGIN, listPages, readPage, robotsOf, canonicalOf, existsInDist, jsonLdBlocks, report } from './lib.mjs';

const errors = [];
const warnings = [];
const info = [];
const read = (f) => (fs.existsSync(path.join(DIST, f)) ? fs.readFileSync(path.join(DIST, f), 'utf8') : null);

/** Comprobación de buena formación sin dependencias: etiquetas equilibradas, entidades válidas, un solo elemento raíz. */
function wellFormed(xml) {
  const body = xml.replace(/^﻿?<\?xml[^?]*\?>\s*/, '');
  if (!/^<[a-zA-Z]/.test(body)) return 'falta el elemento raíz o hay texto antes';
  if (/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(body)) return 'hay un & sin escapar';
  const stack = [];
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w:.-]*)([^>]*?)(\/?)>|<!--[\s\S]*?-->/g)) {
    if (m[0].startsWith('<!--')) continue;
    const [, close, name, , self] = m;
    if (self) continue;
    if (close) {
      const top = stack.pop();
      if (top !== name) return `</${name}> cierra <${top ?? '(nada)'}>`;
      if (stack.length === 0 && body.slice(m.index + m[0].length).trim()) return 'contenido después del elemento raíz';
    } else stack.push(name);
  }
  return stack.length ? `sin cerrar: <${stack.join('>, <')}>` : null;
}
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);

// Índice
const index = read('sitemap.xml');
const inSitemaps = new Map(); // ruta -> archivo
const lastmods = new Map(); // ruta -> <lastmod>
if (!index) errors.push('falta dist/sitemap.xml');
else {
  const bad = wellFormed(index);
  if (bad) errors.push(`sitemap.xml mal formado: ${bad}`);
  if (!/<sitemapindex[\s>]/.test(index)) errors.push('sitemap.xml no es un <sitemapindex>');
  const children = locs(index);
  if (!children.length) errors.push('sitemap.xml no lista ningún sitemap');
  for (const loc of children) {
    if (!loc.startsWith(ORIGIN + '/')) { errors.push(`sitemap.xml: <loc> fuera del dominio: ${loc}`); continue; }
    const file = loc.slice(ORIGIN.length + 1);
    const xml = read(file);
    if (!xml) { errors.push(`sitemap.xml apunta a ${file}, que no existe en dist/`); continue; }
    const badChild = wellFormed(xml);
    if (badChild) errors.push(`${file} mal formado: ${badChild}`);
    if (!/<urlset[\s>]/.test(xml)) errors.push(`${file} no es un <urlset>`);
    for (const lm of xml.matchAll(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/g)) if (!/^\d{4}-\d{2}-\d{2}(T[\d:.+-]+Z?)?$/.test(lm[1])) errors.push(`${file}: <lastmod> no válido "${lm[1]}"`);
    for (const u of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) lastmods.set(locs(u[0])[0]?.slice(ORIGIN.length), u[0].match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/)?.[1]);
    const urls = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map((u) => locs(u[0])[0]).filter(Boolean);
    info.push(`${file}: ${urls.length} URLs`);
    for (const u of urls) {
      if (!u.startsWith(ORIGIN + '/')) { errors.push(`${file}: URL fuera del dominio ${u}`); continue; }
      const route = u.slice(ORIGIN.length);
      if (!route.endsWith('/')) errors.push(`${file}: ${u} sin barra final`);
      if (inSitemaps.has(route)) errors.push(`${route} aparece en ${inSitemaps.get(route)} y en ${file}`);
      inSitemaps.set(route, file);
      if (!existsInDist(route)) { errors.push(`${file}: ${route} no existe en dist/`); continue; }
      const html = readPage(route);
      if (/noindex/i.test(robotsOf(html) ?? '')) errors.push(`${file}: ${route} lleva noindex`);
      const can = canonicalOf(html);
      if (can && can !== u) errors.push(`${file}: ${route} tiene canonical ${can}`);
    }
  }
}

// Toda página indexable está en un sitemap
for (const route of listPages()) {
  const html = readPage(route);
  if (/noindex/i.test(robotsOf(html) ?? '')) continue;
  if (!inSitemaps.has(route)) errors.push(`${route} es indexable y no está en ningún sitemap`);
}

// La fecha de cada post en el sitemap es la que declara la propia página
let dated = 0;
for (const [route, lastmod] of lastmods) {
  if (!route || !existsInDist(route)) continue;
  const post = jsonLdBlocks(readPage(route))
    .flatMap((b) => { try { const d = JSON.parse(b); return d['@graph'] ?? [d]; } catch { return []; } })
    .find((n) => n['@type'] === 'BlogPosting');
  if (!post) continue;
  dated++;
  if (post.dateModified?.slice(0, 10) !== lastmod?.slice(0, 10)) errors.push(`${route}: <lastmod> ${lastmod} y dateModified ${post.dateModified} no coinciden`);
}
if (inSitemaps.size && !dated) errors.push('ningún post con BlogPosting en los sitemaps: no se pudo comparar su fecha');
info.push(`posts con la misma fecha en el sitemap y en la página: ${dated}`);

// llms.txt
const llms = read('llms.txt');
if (!llms) errors.push('falta dist/llms.txt');
else {
  if (!/^# /m.test(llms)) errors.push('llms.txt sin título "# …"');
  const urls = [...new Set([...llms.matchAll(/https?:\/\/(?:www\.)?superior-striping\.com(\/[^\s)\]>"']*)?/g)].map((m) => m[1] || '/'))];
  for (const r of urls) if (!existsInDist(r)) errors.push(`llms.txt cita ${ORIGIN}${r}, que no existe en dist/`);
  info.push(`llms.txt: ${urls.length} URLs del dominio`);
}

// robots.txt
const robots = read('robots.txt');
if (!robots) errors.push('falta dist/robots.txt');
else {
  const sm = [...robots.matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map((m) => m[1]);
  if (!sm.length) errors.push('robots.txt sin línea Sitemap');
  for (const s of sm) {
    if (!s.startsWith(ORIGIN + '/')) errors.push(`robots.txt: Sitemap fuera del dominio (${s})`);
    else if (!existsInDist(s.slice(ORIGIN.length))) errors.push(`robots.txt: Sitemap ${s} no existe en dist/`);
  }
  if (!sm.includes(`${ORIGIN}/sitemap.xml`)) errors.push(`robots.txt no apunta a ${ORIGIN}/sitemap.xml`);
  // Grupo de User-agent: * sin "Disallow: /" a secas
  for (const g of robots.split(/\n(?=\s*User-agent:)/i)) {
    if (/User-agent:\s*\*/i.test(g) && /^\s*Disallow:\s*\/\s*$/im.test(g)) errors.push('robots.txt bloquea todo el sitio (Disallow: /) para User-agent: *');
  }
}

report('check-sitemaps', errors, warnings, info);
