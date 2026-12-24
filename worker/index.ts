// Worker del sitio: sirve los archivos estáticos de dist/ y atiende el formulario de presupuesto.
// Solo /api/* pasa por aquí antes que los archivos (ver run_worker_first en wrangler.jsonc).
//
// POST /api/estimate
//   1. Campo trampa (company-website) relleno → se responde "ok" sin enviar nada (bots).
//   2. Turnstile: si existe TURNSTILE_SECRET_KEY se exige y se verifica el token del widget.
//   3. Valida nombre y teléfono, y envía el lead por correo con Resend a LEAD_TO.
//   4. Aparte del correo, copia el lead a la plataforma de la agencia (worker/leads.ts); si falla, no cambia nada aquí.
//   Con JS el formulario pide JSON; sin JS se redirige a /thank-you/.
//
// Secretos (wrangler secret put …, o .dev.vars en local): RESEND_API_KEY, TURNSTILE_SECRET_KEY, LEADS_KEY.
// Variables (wrangler.jsonc → vars): LEAD_TO (uno o varios correos separados por coma), LEAD_FROM, LEADS_URL.
// LEAD_DRY_RUN = "1" solo en local: registra el lead en la consola en vez de enviarlo.

import { sendToPlatform, type Ctx, type LeadsEnv } from './leads.ts';

interface Env extends LeadsEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  LEAD_TO: string;
  LEAD_FROM: string;
  LEAD_DRY_RUN?: string;
}

// Campos del formulario, en el orden en que salen en el correo
const FIELDS: [name: string, label: string][] = [
  ['service', 'Service'],
  ['property', 'Property'],
  ['size', 'Size'],
  ['timing', 'Timing'],
  ['city', 'City'],
  ['address', 'Address or business'],
  ['name', 'Name'],
  ['phone', 'Phone'],
  ['email', 'Email'],
  ['notes', 'Notes'],
  ['page', 'Sent from'],
];
const MAX_LEN: Record<string, number> = { notes: 3000 };
const PHONE = '(208) 249-2183';

export default {
  async fetch(request: Request, env: Env, ctx?: Ctx): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/estimate' || url.pathname === '/api/estimate/') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleEstimate(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};

async function handleEstimate(request: Request, env: Env, ctx?: Ctx): Promise<Response> {
  const wantsJson = (request.headers.get('Accept') || '').includes('application/json');
  const fail = (status: number, code: string, message: string) =>
    wantsJson ? Response.json({ ok: false, code, message }, { status }) : errorPage(status, message);
  const success = () =>
    wantsJson ? Response.json({ ok: true }) : Response.redirect(new URL('/thank-you/', request.url).toString(), 303);

  // Solo desde el propio sitio
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return fail(403, 'origin', 'Forbidden.');

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, 'bad_request', 'We couldn’t read the form.');
  }

  // Bots: el campo trampa está oculto para las personas
  if (String(form.get('company-website') || '').trim()) return success();

  if (env.TURNSTILE_SECRET_KEY) {
    const token = String(form.get('cf-turnstile-response') || '');
    const ok = token && (await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP')));
    if (!ok) return fail(400, 'verification', `We couldn’t verify the form. Please try again, or call or text us at ${PHONE}.`);
  }

  const data: Record<string, string> = {};
  for (const [name] of FIELDS) {
    const v = String(form.get(name) || '').replace(/\r\n/g, '\n').trim();
    data[name] = v.slice(0, MAX_LEN[name] ?? 300);
  }
  if (!data.name || data.phone.replace(/\D/g, '').length < 7) {
    return fail(422, 'missing', 'Add your name and a phone number so we can call you back.');
  }
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? data.email : undefined;

  const subject = ['New estimate request:', data.service || 'service not chosen', '·', data.name, data.city ? `(${data.city})` : '']
    .filter(Boolean)
    .join(' ');
  const rows = FIELDS.filter(([n]) => data[n]);
  const text = rows.map(([n, l]) => `${l}: ${data[n]}`).join('\n') + (replyTo ? '\n\nReply to this email to answer the customer.' : '');
  const html = emailHtml(rows.map(([n, l]) => [l, data[n], n]), data);

  if (!env.RESEND_API_KEY) {
    if (env.LEAD_DRY_RUN === '1') {
      console.log(`[lead dry run] ${subject}\n${text}`);
      return success();
    }
    sendToPlatform(env, ctx, data, 'failed');
    console.error('RESEND_API_KEY no está configurada: el lead no se pudo enviar', subject);
    return fail(500, 'not_configured', `We couldn’t send your request. Please call or text us at ${PHONE}.`);
  }

  let res: Response;
  try {
    res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.LEAD_FROM,
        to: env.LEAD_TO.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: replyTo,
        subject,
        text,
        html,
      }),
    });
  } catch (error) {
    sendToPlatform(env, ctx, data, 'failed');
    throw error;
  }
  if (!res.ok) {
    sendToPlatform(env, ctx, data, 'failed');
    // Queda en los logs del Worker (observability) para recuperar el lead a mano
    console.error(`Resend respondió ${res.status}: ${await res.text()}\nLead no enviado:\n${subject}\n${text}`);
    return fail(502, 'send_failed', `We couldn’t send your request. Please call or text us at ${PHONE}.`);
  }
  sendToPlatform(env, ctx, data, 'sent');
  return success();
}

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const out = (await res.json()) as { success?: boolean };
    return out.success === true;
  } catch {
    return false;
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function emailHtml(rows: [label: string, value: string, name: string][], d: Record<string, string>): string {
  const tel = d.phone.replace(/[^\d+]/g, '');
  const cell = (name: string, value: string) => {
    if (name === 'phone') return `<a href="tel:${esc(tel)}" style="color:#192730;font-weight:600">${esc(value)}</a>`;
    if (name === 'email') return `<a href="mailto:${esc(value)}" style="color:#192730">${esc(value)}</a>`;
    return esc(value).replace(/\n/g, '<br>');
  };
  const trs = rows
    .map(
      ([l, v, n]) =>
        `<tr><td style="padding:8px 12px 8px 0;color:#5f6b72;vertical-align:top;white-space:nowrap">${esc(l)}</td><td style="padding:8px 0;color:#192730">${cell(n, v)}</td></tr>`,
    )
    .join('');
  return `<!doctype html><html><body style="margin:0;padding:24px;background:#f2f3f4;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.45">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:24px">
<p style="margin:0 0 4px;font-size:13px;color:#5f6b72">New estimate request from superior-striping.com</p>
<p style="margin:0 0 16px;font-size:22px;font-weight:700;color:#192730">${esc(d.name)} · <a href="tel:${esc(tel)}" style="color:#ee6a1f;text-decoration:none">${esc(d.phone)}</a></p>
<table style="border-collapse:collapse;width:100%">${trs}</table>
</div></body></html>`;
}

function errorPage(status: number, message: string): Response {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Request not sent · Superior Striping</title></head>
<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:4rem auto;padding:0 1.25rem;color:#192730;line-height:1.5">
<h1 style="font-size:1.6rem">Your request wasn’t sent</h1><p>${esc(message)}</p>
<p><a href="tel:+12082492183" style="color:#192730;font-weight:600">Call or text ${PHONE}</a></p><p><a href="javascript:history.back()">Go back to the form</a></p></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
