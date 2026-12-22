// Disposable branch check. Never use this file as the production entry point.
import worker from './index.ts';

const headers = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};

export default {
  async fetch(request: Request, env?: { GB360_STAGE?: string }): Promise<Response> {
    const url = new URL(request.url);
    if (env?.GB360_STAGE !== 'isolated' || request.method !== 'GET' ||
        url.pathname !== '/.well-known/gb360-check' || url.search) {
      return new Response(null, { status: 404, headers });
    }
    // In memory. Never forward user input, server bindings or a POST to the site.
    const proof = await worker.fetch(new Request('https://scope.invalid/api/estimate'), {
      ASSETS: { fetch: async () => new Response(null, { status: 404 }) },
      LEAD_TO: 'blocked@example.invalid',
      LEAD_FROM: 'blocked@example.invalid',
    });
    const ok = proof.status === 405 && proof.headers.get('Allow') === 'POST';
    return new Response(null, { status: ok ? 204 : 503, headers });
  },
};
