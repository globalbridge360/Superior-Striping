// Páginas de ciudad (/boise-idaho/, /meridian-idaho/, …) y de Boise × servicio (/boise-idaho/sealcoating/,
// /boise-idaho/line-striping/). Una sola plantilla, src/components/city/CityPage.astro, alimentada por:
//  - el texto literal de cada página, en src/data/city-pages/*.json. No se edita a mano: se corrige en
//    contenido/03-ciudades/ y se vuelve a importar con `node scripts/import-cities.mjs`;
//  - la composición de cada página, aquí: foto del hero, qué secciones llevan foto o ilustración, cómo se
//    agrupan en bandas, y qué casos de estudio se muestran por servicio.
//
// Casos de estudio (decisión de William, 2026-12-09): si una ciudad no tiene caso propio de un servicio se
// muestra uno de otra ciudad, siempre con su ciudad real en la tarjeta. Cuando llegue el caso local, se
// cambia el slug en `cases` de esa página y nada más.
import type { SiteImage } from './images';
import { images } from './images';
import { illustrations as ill } from './illustrations';
import { caseStudies } from './case-studies';

import boiseJson from './city-pages/boise-idaho.json';
import meridianJson from './city-pages/meridian-idaho.json';
import caldwellJson from './city-pages/caldwell-idaho.json';
import eagleJson from './city-pages/eagle-idaho.json';
import kunaJson from './city-pages/kuna-idaho.json';
import starJson from './city-pages/star-idaho.json';
import boiseSealJson from './city-pages/boise-idaho--sealcoating.json';
import boiseStripeJson from './city-pages/boise-idaho--line-striping.json';

export type Block =
  | { type: 'h2'; text: string; id?: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; html: string; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'quote'; quote: string; cite: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'btn'; label: string; href: string; after: string };

export interface CityPageData {
  slug: string;
  url: string;
  canonical: string;
  title: string;
  description: string;
  h1: string;
  ogTitle: string;
  ogDescription: string;
  robots: string;
  crumbs: string[];
  updated: string;
  sections: { name: string; blocks: Block[] }[];
  faq: { q: string; a: string }[];
  schema: Record<string, unknown>;
  omitted: { section: string; kind: string; text: string }[];
}

// ---------------------------------------------------------------------------------------------------------
// Casos de estudio publicados, con el título, la etiqueta y la ciudad con que ya salen en Work.astro (home).
export interface CaseCard {
  title: string;
  tag: string;
  place: string;
  href: string;
  image: SiteImage;
  position?: string;
}
export const caseCards: Record<string, CaseCard> = {
  'vision-bioenergy-asphalt-maintenance-nampa': { title: 'Vision Bioenergy Oilseeds', tag: 'Asphalt maintenance', place: 'Nampa', href: '/case-studies/vision-bioenergy-asphalt-maintenance-nampa/', image: images.galSealVisionSqueegee },
  'eagle-forest-products-sealcoating-striping': { title: 'Eagle Forest Products', tag: 'Sealcoating and striping', place: 'Eagle', href: '/case-studies/eagle-forest-products-sealcoating-striping/', image: images.caseEagle },
  'maverik-gas-station-asphalt-patching-boise': { title: 'Gas station patch repair', tag: 'Asphalt repair', place: 'Boise', href: '/case-studies/maverik-gas-station-asphalt-patching-boise/', image: images.caseMaverik },
  'church-parking-lot-striping-boise': { title: 'Church lot restripe', tag: 'Parking lot striping', place: 'Boise', href: '/case-studies/church-parking-lot-striping-boise/', image: images.caseChurch },
  'asphalt-driveway-paving-caldwell': { title: 'Driveway paving', tag: 'Asphalt paving', place: 'Caldwell', href: '/case-studies/asphalt-driveway-paving-caldwell/', image: images.galPaveCaldwellPlate, position: 'object-top' },
};

// Casos del paquete de 2026-12-10 (src/data/cases/): la tarjeta sale de sus datos (cliente, ciudad, foto de portada)
for (const c of caseStudies) {
  if (caseCards[c.slug]) continue;
  const image = c.cover ?? c.photos.items[0]?.image;
  if (!image) continue;
  const client = c.sheet.find((s) => s.label === 'Client')?.value ?? c.title;
  caseCards[c.slug] = { title: client, tag: c.workShort, place: c.city, href: `/case-studies/${c.slug}/`, image };
}

/** Servicios con caso: el orden de las claves es el orden de las tarjetas */
export type CaseService = 'sealcoating' | 'line-striping' | 'crack-filling' | 'asphalt-patching' | 'paving';

// ---------------------------------------------------------------------------------------------------------
// Composición. Cada página es una lista de piezas que nombran secciones del JSON por su `name`, en el mismo orden
// que los marcadores `<!-- seccion: … -->` del contenido (la plantilla lo comprueba y falla si no coincide).
// "ciudades-cercanas-y-cta" trae dos H2: la plantilla la parte en "ciudades-cercanas-y-cta" y "cta".
export interface ProseItem {
  /** Nombre de la sección del contenido */
  section: string;
  /** Foto de un trabajo (con su pie) en lugar de la ilustración */
  image?: SiteImage;
  position?: string;
  /** Ilustración 3D del concepto */
  art?: SiteImage;
}
export type Piece =
  | { kind: 'band'; surface: 'paper' | 'concrete'; items: ProseItem[]; badge?: string }
  | { kind: 'jobs'; section: string; reviews: string; photos?: SiteImage[] }
  | { kind: 'steps'; section: string }
  | { kind: 'faq' }
  | { kind: 'nearby'; section: string }
  | { kind: 'close'; section: string };

export interface CityPageConfig {
  data: CityPageData;
  /** Nombre de la ciudad (en `cities` de site.ts y en el formulario) */
  city: string;
  namespace: string;
  /** Hecho del contenido que hace propia a la página (DESIGN.md §13) */
  idea: string;
  hero: { image?: SiteImage; scenic?: boolean; position?: string; service?: string };
  /** Slugs de casos por servicio. Sin caso local, uno de otra ciudad (se presenta con su ciudad real) */
  cases: Partial<Record<CaseService, string[]>>;
  pieces: Piece[];
}

const data = (j: unknown) => j as CityPageData;

/** Perfil BBB (el mismo enlace del sello en Recognition.astro) */
export const bbbProfile = 'https://www.bbb.org/us/id/nampa/profile/seal-coating/superior-striping-llc-1296-1000199970/#sealclick';

export const cityPages: CityPageConfig[] = [
  {
    data: data(boiseJson),
    city: 'Boise',
    namespace: 'city-boise',
    idea: 'Dos casos documentados en Boise (el parche de Maverik y el repintado de la iglesia) y unos 186,900 sq ft sellados desde 2024; sealcoating y striping tienen página propia',
    hero: { scenic: true, position: 'object-[center_55%]' },
    cases: {
      sealcoating: ['hillview-church-sealcoating-boise'],
      'asphalt-patching': ['maverik-gas-station-asphalt-patching-boise'],
      'line-striping': ['church-parking-lot-striping-boise'],
    },
    pieces: [
      { kind: 'band', surface: 'paper', items: [{ section: 'respuesta-directa', art: ill.striper }] },
      { kind: 'jobs', section: 'trabajos', reviews: 'resenas', photos: [images.galSealHeritage] },
      { kind: 'band', surface: 'paper', items: [{ section: 'local', art: ill.timeSeason }] },
      { kind: 'band', surface: 'concrete', badge: 'Services', items: [{ section: 'servicio-sealcoating', image: images.lotRestriped, position: 'object-[center_60%]' }, { section: 'servicio-line-striping', art: ill.striping }, { section: 'servicio-crack-filling', image: images.svcCrack }] },
      { kind: 'band', surface: 'paper', items: [{ section: 'servicio-asphalt-patching', image: images.galPatchMaverikDone }, { section: 'servicio-bollards', art: ill.bollards }, { section: 'servicio-rock-hauling', image: images.galDumpTruck }, { section: 'servicio-gravel-driveway-repair', art: ill.propDriveway }] },
      { kind: 'faq' },
      { kind: 'nearby', section: 'ciudades-cercanas' },
      { kind: 'close', section: 'cta' },
    ],
  },
  {
    data: data(meridianJson),
    city: 'Meridian',
    namespace: 'city-meridian',
    idea: 'Mucho asfalto nuevo que nunca se ha sellado (el primer sellado es el que se salta) y centros con varios locales que necesitan bolardos y topes iguales de punta a punta',
    hero: { scenic: true, position: 'object-[center_60%]' },
    cases: {
      sealcoating: ['jakers-parking-lot-sealcoating-meridian'],
      'asphalt-patching': ['meineke-parking-lot-maintenance-meridian'],
      'line-striping': ['meridian-library-parking-lot-maintenance'],
    },
    pieces: [
      { kind: 'band', surface: 'concrete', items: [{ section: 'respuesta-directa', art: ill.cracksFirst }] },
      { kind: 'jobs', section: 'trabajos', reviews: 'resenas' },
      { kind: 'band', surface: 'paper', items: [{ section: 'local', art: ill.propHoa }] },
      { kind: 'band', surface: 'concrete', badge: 'Services', items: [{ section: 'servicio-sealcoating', art: ill.sealcoating }, { section: 'servicio-line-striping', art: ill.striping }, { section: 'servicio-crack-filling', art: ill.crack }] },
      { kind: 'band', surface: 'paper', items: [{ section: 'servicio-asphalt-patching', image: images.galPatchAlley }, { section: 'servicio-bollards', image: images.galAdaBollardsBlocks }] },
      { kind: 'band', surface: 'concrete', items: [{ section: 'servicio-rock-hauling', art: ill.base }, { section: 'servicio-gravel-driveway-repair', image: images.galGravelDriveway }] },
      { kind: 'faq' },
      { kind: 'nearby', section: 'ciudades-cercanas' },
      { kind: 'close', section: 'cta' },
    ],
  },
  {
    data: data(caldwellJson),
    city: 'Caldwell',
    namespace: 'city-caldwell',
    idea: 'La mezcla de superficies: del lote industrial de unos 115,000 sq ft en Monte Way a los driveways de grava de las parcelas, más el driveway que asfaltamos con equipo propio',
    hero: { scenic: true, position: 'object-[center_55%]' },
    cases: {
      paving: ['asphalt-driveway-paving-caldwell'],
      sealcoating: ['franklin-building-supply-sealcoating-caldwell'],
      'line-striping': ['edmark-plaza-sealcoating-striping-caldwell'],
    },
    pieces: [
      { kind: 'band', surface: 'paper', items: [{ section: 'respuesta-directa', art: ill.propIndustrial }] },
      { kind: 'jobs', section: 'trabajos', reviews: 'resenas', photos: [images.galPaveCaldwellGrading, images.caseCalLute] },
      { kind: 'band', surface: 'concrete', items: [{ section: 'local', art: ill.propDriveway }] },
      { kind: 'band', surface: 'paper', badge: 'Services', items: [{ section: 'servicio-sealcoating', image: images.galSealAutozone }, { section: 'servicio-line-striping', art: ill.striping }, { section: 'servicio-crack-filling', image: images.galSealCampingWorld }, { section: 'servicio-asphalt-patching', art: ill.patching }] },
      { kind: 'band', surface: 'concrete', items: [{ section: 'servicio-bollards', image: images.galBollardsTank }, { section: 'servicio-rock-hauling', image: images.galGravelYard }, { section: 'servicio-gravel-driveway-repair', image: images.galGravelLoop }] },
      { kind: 'faq' },
      { kind: 'nearby', section: 'ciudades-cercanas' },
      { kind: 'close', section: 'cta' },
    ],
  },
  {
    data: data(eagleJson),
    city: 'Eagle',
    namespace: 'city-eagle',
    idea: 'El caso de Eagle Forest Products (11,022 sq ft) y un driveway de 6,000 sq ft con grietas de raíces; driveways grandes con bordes de adoquín o piedra',
    hero: { scenic: true, position: 'object-[center_45%]' },
    cases: {
      sealcoating: ['eagle-forest-products-sealcoating-striping'],
      'crack-filling': ['star-mercantile-parking-lot-maintenance-star'],
      'asphalt-patching': ['maverik-gas-station-asphalt-patching-boise'],
    },
    pieces: [
      { kind: 'band', surface: 'concrete', items: [{ section: 'respuesta-directa', art: ill.propDriveway }] },
      { kind: 'jobs', section: 'trabajos', reviews: 'resenas' },
      { kind: 'band', surface: 'paper', items: [{ section: 'lo-local', art: ill.sealcoating }] },
      { kind: 'band', surface: 'concrete', badge: 'Services', items: [{ section: 'servicio-sealcoating', image: images.caseEagle, position: 'object-[center_42%]' }, { section: 'servicio-line-striping', image: images.segIndustrial }, { section: 'servicio-crack-filling', art: ill.cracksFirst }] },
      { kind: 'band', surface: 'paper', items: [{ section: 'servicio-asphalt-patching', art: ill.patching }, { section: 'servicio-bollards', art: ill.bollards }, { section: 'servicio-rock-hauling', image: images.galGravelHouse }, { section: 'servicio-gravel-driveway-repair', art: ill.base }] },
      { kind: 'faq' },
      { kind: 'nearby', section: 'ciudades-cercanas-y-cta' },
      { kind: 'close', section: 'cta' },
    ],
  },
  {
    data: data(kunaJson),
    city: 'Kuna',
    namespace: 'city-kuna',
    idea: 'Parcelas y caminos privados largos del sur de Ada: un driveway rural de unos 17,500 sq ft y más grava que en ninguna otra ciudad, por eso la grava va antes que el striping',
    hero: { scenic: true, position: 'object-[center_50%]' },
    cases: {
      sealcoating: ['custom-rx-pharmacy-parking-lot-maintenance-kuna'],
      'asphalt-patching': ['meineke-parking-lot-maintenance-meridian'],
      'line-striping': ['meridian-library-parking-lot-maintenance'],
    },
    pieces: [
      { kind: 'band', surface: 'paper', items: [{ section: 'respuesta-directa', art: ill.propDriveway }] },
      { kind: 'jobs', section: 'trabajos', reviews: 'resenas' },
      { kind: 'band', surface: 'concrete', items: [{ section: 'lo-local', art: ill.timeSeason }] },
      { kind: 'band', surface: 'paper', badge: 'Services', items: [{ section: 'servicio-sealcoating', art: ill.sealcoating }, { section: 'servicio-crack-filling', art: ill.crack }, { section: 'servicio-asphalt-patching', image: images.galPatchRake }] },
      { kind: 'band', surface: 'concrete', items: [{ section: 'servicio-rock-hauling', image: images.galDumpTruck }, { section: 'servicio-gravel-driveway-repair', image: images.galGravelDriveway }] },
      { kind: 'band', surface: 'paper', items: [{ section: 'servicio-line-striping', image: images.seasonLot }, { section: 'servicio-bollards', image: images.svcBollards }] },
      { kind: 'faq' },
      { kind: 'nearby', section: 'ciudades-cercanas-y-cta' },
      { kind: 'close', section: 'cta' },
    ],
  },
  {
    data: data(starJson),
    city: 'Star',
    namespace: 'city-star',
    idea: 'Lotes de negocios: el striping va primero y es lo más largo (trazado nuevo o repintado, por secciones con el negocio abierto), con tres lotes sellados y pintados desde 2023, unos 50,700 sq ft',
    hero: { scenic: true, position: 'object-[center_55%]' },
    cases: {
      sealcoating: ['star-mercantile-parking-lot-maintenance-star'],
      'line-striping': ['foothills-church-sealcoating-striping-garden-city'],
    },
    pieces: [
      { kind: 'band', surface: 'concrete', items: [{ section: 'respuesta-directa', art: ill.propRetail }] },
      { kind: 'jobs', section: 'trabajos', reviews: 'resenas' },
      { kind: 'band', surface: 'paper', items: [{ section: 'local', art: ill.cones }] },
      { kind: 'band', surface: 'concrete', badge: 'What we paint', items: [{ section: 'servicio-line-striping', art: ill.striper }, { section: 'restriping-frecuencia', art: ill.striping }] },
      { kind: 'band', surface: 'paper', badge: 'Services', items: [{ section: 'servicio-sealcoating', art: ill.sealcoating }, { section: 'servicio-crack-filling', art: ill.crack }, { section: 'servicio-asphalt-patching', art: ill.patching }] },
      { kind: 'band', surface: 'concrete', items: [{ section: 'servicio-bollards', image: images.svcBollards }, { section: 'servicio-rock-hauling', art: ill.base }, { section: 'servicio-gravel-driveway-repair', image: images.galGravelCarport }] },
      { kind: 'faq' },
      { kind: 'nearby', section: 'ciudades-cercanas-y-cta' },
      { kind: 'close', section: 'cta' },
    ],
  },
  {
    data: data(boiseSealJson),
    city: 'Boise',
    namespace: 'city-boise-sealcoating',
    idea: 'Lotes comerciales de Boise sellados por fases para que sigan abiertos: tres trabajos de 28,500 a 107,750 sq ft desde 2024 y la tabla de qué mueve el precio',
    hero: { image: images.seasonLot, position: 'object-[center_60%]', service: 'Sealcoating' },
    cases: {
      sealcoating: ['hillview-church-sealcoating-boise', 'savannah-plaza-sealcoating-boise'],
      'asphalt-patching': ['maverik-gas-station-asphalt-patching-boise'],
      'line-striping': ['church-parking-lot-striping-boise'],
    },
    pieces: [
      { kind: 'band', surface: 'paper', items: [{ section: 'respuesta-directa', art: ill.sealerCoats }] },
      { kind: 'jobs', section: 'trabajos-en-boise', reviews: 'resenas', photos: [images.galSealHeritage] },
      {
        kind: 'band',
        surface: 'paper',
        items: [
          { section: 'por-que-en-boise', image: images.lotRestriped, position: 'object-[center_60%]' },
          // Foto de Boise (el relleno de grietas con caucho caliente es parte del trabajo que describe la sección)
          { section: 'que-incluye', image: images.svcCrack },
        ],
      },
      { kind: 'band', surface: 'concrete', badge: 'Pricing', items: [{ section: 'precio', art: ill.timePrices }] },
      {
        kind: 'band',
        surface: 'paper',
        items: [
          { section: 'temporada', art: ill.timeSeason },
          { section: 'plazos-y-logistica', image: images.svcSealcoating },
          { section: 'driveways', art: ill.propDriveway },
        ],
      },
      { kind: 'faq' },
      { kind: 'close', section: 'cta' },
    ],
  },
  {
    data: data(boiseStripeJson),
    city: 'Boise',
    namespace: 'city-boise-line-striping',
    idea: 'El repintado de la iglesia de Boise paso a paso (soplado, plazas, símbolos accesibles y paso de peatones amarillo) y el orden de los trabajos en un lote comercial',
    hero: { image: images.segRetail, position: 'object-[center_55%]', service: 'Striping' },
    cases: {
      'line-striping': ['church-parking-lot-striping-boise'],
    },
    pieces: [
      { kind: 'band', surface: 'paper', items: [{ section: 'respuesta-directa', art: ill.striper }] },
      { kind: 'jobs', section: 'trabajo-real', reviews: 'resenas', photos: [images.caseChuPrep, images.segChurch, images.galStripeHeritage] },
      { kind: 'steps', section: 'como-se-pinta' },
      {
        kind: 'band',
        surface: 'paper',
        items: [
          { section: 'cuando-repintar', art: ill.striping },
          { section: 'tras-el-sellado', image: images.lotRestriped, position: 'object-[center_60%]' },
        ],
      },
      {
        kind: 'band',
        surface: 'concrete',
        badge: 'Pricing',
        items: [
          { section: 'precio', art: ill.timePrices },
          { section: 'logistica', image: images.svcStriping },
        ],
      },
      { kind: 'faq' },
      { kind: 'close', section: 'cta' },
    ],
  },
];

export const cityPageByUrl = (url: string) => {
  const p = cityPages.find((c) => c.data.url === url);
  if (!p) throw new Error(`city-pages: no hay página para ${url}`);
  return p;
};
