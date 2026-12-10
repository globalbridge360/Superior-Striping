// Contenido de /gallery/ (contenido/01-nucleo/gallery.md). El texto va literal.
// Cada foto sale del catálogo `images.ts`: su `alt` es el alt y su `description` es el pie visible.
// `size` solo se indica cuando el tamaño automático (según proporción y resolución) no conviene.
import { getImage } from 'astro:assets';
import { images, type SiteImage } from './images';

/** Versión grande de una foto de la galería (el enlace de cada foto y el contentUrl de su ImageObject): WebP que
 *  cabe en 1600 × 1600, así una foto vertical no pasa de 1600 px de alto. Un solo archivo para los dos usos. */
export const galleryFull = (image: SiteImage) => {
  const { width: w, height: h } = image.src;
  const width = Math.min(w, w >= h ? 1600 : Math.round((1600 * w) / h));
  return getImage({ src: image.src, width, format: 'webp', quality: 72 });
};

export type GallerySize = 'std' | 'tall' | 'wide' | 'big';

export interface GalleryItem {
  image: SiteImage;
  size?: GallerySize;
  /** Encuadre (clase object-position) cuando el recorte corta lo importante */
  position?: string;
}

export interface GalleryGroup {
  id: string;
  /** Nombre corto para el índice */
  label: string;
  title: string;
  /** Una o dos frases con el enlace al pilar (HTML, enlaces con `text-link`) */
  intro: string;
  items: GalleryItem[];
}

const i = (image: SiteImage, size?: GallerySize, position?: string): GalleryItem => ({ image, size, position });

export const hero = {
  title: 'Asphalt Project Gallery',
  lead: 'These are photos of our own jobs: sealcoating, parking lot striping, crack filling and asphalt patching for businesses and homeowners in the Treasure Valley. Nothing here is stock. Each group links to the page that explains how we do that work.',
};

export const groups: GalleryGroup[] = [
  {
    id: 'sealcoating',
    label: 'Sealcoating',
    title: 'Sealcoating photos',
    intro:
      'Two coats on every job. The edges are cut in by brush where the asphalt meets concrete, and the rest is sprayed. See how we handle <a class="text-link" href="/sealcoating/">asphalt sealcoating</a> and <a class="text-link" href="/parking-lot-sealcoating/">parking lot sealcoating</a> for commercial lots, and <a class="text-link" href="/driveway-sealcoating/">driveway sealcoating</a> for homes.',
    items: [
      i(images.svcSealcoating),
      i(images.sealcoatCrew),
      i(images.sealcoatEdge),
      i(images.galSealProgress, 'std', 'object-left'),
      i(images.galSealCrewLot, 'std'),
      i(images.sealcoatFresh),
      i(images.galSealWarehouse),
      i(images.lotRestriped),
      i(images.caseEagle),
      i(images.galSealAutozone),
      i(images.galSealVisionSqueegee, 'std'),
      i(images.galSealCampingWorld),
      i(images.seasonLot),
      i(images.segHoa),
      i(images.galSealHeritage, 'std'),
      i(images.galSealVisionSpray, 'std', 'object-left'),
      i(images.galSealDriveway),
    ],
  },
  {
    id: 'striping',
    label: 'Striping',
    title: 'Parking lot striping photos',
    intro:
      'Stall lines, arrows, crosswalks and curbs, painted after the surface work is done. This group also has ADA accessible stalls and symbols, EV charging stalls, a parking garage and warehouse floor lines. More on <a class="text-link" href="/line-striping/">parking lot striping</a>.',
    items: [
      i(images.svcStriping),
      i(images.segRetail),
      i(images.contactStriping, 'std', 'object-[center_70%]'),
      i(images.galStripeArrow),
      i(images.blogStriper),
      i(images.caseChurch),
      i(images.segChurch),
      i(images.galStripeLargeLot, 'tall', 'object-bottom'),
      i(images.heroPoster),
      i(images.galAdaStencil2),
      i(images.blogAda),
      i(images.galAdaStall),
      i(images.galEvStalls),
      i(images.galAdaSymbolStriper),
      i(images.galStripeHeritage),
      i(images.footerLine),
      i(images.galStripeSpeedBump),
      i(images.galWarehouseFloor),
      i(images.galGarageArrows),
    ],
  },
  {
    id: 'crack-filling',
    label: 'Crack filling',
    title: 'Crack filling photos',
    intro:
      'Cracks are cleaned, blown out and filled with hot rubber before any sealer goes down. Read about <a class="text-link" href="/crack-filling/">asphalt crack filling</a>.',
    items: [
      i(images.svcCrack),
      i(images.galCrackLoading, 'tall'),
      i(images.blogCrack, 'std'),
      i(images.galCrackVision),
      i(images.galCrackDriveway, 'std'),
      i(images.galCrackVisionLot),
    ],
  },
  {
    id: 'patching',
    label: 'Patching',
    title: 'Asphalt patching photos',
    intro:
      'Potholes, sunken spots and broken sections cut out and repaired. Our <a class="text-link" href="/asphalt-patching/">asphalt patching</a> page covers when a patch is the right fix.',
    items: [
      i(images.svcPatching),
      i(images.galPatchSawCut),
      i(images.galPatchMaverikBase),
      i(images.galPatchMaverikSkid, 'std'),
      i(images.galPatchMaverikDone),
      i(images.caseMaverik),
      i(images.galPatchAlley),
      i(images.galPatchTwinFalls),
      i(images.galPatchRake, 'wide'),
    ],
  },
  {
    id: 'paving',
    label: 'Paving',
    title: 'Asphalt paving photos',
    intro:
      '<a class="text-link" href="/asphalt-paving/">We pave with our own equipment</a>. These photos show driveways and commercial lots being graded, paved and compacted, including work in Twin Falls. One driveway is written up step by step: <a class="text-link" href="/case-studies/asphalt-driveway-paving-caldwell/">asphalt driveway paving in Caldwell</a>.',
    items: [
      i(images.galPavePaver),
      i(images.galPaveCrew),
      i(images.galPaveMat),
      i(images.galPaveSkidHopper),
      i(images.galPaveTwinFallsWarehouse),
      i(images.galPaveCaldwellRoller, 'std'),
      i(images.galPaveCaldwellGrading, 'tall'),
      i(images.galPaveCaldwellLoading),
      i(images.galPaveCaldwellPlate),
      i(images.galPaveOpenHopper),
      i(images.galPaveTwinFallsReplaced),
    ],
  },
  {
    id: 'bollards',
    label: 'Bollards and blocks',
    title: 'Bollards and parking blocks',
    intro:
      'Steel bollards, wheel stops and signs installed on commercial lots. Details on <a class="text-link" href="/bollards-parking-blocks-signage/">bollards and parking blocks</a>.',
    items: [
      i(images.svcBollards),
      i(images.galBollardsTank, 'std'),
      i(images.galParkingBlocks),
      i(images.galBollardsWall),
      i(images.galParkingBlocksRow, 'tall'),
      i(images.galAdaBollardsBlocks),
      i(images.galBollardsRed),
      i(images.galBollardsFence, 'wide'),
      i(images.galParkingSign),
    ],
  },
  {
    id: 'gravel',
    label: 'Gravel',
    title: 'Rock hauling and gravel driveways',
    intro:
      'Gravel delivered and spread on driveways and yards. See <a class="text-link" href="/rock-hauling/">rock hauling</a> and <a class="text-link" href="/gravel-driveway-repair/">gravel driveway repair</a>.',
    items: [
      i(images.galGravelDriveway, 'wide'),
      i(images.galDumpTruck),
      i(images.galGravelSidePath, 'tall'),
      i(images.galGravelHouse),
      i(images.galTruckLoading),
      i(images.galGravelLoop, 'wide'),
      i(images.galGravelYard),
      i(images.galGravelCarport),
    ],
  },
];

// Dos preguntas cortas que se leen juntas (sección Duo)
export const where = {
  id: 'where',
  title: 'Where were these photos taken?',
  paragraphs: [
    'On our own job sites in the Treasure Valley. Superior Striping is based in <a class="text-link" href="/">Nampa</a>, and most of the work shown here comes from lots and driveways in Nampa, Boise, Eagle, Caldwell and the other cities we serve.',
    'A few photos are from Twin Falls, which is outside our regular service area. Those are our jobs too, and their captions say Twin Falls. Where we know the job, the caption under the photo names the city and what we did.',
  ],
};

export const cases = {
  id: 'case-studies',
  title: 'Want to see a whole job from start to finish?',
  paragraphs: [
    'Five of these projects are written up as <a class="text-link" href="/case-studies/">case studies</a>, with the scope of work and photos taken during the job.',
    'They include a 66,413 square foot sealcoating job at <a class="text-link" href="/case-studies/vision-bioenergy-asphalt-maintenance-nampa/">an industrial site in Nampa</a>, a patch repair at <a class="text-link" href="/case-studies/maverik-gas-station-asphalt-patching-boise/">a Boise gas station</a> and a seal and restripe at <a class="text-link" href="/case-studies/eagle-forest-products-sealcoating-striping/">Eagle Forest Products</a>.',
  ],
};
