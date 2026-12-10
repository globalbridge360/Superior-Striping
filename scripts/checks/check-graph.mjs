#!/usr/bin/env node
// Grafo de enlazado interno de dist/ (solo enlaces del cuerpo: <main>, sin migas).
//  - Ninguna página indexable huérfana ni con menos de MIN_IN páginas que la enlacen desde el cuerpo.
//  - Servicios: enlazan a su pilar (subservicios) y a las páginas de ciudad.
//  - Ciudades: enlazan a los pilares de servicio y a /areas-we-serve/.
//  - Posts: enlazan a su página de servicio (campo `service` de src/content/posts/*.md).
//  - Anchors: nada genérico ("click here", "read more"…); una página no repite destino + anchor salvo CTA.
// Uso: npm run build && node scripts/checks/check-graph.mjs [--list]   (--list imprime los entrantes de cada página)
import fs from 'node:fs';
import path from 'node:path';
import { listPages, readPage, anchors, robotsOf, report, SITIO } from './lib.mjs';

const MIN_IN = 3;
const pages = listPages();
const pageSet = new Set(pages);
const norm = (h) => {
  let p = h;
  if (/^https?:\/\/(www\.)?superior-striping\.com/i.test(p)) p = new URL(p).pathname + new URL(p).hash;
  if (!p.startsWith('/') || p.startsWith('//')) return null;
  p = p.split('#')[0].split('?')[0];
  if (/\.[a-z0-9]{2,5}$/i.test(p)) return null;
  return p.endsWith('/') ? p : p + '/';
};

const PILLARS = ['/sealcoating/', '/line-striping/', '/crack-filling/', '/asphalt-patching/', '/bollards-parking-blocks-signage/', '/rock-hauling/', '/gravel-driveway-repair/'];
const SUBSERVICES = { '/parking-lot-sealcoating/': '/sealcoating/', '/driveway-sealcoating/': '/sealcoating/', '/sealcoating-cost/': '/sealcoating/', '/boise-idaho/sealcoating/': '/sealcoating/', '/boise-idaho/line-striping/': '/line-striping/' };
const SERVICES = [...PILLARS, '/asphalt-paving/', '/parking-lot-maintenance/', '/parking-lot-sealcoating/', '/driveway-sealcoating/'];
const CITIES = ['/boise-idaho/', '/meridian-idaho/', '/caldwell-idaho/', '/eagle-idaho/', '/kuna-idaho/', '/star-idaho/'];
const GENERIC = /^(click here|here|read more|learn more|more|this page|this|link|go)$/i;
const CTA = new Set(['/contact-us/']);
// Páginas que se enlazan desde el pie y no desde el cuerpo (legales, sitemap HTML): fuera del mínimo de entrantes,
// igual que en contenido/_guia/validar.py. Se listan como aviso.
const FOOTER_ONLY = new Set(['/privacy-policy/', '/terms-of-service/', '/sms-terms-and-conditions/', '/data-deletion/', '/sitemap/']);

const errors = [];
const warnings = [];
const info = [];
const inbound = new Map(pages.map((p) => [p, new Set()]));
const outBody = new Map();
const noindex = new Set();

for (const route of pages) {
  const html = readPage(route);
  if (/noindex/i.test(robotsOf(html) || '')) noindex.add(route);
  const seen = new Map();
  const outs = new Set();
  for (const a of anchors(html)) {
    if (a.region !== 'main' || a.inCrumbs) continue;
    const dest = norm(a.href);
    if (!dest || !pageSet.has(dest)) continue;
    const text = a.text.trim();
    if (GENERIC.test(text)) errors.push(`anchor genérico "${text}" en ${route} → ${dest}`);
    // Las píldoras del mapa (ServiceAreas) repiten a propósito el enlace de la lista de ciudades
    const mapPill = /map-pill/.test(a.cls);
    if (dest === route) { if (mapPill) continue; warnings.push(`se enlaza a sí misma desde el cuerpo: ${route} ("${text}")`); continue; }
    outs.add(dest);
    inbound.get(dest).add(route);
    if (mapPill) continue;
    const key = `${dest}|${text.toLowerCase()}`;
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  for (const [key, n] of seen) {
    const [dest, text] = key.split('|');
    if (n > 1 && !CTA.has(dest) && !/get a free estimate|call|\(208\)/i.test(text)) warnings.push(`${route} enlaza ${n} veces a ${dest} con el mismo anchor "${text}"`);
  }
  outBody.set(route, outs);
}

// Entrantes mínimos
for (const p of pages) {
  if (noindex.has(p) || p === '/') continue;
  const n = inbound.get(p).size;
  if (FOOTER_ONLY.has(p)) { if (n < MIN_IN) warnings.push(`${p}: ${n} entrante(s) desde el cuerpo (página de pie, exenta)`); continue; }
  if (n === 0) errors.push(`huérfana (0 entrantes desde el cuerpo): ${p}`);
  else if (n < MIN_IN) errors.push(`solo ${n} entrante(s) desde el cuerpo (< ${MIN_IN}): ${p} ← ${[...inbound.get(p)].join(', ')}`);
}

// Servicios → pilar y ciudades
for (const s of SERVICES.filter((x) => pageSet.has(x))) {
  const outs = outBody.get(s);
  if (SUBSERVICES[s] && !outs.has(SUBSERVICES[s])) errors.push(`${s} no enlaza a su pilar ${SUBSERVICES[s]}`);
  const missing = CITIES.filter((c) => !outs.has(c));
  if (missing.length === CITIES.length && !outs.has('/areas-we-serve/')) errors.push(`${s} no enlaza a ninguna ciudad ni a /areas-we-serve/`);
  else if (missing.length) warnings.push(`${s} no enlaza a: ${missing.join(', ')}`);
}
for (const [sub, pillar] of Object.entries(SUBSERVICES)) if (pageSet.has(sub) && !outBody.get(sub).has(pillar)) errors.push(`${sub} no enlaza a ${pillar}`);

// Ciudades → servicios y hub de áreas
for (const c of CITIES.filter((x) => pageSet.has(x))) {
  const outs = outBody.get(c);
  if (!outs.has('/areas-we-serve/')) errors.push(`${c} no enlaza a /areas-we-serve/ desde el cuerpo`);
  const missing = PILLARS.filter((p) => !outs.has(p));
  if (missing.length) errors.push(`${c} no enlaza a los servicios: ${missing.join(', ')}`);
}

// Posts → su servicio
const postsDir = path.join(SITIO, 'src', 'content', 'posts');
if (fs.existsSync(postsDir)) {
  for (const f of fs.readdirSync(postsDir).filter((x) => x.endsWith('.md'))) {
    const t = fs.readFileSync(path.join(postsDir, f), 'utf8');
    const service = (t.match(/^service:\s*"?([^"\n]+)"?/m) || [])[1]?.trim();
    const route = `/${f.replace(/\.md$/, '')}/`;
    if (!pageSet.has(route)) continue;
    if (!service) warnings.push(`${route} sin campo service`);
    else if (!outBody.get(route).has(service)) errors.push(`${route} no enlaza a su servicio ${service}`);
  }
}

if (process.argv.includes('--list')) {
  for (const p of pages) info.push(`${String(inbound.get(p).size).padStart(3)} ← ${p}${noindex.has(p) ? ' (noindex)' : ''}`);
}
const counts = pages.filter((p) => !noindex.has(p)).map((p) => inbound.get(p).size);
info.push(`${pages.length} páginas (${noindex.size} noindex). Entrantes desde el cuerpo: mínimo ${Math.min(...counts)}, mediana ${counts.sort((a, b) => a - b)[Math.floor(counts.length / 2)]}`);
report('check-graph', errors, warnings, info);
