// Posts del blog actual (superior-striping.com) que se destacan en la home.
// Títulos, fechas y autores tomados de cada post publicado; las URLs son las finales del rediseño
// (los posts viven en la raíz, ver ../rediseno/sitemap-final.md). El primero es el destacado.
import { images, type SiteImage } from './images';

export interface PostCard {
  title: string;
  href: string;
  date: string; // ISO
  author: 'Scott Mitchell' | 'Superior Striping';
  excerpt: string;
  image: SiteImage;
}

export const featuredPosts: PostCard[] = [
  {
    title: 'How to choose a line striping company',
    href: '/how-to-choose-line-striping-company/',
    date: '2026-10-26',
    author: 'Scott Mitchell',
    excerpt:
      'Compare what each company proposes for your lot, look at jobs they have finished and get the terms in writing. These are the questions to ask before you approve a quote.',
    image: images.blogAda,
  },
  {
    title: 'Does my Boise parking lot need patching or crack filling?',
    href: '/asphalt-patching-vs-crack-filling-boise-id/',
    date: '2026-10-17',
    author: 'Scott Mitchell',
    excerpt: 'Crack filling is for single cracks. Patching is for failed sections like potholes, broken edges and sunken spots.',
    image: images.blogCrack,
  },
  {
    // Título (H1), fecha, extracto e imagen son los del post en src/content/posts/.
    title: 'What Happens If It Rains After Sealcoating Your Driveway in Idaho?',
    href: '/rain-after-driveway-sealcoating-idaho/',
    date: '2026-06-13',
    author: 'Scott Mitchell',
    excerpt: 'Rain in the first couple of hours can wash fresh sealer off, and after 24 hours it does no harm.',
    image: images.sealcoatCrew,
  },
  {
    title: 'What affects how long parking lot striping lasts?',
    href: '/what-affects-parking-lot-line-striping-longevity-treasure-valley/',
    date: '2026-06-12',
    author: 'Superior Striping',
    excerpt: 'Snowplows and July sun both wear down lot paint. What decides how long your stripes hold up in the valley.',
    image: images.blogStriper,
  },
];

// ---------------------------------------------------------------------------------------------
// Blog: los posts publicados salen de la colección `posts` (src/content/posts/, generada con
// `node scripts/import-posts.mjs`). Lo de arriba es solo la sección Blog de la home.
// ---------------------------------------------------------------------------------------------
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type PostTopicId = Post['data']['topic'];

/** Temas del índice (contenido/05-blog/blog.md). El id es el ancla: /blog/#repair recibe las categorías antiguas. */
export const postTopics: { id: PostTopicId; title: string; intro: string }[] = [
  {
    id: 'sealcoating',
    title: 'Sealcoating',
    intro: 'Timing, weather and mistakes to avoid. For the service itself, see <a class="text-link" href="/sealcoating/">asphalt sealcoating</a> or <a class="text-link" href="/driveway-sealcoating/">driveway sealcoating</a>.',
  },
  {
    id: 'repair',
    title: 'Cracks, patching and repair',
    intro:
      'Which repair fits which damage, what it costs and how long it lasts. The service pages are <a class="text-link" href="/crack-filling/">asphalt crack filling</a> and <a class="text-link" href="/asphalt-patching/">asphalt patching</a>.',
  },
  {
    id: 'striping',
    title: 'Parking lot striping',
    intro: 'For owners and managers of commercial lots. The service page is <a class="text-link" href="/line-striping/">parking lot striping</a>.',
  },
  {
    id: 'gravel',
    title: 'Gravel driveways',
    intro:
      'For rural and acreage properties. The service pages are <a class="text-link" href="/gravel-driveway-repair/">gravel driveway repair</a>, <a class="text-link" href="/recycled-asphalt-driveways/">recycled asphalt driveways</a> and <a class="text-link" href="/rock-hauling/">rock hauling</a>.',
  },
];

export const postHref = (post: Post) => `/${post.id}/`;

/** "October 27, 2026" */
export const fmtPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Nombre del autor a partir de la línea "By Scott Mitchell, Owner · Updated November 2026" */
export const postAuthor = (post: Post) => post.data.byline.split('·')[0].replace(/^By\s+/i, '').split(',')[0].trim();

/** Posts publicados, en el orden del índice (blog.md) */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('posts')).sort((a, b) => a.data.order - b.data.order);
}

/** Foto del catálogo por clave, si existe y mide al menos `minWidth` */
export function postImage(key: string | undefined, minWidth = 0): SiteImage | undefined {
  const img = key ? (images as Record<string, SiteImage>)[key] : undefined;
  return img && img.src.width >= minWidth ? img : undefined;
}

/** Tres posts para seguir leyendo: los que el propio post enlaza, luego los de su tema, luego el resto */
export function relatedPosts(post: Post, all: Post[], count = 3): Post[] {
  const others = all.filter((p) => p.id !== post.id);
  const body = post.body ?? '';
  const linked = others.filter((p) => body.includes(`](/${p.id}/)`)).sort((a, b) => body.indexOf(`](/${a.id}/)`) - body.indexOf(`](/${b.id}/)`));
  const sameTopic = others.filter((p) => p.data.topic === post.data.topic);
  return [...new Set([...linked, ...sameTopic, ...others])].slice(0, count);
}
