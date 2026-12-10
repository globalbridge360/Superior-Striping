// Utilidades compartidas de las comprobaciones sobre dist/ (sin dependencias).
// Las usan check-links.mjs, check-graph.mjs, check-schema.mjs y check-redirects.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SITIO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DIST = path.join(SITIO, 'dist');
export const PROYECTO = path.resolve(SITIO, '..');
export const ORIGIN = 'https://superior-striping.com';

/**
 * Archivos de referencia que viven fuera de sitio/ (en la carpeta del proyecto) y que algunas comprobaciones leen.
 * En local se usa el original de ../rediseno o ../contenido. En CI (el repositorio solo contiene sitio/) se usa la
 * copia de scripts/checks/ref/, que `npm run check:sync-refs` pone al día; run-all.mjs avisa si se ha quedado atrás.
 */
export const REF_FILES = {
  sitemapFinal: 'rediseno/sitemap-final.csv',
  inventario: 'rediseno/inventario-urls.csv',
  manifest: 'contenido/_guia/manifest.json',
};
export const REF_SNAPSHOT_DIR = path.join(SITIO, 'scripts', 'checks', 'ref');
export const refSnapshotPath = (rel) => path.join(REF_SNAPSHOT_DIR, rel.replaceAll('/', '__'));
/** Ruta del archivo de referencia: el original si existe, si no la copia del repositorio (o null). */
export function refPath(key) {
  const rel = REF_FILES[key];
  const original = path.join(PROYECTO, rel);
  if (fs.existsSync(original)) return original;
  const snap = refSnapshotPath(rel);
  return fs.existsSync(snap) ? snap : null;
}

/** Rutas de dist/ con index.html → '/ruta/' (incluye '/'). */
export function listPages(dist = DIST) {
  const out = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name === 'index.html') {
        const rel = path.relative(dist, path.dirname(p)).split(path.sep).join('/');
        out.push(rel ? `/${rel}/` : '/');
      }
    }
  };
  if (!fs.existsSync(dist)) throw new Error(`No existe ${dist}: ejecuta antes npm run build`);
  walk(dist);
  if (out.length === 0) throw new Error(`${dist} no tiene páginas: ¿falló el build?`);
  return out.sort();
}

export function readPage(route, dist = DIST) {
  return fs.readFileSync(path.join(dist, route, 'index.html'), 'utf8');
}

/** ¿Existe un archivo en dist/ para esta ruta (página o estático)? */
export function existsInDist(p, dist = DIST) {
  const clean = decodeURIComponent(p.split('#')[0].split('?')[0]);
  if (clean.endsWith('/')) return fs.existsSync(path.join(dist, clean, 'index.html'));
  return fs.existsSync(path.join(dist, clean)) && fs.statSync(path.join(dist, clean)).isFile();
}

export function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

export function textOf(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      // Etiquetas en línea sin espacio (un enlace dentro de una frase no parte la palabra ni la puntuación)
      .replace(/<\/?(a|strong|em|b|i|span|abbr|code|small|sup|sub|mark|time)\b[^>]*>/gi, '')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? decodeEntities(m[2] ?? m[3] ?? '') : null;
}

/**
 * Regiones del documento: header (antes de <main>), main, footer (después de </main>).
 * Devuelve offsets para clasificar cada enlace.
 */
export function regions(html) {
  const mainStart = html.search(/<main[\s>]/i);
  const mainEnd = html.search(/<\/main>/i);
  return { mainStart, mainEnd };
}

/** Todos los <a href> con texto visible, región y si está dentro de las migas. */
export function anchors(html) {
  const { mainStart, mainEnd } = regions(html);
  // Rango de las migas (nav aria-label="Breadcrumb")
  const crumbs = [];
  for (const m of html.matchAll(/<nav[^>]*aria-label="Breadcrumb"[^>]*>[\s\S]*?<\/nav>/gi)) crumbs.push([m.index, m.index + m[0].length]);
  const out = [];
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const tag = `<a ${m[1]}>`;
    const href = attr(tag, 'href');
    if (href == null) continue;
    const i = m.index;
    const region = mainStart >= 0 && i > mainStart && i < mainEnd ? 'main' : i <= mainStart ? 'header' : 'footer';
    const inCrumbs = crumbs.some(([a, b]) => i >= a && i < b);
    const text = textOf(m[2]) || attr(tag, 'aria-label') || '';
    out.push({ href, text, region, inCrumbs, cls: attr(tag, 'class') || '', raw: tag });
  }
  return out;
}

export function ids(html) {
  const s = new Set();
  for (const m of html.matchAll(/\sid\s*=\s*"([^"]+)"/gi)) s.add(decodeEntities(m[1]));
  for (const m of html.matchAll(/<a\b[^>]*\sname\s*=\s*"([^"]+)"/gi)) s.add(decodeEntities(m[1]));
  return s;
}

export function jsonLdBlocks(html) {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
}

export function metaContent(html, name) {
  const re = new RegExp(`<meta[^>]*(?:name|property)="${name}"[^>]*>`, 'i');
  const m = html.match(re);
  return m ? attr(m[0], 'content') : null;
}

export function titleOf(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeEntities(m[1]).trim() : null;
}

export function canonicalOf(html) {
  const m = html.match(/<link[^>]*rel="canonical"[^>]*>/i);
  return m ? attr(m[0], 'href') : null;
}

export function robotsOf(html) {
  return metaContent(html, 'robots');
}

/** CSV mínimo con comillas dobles (RFC 4180). */
export function parseCsv(text) {
  const rows = [];
  let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

/** Resultado común: imprime y fija el código de salida. */
export function report(name, errors, warnings = [], info = []) {
  for (const l of info) console.log(l);
  for (const w of warnings) console.log(`AVISO  ${w}`);
  for (const e of errors) console.log(`ERROR  ${e}`);
  console.log(`\n${name}: ${errors.length} errores, ${warnings.length} avisos`);
  if (errors.length) process.exitCode = 1;
}
