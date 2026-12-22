// Wrangler's build hook prepares a separate upload directory. dist/ always stays intact.
import { execFileSync } from 'node:child_process';
import {
  cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync,
  renameSync, rmSync, writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const marker = 'superior-striping-assets-v1';

function identify(env, head) {
  const { WORKERS_CI_BRANCH: branch, WORKERS_CI_COMMIT_SHA: commit, WORKERS_CI_BUILD_UUID: build } = env;
  if (env.WRANGLER_COMMAND === 'dev' && !branch && !build && !commit) return { stage: 'local' };
  if (typeof branch !== 'string' || !branch.trim() || !/^[a-f0-9]{40}$/.test(commit) ||
      commit !== head || !uuid.test(build)) {
    throw new Error('A Workers Builds checkout, complete commit and build ID are required.');
  }
  return branch === 'main' ? { stage: 'production', commit, build } : { stage: 'preview' };
}

function directory(path) {
  if (!lstatSync(path).isDirectory()) throw new Error('A real directory is required.');
}

function runChecks(dir) {
  directory(dir);
  for (const item of readdirSync(dir, { withFileTypes: true })) {
    if (item.isDirectory()) runChecks(join(dir, item.name));
    else if (!item.isFile()) throw new Error('Unexpected non-file in generated assets.');
  }
}

export function prepare(root, env, head) {
  const meta = identify(env, head);
  const dist = join(root, 'dist');
  runChecks(dist);
  for (const name of ['index.html', '404.html', '_headers', '_redirects']) {
    if (!lstatSync(join(dist, name)).isFile()) throw new Error('Incomplete static build.');
  }
  const wrangler = join(root, '.wrangler');
  mkdirSync(wrangler, { recursive: true });
  directory(wrangler);
  const target = join(wrangler, 'gb360');
  if (existsSync(target)) {
    directory(target);
    const path = join(target, '.managed');
    const info = lstatSync(path);
    if (!info.isFile() || info.nlink !== 1 || info.size !== marker.length ||
        readFileSync(path, 'utf8') !== marker) throw new Error('Unmanaged output.');
  }
  const staged = mkdtempSync(join(wrangler, 'gb360-new-'));
  try {
    const out = join(staged, 'assets');
    if (meta.stage === 'preview') {
      mkdirSync(out);
      writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
    } else {
      cpSync(dist, out, { recursive: true, errorOnExist: true, force: false });
    }
    writeFileSync(join(staged, 'release.json'), JSON.stringify(meta));
    writeFileSync(join(staged, '.managed'), marker);
    // Only this hook's own previous generated files may be replaced.
    if (existsSync(target)) rmSync(target, { recursive: true });
    renameSync(staged, target);
  } finally {
    if (existsSync(staged)) rmSync(staged, { recursive: true });
  }
}

export function checkout(root) {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
  const head = git('rev-parse', '--verify', 'HEAD');
  git('diff', '--no-ext-diff', '--quiet', 'HEAD', '--');
  const extra = git('ls-files', '--others', '--exclude-standard', '--',
    'src', 'public', 'worker', 'scripts', '*.config.*', 'wrangler.*');
  if (extra) throw new Error('Unexpected build inputs outside the commit.');
  return head;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const head = process.env.WORKERS_CI_COMMIT_SHA
    ? checkout(process.cwd())
    : null;
  prepare(process.cwd(), process.env, head);
}
