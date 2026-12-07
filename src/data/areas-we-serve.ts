// Contenido de /areas-we-serve/. Texto literal de contenido/03-ciudades/areas-we-serve.md
// (actualizado el 2026-11-29). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.

import { illustrations as ill } from './illustrations';
import { images } from './images';
import type { SiteImage } from './images';

// Enlace dentro de una frase (clase global .text-link). `relative z-10` lo deja por encima del enlace
// que cubre toda la tarjeta de ciudad.
const a = (href: string, label: string) => `<a class="text-link relative z-10" href="${href}">${label}</a>`;

export const meta = {
  title: 'Areas We Serve in the Treasure Valley, ID | Superior Striping',
  description:
    'Asphalt work in Nampa, Boise, Meridian, Caldwell, Eagle, Kuna and Star. We call back in one business day, 2-year written warranty. Get an estimate.',
  h1: 'Areas We Serve in the Treasure Valley',
  ogTitle: 'Areas We Serve in the Treasure Valley | Superior Striping',
  ogDescription: 'Sealcoating, striping, crack filling and patching in seven Treasure Valley cities, from a contractor based in Nampa.',
  dateModified: '2026-12-07',
};

export const hero = {
  lead: 'Superior Striping is an asphalt contractor based in Nampa. We sealcoat, stripe, crack fill and patch asphalt in seven Treasure Valley cities, in Ada and Canyon counties. None of them is far from our shop. We call back within one business day, seal most commercial lots in 1 to 2 days, and put a 2-year written warranty on every job. Pick your city below for the work we do there, or call (208) 249-2183.',
  // Datos cortos sacados de la respuesta directa (no son texto nuevo)
  facts: ['Seven cities in Ada and Canyon counties', 'Free estimates in all seven cities', '2-year written workmanship warranty'],
};

// Respuesta directa: va con el mapa
export const answer = {
  title: 'Which Treasure Valley cities does Superior Striping serve?',
  text: 'We serve Nampa, Boise, Meridian, Caldwell, Eagle, Kuna and Star. Nampa and Caldwell are in Canyon County, and the other five are in Ada County. Our shop is in Nampa, so every job in the valley is a local one for us. Estimates are free in all seven cities, and every job carries a 2-year written workmanship warranty.',
  // Reparto por condado, tal como lo dice el párrafo
  counties: [
    { count: '2', name: 'Canyon County', cities: 'Nampa and Caldwell' },
    { count: '5', name: 'Ada County', cities: 'Boise, Meridian, Eagle, Kuna and Star' },
  ],
};

export interface CityCard {
  name: string;
  href: string;
  /** Condado (dato de la respuesta directa y del archivo de cada ciudad) */
  meta: string;
  tag?: string;
  html: string;
  /** Foto de un trabajo hecho en esa ciudad. Sin foto real, la tarjeta lleva solo la ilustración. */
  image?: SiteImage;
  position?: string;
  /** Ilustración 3D del tipo de propiedad o de trabajo que el texto de la tarjeta nombra */
  art?: SiteImage;
  size?: 'feature' | 'tall' | 'wide';
}

// Orden del contenido (y del ItemList del schema). Meridian, Caldwell, Kuna y Star no tienen todavía
// foto de un trabajo hecho allí: llevan ilustración hasta que el dueño las entregue.
export const cityCards: CityCard[] = [
  {
    name: 'Nampa',
    href: '/',
    meta: 'Canyon County',
    tag: 'Home base',
    html: 'Our home base, in Canyon County. The home page is the Nampa page: it covers every service we offer, and our work at an industrial site in Nampa is written up as a case study.',
    image: images.sealcoatCrew,
    position: 'object-[center_30%]',
    art: ill.propIndustrial,
    size: 'feature',
  },
  {
    name: 'Boise',
    href: '/boise-idaho/',
    meta: 'Ada County',
    html: `Parking lots, private roads and driveways across Boise, in Ada County. Boise also has its own pages for ${a('/boise-idaho/sealcoating/', 'parking lot sealcoating in Boise')} and ${a('/boise-idaho/line-striping/', 'parking lot striping in Boise')}.`,
    image: images.lotRestriped,
    position: 'object-[center_60%]',
    size: 'tall',
  },
  {
    name: 'Meridian',
    href: '/meridian-idaho/',
    meta: 'Ada County',
    html: 'The next city east of Nampa. In Meridian we work for shopping centers, clinics, offices, HOAs and homeowners.',
    art: ill.propHoa,
  },
  {
    name: 'Caldwell',
    href: '/caldwell-idaho/',
    meta: 'Canyon County',
    html: 'One city over from Nampa, in Canyon County. Caldwell jobs include driveways, retail lots and private roads, plus rock hauling for gravel driveways.',
    art: ill.propRetail,
  },
  {
    name: 'Eagle',
    href: '/eagle-idaho/',
    meta: 'Ada County',
    html: 'Driveways and commercial lots in Eagle, in Ada County. One of our case studies is a seal and restripe at Eagle Forest Products.',
    image: images.caseEagle,
    position: 'object-[center_42%]',
    size: 'wide',
  },
  {
    name: 'Kuna',
    href: '/kuna-idaho/',
    meta: 'Ada County',
    html: 'Kuna and the acreage around it: driveways, private lanes, gravel driveways and parking lots.',
    art: ill.propDriveway,
  },
  {
    name: 'Star',
    href: '/star-idaho/',
    meta: 'Ada County',
    html: 'Parking lot striping for business owners in Star, and driveway sealcoating, crack filling and gravel repair for homeowners.',
    art: ill.striping,
  },
];

export const cities = {
  title: 'Asphalt work by city',
};

export const servicesBlock = {
  title: 'What asphalt services can you get in every city?',
  first: `The same list in all seven: ${a('/sealcoating/', 'asphalt sealcoating')}, ${a('/line-striping/', 'parking lot striping')}, ${a('/crack-filling/', 'crack filling')} and ${a('/asphalt-patching/', 'asphalt patching')}, plus bollards, parking blocks and gravel work. Property managers with lots in more than one city can read how we handle ${a('/parking-lot-maintenance/', 'parking lot maintenance')} across the valley.`,
  second:
    'The weather is the same across the valley too. Sealcoating season runs from May 15 to October 15 in every city we serve, and our schedule usually fills up in June.',
};

export const outside = {
  title: 'Is your property inside our service area?',
};
