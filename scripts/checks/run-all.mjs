#!/usr/bin/env node
// Ejecuta todas las comprobaciones estáticas sobre dist/ y el test del Worker, una detrás de otra, y termina con
// código ≠ 0 si alguna falla. Lo llama `npm run check` después de `astro build`.
//
// Uso: node scripts/checks/run-all.mjs [--quiet]   (--quiet: solo errores, avisos y el resumen)
import { spawnSync } from 'node:child_process';
import { SITIO } from './lib.mjs';

const quiet = process.argv.includes('--quiet');
const CHECKS = [
  { name: 'pages', what: 'H1, title, description, canonical, robots, lang, Open Graph, cadenas de borrador', cmd: ['scripts/checks/check-pages.mjs'] },
  { name: 'coverage', what: 'URLs de sitemap-final.csv en dist/; title y H1 frente a manifest.json', cmd: ['scripts/checks/check-coverage.mjs'] },
  { name: 'sitemaps', what: 'sitemaps XML, llms.txt y robots.txt', cmd: ['scripts/checks/check-sitemaps.mjs'] },
  { name: 'images', what: '<img> con alt/width/height; presupuesto de peso por archivo', cmd: ['scripts/checks/check-images.mjs'] },
  { name: 'form', what: 'formulario de presupuesto: páginas, action, trampa, Turnstile, opciones', cmd: ['scripts/checks/check-form.mjs'] },
  { name: 'links', what: 'enlaces internos y anclas', cmd: ['scripts/checks/check-links.mjs'] },
  { name: 'graph', what: 'enlazado interno (entrantes, anchors repetidos)', cmd: ['scripts/checks/check-graph.mjs'] },
  { name: 'schema', what: 'JSON-LD', cmd: ['scripts/checks/check-schema.mjs'] },
  { name: 'redirects', what: '_redirects frente al inventario de URLs antiguas', cmd: ['scripts/checks/check-redirects.mjs'] },
  { name: 'refs', what: 'copias de scripts/checks/ref/ al día con ../rediseno y ../contenido', cmd: ['scripts/checks/sync-refs.mjs', '--verify'] },
  { name: 'worker', what: 'test unitario de worker/index.ts (POST /api/estimate, sin red)', cmd: ['--test', '--test-reporter=spec', 'tests/worker/estimate.test.mjs', 'tests/worker/release.test.mjs'] },
];

const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const c = (code, s) => (useColor ? `\x1b[${code}m${s}\x1b[0m` : s);
const results = [];

for (const check of CHECKS) {
  const t0 = Date.now();
  const r = spawnSync(process.execPath, check.cmd, { cwd: SITIO, encoding: 'utf8', env: { ...process.env, FORCE_COLOR: '0' } });
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`.trimEnd();
  const ok = r.status === 0;
  const errs = (out.match(/^ERROR\s/gm) ?? []).length;
  const warns = (out.match(/^AVISO\s/gm) ?? []).length;
  results.push({ ...check, ok, errs, warns, ms: Date.now() - t0 });
  console.log(`\n${c('1', `── check:${check.name}`)} ${c('2', `(${check.what})`)}`);
  const lines = quiet ? out.split('\n').filter((l) => /^(ERROR|AVISO|not ok|# (pass|fail))|errores,/.test(l)) : out.split('\n');
  console.log(lines.map((l) => `   ${l}`).join('\n'));
}

console.log(`\n${c('1', 'Resumen')}`);
const pad = Math.max(...results.map((r) => r.name.length));
for (const r of results) {
  const status = r.ok ? c('32', 'OK   ') : c('31', 'FALLA');
  const counts = ['worker', 'refs'].includes(r.name) ? '' : `${r.errs} errores, ${r.warns} avisos`;
  console.log(`  ${status}  ${r.name.padEnd(pad)}  ${counts.padEnd(22)} ${c('2', `${(r.ms / 1000).toFixed(1)} s`)}`);
}
const failed = results.filter((r) => !r.ok);
console.log(failed.length ? c('31', `\n${failed.length} de ${results.length} comprobaciones fallan: ${failed.map((r) => r.name).join(', ')}`) : c('32', `\nTodas las comprobaciones (${results.length}) pasan.`));
process.exitCode = failed.length ? 1 : 0;
