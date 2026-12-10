// Lectura de los JSON de src/data/page-content/*.json (generados por scripts/import-page-content.mjs desde contenido/).
// Texto literal: las páginas montan secciones con estos bloques y no copian nada a mano.
export type Block =
  | { t: 'p'; html: string; text: string }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'quote'; html: string }
  | { t: 'h2' | 'h3' | 'h4'; text: string; id?: string }
  | { t: 'rating' }
  | { t: 'updated'; text: string };

export interface PageContent {
  schema: { '@context': string; '@graph': Record<string, unknown>[] };
  meta: { url: string; title: string; description: string; h1: string; ogTitle: string; ogDescription: string; robots: string; updated: string; fase: string };
  sections: { id: string; blocks: Block[] }[];
}

/** HTML en línea a texto (para props que no aceptan HTML) */
export const strip = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export function reader(c: PageContent) {
  const sec = (id: string) => {
    const s = c.sections.find((x) => x.id === id);
    if (!s) throw new Error(`page-content: no existe la sección "${id}" en ${c.meta.url}`);
    return s;
  };
  const isHead = (b: Block) => b.t === 'h2' || b.t === 'h3' || b.t === 'h4';
  return {
    meta: c.meta,
    schema: c.schema,
    title: (id: string) => (sec(id).blocks.find(isHead) as { text: string } | undefined)?.text ?? '',
    /** Bloques de cuerpo (sin títulos, nota de Google ni línea "Updated") */
    body: (id: string) => sec(id).blocks.filter((b) => !isHead(b) && b.t !== 'rating' && b.t !== 'updated'),
    ps: (id: string) => sec(id).blocks.filter((b) => b.t === 'p') as Extract<Block, { t: 'p' }>[],
    ul: (id: string, n = 0) => (sec(id).blocks.filter((b) => b.t === 'ul') as Extract<Block, { t: 'ul' }>[])[n]?.items ?? [],
    ol: (id: string, n = 0) => (sec(id).blocks.filter((b) => b.t === 'ol') as Extract<Block, { t: 'ol' }>[])[n]?.items ?? [],
    table: (id: string, n = 0) => (sec(id).blocks.filter((b) => b.t === 'table') as Extract<Block, { t: 'table' }>[])[n],
    updated: (id: string) => (sec(id).blocks.find((b) => b.t === 'updated') as { text: string } | undefined)?.text ?? '',
    faq: (id: string) => {
      const out: { q: string; a: string }[] = [];
      for (const b of sec(id).blocks) {
        if (b.t === 'h3') out.push({ q: b.text, a: '' });
        else if (b.t === 'p' && out.length) out[out.length - 1].a += (out[out.length - 1].a ? ' ' : '') + b.text;
      }
      return out;
    },
    sec,
  };
}
