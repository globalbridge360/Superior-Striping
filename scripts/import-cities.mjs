#!/usr/bin/env node
// Importa las páginas de ciudad y de Boise × servicio desde ../contenido/03-ciudades/ a src/data/city-pages/.
//
//   node scripts/import-cities.mjs            escribe los JSON
//   node scripts/import-cities.mjs --check    solo informa (no escribe)
//
// Igual que import-posts.mjs: el repositorio del sitio es público y contenido/ no se publica, así que solo
// pasa lo que sale en la página (texto entre CONTENIDO:INICIO y CONTENIDO:FIN, campos del <head> y el
// bloque JSON-LD). No pasan notas de montaje, keywords, redirecciones ni pendientes del dueño.
//
// El texto se copia literal. Cada sección (<!-- seccion: … -->) se guarda como una lista de bloques:
//   h2 (con su {#id}), h3, p (HTML: enlaces markdown -> <a>), ul/ol, quote (cita + atribución), table, btn.
// Un [[PENDIENTE: …]] no se publica: si es todo el párrafo, el párrafo sale; si va dentro de una frase,
// sale solo el marcador. Cada omisión queda en `omitted` del JSON y se imprime al importar.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, '..', 'contenido', '03-ciudades');
const OUT = join(ROOT, 'src', 'data', 'city-pages');
const CHECK = process.argv.includes('--check');

const FILES = [
  'boise-idaho',
  'meridian-idaho',
  'caldwell-idaho',
  'eagle-idaho',
  'kuna-idaho',
  'star-idaho',
  'boise-idaho--sealcoating',
  'boise-idaho--line-striping',
];

const PENDING = /\s*\[\[PENDIENTE:[^\]]*\]\]/g;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Markdown en línea -> HTML. Solo hay enlaces en el contenido; los externos abren en pestaña nueva.
const inline = (s) =>
  esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
    const external = /^https?:\/\//.test(href);
    return external
      ? `<a href="${href}" target="_blank" rel="noopener">${text}<span class="sr-only"> (opens in a new tab)</span></a>`
      : `<a href="${href}">${text}</a>`;
  });
// Texto plano (FAQ: el acordeón y el schema no llevan enlaces)
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---/);
  const out = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
    out[kv[1]] = v;
  }
  return out;
}

function parse(slug) {
  const src = readFileSync(join(SRC, `${slug}.md`), 'utf8');
  const fm = frontmatter(src);
  const body = src.split('<!-- CONTENIDO:INICIO -->')[1].split('<!-- CONTENIDO:FIN -->')[0];
  const schemaMatch = src.split('## Schema JSON-LD')[1]?.match(/```json\n([\s\S]*?)\n```/);
  const schema = JSON.parse(schemaMatch[1]);
  const omitted = [];

  const sections = [];
  let current = null;
  let h1 = '';
  // Bloques separados por línea en blanco; un comentario de sección o un título abre bloque propio
  const chunks = [];
  let buf = [];
  const flush = () => {
    if (buf.length) chunks.push(buf);
    buf = [];
  };
  for (const raw of body.split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      flush();
      continue;
    }
    if (/^<!-- seccion:/.test(line) || /^#{1,3} /.test(line)) {
      flush();
      chunks.push([line]);
      continue;
    }
    buf.push(line);
  }
  flush();

  for (const lines of chunks) {
    const first = lines[0];
    const sec = first.match(/^<!-- seccion: ([\w-]+) -->/);
    if (sec) {
      current = { name: sec[1], blocks: [] };
      sections.push(current);
      continue;
    }
    if (first.startsWith('# ')) {
      h1 = first.slice(2).trim();
      continue;
    }
    const where = current ? current.name : '(antes de sección)';
    const h = first.match(/^(##|###) (.+?)(?:\s*\{#([\w-]+)\})?$/);
    if (h) {
      current.blocks.push({ type: h[1] === '##' ? 'h2' : 'h3', text: h[2], ...(h[3] ? { id: h[3] } : {}) });
      continue;
    }
    // Pendientes
    const joined = lines.join(' ');
    if (/^\[\[PENDIENTE:[^\]]*\]\]$/.test(joined.trim())) {
      omitted.push({ section: where, kind: 'bloque', text: joined.trim() });
      continue;
    }
    const clean = (s) => {
      const hits = s.match(PENDING);
      if (hits) hits.forEach((x) => omitted.push({ section: where, kind: 'frase', text: x.trim() }));
      return s.replace(PENDING, '');
    };
    if (lines.every((l) => l.startsWith('>'))) {
      const parts = lines.map((l) => l.replace(/^>\s?/, ''));
      const quote = parts[0].trim().replace(/^"|"$/g, '');
      const cite = parts.filter((p, i) => i > 0 && p.trim()).join(' ').trim();
      current.blocks.push({ type: 'quote', quote, cite });
      continue;
    }
    if (lines.every((l) => /^- /.test(l))) {
      current.blocks.push({ type: 'ul', items: lines.map((l) => inline(clean(l.slice(2)))) });
      continue;
    }
    if (lines.every((l) => /^\d+\. /.test(l))) {
      current.blocks.push({ type: 'ol', items: lines.map((l) => inline(clean(l.replace(/^\d+\. /, '')))) });
      continue;
    }
    if (lines.every((l) => l.startsWith('|'))) {
      const rows = lines
        .filter((l) => !/^\|[\s|-]+\|$/.test(l))
        .map((l) => l.slice(1, -1).split('|').map((c) => inline(clean(c.trim()))));
      current.blocks.push({ type: 'table', head: rows[0], rows: rows.slice(1) });
      continue;
    }
    const text = clean(joined);
    const btn = text.match(/^\[([^\]]+)\]\(([^)]+)\)\{\.btn\}\s*(.*)$/);
    if (btn) {
      current.blocks.push({ type: 'btn', label: btn[1], href: btn[2], after: btn[3] ? inline(btn[3]) : '' });
      continue;
    }
    current.blocks.push({ type: 'p', html: inline(text), text: plain(text) });
  }

  // FAQ: pares pregunta (h3) / respuesta en texto plano, igual que el FAQPage del archivo
  const faqSec = sections.find((s) => s.name === 'faq');
  const faq = [];
  if (faqSec) {
    for (const b of faqSec.blocks) {
      if (b.type === 'h3') faq.push({ q: b.text, a: '' });
      else if (b.type === 'p' && faq.length) faq.at(-1).a = [faq.at(-1).a, b.text].filter(Boolean).join(' ');
    }
  }

  if (h1 !== fm.h1) throw new Error(`${slug}: el H1 del contenido no coincide con el del frontmatter`);
  const crumbs = fm.breadcrumb.split('>').map((s) => s.trim());

  return {
    slug,
    url: fm.url,
    canonical: fm.canonical,
    title: fm.title,
    description: fm.meta_description,
    h1: fm.h1,
    ogTitle: fm.og_title,
    ogDescription: fm.og_description,
    robots: fm.robots,
    crumbs,
    updated: fm.actualizado,
    sections,
    faq,
    schema,
    omitted,
  };
}

if (!CHECK) mkdirSync(OUT, { recursive: true });
for (const slug of FILES) {
  const page = parse(slug);
  // El FAQ visible tiene que ser el del schema
  const schemaFaq = page.schema['@graph'].find((n) => n['@type'] === 'FAQPage');
  if (schemaFaq) {
    const diff = schemaFaq.mainEntity.filter((q, i) => q.name !== page.faq[i]?.q || q.acceptedAnswer.text !== page.faq[i]?.a);
    if (diff.length || schemaFaq.mainEntity.length !== page.faq.length) console.warn(`  ! ${slug}: el FAQ visible y el del schema no coinciden`);
  }
  console.log(`${slug}: ${page.sections.length} secciones, ${page.faq.length} preguntas, ${page.omitted.length} pendientes omitidos`);
  for (const o of page.omitted) console.log(`   - [${o.section}] ${o.kind}: ${o.text.slice(0, 110)}`);
  if (!CHECK) writeFileSync(join(OUT, `${slug}.json`), JSON.stringify(page, null, 2) + '\n');
}
