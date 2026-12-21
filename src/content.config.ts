// Colecciones de contenido. Los posts se generan con `node scripts/import-posts.mjs`
// desde ../contenido/05-blog/ (no se editan a mano: se corrige el contenido y se vuelve a importar).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    h1: z.string(),
    ogTitle: z.string().optional(),
    ogDescription: z.string().optional(),
    robots: z.string().default('index, follow'),
    /** Fecha de publicación original (datePublished) */
    published: isoDate,
    /** Último cambio de contenido (dateModified y lastmod del sitemap) */
    updated: isoDate,
    /** Línea de autor y fecha tal como la trae el contenido */
    byline: z.string(),
    /** Tema del índice del blog: id del ancla y su título */
    topic: z.enum(['sealcoating', 'repair', 'striping', 'gravel']),
    topicLabel: z.string(),
    /** Posición dentro del índice (orden de blog.md) */
    order: z.number(),
    excerpt: z.string(),
    /** Página de servicio a la que lleva el post */
    service: z.string().optional(),
    /** Claves de src/data/images.ts. `hero` solo se pinta a sangre si mide 1920 px o más. */
    hero: z.string().optional(),
    image: z.string().optional(),
    faq: z.object({ title: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })) }).optional(),
    cta: z
      .object({
        title: z.string(),
        /** Párrafos en HTML (solo enlaces y negritas) */
        text: z.array(z.string()),
        buttonLabel: z.string().nullable().optional(),
        buttonHref: z.string().nullable().optional(),
      })
      .optional(),
  }),
});

export const collections = { posts };
