// Contenido del header: mega menús de escritorio y niveles del menú móvil.
// Solo se enlazan páginas que existen (ver `pageExists`); un servicio o una ciudad sin página
// aparece cuando se publique su página, sin tocar este archivo.

import { images, type SiteImage } from './images';
import { cityCards } from './areas-we-serve';
import { cityPhotos } from './city-photos';
import { caseStudies, casePath, caseCover } from './case-studies';
import { photos as recycledPhotos } from './recycled-asphalt-driveways';
import { site, services } from './site';
import { thumb } from './menu-thumbs';

// Rutas de las páginas que genera src/pages (más los posts del blog, que no van en el menú)
const pageFiles = Object.keys(import.meta.glob('/src/pages/**/index.astro'));
const existing = new Set(
  pageFiles.map((f) => f.replace('/src/pages', '').replace(/index\.astro$/, '')).filter((p) => !p.includes('[')),
);
export const pageExists = (href: string) => existing.has(href.split('#')[0]);

export interface MenuTile {
  label: string;
  href: string;
  image: SiteImage;
  position?: string;
  bubble?: string;
}
export interface MenuRow {
  label: string;
  text: string;
  href: string;
  image?: SiteImage;
  /** Ilustración en vez de foto (se muestra contenida, sin recorte) */
  art?: SiteImage;
  icon?: string;
}

/* ---------- Services: catálogo de fotos ---------- */
const serviceImages: Record<string, { image: SiteImage; position?: string }> = {
  '/parking-lot-sealcoating/': { image: images.sealcoatFresh },
  '/sealcoating/': { image: images.sealcoatHose },
  '/line-striping/': { image: images.galStripeArrow },
  '/crack-filling/': { image: images.svcCrack },
  '/asphalt-patching/': { image: images.svcPatching },
  '/asphalt-paving/': { image: images.galPaveCaldwellGrading },
  '/bollards-parking-blocks-signage/': { image: images.svcBollards },
  '/rock-hauling/': { image: images.galDumpTruck },
  '/gravel-driveway-repair/': { image: images.galGravelDriveway },
  '/recycled-asphalt-driveways/': { image: recycledPhotos.hero },
};

export const serviceTiles: MenuTile[] = services
  .filter((s) => pageExists(s.href) && serviceImages[s.href])
  .map((s) => ({ label: s.name, href: s.href, ...serviceImages[s.href], image: thumb(serviceImages[s.href].image) }));

export const maintenanceCard = {
  label: 'Parking lot maintenance',
  text: 'One plan for sealcoating, striping, crack filling and repairs on commercial lots.',
  href: '/parking-lot-maintenance/',
  image: thumb(images.segRetail),
};

/* ---------- Areas: tarjeta destacada y ciudades ---------- */
export const areasCard = {
  label: 'Areas we serve',
  text: 'Seven cities in Ada and Canyon counties, from our shop in Nampa',
  href: '/areas-we-serve/',
  image: thumb(images.seasonLot),
};

// Una ciudad sin página propia lleva a su tarjeta en /areas-we-serve/
export const cityRows: MenuRow[] = cityCards.map((c) => ({
  label: c.name,
  text: c.href === '/' ? `${c.meta}, home base` : c.meta,
  href: pageExists(c.href) ? c.href : '/areas-we-serve/#cities',
  // Foto de paisaje de la ciudad; si no hay, la de un trabajo allí o la ilustración
  image: thumb(cityPhotos[c.name]?.image ?? c.image),
  art: cityPhotos[c.name] || c.image ? undefined : c.art,
}));

/* ---------- Projects: casos y más trabajo ---------- */
const firstCase = caseStudies[0];
export const projectsCard = {
  label: 'Case studies',
  text: 'Real jobs, with the photos and what we did on each one',
  href: '/case-studies/',
  image: thumb((firstCase && caseCover(firstCase)) || images.caseEagle),
};

export const caseRows: MenuRow[] = caseStudies.slice(0, 3).map((c) => ({
  label: c.title.replace(/ in (Nampa|Boise|Caldwell|Eagle|Meridian)$/, ''),
  text: c.city,
  href: casePath(c),
  image: thumb(caseCover(c)),
}));

export const moreRows: MenuRow[] = [
  { label: 'Gallery', text: 'Photos from lots and driveways we worked on', href: '/gallery/', image: thumb(images.galStripeLargeLot) },
  // Sin página de reseñas todavía: lleva al perfil de Google
  {
    label: 'Reviews',
    text: `${site.rating.value} stars from ${site.rating.count} Google reviews`,
    href: pageExists('/reviews/') ? '/reviews/' : site.googleProfileUrl,
    icon: 'logos:google-icon',
  },
  { label: 'Guides & tips', text: 'Answers on sealcoating, striping and repairs', href: '/blog/', image: thumb(images.blogStriper) },
].filter((r) => r.href.startsWith('http') || pageExists(r.href));

/* ---------- Barra superior y menú móvil ---------- */
export const utilityLinks = [
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact-us/' },
].filter((l) => pageExists(l.href));
