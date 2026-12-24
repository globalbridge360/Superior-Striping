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

// ── Copia a la plataforma (worker/leads.ts) ──
const LEADS = 'https://platform.example/api/leads/in/form';
const live = (over = {}) => env({ GB360_STAGE: 'production', LEADS_URL: LEADS, LEADS_KEY: 'leads-key', ...over });
const context = () => {
  const pending = [];
  return { waitUntil: (p) => pending.push(p), done: () => Promise.all(pending), pending };
};
const toPlatform = () => calls.filter((c) => c.url === LEADS);
const seen = async (res) => ({ status: res.status, headers: [...res.headers], body: await res.text() });
/** Los reintentos esperan 1 y 4 s: en el test, nada. */
const noWaits = (t) => t.mock.method(globalThis, 'setTimeout', (fn) => (queueMicrotask(fn), 0));

test('plataforma: recibe el lead con su clave y email "sent", y el correo no cambia', async () => {
  replies[RESEND] = new Response('{}', { status: 200 });
  const before = await seen(await worker.fetch(post(lead()), env()));
  const mail = calls[0].init.body;
  calls = [];
  replies[LEADS] = new Response('{"ok":true}', { status: 202 });
  const ctx = context();
  const after = await seen(await worker.fetch(post(lead()), live(), ctx));
  await ctx.done();
  assert.deepEqual(after, before);
  assert.equal(calls[0].init.body, mail);
  assert.equal(toPlatform().length, 1);
  const { init } = toPlatform()[0];
  assert.equal(init.headers['X-Leads-Key'], 'leads-key');
  const sent = JSON.parse(init.body);
  assert.equal(sent.email, 'sent');
  assert.match(sent.id, /^[0-9a-f-]{36}$/);
  assert.deepEqual([sent.fields.name, sent.fields.phone, sent.fields.notes, sent.fields.page], ['Test Person', '(208) 555-0100', 'Gate <b>code</b> 1234', '/kuna-idaho/']);
  assert.ok(!mail.includes('leads-key'));
});

test('plataforma: caída, colgada o que rechaza no cambia la respuesta ni la retrasa', async (t) => {
  t.mock.method(console, 'error', () => {});
  replies[RESEND] = new Response('{}', { status: 200 });
  for (const json of [true, false]) {
    const before = await seen(await worker.fetch(post(lead(), { json }), env()));
    replies[LEADS] = () => new Promise(() => {}); // no contesta nunca
    assert.deepEqual(await seen(await worker.fetch(post(lead(), { json }), live(), context())), before);
    const timers = noWaits(t);
    for (const bad of [() => { throw new TypeError('offline'); }, new Response('', { status: 503 }), new Response('', { status: 404 })]) {
      replies[LEADS] = bad;
      const ctx = context();
      assert.deepEqual(await seen(await worker.fetch(post(lead(), { json }), live(), ctx)), before);
      await ctx.done();
    }
    timers.mock.restore();
  }
});

test('plataforma: tres intentos como mucho con el mismo id; una negativa no se repite; el log no lleva datos', async (t) => {
  const log = t.mock.method(console, 'error', () => {});
  noWaits(t);
  replies[RESEND] = new Response('{}', { status: 200 });
  replies[LEADS] = new Response('', { status: 503 });
  let ctx = context();
  await worker.fetch(post(lead()), live(), ctx);
  await ctx.done();
  assert.equal(toPlatform().length, 3);
  assert.equal(new Set(toPlatform().map((c) => JSON.parse(c.init.body).id)).size, 1);
  assert.ok(!/Test Person|555-0100|person@example|leads-key/.test(JSON.stringify(log.mock.calls.map((c) => c.arguments))));
  calls = [];
  replies[LEADS] = new Response('', { status: 404 });
  ctx = context();
  await worker.fetch(post(lead()), live(), ctx);
  await ctx.done();
  assert.equal(toPlatform().length, 1);
  // Se recupera al segundo intento y no insiste; 429 sí se repite
  for (const first of [503, 429]) {
    calls = [];
    let n = 0;
    replies[LEADS] = () => new Response('', { status: n++ ? 202 : first });
    ctx = context();
    await worker.fetch(post(lead()), live(), ctx);
    await ctx.done();
    assert.equal(toPlatform().length, 2);
  }
  // Sin seguir redirecciones y con límite de tiempo
  assert.equal(toPlatform()[0].init.redirect, 'manual');
  assert.ok(toPlatform()[0].init.signal instanceof AbortSignal);
});

test('plataforma: solo viajan los campos del formulario', async () => {
  replies[RESEND] = new Response('{}', { status: 200 });
  replies[SITEVERIFY] = Response.json({ success: true });
  replies[LEADS] = new Response('', { status: 202 });
  const ctx = context();
  await worker.fetch(post(lead({ 'cf-turnstile-response': 'bueno' })), live({ TURNSTILE_SECRET_KEY: 's' }), ctx);
  await ctx.done();
  const sent = JSON.parse(toPlatform()[0].init.body);
  assert.deepEqual(Object.keys(sent).sort(), ['email', 'fields', 'id']);
  assert.ok(!/turnstile|company-website|bueno/.test(JSON.stringify(sent)));
});

test('plataforma: si el correo falla, el lead llega como "failed" y el visitante ve el error de siempre', async (t) => {
  t.mock.method(console, 'error', () => {});
  replies[LEADS] = new Response('', { status: 202 });
  for (const over of [{}, { RESEND_API_KEY: undefined }]) {
    replies[RESEND] = new Response('no', { status: 500 });
    const before = await seen(await worker.fetch(post(lead()), env(over)));
    calls = [];
    const ctx = context();
    assert.deepEqual(await seen(await worker.fetch(post(lead()), live(over), ctx)), before);
    await ctx.done();
    assert.equal(JSON.parse(toPlatform()[0].init.body).email, 'failed');
  }
  // Resend inaccesible: el Worker lanza, igual que antes
  replies[RESEND] = () => { throw new TypeError('sin red'); };
  await assert.rejects(worker.fetch(post(lead()), env()), /sin red/);
  calls = [];
  const ctx = context();
  await assert.rejects(worker.fetch(post(lead()), live(), ctx), /sin red/);
  await ctx.done();
  assert.equal(JSON.parse(toPlatform()[0].init.body).email, 'failed');
});

test('plataforma: apagada sin configurar, en previews y en local, y nunca con robots o formularios incompletos', async () => {
  replies[RESEND] = new Response('{}', { status: 200 });
  replies['https://challenges.cloudflare.com/turnstile/v0/siteverify'] = Response.json({ success: false });
  const ctx = context();
  for (const over of [{ LEADS_URL: undefined }, { LEADS_KEY: undefined }, { GB360_STAGE: 'preview' }, { GB360_STAGE: undefined }, { LEADS_URL: 'http://platform.example/api/leads/in/form' }, { LEADS_URL: 'no es una dirección' }]) await worker.fetch(post(lead()), live(over), ctx);
  await worker.fetch(post(lead()), live()); // sin ctx
  await worker.fetch(post(lead({ 'company-website': 'x' })), live(), ctx);
  await worker.fetch(post(lead({ phone: '1' })), live(), ctx);
  await worker.fetch(post(lead(), { origin: 'https://evil.example' }), live(), ctx);
  await worker.fetch(post(lead({ 'cf-turnstile-response': 'malo' })), live({ TURNSTILE_SECRET_KEY: 's' }), ctx);
  assert.equal(ctx.pending.length, 0);
  assert.equal(toPlatform().length, 0);
});
