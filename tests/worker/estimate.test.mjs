// Test unitario del Worker (worker/index.ts) con node:test, sin dependencias: Node carga el .ts quitando los tipos.
// fetch global se sustituye por un doble, así que nunca sale una petición a Resend ni a Turnstile.
//
// Uso: node --test tests/worker/
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../worker/index.ts';

const ORIGIN = 'https://superior-striping.com';
const realFetch = globalThis.fetch;
let calls;
let replies;

beforeEach(() => {
  calls = [];
  replies = {}; // url → Response que devuelve el doble
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const r = replies[String(url)];
    if (!r) throw new Error(`fetch inesperado a ${url}`);
    return typeof r === 'function' ? r() : r.clone();
  };
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

const env = (over = {}) => ({
  ASSETS: { fetch: async (req) => new Response(`asset ${new URL(req.url).pathname}`, { status: 200 }) },
  LEAD_TO: 'a@example.com, b@example.com',
  LEAD_FROM: 'Website <website@example.com>',
  RESEND_API_KEY: 'test-key',
  ...over,
});
const lead = (over = {}) => {
  const f = new FormData();
  const base = { service: 'Sealcoating', property: 'Home driveway', city: 'Kuna', name: 'Test Person', phone: '(208) 555-0100', email: 'person@example.com', notes: 'Gate <b>code</b> 1234', page: '/kuna-idaho/', ...over };
  for (const [k, v] of Object.entries(base)) if (v !== undefined) f.append(k, v);
  return f;
};
const post = (body, { json = true, origin = ORIGIN, path = '/api/estimate' } = {}) =>
  new Request(ORIGIN + path, { method: 'POST', body, headers: { ...(json ? { Accept: 'application/json' } : {}), ...(origin ? { Origin: origin } : {}) } });
const RESEND = 'https://api.resend.com/emails';
const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

test('las rutas que no son /api/estimate van a los archivos estáticos', async () => {
  const res = await worker.fetch(new Request(`${ORIGIN}/kuna-idaho/`), env());
  assert.equal(await res.text(), 'asset /kuna-idaho/');
  assert.equal(calls.length, 0);
});

test('GET /api/estimate responde 405 con Allow: POST', async () => {
  const res = await worker.fetch(new Request(`${ORIGIN}/api/estimate`), env());
  assert.equal(res.status, 405);
  assert.equal(res.headers.get('Allow'), 'POST');
});

test('acepta /api/estimate/ con barra final', async () => {
  replies[RESEND] = new Response('{}', { status: 200 });
  const res = await worker.fetch(post(lead(), { path: '/api/estimate/' }), env());
  assert.equal(res.status, 200);
});

test('rechaza un POST desde otro origen (403) sin enviar nada', async () => {
  const res = await worker.fetch(post(lead(), { origin: 'https://evil.example' }), env());
  assert.equal(res.status, 403);
  assert.equal(calls.length, 0);
});

test('campo trampa relleno: responde ok y no envía correo', async () => {
  const res = await worker.fetch(post(lead({ 'company-website': 'http://spam.example' })), env());
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(calls.length, 0);
});

test('sin nombre o con teléfono corto: 422 con mensaje', async () => {
  for (const over of [{ name: '' }, { phone: '12345' }]) {
    const res = await worker.fetch(post(lead(over)), env());
    assert.equal(res.status, 422);
    const out = await res.json();
    assert.equal(out.code, 'missing');
  }
  assert.equal(calls.length, 0);
});

test('con TURNSTILE_SECRET_KEY: sin token → 400 verification; token válido → envía', async () => {
  let res = await worker.fetch(post(lead()), env({ TURNSTILE_SECRET_KEY: 'ts-secret' }));
  assert.equal(res.status, 400);
  assert.equal((await res.json()).code, 'verification');
  assert.equal(calls.length, 0);

  replies[SITEVERIFY] = new Response(JSON.stringify({ success: false }));
  res = await worker.fetch(post(lead({ 'cf-turnstile-response': 'bad' })), env({ TURNSTILE_SECRET_KEY: 'ts-secret' }));
  assert.equal(res.status, 400);

  replies[SITEVERIFY] = new Response(JSON.stringify({ success: true }));
  replies[RESEND] = new Response('{}', { status: 200 });
  calls = [];
  res = await worker.fetch(post(lead({ 'cf-turnstile-response': 'good' })), env({ TURNSTILE_SECRET_KEY: 'ts-secret' }));
  assert.equal(res.status, 200);
  assert.deepEqual(calls.map((c) => c.url), [SITEVERIFY, RESEND]);
  assert.equal(calls[0].init.body.get('secret'), 'ts-secret');
  assert.equal(calls[0].init.body.get('response'), 'good');
});

test('lead válido: un correo a Resend con destinatarios, reply_to, asunto y HTML escapado', async () => {
  replies[RESEND] = new Response('{}', { status: 200 });
  const res = await worker.fetch(post(lead()), env());
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(calls.length, 1);
  const { url, init } = calls[0];
  assert.equal(url, RESEND);
  assert.equal(init.headers.Authorization, 'Bearer test-key');
  const body = JSON.parse(init.body);
  assert.deepEqual(body.to, ['a@example.com', 'b@example.com']);
  assert.equal(body.from, 'Website <website@example.com>');
  assert.equal(body.reply_to, 'person@example.com');
  assert.equal(body.subject, 'New estimate request: Sealcoating · Test Person (Kuna)');
  assert.match(body.text, /Sent from: \/kuna-idaho\//);
  assert.ok(body.html.includes('Gate &lt;b&gt;code&lt;/b&gt; 1234'), 'el HTML del correo escapa lo que escribe el visitante');
  assert.ok(!body.html.includes('<b>code</b>'));
});

test('email no válido: sin reply_to', async () => {
  replies[RESEND] = new Response('{}', { status: 200 });
  await worker.fetch(post(lead({ email: 'no-es-un-correo' })), env());
  assert.equal(JSON.parse(calls[0].init.body).reply_to, undefined);
});

test('sin JS (sin Accept: application/json): redirige 303 a /thank-you/', async () => {
  replies[RESEND] = new Response('{}', { status: 200 });
  const res = await worker.fetch(post(lead(), { json: false }), env());
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('Location'), `${ORIGIN}/thank-you/`);
});

test('sin JS y con error: página HTML con el teléfono y el código de estado', async () => {
  const res = await worker.fetch(post(lead({ name: '' }), { json: false }), env());
  assert.equal(res.status, 422);
  assert.match(res.headers.get('Content-Type'), /text\/html/);
  assert.match(await res.text(), /\(208\) 249-2183/);
});

test('Resend falla: 502 send_failed y el lead queda en el log', async () => {
  replies[RESEND] = new Response('boom', { status: 500 });
  const logged = [];
  const orig = console.error;
  console.error = (...a) => logged.push(a.join(' '));
  try {
    const res = await worker.fetch(post(lead()), env());
    assert.equal(res.status, 502);
    assert.equal((await res.json()).code, 'send_failed');
  } finally {
    console.error = orig;
  }
  assert.ok(logged.some((l) => l.includes('Test Person') && l.includes('(208) 555-0100')));
});

test('sin RESEND_API_KEY: 500 not_configured; con LEAD_DRY_RUN=1 lo registra y responde ok', async () => {
  const quiet = console.error;
  console.error = () => {};
  try {
    const res = await worker.fetch(post(lead()), env({ RESEND_API_KEY: undefined }));
    assert.equal(res.status, 500);
    assert.equal((await res.json()).code, 'not_configured');
  } finally {
    console.error = quiet;
  }
  const logged = [];
  const orig = console.log;
  console.log = (...a) => logged.push(a.join(' '));
  try {
    const res = await worker.fetch(post(lead()), env({ RESEND_API_KEY: undefined, LEAD_DRY_RUN: '1' }));
    assert.equal(res.status, 200);
  } finally {
    console.log = orig;
  }
  assert.ok(logged.some((l) => l.startsWith('[lead dry run]')));
  assert.equal(calls.length, 0);
});

test('cuerpo que no es un formulario: 400 bad_request', async () => {
  const req = new Request(`${ORIGIN}/api/estimate`, { method: 'POST', body: '{not form', headers: { Accept: 'application/json', 'Content-Type': 'application/json' } });
  const res = await worker.fetch(req, env());
  assert.equal(res.status, 400);
  assert.equal((await res.json()).code, 'bad_request');
});
