#!/usr/bin/env node
// Cobertura frente al plan del sitio:
//   - cada URL de ../rediseno/sitemap-final.csv (fase L de lanzamiento y P2 ya construidas) existe en dist/;
//     /ada-fire-lane-striping/ es la única pendiente conocida: se informa como PENDIENTE ESPERADA, no como error
//     (si aparece en dist/, el aviso pide quitarla de la lista);
//   - title y H1 de cada página coinciden con ../contenido/_guia/manifest.json. Los posts que el manifiesto marca
//     "(conserva el actual…)" no tienen valor que comparar y se listan como informativos.
//     El H1 se compara literal; si solo cambia la caja (el sitio escribe los títulos en formato oración, DESIGN.md §9)
//     sigue siendo error, para que la diferencia la decida contenido y no el test.
//
// Uso: npm run build && node scripts/checks/check-coverage.mjs
import fs from 'node:fs';
import { readPage, existsInDist, parseCsv, titleOf, decodeEntities, report, refPath, REF_FILES } from './lib.mjs';

const EXPECTED_PENDING = new Set(['/ada-fire-lane-striping/']);
const csvPath = refPath('sitemapFinal');
const manifestPath = refPath('manifest');

const errors = [];
const warnings = [];
const info = [];

if (!csvPath) errors.push(`No existe ${REF_FILES.sitemapFinal} (ni su copia en scripts/checks/ref/)`);
if (!manifestPath) errors.push(`No existe ${REF_FILES.manifest} (ni su copia en scripts/checks/ref/)`);
if (errors.length) {
  report('check-coverage', errors);
  process.exit();
}

const rows = parseCsv(fs.readFileSync(csvPath, 'utf8')).filter((r) => r.url);
const manifest = new Map(JSON.parse(fs.readFileSync(manifestPath, 'utf8')).map((m) => [m.url, m]));
const norm = (s) => decodeEntities(s).replace(/\s+/g, ' ').trim();
const h1sOf = (html) => [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => norm(m[1].replace(/<[^>]+>/g, '')));

let built = 0;
const pending = [];
for (const r of rows) {
  const url = r.url.trim();
  const fase = r.fase.trim();
  if (!['L', 'P2'].includes(fase)) {
    info.push(`(fase ${fase}) ${url}: fuera de las fases de lanzamiento, no se comprueba`);
    continue;
  }
  if (!existsInDist(url)) {
    if (EXPECTED_PENDING.has(url)) pending.push(url);
    else errors.push(`${url} (fase ${fase}) no existe en dist/`);
    continue;
  }
  if (EXPECTED_PENDING.has(url)) warnings.push(`${url} ya existe en dist/: quítala de EXPECTED_PENDING`);
  built++;

  const m = manifest.get(url);
  if (!m) {
    errors.push(`${url}: no está en manifest.json`);
    continue;
  }
  const html = readPage(url);
  const title = norm(titleOf(html) ?? '');
  const h1 = h1sOf(html);
  if (/^\(conserva/i.test(m.title)) info.push(`${url}: title "conserva el actual" en el manifiesto; el sitio usa "${title}"`);
  else if (title !== norm(m.title)) errors.push(`${url}: title "${title}" ≠ manifiesto "${m.title}"`);
  if (/^\(conserva/i.test(m.h1)) info.push(`${url}: H1 "conserva el actual" en el manifiesto; el sitio usa "${h1[0] ?? ''}"`);
  else if (h1.length !== 1 || h1[0] !== norm(m.h1)) {
    const caseOnly = h1.length === 1 && h1[0].toLowerCase() === norm(m.h1).toLowerCase();
    errors.push(`${url}: H1 "${h1.join(' | ')}" ≠ manifiesto "${m.h1}"${caseOnly ? ' (solo cambia la caja)' : ''}`);
  }
}

for (const url of manifest.keys()) if (!rows.some((r) => r.url.trim() === url)) warnings.push(`${url}: está en manifest.json y no en sitemap-final.csv`);

info.unshift(`${rows.length} URLs en sitemap-final.csv; ${built} construidas; pendientes esperadas: ${pending.join(', ') || 'ninguna'}`);
for (const u of pending) info.push(`PENDIENTE ESPERADA  ${u} (fase 2, sin construir)`);
report('check-coverage', errors, warnings, info);
