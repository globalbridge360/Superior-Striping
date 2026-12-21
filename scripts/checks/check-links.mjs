#!/usr/bin/env node
// Enlaces de dist/: cada <a href> interno resuelve a una página o archivo existente, con barra final,
// y cada #ancla existe en la página destino. Señala http://, dominio absoluto donde basta la ruta
// relativa y enlaces a la página bloqueada /ada-fire-lane-striping/.
//
// Uso: npm run build && node scripts/checks/check-links.mjs [--external] [--json]
//   --external  comprueba además los enlaces externos (HEAD, y GET si HEAD falla). Solo la URL; no envía datos.
import { listPages, readPage, anchors, ids, existsInDist, report, ORIGIN } from './lib.mjs';

const args = new Set(process.argv.slice(2));
const pages = listPages();
const pageSet = new Set(pages);
const idCache = new Map();
const idsFor = (route) => {
  if (!idCache.has(route)) idCache.set(route, ids(readPage(route)));
  return idCache.get(route);
};

const errors = [];
const warnings = [];
const external = new Map(); // url -> [pages]
const SKIP = /^(tel:|mailto:|sms:|javascript:)/i;
const FILE = /\.[a-z0-9]{2,5}$/i;
let total = 0;

for (const route of pages) {
  const html = readPage(route);
  for (const a of anchors(html)) {
    const h = a.href.trim();
    if (!h || SKIP.test(h)) continue;
    total++;
    const where = `${route} [${a.region}${a.inCrumbs ? '/migas' : ''}] "${a.text.slice(0, 50)}" → ${h}`;
    if (/^http:\/\//i.test(h)) errors.push(`http:// ${where}`);
    let local = null;
    if (h.startsWith('#')) local = route + h;
    else if (h.startsWith('/') && !h.startsWith('//')) local = h;
    else {
      let u;
      try { u = new URL(h); } catch { errors.push(`URL no válida ${where}`); continue; }
      if (u.hostname === 'superior-striping.com' || u.hostname === 'www.superior-striping.com') {
        warnings.push(`dominio absoluto en enlace interno (usar ruta relativa) ${where}`);
        local = u.pathname + u.hash;
      } else {
        if (!external.has(h)) external.set(h, []);
        external.get(h).push(route);
        continue;
      }
    }
    const [pathPart, hash] = local.split('#');
    const p = pathPart.split('?')[0];
    if (p.includes('/ada-fire-lane-striping')) errors.push(`enlace a página bloqueada ${where}`);
    if (!FILE.test(p) && !p.endsWith('/')) errors.push(`sin barra final ${where}`);
    const target = FILE.test(p) ? p : p.endsWith('/') ? p : p + '/';
    if (!FILE.test(p) && !pageSet.has(target)) { errors.push(`destino inexistente ${where}`); continue; }
    if (FILE.test(p) && !existsInDist(p)) { errors.push(`archivo inexistente ${where}`); continue; }
    if (hash && !FILE.test(p) && !idsFor(target).has(decodeURIComponent(hash))) errors.push(`ancla inexistente #${hash} ${where}`);
  }
}

const info = [`${pages.length} páginas, ${total} enlaces revisados, ${external.size} URLs externas distintas`];

if (args.has('--external')) {
  const check = async (url) => {
    const opts = { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (link-check)' }, signal: AbortSignal.timeout(15000) };
    try {
      let r = await fetch(url, { ...opts, method: 'HEAD' });
      if (r.status >= 400 || r.status === 0) r = await fetch(url, { ...opts, method: 'GET' });
      return r.status;
    } catch (e) { return `error ${e.cause?.code || e.name}`; }
  };
  const results = await Promise.all([...external.keys()].map(async (u) => [u, await check(u)]));
  for (const [u, s] of results) {
    const line = `externo ${s} ${u} (en ${external.get(u).length} páginas, p. ej. ${external.get(u)[0]})`;
    // Redes sociales y directorios suelen responder 403/429/999 a clientes automáticos: aviso, no error.
    if (typeof s === 'number' && s < 400) info.push(`OK ${s} ${u}`);
    else if (typeof s === 'number' && [403, 405, 429, 999].includes(s)) warnings.push(`${line}: bloquea clientes automáticos, revisar a mano`);
    else errors.push(line);
  }
}

if (args.has('--json')) console.log(JSON.stringify({ errors, warnings }, null, 2));
else {
  // Agrupa errores repetidos (header/footer en todas las páginas) para que el informe sea legible
  const group = (list) => {
    const m = new Map();
    for (const l of list) {
      const key = l.replace(/^(\S+ )?\/[^ ]* \[/, '$1[');
      m.set(key, (m.get(key) || 0) + 1);
    }
    return [...m].map(([k, n]) => (n > 1 ? `${k}  (×${n} páginas)` : k));
  };
  report('check-links', group(errors), group(warnings), info);
  console.log(`(sin agrupar: ${errors.length} errores, ${warnings.length} avisos)`);
}
