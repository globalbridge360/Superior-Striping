// Registro de páginas publicadas. Alimenta sitemap.xml y el sitemap HTML (/sitemap/).
// Añadir aquí cada página nueva cuando exista. Solo páginas 200, canónicas e indexables.
import { caseStudies, newCaseOrder } from './case-studies';

export interface PageEntry {
  path: string;
  /** H1 de la página, tal como lo fija su archivo de contenido: es el texto del enlace en /sitemap/ */
  title: string;
  section: 'core' | 'services' | 'locations' | 'case-studies' | 'posts' | 'legal';
  lastmod: string; // fecha real del último cambio de contenido (YYYY-MM-DD)
  images?: string[];
}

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
  { path: '/blog/', title: 'Asphalt Maintenance Tips for Treasure Valley Property Owners', section: 'posts', lastmod: '2026-12-21' },
  { path: '/is-it-too-cold-to-sealcoat-my-driveway-in-october-in-boise/', title: 'Is It Too Cold to Sealcoat Your Driveway in October in Boise?', section: 'posts', lastmod: '2026-11-29' },
  { path: '/does-sealcoating-really-prevent-cracks-in-the-treasure-valley/', title: 'The Honest Truth: Does Sealcoating Really Prevent Cracks in Idaho?', section: 'posts', lastmod: '2026-11-26' },
  { path: '/driveway-sealcoating-mistakes-to-avoid-in-the-treasure-valley/', title: '6 Costly Driveway Sealcoating Mistakes to Avoid in Treasure Valley', section: 'posts', lastmod: '2026-11-26' },
  { path: '/asphalt-patching-vs-crack-filling-boise-id/', title: 'Does my Boise parking lot need asphalt patching or crack filling?', section: 'posts', lastmod: '2026-11-26' },
  { path: '/asphalt-patching-cost-nampa-id/', title: 'How Much Does Asphalt Patching Cost in Nampa, ID?', section: 'posts', lastmod: '2026-11-29' },
  { path: '/how-long-will-an-asphalt-patch-last-in-treasure-valley/', title: 'How Long Will an Asphalt Patch Last in the Treasure Valley?', section: 'posts', lastmod: '2026-11-29' },
  { path: '/when-to-do-asphalt-patching-before-winter-treasure-valley/', title: 'When to Do Asphalt Patching Before Winter in Treasure Valley?', section: 'posts', lastmod: '2026-11-29' },
  { path: '/why-asphalt-cracks-fast-idaho/', title: 'Why Does Asphalt Crack So Fast in Idaho?', section: 'posts', lastmod: '2026-11-26' },
  { path: '/asphalt-crack-repair-idaho-driveways/', title: 'How to Repair Cracks in Your Asphalt Driveway (The Right Way)', section: 'posts', lastmod: '2026-11-26' },
  { path: '/what-affects-parking-lot-line-striping-longevity-treasure-valley/', title: 'What Affects the Longevity of Parking Lot Line Striping in Treasure Valley, ID?', section: 'posts', lastmod: '2026-11-29' },
  { path: '/how-to-choose-line-striping-company/', title: 'How to Choose a Line Striping Company', section: 'posts', lastmod: '2026-11-26' },
  { path: '/rain-after-driveway-sealcoating-idaho/', title: 'What Happens If It Rains After Sealcoating Your Driveway in Idaho?', section: 'posts', lastmod: '2026-12-09' },
  { path: '/driveway-gravel-delivery-idaho/', title: 'What Is the Best Gravel for a Driveway in Idaho?', section: 'posts', lastmod: '2026-12-21' },
  { path: '/how-to-fix-a-muddy-gravel-driveway/', title: 'How to Fix a Muddy Gravel Driveway in Idaho', section: 'posts', lastmod: '2026-12-21' },
  { path: '/gravel-driveway-repair-in-winter/', title: 'Can You Repair a Gravel Driveway in Winter?', section: 'posts', lastmod: '2026-12-21' },
  { path: '/gravel-driveway-repair-cost/', title: 'How Much Does Gravel Driveway Repair Cost in Idaho?', section: 'posts', lastmod: '2026-12-21' },
  { path: '/recycled-asphalt-vs-gravel-driveway/', title: 'Recycled Asphalt vs. Gravel: Which Is Better for an Idaho Driveway?', section: 'posts', lastmod: '2026-12-21' },
  { path: '/asphalt-millings-driveway-pros-and-cons/', title: 'Asphalt Millings Driveway: Pros, Cons and How Long It Lasts', section: 'posts', lastmod: '2026-12-21' },
  { path: '/recycled-asphalt-driveway-cost/', title: 'How Much Does a Recycled Asphalt Driveway Cost in Idaho?', section: 'posts', lastmod: '2026-12-21' },
  { path: '/gravel-driveway-maintenance-tips/', title: 'How Do You Maintain a Gravel Driveway in Idaho? 5 Essential Tips', section: 'posts', lastmod: '2026-12-21' },
  { path: '/privacy-policy/', title: 'Privacy Policy', section: 'legal', lastmod: '2026-11-26' },
  { path: '/terms-of-service/', title: 'Terms of Service', section: 'legal', lastmod: '2026-11-26' },
  { path: '/sms-terms-and-conditions/', title: 'SMS Terms & Conditions', section: 'legal', lastmod: '2026-11-26' },
  { path: '/data-deletion/', title: 'Data Deletion', section: 'legal', lastmod: '2026-11-26' },
  { path: '/sitemap/', title: 'Sitemap', section: 'core', lastmod: '2026-11-30' },
];
