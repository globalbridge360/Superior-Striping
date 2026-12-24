import original from './index.ts';
import { assertTarget, route } from './release.ts';
import type { Ctx } from './leads.ts';
import manifest from '../.wrangler/gb360/release.json';

declare const GB360_PREVIEW_UPLOAD: boolean;
assertTarget(manifest, GB360_PREVIEW_UPLOAD);

type Runtime = Parameters<typeof original.fetch>[1] & {
  GB360_STAGE?: string;
  GB360_VERSION?: { id: string };
};

export default {
  fetch(request: Request, env: Runtime, ctx: Ctx): Promise<Response> {
    // Sin ctx no hay copia a la plataforma: solo el paquete de producción lo recibe, nunca `wrangler dev`
    const copy = manifest.stage === 'production' ? ctx : undefined;
    return route(request, env, manifest, (req, bindings) => original.fetch(req, bindings, copy));
  },
};
