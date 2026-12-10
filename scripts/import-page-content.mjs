#!/usr/bin/env node
// Convierte el texto de una página de contenido/ (entre CONTENIDO:INICIO y CONTENIDO:FIN) en JSON estructurado
// en src/data/page-content/<slug>.json, para que la página lo monte sin copiar a mano.
//   node scripts/import-page-content.mjs            todas las páginas de la lista
//   node scripts/import-page-content.mjs --check    solo informa
// Solo pasa lo que sale en la página: nada de notas de montaje, imágenes ni pendientes. Los párrafos [[PENDIENTE]] se omiten y se listan.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, '..', 'contenido');
const OUT = join(ROOT, 'src', 'data', 'page-content');
const CHECK = process.argv.includes('--check');

const PAGES = [
  ['driveway-sealcoating', '06-fase-2/driveway-sealcoating.md'],
  ['sealcoating-cost', '06-fase-2/sealcoating-cost.md'],
  ['asphalt-paving', '06-fase-2/asphalt-paving.md'],
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function inline(md) {
  return esc(md)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => {
      const ext = /^https?:/.test(h);
      return `<a class="text-link" href="${h}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
const plain = (md) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\{#[^}]+\}/g, '').trim();

function frontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const d = {};
  for (const l of m[1].split('\n')) {
    const k = l.match(/^([a-z_0-9]+):\s*(.*)$/i);
    if (k) d[k[1]] = k[2].trim().replace(/^"(.*)"$/, '$1');
  }
  return d;
}

function blocksOf(text, pending) {
  const out = [];
  const lines = text.split('\n');
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim() || /^<!--/.test(l.trim())) { i++; continue; }
    if (/^#{2,4} /.test(l)) {
      const lvl = l.match(/^(#+)/)[1].length;
      out.push({ t: `h${lvl}`, text: plain(l.replace(/^#+\s*/, '')), id: (l.match(/\{#([^}]+)\}/) ?? [])[1] });
      i++; continue;
    }
    if (/^\[\[PENDIENTE/.test(l.trim())) { pending.push(l.trim().slice(0, 140)); i++; continue; }
    if (/^\s*\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        if (!/^\s*\|[\s\-|:]+\|\s*$/.test(lines[i])) rows.push(lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim())));
        i++;
      }
      out.push({ t: 'table', head: rows[0], rows: rows.slice(1) });
      continue;
    }
    if (/^[-*] /.test(l)) {
      const items = [];
      while (i < lines.length && /^[-*] /.test(lines[i])) { items.push(inline(lines[i].replace(/^[-*] /, ''))); i++; }
      out.push({ t: 'ul', items });
      continue;
    }
    if (/^\d+\. /.test(l)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) { items.push(inline(lines[i].replace(/^\d+\. /, ''))); i++; }
      out.push({ t: 'ol', items });
      continue;
    }
    if (/^> /.test(l)) { out.push({ t: 'quote', html: inline(l.replace(/^> /, '').trim()) }); i++; continue; }
    // párrafo: líneas seguidas hasta una en blanco
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,4} |\s*\||[-*] |\d+\. |> |<!--)/.test(lines[i])) { buf.push(lines[i].trim()); i++; }
    const p = buf.join(' ');
    if (/\{\.btn\}/.test(p)) continue; // botones: los pone el sitio
    if (/^\[4\.9 stars/.test(p)) { out.push({ t: 'rating' }); continue; }
    if (/^Updated /.test(p)) { out.push({ t: 'updated', text: p }); continue; }
    if (/\[\[PENDIENTE/.test(p)) { pending.push(p.slice(0, 140)); continue; }
    out.push({ t: 'p', html: inline(p), text: plain(p) });
  }
  return out;
}

for (const [slug, file] of PAGES) {
  const raw = readFileSync(join(SRC, file), 'utf8');
  const fm = frontmatter(raw);
  const body = raw.split('<!-- CONTENIDO:INICIO -->')[1].split('<!-- CONTENIDO:FIN -->')[0];
  const parts = body.split(/<!--\s*seccion:\s*([a-z0-9-]+)[^>]*-->/);
  const h1 = (parts[0].match(/^# (.+)$/m) ?? [])[1]?.trim();
  if (h1 !== fm.h1) throw new Error(`${slug}: el H1 del copy no coincide con el frontmatter`);
  const pending = [];
  const sections = [];
  for (let i = 1; i < parts.length; i += 2) sections.push({ id: parts[i], blocks: blocksOf(parts[i + 1], pending) });
  const sm = raw.match(/## Schema JSON-LD\s*```json\n([\s\S]*?)\n```/);
  const json = {
    schema: sm ? JSON.parse(sm[1]) : null,
    meta: {
      url: fm.url, title: fm.title, description: fm.meta_description, h1: fm.h1, ogTitle: fm.og_title, ogDescription: fm.og_description,
      robots: fm.robots, updated: fm.actualizado, fase: fm.fase,
    },
    sections,
  };
  console.log(`${slug}: ${sections.length} secciones, ${pending.length} PENDIENTE omitidos, fase ${fm.fase}`);
  for (const p of pending) console.log('  PENDIENTE omitido:', p);
  if (!CHECK) {
    mkdirSync(OUT, { recursive: true });
    writeFileSync(join(OUT, `${slug}.json`), JSON.stringify(json, null, 1) + '\n');
  }
}
