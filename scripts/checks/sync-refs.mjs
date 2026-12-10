#!/usr/bin/env node
// Copia a scripts/checks/ref/ los archivos de referencia que viven fuera de sitio/ (sitemap-final.csv,
// inventario-urls.csv y manifest.json), para que las comprobaciones funcionen en CI, donde el repositorio solo
// contiene sitio/. Con --verify no copia: termina con código 1 si alguna copia difiere del original.
//
// Uso: npm run check:sync-refs   ·   node scripts/checks/sync-refs.mjs --verify
import fs from 'node:fs';
import path from 'node:path';
import { PROYECTO, REF_FILES, REF_SNAPSHOT_DIR, refSnapshotPath } from './lib.mjs';

const verify = process.argv.includes('--verify');
let stale = 0;
fs.mkdirSync(REF_SNAPSHOT_DIR, { recursive: true });
for (const rel of Object.values(REF_FILES)) {
  const src = path.join(PROYECTO, rel);
  const dst = refSnapshotPath(rel);
  if (!fs.existsSync(src)) {
    console.log(`${rel}: no está el original (¿CI?); se usa la copia ${fs.existsSync(dst) ? 'existente' : 'QUE FALTA'}`);
    if (!fs.existsSync(dst)) stale++;
    continue;
  }
  const same = fs.existsSync(dst) && Buffer.compare(fs.readFileSync(src), fs.readFileSync(dst)) === 0;
  if (same) console.log(`${rel}: copia al día`);
  else if (verify) {
    stale++;
    console.log(`AVISO  ${rel}: la copia de scripts/checks/ref/ no coincide con el original; corre npm run check:sync-refs`);
  } else {
    fs.copyFileSync(src, dst);
    console.log(`${rel}: copiado a ${path.relative(process.cwd(), dst)}`);
  }
}
if (verify && stale) process.exitCode = 1;
