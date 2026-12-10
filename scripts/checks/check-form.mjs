#!/usr/bin/env node
// Formulario de presupuesto (EstimateForm) en dist/:
//   - lo llevan la home, /contact-us/ y toda página de los sitemaps de servicios y de ubicaciones
//     (servicios, ciudades, área × servicio y /areas-we-serve/, DESIGN.md §14); como mucho uno por página;
//   - cada formulario envía por POST a /api/estimate, con el campo trampa company-website, el contenedor de
//     Turnstile (data-turnstile con data-sitekey) y los campos obligatorios name y phone;
//   - las opciones del primer paso (name="service") incluyen las de los servicios publicados, entre ellas las
//     nuevas (Asphalt paving); el servicio y la ciudad preseleccionados de cada página existen entre las opciones.
//
// Uso: npm run build && node scripts/checks/check-form.mjs
import fs from 'node:fs';
import path from 'node:path';
import { DIST, ORIGIN, listPages, readPage, decodeEntities, report } from './lib.mjs';

// Valores que el primer paso tiene que ofrecer (los de las páginas de servicio publicadas)
const REQUIRED_SERVICES = ['Sealcoating', 'Striping', 'Crack filling', 'Asphalt repair', 'Bollards and blocks', 'Rock hauling and gravel', 'Asphalt paving', 'Maintenance plan', 'Not sure'];

const errors = [];
const warnings = [];
const info = [];

const sitemapRoutes = (file) => {
  const p = path.join(DIST, file);
  if (!fs.existsSync(p)) {
    errors.push(`falta dist/${file}`);
    return [];
  }
  return [...fs.readFileSync(p, 'utf8').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1].replace(ORIGIN, ''));
};
const expected = new Set(['/', '/contact-us/', ...sitemapRoutes('sitemap-services.xml'), ...sitemapRoutes('sitemap-locations.xml')]);

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1];
let withForm = 0;
for (const route of listPages()) {
  const html = readPage(route);
  const forms = [...html.matchAll(/<form\b[^>]*data-estimate[^>]*>([\s\S]*?)<\/form>/gi)];
  if (!forms.length) {
    if (expected.has(route)) errors.push(`${route}: debería llevar el formulario de presupuesto y no lo lleva`);
    continue;
  }
  withForm++;
  if (!expected.has(route)) info.push(`${route}: lleva formulario (no es obligatorio aquí)`);
  if (forms.length > 1) errors.push(`${route}: ${forms.length} formularios (DESIGN.md: uno por página)`);
  for (const [whole, body] of forms) {
    const open = whole.match(/<form\b[^>]*>/i)[0];
    if (attr(open, 'action') !== '/api/estimate') errors.push(`${route}: action="${attr(open, 'action')}" (se espera /api/estimate)`);
    if ((attr(open, 'method') ?? '').toUpperCase() !== 'POST') errors.push(`${route}: method="${attr(open, 'method')}" (se espera POST)`);
    if (!/<input\b[^>]*name="company-website"/i.test(body)) errors.push(`${route}: falta el campo trampa company-website`);
    const ts = body.match(/<div\b[^>]*data-turnstile[^>]*>/i)?.[0];
    if (!ts) errors.push(`${route}: falta el contenedor de Turnstile (data-turnstile)`);
    else if (!attr(ts, 'data-sitekey')) errors.push(`${route}: el contenedor de Turnstile no tiene data-sitekey`);
    for (const n of ['name', 'phone']) if (!new RegExp(`<input\\b[^>]*name="${n}"[^>]*required`, 'i').test(body)) errors.push(`${route}: el campo ${n} no es obligatorio`);

    const radios = (name) => [...body.matchAll(new RegExp(`<input\\b[^>]*name="${name}"[^>]*>`, 'gi'))].map((m) => ({ value: decodeEntities(attr(m[0], 'value') ?? ''), checked: /\schecked(\s|=|>|\/)/i.test(m[0]) }));
    const services = radios('service');
    const values = new Set(services.map((s) => s.value));
    for (const v of REQUIRED_SERVICES) if (!values.has(v)) errors.push(`${route}: el primer paso no ofrece "${v}"`);
    for (const [name, list] of [['service', services], ['city', radios('city')]]) {
      const checked = list.filter((r) => r.checked);
      if (checked.length > 1) errors.push(`${route}: ${checked.length} opciones de ${name} preseleccionadas`);
      for (const c of checked) if (!list.some((r) => r.value === c.value && r.value)) errors.push(`${route}: ${name} preseleccionado "${c.value}" no está entre las opciones`);
    }
    const preset = services.find((s) => s.checked)?.value;
    if (preset) info.push(`${route}: servicio preseleccionado "${preset}"`);
  }
}
for (const r of expected) if (!fs.existsSync(path.join(DIST, r, 'index.html'))) errors.push(`${r}: está en un sitemap y no existe en dist/`);

info.unshift(`${withForm} páginas con formulario; ${expected.size} deben llevarlo`);
report('check-form', errors, warnings, info);
