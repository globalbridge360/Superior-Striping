#!/usr/bin/env node
// Audita dist/_redirects (copiado de public/_redirects) para Cloudflare Workers Static Assets.
// Límites y reglas de developers.cloudflare.com/workers/static-assets/redirects/ y /workers/platform/limits/:
//  - 2.000 estáticas + 100 dinámicas (comodín * o :placeholder), 2.100 en total, 1.000 caracteres por regla.
//  - Formato "origen destino [código]"; código 301/302/303/307/308 (200 = proxy). Sin código → 302.
//  - Un solo * por regla. Las estáticas antes que las dinámicas. Si un origen se repite, gana la primera.
//  - Las reglas se aplican aunque exista un archivo en esa ruta: un origen igual a una página la tapa.
//  - El fragmento (#) del origen no se evalúa; en el destino sí se admite.
// Además:
//  - El destino existe en dist/ (las internas), sin cadenas ni bucles.
//  - Cada origen tiene sus dos variantes (con y sin barra final) salvo que la otra sea una página real.
//  - rediseno/inventario-urls.csv: toda URL antigua con clics o impresiones acaba en una página que existe
//    (se conserva o tiene redirección). Las marcadas 410 dan 404 y se listan aparte.
// Uso: npm run build && node scripts/checks/check-redirects.mjs
import fs from 'node:fs';
import path from 'node:path';
import { DIST, existsInDist, parseCsv, report, refPath, REF_FILES } from './lib.mjs';

const file = path.join(DIST, '_redirects');
if (!fs.existsSync(file)) throw new Error('dist/_redirects no existe: ejecuta npm run build');
const errors = [], warnings = [], info = [];
const rules = [];
fs.readFileSync(file, 'utf8').split('\n').forEach((raw, i) => {
  const line = raw.trim();
  if (!line || line.startsWith('#')) return;
  if (raw.length > 1000) errors.push(`línea ${i + 1}: más de 1.000 caracteres`);
  const parts = line.split(/\s+/);
  if (parts.length < 2 || parts.length > 3) return errors.push(`línea ${i + 1}: formato no válido (Cloudflare la ignora): ${line}`);
  const [from, to, code = '302'] = parts;
  rules.push({ n: i + 1, from, to, code, dynamic: /\*|\/:[A-Za-z]/.test(from) });
});

const statics = rules.filter((r) => !r.dynamic), dynamics = rules.filter((r) => r.dynamic);
info.push(`${rules.length} reglas: ${statics.length} estáticas (límite 2.000), ${dynamics.length} dinámicas (límite 100)`);
if (statics.length > 2000) errors.push(`${statics.length} reglas estáticas > 2.000`);
if (dynamics.length > 100) errors.push(`${dynamics.length} reglas dinámicas > 100`);
const firstDyn = rules.findIndex((r) => r.dynamic);
if (firstDyn >= 0 && rules.slice(firstDyn).some((r) => !r.dynamic)) warnings.push('hay reglas estáticas después de una dinámica (Cloudflare pide las estáticas primero)');

const byFrom = new Map();
for (const r of rules) {
  const E = (m) => errors.push(`línea ${r.n} ${r.from}: ${m}`);
  if (!['301', '302', '303', '307', '308', '200'].includes(r.code)) E(`código ${r.code} no admitido`);
  // 302 a un destino externo es intencional (enlace corto /review/ para el QR de reseñas de Google)
  if (r.code !== '301') (/^https?:/.test(r.to) && r.code === '302' ? info : warnings).push(`línea ${r.n} ${r.from}: código ${r.code} → ${r.to}`);
  if ((r.from.match(/\*/g) || []).length > 1) E('más de un comodín');
  if (r.from.includes('#')) E('el origen lleva fragmento (Cloudflare no lo evalúa)');
  if (r.from.includes('?')) E('el origen lleva query string (no admitido)');
  if (!r.from.startsWith('/')) E('el origen no empieza por /');
  if (byFrom.has(r.from)) E(`origen repetido (ya en la línea ${byFrom.get(r.from).n}; gana la primera)`);
  else byFrom.set(r.from, r);
  if (!r.dynamic && existsInDist(r.from.endsWith('/') ? r.from : r.from + '/') && r.from.endsWith('/')) E('el origen es una página del sitio: la regla la tapa');
  if (!r.dynamic && !r.from.endsWith('/') && fs.existsSync(path.join(DIST, r.from)) && fs.statSync(path.join(DIST, r.from)).isFile()) E('el origen es un archivo del sitio: la regla lo tapa');
  if (/^https?:/.test(r.to)) { if (/superior-striping\.com/.test(r.to)) E(`destino absoluto al propio dominio: ${r.to}`); continue; }
  if (!r.to.startsWith('/')) E(`destino no válido: ${r.to}`);
  else if (!r.to.split(/[?#]/)[0].endsWith('/') && !/\.[a-z0-9]{2,5}$/i.test(r.to.split(/[?#]/)[0])) E(`destino sin barra final (añade un salto): ${r.to}`);
  else if (!r.to.includes(':') && !existsInDist(r.to)) E(`destino inexistente en dist: ${r.to}`);
  if (/^\/ada-/.test(r.to)) E(`destino a página de fase 2 (ADA): ${r.to}`);
}

// Cadenas y bucles: el destino no puede ser el origen de otra regla
for (const r of statics) {
  const dest = r.to.split(/[?#]/)[0];
  if (dest === r.from) errors.push(`línea ${r.n} ${r.from}: bucle (destino = origen)`);
  else if (byFrom.has(dest)) errors.push(`línea ${r.n} ${r.from}: cadena ${r.from} → ${dest} → ${byFrom.get(dest).to}`);
}

// Variantes con y sin barra
for (const r of statics) {
  if (r.from === '/') continue;
  const alt = r.from.endsWith('/') ? r.from.slice(0, -1) : r.from + '/';
  if (byFrom.has(alt)) { if (byFrom.get(alt).to !== r.to) errors.push(`${r.from} y ${alt} van a destinos distintos`); continue; }
  const altIsPage = alt.endsWith('/') ? existsInDist(alt) : existsInDist(alt + '/');
  if (!altIsPage) warnings.push(`${r.from}: falta la variante ${alt}`);
}

// Inventario de URLs antiguas
const invPath = refPath('inventario');
if (!invPath) throw new Error(`No existe ${REF_FILES.inventario} (ni su copia en scripts/checks/ref/)`);
const inv = parseCsv(fs.readFileSync(invPath, 'utf8'));
let withTraffic = 0, gone = [];
for (const row of inv) {
  const url = row.url_actual.trim();
  const clicks = +row.clics_16m || 0, impr = +row.impr_16m || 0;
  if (!url.startsWith('/') || url.includes('?')) continue;
  const pathOnly = url.split('#')[0];
  // Resolución tal como la haría Cloudflare: primero _redirects, luego auto-trailing-slash
  let final = pathOnly, hops = 0;
  while (byFrom.has(final) && hops < 5) { final = byFrom.get(final).to.split(/[?#]/)[0]; hops++; }
  const resolves = /^https?:/.test(final) || existsInDist(final.endsWith('/') ? final : final + '/') || existsInDist(final);
  if (/^410/.test(row.en_el_sitio_nuevo)) { gone.push(`${url} (${clicks} clics, ${impr} impr.)`); continue; }
  if (!(clicks || impr)) { if (!resolves) warnings.push(`inventario sin tráfico ${url}: da 404 en el sitio nuevo`); continue; }
  withTraffic++;
  if (!resolves) errors.push(`inventario ${url} (${clicks} clics, ${impr} impr.): ni página ni redirección`);
  else if (hops > 1) errors.push(`inventario ${url}: ${hops} saltos`);
  const m = row.en_el_sitio_nuevo.match(/^301 → (\S+)/);
  if (m && final !== m[1]) errors.push(`inventario ${url}: el CSV dice ${m[1]}, _redirects lleva a ${final}`);
}
info.push(`inventario: ${inv.length} URLs, ${withTraffic} con clics o impresiones resueltas; ${gone.length} marcadas 410 (darán 404): ${gone.join('; ')}`);

report('check-redirects', errors, warnings, info);
