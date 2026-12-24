// Nothing in this suite may forward a submitted estimate. Both outbound services are stubbed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prepare } from '../../scripts/prepare-release.mjs';
import { route } from '../../worker/release.ts';
import * as worker from '../../worker/release.ts';
import * as buildScript from '../../scripts/prepare-release.mjs';
import { execFileSync } from 'node:child_process';

const git = 'a'.repeat(40);
const build = '12345678-0000-4000-8888-000000000001';
const version = '12345678-0000-4000-8888-000000000002';
const ci = {
  WRANGLER_COMMAND: 'deploy', WORKERS_CI_BRANCH: 'main',
  WORKERS_CI_BUILD_UUID: build, WORKERS_CI_COMMIT_SHA: git,
};
const meta = { stage: 'production', commit: git, build };
const live = { GB360_STAGE: 'production', GB360_VERSION: { id: version } };
const site = 'https://superior-striping.com';
const endpoint = '/api/gb360-release';
const denyForward = () => assert.fail('unexpected forwarding');
const request = (path, method='GET', origin=site) => new Request(origin + path, { method });

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'superior-qa-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dist = join(root, 'dist');
  mkdirSync(dist);
  for (const name of ['index.html','404.html','_headers','_redirects']) writeFileSync(join(dist,name), 'fixture-' + name);
  return { root, dist, folder:join(root,'.wrangler','gb360'), output:join(root,'.wrangler','gb360','assets') };
}

test('production assets stay intact, only the exact commit and build enter the release manifest', t => {
  const {root,dist,output,folder}=fixture(t);
  prepare(root,{...ci,RESEND_API_KEY:'never-copy-this'},git);
  assert.deepEqual(readdirSync(output).sort(),readdirSync(dist).sort());
  for(const file of readdirSync(dist)) assert.deepEqual(readFileSync(join(output,file)),readFileSync(join(dist,file)));
  assert.deepEqual(JSON.parse(readFileSync(join(folder,'release.json'))),meta);
});

test('switching to a preview never reuses pages, production rules or recipients', t=>{
  const {root,dist,output,folder}=fixture(t);
  prepare(root,ci,git);
  prepare(root,{...ci,WORKERS_CI_BRANCH:'gb360-test'},git);
  assert.deepEqual(readdirSync(output),['robots.txt']);
  assert.match(readFileSync(join(output,'robots.txt'),'utf8'),/Disallow: \//);
  assert.deepEqual(JSON.parse(readFileSync(join(folder,'release.json'))),{stage:'preview'});
  assert.equal(readFileSync(join(dist,'index.html'),'utf8'),'fixture-index.html');
});

for(const [label,extra,head] of [
  ['missing branch',{WORKERS_CI_BRANCH:''},git],
  ['missing build',{WORKERS_CI_BUILD_UUID:''},git],
  ['wrong checkout',{},'b'.repeat(40)],
  ['short commit',{WORKERS_CI_COMMIT_SHA:'abcd123'},git],
  ['invalid build id',{WORKERS_CI_BUILD_UUID:build+'x'},git],
  ['no CI fields',{WORKERS_CI_BRANCH:undefined,WORKERS_CI_BUILD_UUID:undefined,WORKERS_CI_COMMIT_SHA:undefined},git],
]) test('deployment stops on '+label,t=>{
  const {root,output}=fixture(t);
  assert.throws(()=>prepare(root,{...ci,...extra},head));
  assert.equal(existsSync(output),false);
});

test('missing output and symlinked assets stop packaging', t=>{
  const {root,dist}=fixture(t);
  symlinkSync(join(root,'outside'),join(dist,'not-an-asset'));
  assert.throws(()=>prepare(root,ci,git));
  rmSync(join(dist,'not-an-asset'));
  rmSync(join(dist,'index.html'));
  assert.throws(()=>prepare(root,ci,git));
});

test('local dev keeps its assets but cannot attest to a production deployment',t=>{
  const {root,folder,output}=fixture(t);
  prepare(root,{WRANGLER_COMMAND:'dev'},null);
  assert(existsSync(join(output,'index.html')));
  assert.deepEqual(JSON.parse(readFileSync(join(folder,'release.json'))),{stage:'local'});
});

test('the production proof is not cacheable or indexable and contains no raw identifiers',async()=>{
  const res=await route(request(endpoint),live,meta,denyForward);
  assert.equal(res.status,200);
  assert.equal(res.headers.get('Cache-Control'),'no-store');
  assert.match(res.headers.get('X-Robots-Tag'),/noindex/);
  const expected=createHash('sha256').update(['gb360-v1','superior-striping',git,build,version].join('\n')).digest('hex');
  assert.equal(await res.text(),expected);
});

test('preview and mismatched deployments cannot reach the site, submit leads, or give a release proof',async()=>{
  for(const env of [live,{GB360_STAGE:'preview'},{}]) {
    for(const [path,method] of [['/','GET'],[endpoint,'GET'],['/api/estimate','POST'],['/api/estimate/','POST']]){
      const res=await route(request(path,method),env,{stage:'preview'},denyForward);
      assert.equal(res.status,404);
      assert.equal(await res.text(),'');
      assert.match(res.headers.get('X-Robots-Tag'),/noindex/);
    }
  }
  assert.equal((await route(request('/api/estimate','POST'),{GB360_STAGE:'preview'},meta,denyForward)).status,404);
});

test('no evidence for unsupported host, empty version, local build, query or non-GET',async()=>{
  for(const [req,env,stamp] of [
    [request(endpoint,'GET','https://example.invalid'),live,meta],
    [request(endpoint),{GB360_STAGE:'production'},meta],
    [request(endpoint),live,{stage:'local'}],
    [request(endpoint),live,{...meta,commit:git.slice(0,7)}],
    [request(endpoint+'?anything'),live,meta],
    [request(endpoint,'POST'),live,meta],
  ]) {
    const response=await route(req,env,stamp,denyForward);
    assert.equal(response.status,404);
    assert.equal(await response.text(),'');
  }
});

test('normal production requests reach the original implementation unchanged',async()=>{
  let total=0;
  for(const r of [request('/'),request('/api/estimate','POST'),request('/api/estimate/','POST')]) {
    const result=await route(r,live,meta,(req,env)=>{
      total++;
      assert.equal(req,r);
      assert.equal(env,live);
      return new Response('mock');
    });
    assert.equal(await result.text(),'mock');
  }
  assert.equal(total,3);
});

test('production routes stay compatible with HTTP, but release proof requires HTTPS', async () => {
  const http = 'http://superior-striping.com';
  const form = request('/api/estimate', 'POST', http);
  const result = await route(form, live, meta, req => {
    assert.equal(req, form);
    return new Response('mock');
  });
  assert.equal(await result.text(), 'mock');
  for (const origin of [http, site + ':8443']) {
    assert.equal((await route(request(endpoint, 'GET', origin), live, meta, denyForward)).status, 404);
  }
});

test('a preview binding cannot be used to run local form code', async () => {
  const req = request('/api/estimate', 'POST', 'http://localhost:8787');
  const res = await route(req, {GB360_STAGE:'preview'}, {stage:'local'}, denyForward);
  assert.equal(res.status, 404);
});

test('only generated directories with regular ownership markers can be reused', t => {
  const {root,folder,output} = fixture(t);
  prepare(root,ci,git);
  const managed = join(folder,'.managed');
  const external = join(root,'external');
  writeFileSync(external, readFileSync(managed));
  rmSync(managed);
  symlinkSync(external, managed);
  assert.throws(() => prepare(root,{...ci,WORKERS_CI_BRANCH:'test'},git));
  assert(existsSync(join(output,'index.html')));
});

test('the bundle rejects mismatched Wrangler targets before any requests', () => {
  worker.assertTarget(meta, false);
  worker.assertTarget({stage:'local'}, false);
  worker.assertTarget({stage:'preview'}, true);
  for (const [stamp, preview] of [
    [meta, true], [{stage:'preview'}, false], [{stage:'local'}, true],
    [{stage:'development'}, false], [{stage:'preview'}, 'true'], [meta, undefined],
  ]) assert.throws(() => worker.assertTarget(stamp,preview));
});

test('a build may not claim the production commit with uncommitted changes', t => {
  const {root} = fixture(t);
  const run = (...args) => execFileSync('git', ['-c','core.hooksPath=/dev/null', '-c','commit.gpgsign=false',
    '-c','user.email=test@example.invalid','-c','user.name=Test', ...args], {cwd:root, encoding:'utf8'}).trim();
  run('init','-q');
  mkdirSync(join(root,'src'));
  writeFileSync(join(root,'src','index.astro'),'initial');
  run('add','src/index.astro');
  run('commit','-qm','fixture');
  assert.equal(buildScript.checkout(root),run('rev-parse','HEAD'));
  writeFileSync(join(root,'src','extra.astro'),'more');
  assert.throws(() => buildScript.checkout(root));
  rmSync(join(root,'src','extra.astro'));
  writeFileSync(join(root,'src','index.astro'),'modified');
  assert.throws(() => buildScript.checkout(root));
  run('add','src/index.astro');
  assert.throws(() => buildScript.checkout(root));
});
