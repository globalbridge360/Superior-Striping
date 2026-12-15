// Caso: Custom RX Pharmacy, Kuna. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra. La factura no da superficie, metros de grieta, material
// ni número de capas: no se publica ninguna cifra ni "two coats" para este trabajo.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/custom-rx-pharmacy-parking-lot-maintenance-kuna-1.jpg';
import illustration from '../../assets/img/cases/custom-rx-pharmacy-parking-lot-maintenance-kuna-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Custom RX Pharmacy in Kuna with yellow stalls, crosshatching and white arrows around the green-roofed building',
    description: 'Custom RX Pharmacy, Kuna: the lot after crack filling, sealcoating and restriping.',
    location: 'Kuna, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a small pharmacy parking lot with gray, worn asphalt, open cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a small pharmacy parking lot.',
    location: 'Kuna, Idaho',
  },
};

export const customRxPharmacyParkingLotMaintenanceKuna: CaseStudy = {
  slug: 'custom-rx-pharmacy-parking-lot-maintenance-kuna',
  title: 'Pharmacy Parking Lot Maintenance at Custom RX in Kuna',
  metaTitle: 'Custom RX Pharmacy Lot Maintenance, Kuna | Superior Striping',
  description:
    'Prep, crack filling, sealcoating and a restripe on the existing lines at Custom RX Pharmacy in Kuna, a small lot that wraps around the building.',
  ogDescription: 'A small pharmacy lot in Kuna: the cracks filled, the asphalt sealed and the lines painted again where they were.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Custom RX Pharmacy in Kuna sits in the middle of a small lot, with stalls on two sides and a drive lane that wraps around the building. We filled the cracks, sealed the asphalt and painted the lines back where they were.',
  city: 'Kuna',
  cityWiki: 'https://en.wikipedia.org/wiki/Kuna,_Idaho',
  place: 'Kuna, Ada County',
  workShort: 'Crack filling, sealcoating and striping',
  sheet: [
    { label: 'Client', value: 'Custom RX Pharmacy' },
    { label: 'Location', value: 'Kuna, Ada County' },
    { label: 'Property', value: 'Pharmacy' },
    { label: 'Work', value: 'Prep, crack fill, sealcoating, restriping to match' },
  ],
  problem: {
    title: 'What did the Custom RX lot need?',
    paragraphs: [
      'The pharmacy takes up the middle of its lot. Stalls line one side of the building and the edge by the street, and the drive lane runs around the other side to the entrances.',
      'The job covered prep, crack filling, sealcoating and a restripe on the existing lines. Prep and cracks come first because the sealer goes over everything. The paint comes last, since the sealer also covers the old lines.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a small pharmacy lot.',
    position: 'object-[35%_75%]',
  },
  work: {
    title: 'How we sealed and restriped the pharmacy lot',
    steps: [
      { title: 'Prep and crack filling', text: 'We prepped the lot and filled the cracks, so no open seam would end up under the sealer.' },
      { title: 'Sealcoating', text: 'The sealer went over the parking lot, with the edges along the curbs and the walkway brushed by hand.' },
      {
        title: 'Restriping',
        text: 'Once the sealer had cured (at least 24 hours, longer in cool or shaded spots), we painted the lines again on the existing layout.',
      },
    ],
    outro: ['The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and the striping paint is Sherwin-Williams.'],
  },
  result: {
    title: 'What does the Custom RX lot look like now?',
    paragraphs: [
      'In the photo the lot is dark and even around the green-roofed building. Yellow stall lines run along the side and the front, there is a crosshatched aisle next to the accessible stall, and white arrows mark the drive lane and the entrances.',
      'The work carries our 2-year written workmanship warranty. For a lot like this we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Custom RX lot in Kuna',
    text: 'The photo was taken from the air after the work, looking straight down on the pharmacy and the lot around it.',
    described: 1,
    items: [{ image: img.lot, caption: 'Yellow stalls, a crosshatched aisle and white arrows around the green-roofed pharmacy.' }],
  },
  cover: img.lot,
  related: {
    title: 'Parking lot sealcoating in Kuna',
    html: [
      'Each part of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Cure times, the sealer we use and the best months to do it are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Everything we do in town is on our <a href="/kuna-idaho/">asphalt contractor in Kuna</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Custom RX job',
    items: [
      {
        q: 'What was included in the work?',
        a: 'Prep, crack filling, sealcoating and a restripe on the existing lines. The cracks were filled first so no open seam would end up under the sealer.',
      },
      {
        q: 'Did the parking layout change?',
        a: 'No. We painted the lines back where they were: the yellow stall lines, the crosshatched aisle next to the accessible stall and the white arrows on the drive lane and at the entrances.',
      },
      {
        q: 'How was the sealer kept off the curbs and the walkway?',
        a: 'The edges along the curbs and the walkway were brushed by hand, so the sealer stays on the asphalt.',
      },
      {
        q: 'How often should a small pharmacy lot be resealed?',
        a: 'We recommend every 3 to 4 years, with new cracks filled as they show up in between.',
      },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
