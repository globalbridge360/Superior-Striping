// Copia de cada lead a la plataforma de la agencia (Heatmap360). Es independiente del correo: si la plataforma está
// caída, lenta o sin configurar, ni el visitante ni el correo lo notan. Va en ctx.waitUntil, después de responder.
//
// Apagado mientras falte la variable LEADS_URL o el secreto LEADS_KEY, o si la dirección no es https.
// Fuera de producción no envía nunca: worker/deploy.ts solo pasa ctx al paquete de producción.

export interface LeadsEnv {
  GB360_STAGE?: string;
  LEADS_URL?: string;
  LEADS_KEY?: string;
}
export interface Ctx {
  waitUntil(promise: Promise<unknown>): void;
}

const WAITS = [0, 1000, 4000];
const TIMEOUT = 5000;

/** No lanza nunca ni espera a la red. `email`: qué pasó con el correo del sitio. */
export function sendToPlatform(env: LeadsEnv, ctx: Ctx | undefined, fields: Record<string, string>, email: 'sent' | 'failed'): void {
  if (env.GB360_STAGE !== 'production' || !env.LEADS_URL || !env.LEADS_KEY || !ctx) return;
  // La clave y los datos de la persona solo viajan cifrados
  if (!env.LEADS_URL.startsWith('https://')) return;
  try {
    ctx.waitUntil(deliver(env.LEADS_URL, env.LEADS_KEY, fields, email));
  } catch {
    console.error('Plataforma de leads: no se pudo programar el envío');
  }
}

async function deliver(url: string, key: string, fields: Record<string, string>, email: string): Promise<void> {
  // El mismo id en todos los intentos: la plataforma reconoce la repetición y no duplica el lead
  const body = JSON.stringify({ id: crypto.randomUUID(), email, fields });
  let last = 'sin respuesta';
  for (const wait of WAITS) {
    if (wait) await new Promise((done) => setTimeout(done, wait));
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Leads-Key': key },
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(TIMEOUT),
      });
      void res.body?.cancel();
      if (res.ok) return;
      last = `HTTP ${res.status}`;
      // Una negativa no cambia por repetirla
      if (res.status < 500 && res.status !== 408 && res.status !== 429) break;
    } catch {
      last = 'sin respuesta';
    }
  }
  // Sin datos de la persona. Si el correo se envió, el lead está ahí; si Resend respondió con error, en el log del Worker.
  // Si Resend no respondió o falta su clave, esta copia era la única
  console.error(`Plataforma de leads: no entregado (${last})`);
}
