#!/usr/bin/env node
// Importa los posts del blog desde ../contenido/05-blog/ a src/content/posts/.
//
//   node scripts/import-posts.mjs            escribe los archivos
//   node scripts/import-posts.mjs --check    solo informa (no escribe)
//
// El repositorio del sitio es público y contenido/ no se publica, así que aquí se copia solo lo que
// sale en la página: el texto entre CONTENIDO:INICIO y CONTENIDO:FIN y los campos del frontmatter que
// van al <head>. No pasan las "Notas de montaje", keywords, fase, estado, redirecciones ni pendientes.
//
// Qué resuelve:
//   <!-- seccion: hero | autor -->        línea de autor y fecha        -> frontmatter `byline`
//   <!-- seccion: respuesta-directa -->   bloque de respuesta           -> <div class="post-answer">
//   <!-- seccion: datos-clave -->         ficha de datos                -> <aside class="post-facts">
//   <!-- seccion: faq -->                 preguntas                     -> frontmatter `faq` (acordeón + FAQPage)
//   <!-- seccion: cta -->                 cierre                        -> frontmatter `cta` ({.btn} = botón del sitio)
//   resto de marcadores                   prosa; el id sirve para colocar las fotos de la tabla "Imágenes"
//   {#id} tras un título                  <hN id="…">
//   tabla "Imágenes"                      claves de src/data/images.ts  -> `hero`, `image` y figuras en el cuerpo
//   tabla "Enlaces internos"              primer destino que es página de servicio -> `service`
//   blog.md                               tema, extracto y fecha de publicación de cada post
//
// Un [[PENDIENTE]] dentro del copy deja el post fuera (y borra su archivo si existía). En la tabla de
// imágenes no: esa fila se ignora.
// Excepción: los posts de OMIT_PENDING se publican sin los párrafos [[PENDIENTE]] (cada uno es un párrafo suelto, sin
// dejar frases a medias). Lo omitido se imprime al importar y va al informe de la página.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, '..', 'contenido', '05-blog');
const OUT = join(ROOT, 'src', 'content', 'posts');
const CHECK = process.argv.includes('--check');

// Páginas de servicio a las que puede llevar un post (las de contenido/02-servicios y fase 2).
const SERVICE_URLS = [
  '/sealcoating/',
  '/parking-lot-sealcoating/',
  '/line-striping/',
  '/crack-filling/',
  '/asphalt-patching/',
  '/bollards-parking-blocks-signage/',
  '/rock-hauling/',
  '/gravel-driveway-repair/',
  '/recycled-asphalt-driveways/',
  '/parking-lot-maintenance/',
];

// Posts que se publican sin sus párrafos [[PENDIENTE]] (decisión 2026-12-09): el dato que falta no se inventa.
const OMIT_PENDING = new Set(['rain-after-driveway-sealcoating-idaho', 'driveway-gravel-delivery-idaho']);

// Fotos elegidas a mano cuando la tabla "Imágenes" pide una que no está en el catálogo.
// Solo fotos que muestran lo que el post explica; si no hay, el post va sin foto.
const PHOTO_OVERRIDES = {
  // La cabecera publicada no está en el catálogo; la tabla del post da svcCrack y blogCrack para el caucho caliente.
  'asphalt-crack-repair-idaho-driveways': { hero: 'svcCrack', image: 'blogCrack' },
  // La home ya presenta este post con blogAda (plantilla de símbolo accesible: trabajo de striping).
  'how-to-choose-line-striping-company': { hero: 'blogAda', image: 'blogAda' },
};

// ---------- utilidades ----------

function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error('sin frontmatter');
  const data = {};
  let listKey = null;
  for (const line of m[1].split('\n')) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      data[listKey].push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([a-z_0-9]+):\s*(.*)$/i);
    if (!kv) continue;
    const [, key, value] = kv;
    if (value === '') {
      data[key] = [];
      listKey = key;
    } else if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value.slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean);
      listKey = null;
    } else {
      data[key] = unquote(value);
      listKey = null;
    }
  }
  return { data, rest: raw.slice(m[0].length) };
}
const unquote = (s) => (/^".*"$/.test(s) ? JSON.parse(s) : /^'.*'$/.test(s) ? s.slice(1, -1) : s);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Markdown en línea (enlaces, negrita, cursiva) a HTML, para los textos cortos que van al frontmatter. */
function inlineHtml(md) {
  return esc(md)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => `<a href="${href.replace(/"/g, '&quot;')}">${text}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
}
const plain = (md) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').trim();
const paragraphs = (md) => md.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function tableRows(md, heading) {
  const re = new RegExp(`^## ${heading}\\s*$`, 'm');
  const start = md.search(re);
  if (start < 0) return [];
  const block = md.slice(start).split(/\n## /)[0];
  return block
    .split('\n')
    .filter((l) => l.startsWith('|') && !/^\|\s*-/.test(l))
    .slice(1)
    .map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
}

// ---------- catálogo de fotos (claves y archivos de src/data/images.ts) ----------

function loadCatalog() {
  const ts = readFileSync(join(ROOT, 'src', 'data', 'images.ts'), 'utf8');
  const fileOfVar = {};
  for (const m of ts.matchAll(/^import (\w+) from '\.\.\/assets\/img\/([^']+)';/gm)) fileOfVar[m[1]] = m[2];
  const keys = [];
  const keyOfFile = {};
  for (const m of ts.matchAll(/^  (\w+): \{\s*\n\s+src: (\w+),/gm)) {
    keys.push(m[1]);
    if (fileOfVar[m[2]]) keyOfFile[fileOfVar[m[2]]] = m[1];
  }
  return { keys, keyOfFile };
}

/** Clave del catálogo que nombra una celda "Qué foto" (por clave entre comillas invertidas o por nombre de archivo). */
function resolvePhoto(cell, catalog) {
  if (/\[\[PENDIENTE/.test(cell) || /No existe en/.test(cell)) return null;
  const ticks = [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  // "en el sitio nuevo, X" manda sobre el archivo del post publicado
  for (const t of ticks) if (catalog.keys.includes(t)) return t;
  for (const t of ticks) if (catalog.keyOfFile[t]) return catalog.keyOfFile[t];
  return null;
}

// ---------- blog.md: tema, extracto y fecha de cada post ----------

function loadHub() {
  const raw = readFileSync(join(SRC, 'blog.md'), 'utf8');
  const body = raw.split('<!-- CONTENIDO:INICIO -->')[1].split('<!-- CONTENIDO:FIN -->')[0];
  const meta = {};
  let topic = null;
  let order = 0;
  const lines = body.split('\n');
  lines.forEach((line, i) => {
    const h2 = line.match(/^## (.+?) \{#([a-z0-9-]+)\}\s*$/);
    if (h2) topic = { id: h2[2], label: h2[1] };
    else if (/^## /.test(line)) topic = null;
    const h3 = line.match(/^### \[(.+)\]\((\/[^)]+\/)\)\s*$/);
    if (h3 && topic) {
      const excerpt = lines.slice(i + 1).find((l) => l.trim() !== '');
      meta[h3[2]] = { topic: topic.id, topicLabel: topic.label, excerpt: plain(excerpt ?? ''), order: order++ };
    }
  });
  for (const [url, date] of tableRows(raw.replace(/^Fechas de publicación[^\n]*\n/m, '## Fechas\n'), 'Fechas')) {
    if (meta[url]) meta[url].published = date;
  }
  return meta;
}

// ---------- un post ----------

function importPost(file, hub, catalog) {
  const raw = readFileSync(join(SRC, file), 'utf8');
  const slug = basename(file, '.md');
  const { data: fm, rest } = parseFrontmatter(raw);
  if (!rest.includes('<!-- CONTENIDO:INICIO -->') || !rest.includes('<!-- CONTENIDO:FIN -->')) throw new Error('faltan los marcadores CONTENIDO');
  let copy = rest.split('<!-- CONTENIDO:INICIO -->')[1].split('<!-- CONTENIDO:FIN -->')[0];
  const omitted = [];
  if (OMIT_PENDING.has(slug)) {
    copy = copy
      .split(/\n{2,}/)
      .filter((block) => {
        if (!/\[\[PENDIENTE/.test(block)) return true;
        omitted.push(block.trim().slice(0, 110));
        return false;
      })
      .join('\n\n');
  }

  const pending = copy.match(/\[\[PENDIENTE:?\s*([^\]]*)\]\]/);
  if (pending) return { slug, skipped: `[[PENDIENTE]] dentro del copy: "${pending[1].slice(0, 110)}…"` };
  if (fm.url !== `/${slug}/`) throw new Error(`la url del frontmatter (${fm.url}) no coincide con el archivo`);
  // La ruta dinámica src/pages/[slug]/ cede ante las estáticas: un post con el slug de una página existente no se vería
  if (existsSync(join(ROOT, 'src', 'pages', slug))) throw new Error(`ya existe la página estática src/pages/${slug}/: el post quedaría tapado`);
  if (/—/.test(copy)) throw new Error('raya larga en el copy');

  // Trozos por marcador de sección
  const parts = copy.split(/<!--\s*seccion:\s*([a-z0-9-]+)\s*-->/);
  const h1 = (parts[0].match(/^# (.+)$/m) ?? [])[1]?.trim();
  if (h1 !== fm.h1) throw new Error(`el H1 del copy no coincide con el frontmatter: "${h1}"`);
  const sections = [];
  for (let i = 1; i < parts.length; i += 2) sections.push({ id: parts[i], md: parts[i + 1].trim() });

  // Fotos: tabla "Imágenes"
  const imageRows = tableRows(rest, 'Imágenes').map(([slot, photo]) => ({ slot, key: resolvePhoto(photo ?? '', catalog) }));
  const headerRow = imageRows.find((r) => /^cabecera/i.test(r.slot));
  const override = PHOTO_OVERRIDES[slug] ?? {};
  const hero = override.hero ?? headerRow?.key ?? null;
  const image = override.image ?? headerRow?.key ?? imageRows.find((r) => r.key)?.key ?? null;
  // Figuras del cuerpo: la fila nombra una sección ("Sección tabla", "Junto a la tabla de factores")
  const figures = {};
  const used = new Set([hero]);
  for (const row of imageRows) {
    if (!row.key || row === headerRow || used.has(row.key)) continue;
    const wanted = slugify(row.slot.replace(/^(sección|seccion|junto a la|junto a)\s+/i, '').replace(/\(.*?\)/g, ''));
    const target = sections.find((s) => !['hero', 'autor', 'respuesta-directa', 'datos-clave', 'faq', 'cta'].includes(s.id) && wanted && (s.id === wanted || wanted.split('-').includes(s.id) || s.id.includes(wanted)));
    if (target && !figures[target.id]) {
      figures[target.id] = row.key;
      used.add(row.key);
    }
  }

  let byline = null;
  let faq = null;
  let cta = null;
  const body = [];
  for (const s of sections) {
    if (s.id === 'hero' || s.id === 'autor') {
      byline = plain(s.md);
    } else if (s.id === 'respuesta-directa') {
      body.push(`<div class="post-answer">\n\n${s.md}\n\n</div>`);
    } else if (s.id === 'datos-clave') {
      body.push(`<aside class="post-facts">\n\n${s.md}\n\n</aside>`);
    } else if (s.id === 'faq') {
      const [head, ...qs] = s.md.split(/^### /m);
      faq = {
        title: (head.match(/^## (.+)$/m) ?? [])[1]?.trim(),
        items: qs.map((q) => {
          const [question, ...answer] = q.split('\n');
          const a = paragraphs(answer.join('\n')).join(' ');
          if (/\]\(|\*\*|^\s*[-|]/m.test(a)) throw new Error(`la respuesta de "${question}" lleva markdown: el acordeón y FAQPage esperan texto plano`);
          return { q: question.trim(), a };
        }),
      };
    } else if (s.id === 'cta') {
      const title = (s.md.match(/^## (.+)$/m) ?? [])[1]?.trim();
      const btn = s.md.match(/\[([^\]]+)\]\(([^)]+)\)\{\.btn\}/);
      // El botón es el del sitio (cta de src/data/site.ts) y el teléfono va a su lado: fuera la línea del botón y la del teléfono
      const text = paragraphs(s.md.replace(/^## .+$/m, ''))
        .filter((p) => !/\{\.btn\}/.test(p) && !/^or call \[[^\]]+\]\(tel:[^)]+\)\.?$/i.test(p))
        .map(inlineHtml);
      cta = { title, text, buttonLabel: btn?.[1] ?? null, buttonHref: btn?.[2] ?? null };
    } else {
      let md = s.md.replace(/^(#{2,4}) (.+?) \{#([a-z0-9-]+)\}\s*$/gm, (_, h, t, id) => `<h${h.length} id="${id}">${inlineHtml(t)}</h${h.length}>`);
      if (figures[s.id]) md += `\n\n<figure data-post-image="${figures[s.id]}"></figure>`;
      body.push(md);
    }
  }
  if (/\{\.btn\}|\{#/.test(body.join('\n'))) throw new Error('queda un marcador {.btn} o {#id} sin resolver en el cuerpo');
  if (!byline) throw new Error('falta la línea de autor (seccion hero o autor)');

  const info = hub[fm.url];
  if (!info) throw new Error('el post no aparece en blog.md (sin tema ni extracto)');
  const published = fm.fecha_publicacion_original ?? info.published;
  if (!published) throw new Error('sin fecha de publicación original (frontmatter o tabla de blog.md)');

  const service = tableRows(rest, 'Enlaces internos').map((r) => r[1]).find((d) => SERVICE_URLS.includes(d)) ?? null;

  const front = {
    title: fm.title,
    description: fm.meta_description,
    h1: fm.h1,
    ogTitle: fm.og_title,
    ogDescription: fm.og_description,
    robots: fm.robots,
    published,
    updated: fm.actualizado,
    byline,
    topic: info.topic,
    topicLabel: info.topicLabel,
    order: info.order,
    excerpt: info.excerpt,
    service,
    hero,
    image,
    faq,
    cta,
  };
  for (const k of Object.keys(front)) if (front[k] == null) delete front[k];
  const yaml = Object.entries(front).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n');
  const out = `---\n${yaml}\n---\n\n${body.join('\n\n')}\n`;
  return { slug, out, front, figures, omitted };
}

// ---------- ejecución ----------

const catalog = loadCatalog();
const hub = loadHub();
const files = readdirSync(SRC).filter((f) => f.endsWith('.md') && f !== 'blog.md').sort();
if (!CHECK) mkdirSync(OUT, { recursive: true });

const done = [];
const skipped = [];
for (const file of files) {
  let result;
  try {
    result = importPost(file, hub, catalog);
  } catch (e) {
    console.error(`ERROR ${file}: ${e.message}`);
    process.exitCode = 1;
    continue;
  }
  const target = join(OUT, `${result.slug}.md`);
  if (result.skipped) {
    skipped.push(result);
    if (!CHECK && existsSync(target)) rmSync(target);
    continue;
  }
  if (!CHECK) writeFileSync(target, result.out);
  done.push(result);
}

console.log(`Importados: ${done.length}`);
for (const r of done) {
  for (const o of r.omitted) console.log(`  (omitido en /${r.slug}/) ${o}…`);
  const figs = Object.entries(r.figures).map(([s, k]) => `${k}@${s}`).join(', ');
  console.log(`  /${r.slug}/  ${r.front.published} -> ${r.front.updated}  tema=${r.front.topic}  servicio=${r.front.service ?? '-'}  hero=${r.front.hero ?? '-'}  tarjeta=${r.front.image ?? '-'}${figs ? `  figuras=${figs}` : ''}  faq=${r.front.faq?.items.length ?? 0}${r.front.cta?.buttonLabel && r.front.cta.buttonLabel !== 'Get a free estimate' ? `  (etiqueta de botón distinta: "${r.front.cta.buttonLabel}")` : ''}`);
}
console.log(`Fuera: ${skipped.length}`);
for (const r of skipped) console.log(`  /${r.slug}/  ${r.skipped}`);
