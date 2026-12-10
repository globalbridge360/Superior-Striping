// /llms.txt: índice del sitio para buscadores y asistentes con IA (formato llmstxt.org).
// Se genera con los datos del sitio y no lleva texto a mano salvo la frase de resumen:
//  - la lista de páginas sale de src/data/pages.ts (solo páginas indexables), así que una página nueva
//    aparece sola en cuanto se registra allí;
//  - la descripción de cada enlace es la meta description que la página ya publica. Se busca, por orden, en
//    src/data/page-content/*.json, src/data/city-pages/*.json, la colección de posts, case-studies.ts,
//    el `meta` de src/data/{ruta}.ts y, para las páginas que la definen en su propio archivo, en la
//    constante `description` de su .astro. Si una página no tiene descripción, el enlace va sin ella y el
//    build avisa;
//  - nombre, teléfono, dirección, horario y valoración salen de src/data/site.ts.
import type { APIRoute } from 'astro';
import { pages, type PageEntry } from '../data/pages';
import { site as biz, cities } from '../data/site';
import { caseStudies, hub as caseHub, casePath } from '../data/case-studies';
import { getPosts, postHref } from '../data/posts';

type Meta = { description?: string; robots?: string };

const json = import.meta.glob<{ default: { url?: string; canonical?: string; description?: string; robots?: string; meta?: Meta & { url?: string } } }>(
  ['../data/page-content/*.json', '../data/city-pages/*.json'],
  { eager: true },
);
const dataModules = import.meta.glob<{ meta?: Meta }>('../data/*.ts');
const astroSources = import.meta.glob<string>(['./index.astro', './*/index.astro'], { query: '?raw', import: 'default', eager: true });

const clean = (s: string) => s.replace(/\s+/g, ' ').trim();
const noindexed = (robots?: string) => /noindex/i.test(robots ?? '');

// Descripción y robots por ruta, de cada fuente
async function buildIndex() {
  const byPath = new Map<string, Meta>();

  for (const mod of Object.values(json)) {
    const d = mod.default;
    const m = d.meta ?? d;
    const url = d.meta?.url ?? d.url ?? d.canonical;
    if (url && m.description) byPath.set(new URL(url, biz.url).pathname, { description: m.description, robots: m.robots });
  }

  for (const post of await getPosts()) byPath.set(postHref(post), { description: post.data.description, robots: post.data.robots });

  for (const c of caseStudies) byPath.set(casePath(c), { description: c.description });
  byPath.set('/case-studies/', { description: caseHub.description });

  // src/data/{ruta}.ts exporta `meta` con la misma carpeta que la URL
  for (const p of pages) {
    if (byPath.has(p.path)) continue;
    const load = dataModules[`../data/${p.path.replace(/^\/|\/$/g, '')}.ts`];
    const meta = load ? (await load()).meta : undefined;
    if (meta?.description) byPath.set(p.path, { description: meta.description });
  }

  // Páginas que definen `const description = '…'` en su propio .astro
  for (const [file, src] of Object.entries(astroSources)) {
    const path = '/' + file.replace(/^\.{1,2}\/(pages\/)?/, '').replace(/index\.astro$/, '');
    if (byPath.has(path)) continue;
    const m = src.match(/const description\s*=\s*(['"`])((?:\\.|(?!\1)[^\\])*)\1/s);
    if (m) byPath.set(path, { description: m[2].replace(/\\(.)/g, '$1') });
  }
  return byPath;
}

const sections: { title: string; match: (p: PageEntry) => boolean }[] = [
  { title: 'Services', match: (p) => p.section === 'services' },
  { title: 'Service areas', match: (p) => p.section === 'locations' },
  { title: 'Case studies', match: (p) => p.section === 'case-studies' },
  { title: 'Guides', match: (p) => p.section === 'posts' },
  { title: 'Company', match: (p) => ['/about-us/', '/reviews/', '/faq/', '/gallery/', '/contact-us/'].includes(p.path) },
];

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? biz.url).replace(/\/$/, '');
  const meta = await buildIndex();
  const indexable = pages.filter((p) => !noindexed(meta.get(p.path)?.robots));

  const link = (p: PageEntry) => {
    const desc = meta.get(p.path)?.description;
    if (!desc) console.warn(`[llms.txt] sin meta description para ${p.path}: el enlace va sin descripción`);
    return `- [${clean(p.title)}](${base}${p.path})${desc ? `: ${clean(desc)}` : ''}`;
  };

  const hours = biz.hours.map((h) => `${h.days} ${h.opens} to ${h.closes}`).join('; ');
  const areas = cities.map((c) => c.name);
  const areaList = `${areas.slice(0, -1).join(', ')} and ${areas.at(-1)}`;

  const lines = [
    `# ${biz.name}`,
    '',
    `> ${biz.name} is a family-owned, veteran-owned asphalt maintenance contractor in ${biz.city}, Idaho. It offers sealcoating, parking lot striping, crack filling, asphalt patching and paving, bollards and signs, and rock hauling for homes and businesses in the Treasure Valley: ${areaList}. Every job has a 2-year written warranty and estimates are free.`,
    '',
    `- Phone: ${biz.phone}`,
    `- Email: ${biz.email}`,
    `- Address: ${biz.street}, ${biz.city}, ${biz.region} ${biz.postalCode}`,
    `- Hours: ${hours}`,
    `- Rating: ${biz.rating.value} stars from ${biz.rating.count} reviews on Google`,
    `- Website: ${base}/`,
    '',
  ];

  for (const s of sections) {
    const items = indexable.filter(s.match);
    if (!items.length) continue;
    lines.push(`## ${s.title}`, '', ...items.map(link), '');
  }

  // Páginas indexables que ninguna sección recoge (legales, sitemap HTML): al final, sin perderlas
  const used = new Set(sections.flatMap((s) => indexable.filter(s.match).map((p) => p.path)));
  const home = indexable.find((p) => p.path === '/');
  const rest = indexable.filter((p) => !used.has(p.path) && p.path !== '/' && p.section !== 'legal');
  const optional = [...(home ? [home] : []), ...rest];
  if (optional.length) lines.push('## Optional', '', ...optional.map(link), '');

  return new Response(lines.join('\n').replace(/\n+$/, '\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
