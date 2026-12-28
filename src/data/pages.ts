// Registro de páginas publicadas. Alimenta sitemap.xml y el sitemap HTML (/sitemap/).
// Añadir aquí cada página nueva cuando exista. Solo páginas 200, canónicas e indexables.
// Los posts del blog no se añaden: salen de su propio archivo en src/content/posts/, con su H1 y su fecha.
import { caseStudies, newCaseOrder } from './case-studies';
import { getPosts, postHref } from './posts';

export interface PageEntry {
  path: string;
  /** H1 de la página, tal como lo fija su archivo de contenido: es el texto del enlace en /sitemap/ */
  title: string;
  section: 'core' | 'services' | 'locations' | 'case-studies' | 'posts' | 'legal';
  lastmod: string; // fecha real del último cambio de contenido (YYYY-MM-DD)
  images?: string[];
}

/** Posts indexables, en el orden del índice. `updated` es también el dateModified de la página: una sola fecha. */
const posts: PageEntry[] = (await getPosts())
  .filter((p) => !/noindex/i.test(p.data.robots))
  .map((p) => ({ path: postHref(p), title: p.data.h1, section: 'posts', lastmod: p.data.updated }));
/** El índice del blog cambia cuando cambia alguno de sus posts */
const blogLastmod = posts.map((p) => p.lastmod).sort().at(-1)!;

export const pages: PageEntry[] = [
  { path: '/', title: 'Asphalt Sealcoating & Parking Lot Striping in Nampa and the Treasure Valley, Idaho', section: 'core', lastmod: '2026-12-07' },
  { path: '/contact-us/', title: 'Request a Free Asphalt Estimate', section: 'core', lastmod: '2026-12-07' },
  { path: '/parking-lot-sealcoating/', title: 'Commercial Parking Lot Sealcoating', section: 'services', lastmod: '2026-12-07' },
  { path: '/about-us/', title: 'About Superior Striping', section: 'core', lastmod: '2026-12-07' },
  { path: '/parking-lot-maintenance/', title: 'Parking Lot Maintenance for Property Managers & Businesses', section: 'services', lastmod: '2026-12-07' },
  { path: '/sealcoating/', title: 'Asphalt Sealcoating', section: 'services', lastmod: '2026-12-07' },
  { path: '/line-striping/', title: 'Parking Lot Striping & Line Painting', section: 'services', lastmod: '2026-12-07' },
  { path: '/asphalt-patching/', title: 'Asphalt Repair & Patching', section: 'services', lastmod: '2026-12-07' },
  { path: '/crack-filling/', title: 'Asphalt Crack Filling & Crack Sealing', section: 'services', lastmod: '2026-12-07' },
  { path: '/driveway-sealcoating/', title: 'Driveway Sealcoating', section: 'services', lastmod: '2026-12-09' },
  { path: '/sealcoating-cost/', title: 'How Much Does Sealcoating Cost in Idaho?', section: 'services', lastmod: '2026-12-09' },
  { path: '/asphalt-paving/', title: 'Asphalt Paving & Overlays', section: 'services', lastmod: '2026-12-09' },
  { path: '/bollards-parking-blocks-signage/', title: 'Bollard, Parking Block & Sign Installation', section: 'services', lastmod: '2026-12-09' },
  { path: '/rock-hauling/', title: 'Rock Hauling & Gravel Delivery', section: 'services', lastmod: '2026-12-09' },
  { path: '/gravel-driveway-repair/', title: 'Gravel Driveway Repair & Refurbishment', section: 'services', lastmod: '2026-12-09' },
  { path: '/recycled-asphalt-driveways/', title: 'Recycled Asphalt Driveways', section: 'services', lastmod: '2026-12-14' },
  { path: '/areas-we-serve/', title: 'Areas We Serve in the Treasure Valley', section: 'locations', lastmod: '2026-12-07' },
  { path: '/boise-idaho/', title: 'Asphalt Sealcoating, Striping & Repair in Boise, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/boise-idaho/sealcoating/', title: 'Parking Lot & Commercial Sealcoating in Boise, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/boise-idaho/line-striping/', title: 'Parking Lot Striping in Boise, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/meridian-idaho/', title: 'Asphalt Sealcoating, Striping & Repair in Meridian, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/caldwell-idaho/', title: 'Asphalt Sealcoating, Striping & Repair in Caldwell, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/eagle-idaho/', title: 'Asphalt Sealcoating, Striping & Repair in Eagle, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/kuna-idaho/', title: 'Asphalt Sealcoating, Striping & Repair in Kuna, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/star-idaho/', title: 'Asphalt Sealcoating, Striping & Repair in Star, Idaho', section: 'locations', lastmod: '2026-12-07' },
  { path: '/reviews/', title: 'Superior Striping Customer Reviews', section: 'core', lastmod: '2026-12-09' },
  { path: '/faq/', title: 'Asphalt Sealcoating & Parking Lot Striping FAQ', section: 'core', lastmod: '2026-11-29' },
  { path: '/gallery/', title: 'Asphalt Project Gallery', section: 'core', lastmod: '2026-11-29' },
  { path: '/case-studies/', title: 'Asphalt Project Case Studies', section: 'case-studies', lastmod: '2026-12-14' },
  { path: '/case-studies/vision-bioenergy-asphalt-maintenance-nampa/', title: 'Industrial Asphalt Maintenance in Nampa', section: 'case-studies', lastmod: '2026-11-29' },
  { path: '/case-studies/maverik-gas-station-asphalt-patching-boise/', title: 'Gas Station Asphalt Patching in Boise', section: 'case-studies', lastmod: '2026-11-29' },
  { path: '/case-studies/eagle-forest-products-sealcoating-striping/', title: 'Commercial Sealcoating & Striping in Eagle', section: 'case-studies', lastmod: '2026-11-29' },
  { path: '/case-studies/church-parking-lot-striping-boise/', title: 'Church Parking Lot Striping in Boise', section: 'case-studies', lastmod: '2026-11-29' },
  { path: '/case-studies/asphalt-driveway-paving-caldwell/', title: 'Asphalt Driveway Paving in Caldwell', section: 'case-studies', lastmod: '2026-11-29' },
  // Casos de 2026-12-14 (src/data/cases/), en el orden de newCaseOrder
  ...newCaseOrder.map((slug) => ({ path: `/case-studies/${slug}/`, title: caseStudies.find((c) => c.slug === slug)!.title, section: 'case-studies' as const, lastmod: '2026-12-14' })),
  { path: '/blog/', title: 'Asphalt Maintenance Tips for Treasure Valley Property Owners', section: 'posts', lastmod: blogLastmod },
  ...posts,
  { path: '/privacy-policy/', title: 'Privacy Policy', section: 'legal', lastmod: '2026-11-26' },
  { path: '/terms-of-service/', title: 'Terms of Service', section: 'legal', lastmod: '2026-11-26' },
  { path: '/sms-terms-and-conditions/', title: 'SMS Terms & Conditions', section: 'legal', lastmod: '2026-11-26' },
  { path: '/data-deletion/', title: 'Data Deletion', section: 'legal', lastmod: '2026-11-26' },
  { path: '/sitemap/', title: 'Sitemap', section: 'core', lastmod: '2026-11-30' },
];
