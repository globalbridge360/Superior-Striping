#!/usr/bin/env node
// JSON-LD de dist/ contra contenido/_guia/03-schema-base.md y 01-hechos-verificados.md.
//  - Un solo <script type="application/ld+json"> por página, JSON válido, con @graph.
//  - URLs y @id con dominio https://superior-striping.com y barra final; toda referencia {"@id"} existe en el sitio.
//  - WebPage (o variante) con @id {canonical}#webpage, url = canonical, name = <title>, description = meta description.
//  - BreadcrumbList igual a las migas visibles (nombres y URLs).
//  - Negocio: NAP, horario, sameAs idénticos en todas las páginas que lo describen, y iguales a los hechos verificados.
//  - Service con areaServed en servicios (7 ciudades en pilares; solo la ciudad en páginas de ciudad).
//  - FAQPage: cada pregunta y respuesta aparece literal en la página.
//  - BlogPosting en posts con autor, datePublished y dateModified. Article en casos.
//  - Review / AggregateRating solo en /reviews/, con la valoración de los hechos (4.9 de 34) y reseñas visibles.
// Uso: npm run build && node scripts/checks/check-schema.mjs
import fs from 'node:fs';
import path from 'node:path';
import { listPages, readPage, jsonLdBlocks, titleOf, metaContent, canonicalOf, robotsOf, textOf, decodeEntities, report, ORIGIN, SITIO } from './lib.mjs';

const FACTS = {
  name: 'Superior Striping',
  telephone: '+1-208-249-2183',
  address: { streetAddress: '2710 S Banner Ct', addressLocality: 'Nampa', addressRegion: 'ID', postalCode: '83686', addressCountry: 'US' },
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' },
    { days: ['Saturday'], opens: '08:00', closes: '12:00' },
  ],
  sameAs: ['https://maps.google.com/?cid=17761430498173705407', 'https://www.facebook.com/superiorstriping208', 'https://www.instagram.com/superiorstriping_/'],
  rating: { ratingValue: '4.9', reviewCount: '34' },
  owner: 'Scott Mitchell',
  cities: ['Nampa', 'Boise', 'Meridian', 'Caldwell', 'Eagle', 'Kuna', 'Star'],
};
const PILLARS = ['/sealcoating/', '/line-striping/', '/crack-filling/', '/asphalt-patching/', '/asphalt-paving/', '/bollards-parking-blocks-signage/', '/rock-hauling/', '/gravel-driveway-repair/'];
const SERVICE_PAGES = [...PILLARS, '/parking-lot-sealcoating/', '/driveway-sealcoating/', '/parking-lot-maintenance/'];
const CITY_PAGES = { '/boise-idaho/': 'Boise', '/meridian-idaho/': 'Meridian', '/caldwell-idaho/': 'Caldwell', '/eagle-idaho/': 'Eagle', '/kuna-idaho/': 'Kuna', '/star-idaho/': 'Star', '/boise-idaho/sealcoating/': 'Boise', '/boise-idaho/line-striping/': 'Boise' };
const PAGE_TYPES = new Set(['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'ImageGallery', 'Blog', 'FAQPage', 'ItemPage', 'ProfilePage', 'SearchResultsPage', 'CheckoutPage', 'MedicalWebPage', 'QAPage']);
const postRoutes = new Set(fs.readdirSync(path.join(SITIO, 'src', 'content', 'posts')).filter((f) => f.endsWith('.md')).map((f) => `/${f.slice(0, -3)}/`));

const pages = listPages();
const errors = [];
const warnings = [];
const norm = (s) => decodeEntities(String(s)).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
const types = (n) => [].concat(n?.['@type'] ?? []);
const defined = new Map(); // @id -> page
const refs = []; // [page, @id]
const businessDescs = [];
const info = [];
let blocksTotal = 0;

function walk(v, fn, keyPath = '') {
  if (Array.isArray(v)) v.forEach((x, i) => walk(x, fn, `${keyPath}[${i}]`));
  else if (v && typeof v === 'object') { fn(v, keyPath); for (const [k, x] of Object.entries(v)) walk(x, fn, keyPath ? `${keyPath}.${k}` : k); }
}

function crumbsVisible(html) {
  const m = html.match(/<nav[^>]*aria-label="Breadcrumb"[^>]*>([\s\S]*?)<\/nav>/i);
  if (!m) return null;
  return [...m[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((li) => {
      const a = li[1].match(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
      return a ? { name: textOf(a[2]), href: a[1] } : { name: textOf(li[1]), href: null };
    })
    .filter((c) => c.name);
}

for (const route of pages) {
  const html = readPage(route);
  const E = (m) => errors.push(`${route}: ${m}`);
  const W = (m) => warnings.push(`${route}: ${m}`);
  const blocks = jsonLdBlocks(html);
  blocksTotal += blocks.length;
  const noindex = /noindex/i.test(robotsOf(html) || '');
  if (blocks.length !== 1) { (noindex && blocks.length === 0 ? W : E)(`${blocks.length} bloques JSON-LD (se espera 1)`); if (!blocks.length) continue; }
  let data;
  try { data = JSON.parse(blocks[0]); } catch (e) { E(`JSON-LD inválido: ${e.message}`); continue; }
  const graph = data['@graph'];
  if (!Array.isArray(graph) || !graph.length) { E('sin @graph'); continue; }
  const canonical = canonicalOf(html);
  if (canonical !== ORIGIN + route) E(`canonical ${canonical} ≠ ${ORIGIN + route}`);
  const byType = (t) => graph.filter((n) => types(n).includes(t));
  const mainText = norm(textOf(html.slice(html.search(/<main[\s>]/i), html.search(/<\/main>/i))));

  // URLs, @id y referencias
  walk(graph, (obj, kp) => {
    const keys = Object.keys(obj);
    if (obj['@id'] && keys.length === 1) refs.push([route, obj['@id']]);
    else if (obj['@id']) {
      if (defined.has(obj['@id']) && defined.get(obj['@id']).route === route) E(`@id definido dos veces: ${obj['@id']}`);
      if (!defined.has(obj['@id']) || keys.length > defined.get(obj['@id']).size) defined.set(obj['@id'], { route, size: keys.length });
    }
    for (const k of ['@id', 'url', 'item', 'mainEntityOfPage']) {
      const v = obj[k];
      if (typeof v !== 'string' || !/^https?:/.test(v)) continue;
      if (/superior-striping\.com/.test(v)) {
        if (!v.startsWith(ORIGIN + '/')) E(`${kp}.${k} con dominio distinto de ${ORIGIN}: ${v}`);
        const p = new URL(v).pathname;
        if (!p.endsWith('/') && !/\.[a-z0-9]{2,5}$/i.test(p)) E(`${kp}.${k} sin barra final: ${v}`);
      }
    }
  });

  // WebPage
  const wp = graph.find((n) => n['@id'] === `${ORIGIN}${route}#webpage`);
  if (!wp) E('sin nodo {canonical}#webpage');
  else {
    if (!types(wp).some((t) => PAGE_TYPES.has(t))) E(`#webpage con @type ${types(wp)}`);
    if (wp.url !== ORIGIN + route) E(`WebPage.url ${wp.url}`);
    const title = titleOf(html), desc = metaContent(html, 'description');
    if (norm(wp.name) !== norm(title)) E(`WebPage.name ≠ <title>: "${wp.name}" | "${title}"`);
    if (norm(wp.description ?? '') !== norm(desc ?? '')) E(`WebPage.description ≠ meta description: "${wp.description}" | "${desc}"`);
  }

  // Migas
  const bl = byType('BreadcrumbList')[0];
  const vis = crumbsVisible(html);
  if (route !== '/') {
    if (!bl) (noindex ? W : E)('sin BreadcrumbList');
    else if (!vis) E('BreadcrumbList sin migas visibles');
    else {
      const items = bl.itemListElement || [];
      if (items.length !== vis.length) E(`migas: schema ${items.length} niveles, visibles ${vis.length}`);
      items.forEach((it, i) => {
        const v = vis[i];
        if (!v) return;
        if (norm(it.name) !== norm(v.name)) E(`miga ${i + 1}: schema "${it.name}" ≠ visible "${v.name}"`);
        const want = v.href ? ORIGIN + v.href : ORIGIN + route;
        const got = typeof it.item === 'string' ? it.item : it.item?.['@id'];
        if (got !== want) E(`miga ${i + 1}: item ${got} ≠ ${want}`);
      });
    }
  }

  // Negocio: cada propiedad que aparece tiene que coincidir con los hechos (un nodo parcial con el mismo @id es válido)
  for (const n of graph.filter((x) => x['@id'] === `${ORIGIN}/#business` && Object.keys(x).length > 1)) {
    const full = n.address && n.telephone;
    if (full) businessDescs.push(route);
    if (n.name && n.name !== FACTS.name) E(`negocio: name ${n.name}`);
    if (n.telephone && n.telephone !== FACTS.telephone) E(`negocio: telephone ${n.telephone}`);
    if (n.address) for (const [k, v] of Object.entries(FACTS.address)) if (n.address?.[k] !== v) E(`negocio: address.${k} ${n.address?.[k]}`);
    if (n.openingHoursSpecification) {
      const hours = n.openingHoursSpecification.map((h) => ({ days: [].concat(h.dayOfWeek).map((d) => d.replace('https://schema.org/', '')), opens: h.opens, closes: h.closes }));
      if (JSON.stringify(hours) !== JSON.stringify(FACTS.hours)) E(`negocio: horario ${JSON.stringify(hours)}`);
    }
    if (n.sameAs && JSON.stringify([...n.sameAs].sort()) !== JSON.stringify([...FACTS.sameAs].sort())) E(`negocio: sameAs ${JSON.stringify(n.sameAs)}`);
    if (route === '/' && !full) E('la home no describe el negocio completo (NAP)');
  }
  if (route !== '/' && businessDescs.includes(route)) info.push(`negocio completo repetido en ${route} (NAP idéntico; la guía prefiere referenciarlo con @id)`);

  // Valoraciones
  walk(graph, (o) => {
    if (types(o).includes('AggregateRating') || o.aggregateRating) {
      const ar = types(o).includes('AggregateRating') ? o : o.aggregateRating;
      if (route !== '/reviews/') E('AggregateRating fuera de /reviews/');
      if (String(ar.ratingValue) !== FACTS.rating.ratingValue || String(ar.reviewCount ?? ar.ratingCount) !== FACTS.rating.reviewCount) E(`AggregateRating ${ar.ratingValue}/${ar.reviewCount ?? ar.ratingCount} ≠ ${FACTS.rating.ratingValue}/${FACTS.rating.reviewCount}`);
    }
    // Search Console (2026-12-10): un Review anidado en `review` no lleva itemReviewed (el padre ya es lo reseñado)
    for (const r of [].concat(o.review || [])) if (r && r.itemReviewed) E('Review anidado con itemReviewed: quítalo, el objeto padre ya es lo reseñado');
    if (types(o).includes('Review')) {
      if (route !== '/reviews/') E('Review fuera de /reviews/');
      if (o.reviewBody && !mainText.includes(norm(o.reviewBody))) E(`Review no visible: "${String(o.reviewBody).slice(0, 60)}…"`);
      if (!o.author || !o.reviewRating || !o.datePublished) E(`Review incompleta (author, reviewRating, datePublished): "${String(o.reviewBody).slice(0, 40)}"`);
    }
  });

  // FAQ
  for (const f of byType('FAQPage')) {
    for (const q of f.mainEntity || []) {
      if (!mainText.includes(norm(q.name))) E(`FAQ: pregunta no visible literal: "${q.name}"`);
      const a = q.acceptedAnswer?.text ?? '';
      if (!mainText.includes(norm(a))) E(`FAQ: respuesta no visible literal: "${q.name}" → "${a.slice(0, 80)}…"`);
    }
  }

  // Service
  const services = byType('Service').filter((s) => s['@id']?.startsWith(ORIGIN + route));
  if (SERVICE_PAGES.includes(route) || CITY_PAGES[route]) {
    if (!services.length) E('sin nodo Service');
    for (const s of services) {
      if (s.provider?.['@id'] !== `${ORIGIN}/#business`) E(`Service sin provider → #business`);
      const area = [].concat(s.areaServed ?? []).map((c) => c.name ?? c);
      if (!area.length) E('Service sin areaServed');
      else if (CITY_PAGES[route] && (area.length !== 1 || area[0] !== CITY_PAGES[route])) E(`Service.areaServed de ciudad: ${area.join(', ')}`);
      else if (PILLARS.includes(route) && FACTS.cities.some((c) => !area.includes(c))) E(`Service.areaServed del pilar sin las 7 ciudades: ${area.join(', ')}`);
      if (s.offers) E('Service con offers (la guía los excluye)');
    }
  }

  // Posts y casos
  if (postRoutes.has(route)) {
    const bp = byType('BlogPosting')[0];
    if (!bp) E('post sin BlogPosting');
    else {
      if (bp.author?.name !== FACTS.owner) E(`BlogPosting.author ${JSON.stringify(bp.author)}`);
      if (!bp.datePublished) E('BlogPosting sin datePublished');
      if (!bp.dateModified) E('BlogPosting sin dateModified');
      if (bp.headline && !mainText.includes(norm(bp.headline))) E(`headline no visible: ${bp.headline}`);
    }
  }
  if (/^\/case-studies\/.+/.test(route) || route === '/sealcoating-cost/') {
    const art = [...byType('Article'), ...byType('BlogPosting')][0];
    if (!art) E('sin Article');
    else {
      if (!art.author) E('Article sin author');
      // La guía omite datePublished si no se pudo leer la fecha original: aviso, no error
      if (!art.datePublished) W('Article sin datePublished');
    }
  }
}

// Referencias @id
for (const [route, id] of refs) if (!defined.has(id)) errors.push(`${route}: referencia a @id inexistente en el sitio: ${id}`);
if (!businessDescs.includes('/')) errors.push('/: la home no describe el negocio completo');

info.unshift(`${pages.length} páginas, ${blocksTotal} bloques JSON-LD; negocio completo (NAP) en ${businessDescs.length} páginas`);
report('check-schema', errors, warnings, process.argv.includes('--verbose') ? info : info.slice(0, 1));
