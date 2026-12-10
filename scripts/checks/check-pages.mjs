#!/usr/bin/env node
// Cabecera y contenido de cada página de dist/ (incluida 404.html):
//   - un solo <h1>; <html lang>; <title> (≤ 65) y meta description (≤ 160) presentes y únicos en todo el sitio;
//   - canonical absoluto, autorreferente y con barra final;
//   - robots: noindex solo en /thank-you/, /unsubscribe/, 404 y lo que el manifiesto de contenido marque;
//   - Open Graph básico (og:type, og:title, og:description, og:url = canonical, og:image absoluta);
//   - ninguna cadena de borrador: [[PENDIENTE, lorem, TODO, localhost.
//
// Uso: npm run build && node scripts/checks/check-pages.mjs
import fs from 'node:fs';
import path from 'node:path';
import { listPages, readPage, titleOf, metaContent, canonicalOf, robotsOf, report, ORIGIN, DIST, refPath, decodeEntities } from './lib.mjs';

const TITLE_MAX = 65;
const DESC_MAX = 160;
// noindex esperado aunque el manifiesto no lo diga (utilidades)
const NOINDEX_FIXED = new Set(['/thank-you/', '/unsubscribe/', '/404.html']);
// Cadenas que no pueden llegar a producción. Se buscan en el HTML (texto, atributos y JSON-LD); los <script> que
// no son JSON-LD se excluyen porque traen el código minificado de las librerías.
const FORBIDDEN = [
  { re: /\[\[\s*PENDIENTE/i, label: '[[PENDIENTE' },
  { re: /\blorem\b/i, label: 'lorem' },
  { re: /\bTODO\b/, label: 'TODO' },
  { re: /localhost/i, label: 'localhost' },
];

const manifestPath = refPath('manifest');
const manifest = manifestPath ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : [];
const manifestNoindex = new Set(manifest.filter((m) => /noindex/i.test(m.index ?? '')).map((m) => m.url));

const errors = [];
const warnings = [];
if (!manifestPath) errors.push('No existe contenido/_guia/manifest.json (ni su copia en scripts/checks/ref/): no se puede saber qué páginas marca noindex el contenido');
const titles = new Map();
const descs = new Map();

const routes = [...listPages(), '/404.html'];
for (const route of routes) {
  const html = route === '/404.html' ? fs.readFileSync(path.join(DIST, '404.html'), 'utf8') : readPage(route);
  const where = route;
  const isUtility = route === '/404.html';

  // H1
  const h1s = html.match(/<h1[\s>]/gi) ?? [];
  if (h1s.length !== 1) errors.push(`${where}: ${h1s.length} <h1> (se espera 1)`);

  // lang
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/i)?.[1];
  if (!lang) errors.push(`${where}: <html> sin lang`);
  else if (!/^en(-US)?$/i.test(lang)) errors.push(`${where}: lang="${lang}" (se espera en)`);

  // title y description
  const title = titleOf(html);
  if (!title) errors.push(`${where}: sin <title>`);
  else {
    if (title.length > TITLE_MAX) errors.push(`${where}: <title> de ${title.length} caracteres (máx. ${TITLE_MAX}): "${title}"`);
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(route);
  }
  const desc = metaContent(html, 'description');
  if (!desc) errors.push(`${where}: sin meta description`);
  else {
    if (desc.length > DESC_MAX) errors.push(`${where}: meta description de ${desc.length} caracteres (máx. ${DESC_MAX})`);
    if (!descs.has(desc)) descs.set(desc, []);
    descs.get(desc).push(route);
  }

  // robots
  const robots = robotsOf(html) ?? '';
  const noindex = /noindex/i.test(robots);
  const shouldNoindex = NOINDEX_FIXED.has(route) || manifestNoindex.has(route);
  if (shouldNoindex && !noindex) errors.push(`${where}: debería llevar noindex (robots="${robots}")`);
  if (!shouldNoindex && noindex) errors.push(`${where}: noindex inesperado (robots="${robots}")`);
  if (!shouldNoindex && !/\bindex\b/i.test(robots)) warnings.push(`${where}: sin meta robots explícita`);

  // canonical (la 404 no tiene URL propia)
  const canonical = canonicalOf(html);
  if (!isUtility) {
    const expected = ORIGIN + route;
    if (!canonical) errors.push(`${where}: sin canonical`);
    else if (canonical !== expected) errors.push(`${where}: canonical ${canonical} (se espera ${expected})`);
    else if (!canonical.endsWith('/')) errors.push(`${where}: canonical sin barra final`);
  }

  // Open Graph
  for (const p of ['og:type', 'og:title', 'og:description', 'og:url', 'og:image']) {
    if (!metaContent(html, p)) errors.push(`${where}: sin ${p}`);
  }
  const ogUrl = metaContent(html, 'og:url');
  if (!isUtility && ogUrl && canonical && ogUrl !== canonical) errors.push(`${where}: og:url ${ogUrl} ≠ canonical ${canonical}`);
  const ogImage = metaContent(html, 'og:image');
  if (ogImage && !/^https:\/\//.test(ogImage)) errors.push(`${where}: og:image no es absoluta (${ogImage})`);

  // Cadenas de borrador
  const scan = decodeEntities(html.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, ' '));
  for (const f of FORBIDDEN) {
    const m = scan.match(f.re);
    if (m) {
      const i = m.index ?? 0;
      errors.push(`${where}: contiene "${f.label}" → …${scan.slice(Math.max(0, i - 50), i + 40).replace(/\s+/g, ' ')}…`);
    }
  }
}

for (const [t, rs] of titles) if (rs.length > 1) errors.push(`<title> repetido en ${rs.join(', ')}: "${t}"`);
for (const [d, rs] of descs) if (rs.length > 1) errors.push(`meta description repetida en ${rs.join(', ')}: "${d.slice(0, 80)}…"`);

report('check-pages', errors, warnings, [`${routes.length} páginas (incluida 404.html); manifiesto: ${manifest.length} entradas`]);
