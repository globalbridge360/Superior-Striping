// One public health endpoint. It exposes a correlation value, never configuration or credentials.
type Env = { GB360_STAGE?: string; GB360_VERSION?: { id: string } };
type Manifest = { stage: string; commit?: string; build?: string };
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const headers = {
  'Cache-Control': 'no-store',
  'Content-Type': 'text/plain; charset=utf-8',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};
const hidden = () => new Response(null, { status: 404, headers });

// Deploy and preview share WRANGLER_COMMAND. Only the target-specific define distinguishes them.
export function assertTarget(stamp: Manifest, previewUpload: boolean): void {
  const ok = previewUpload === true ? stamp.stage === 'preview' :
    previewUpload === false && ['local', 'production'].includes(stamp.stage);
  if (!ok) throw new Error('Refusing to load an upload for the wrong Workers target.');
}

export async function route<T extends Env>(
  request: Request,
  env: T,
  stamp: Manifest,
  next: (request: Request, env: T) => Promise<Response> | Response,
): Promise<Response> {
  const url = new URL(request.url);
  const live = stamp.stage === 'production' && env.GB360_STAGE === 'production' &&
    url.hostname === 'superior-striping.com' && !url.port &&
    ['https:', 'http:'].includes(url.protocol);
  const local = stamp.stage === 'local' && env.GB360_STAGE !== 'preview' &&
    ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
  if (!live && !local) return hidden();
  if (url.pathname !== '/api/gb360-release') return next(request, env);
  const { commit = '', build = '' } = stamp;
  const version = env.GB360_VERSION?.id || '';
  if (!live || url.protocol !== 'https:' || request.method !== 'GET' || url.search || !/^[a-f0-9]{40}$/.test(commit) ||
      !uuid.test(build) || !uuid.test(version)) return hidden();
  const data = ['gb360-v1', 'superior-striping', commit, build, version].join('\n');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data)));
  return new Response(Array.from(digest, b => b.toString(16).padStart(2, '0')).join(''), { headers });
}
