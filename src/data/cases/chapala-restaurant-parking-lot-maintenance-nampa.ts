// Caso: Chapala Mexican Restaurant, Nampa. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra. La partida del letrero figura como "No trust passing sign":
// sin confirmar el texto, se publica como "a sign".
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/chapala-restaurant-parking-lot-maintenance-nampa-1.jpg';
import illustration from '../../assets/img/cases/chapala-restaurant-parking-lot-maintenance-nampa-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Chapala Mexican Restaurant in Nampa with black sealer and yellow stall lines beside the building and along the street',
    description: 'Chapala Mexican Restaurant, Nampa: the lot after sealcoating and restriping.',
    location: 'Nampa, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a restaurant parking lot with gray, worn asphalt, open cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a restaurant parking lot.',
    location: 'Nampa, Idaho',
  },
};

export const chapalaRestaurantParkingLotMaintenanceNampa: CaseStudy = {
  slug: 'chapala-restaurant-parking-lot-maintenance-nampa',
  title: 'Restaurant Parking Lot Maintenance at Chapala in Nampa',
  metaTitle: 'Chapala Parking Lot Maintenance, Nampa | Superior Striping',
  description:
    'Hot rubber in about 1,080 ft of cracks, two coats of sealer on about 18,738 sq ft, new lines and 15 parking blocks at Chapala in Nampa.',
  ogDescription: 'A restaurant lot in Nampa: cracks filled with hot rubber, about 18,738 sq ft sealed with two coats, the lines painted again and 15 parking blocks set.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Chapala Mexican Restaurant in Nampa parks its guests beside the building and in a long row of stalls along the street. Most of the job was two coats of sealer on about 18,738 square feet, but it also took in parking blocks and a sign.',
  city: 'Nampa',
  cityWiki: 'https://en.wikipedia.org/wiki/Nampa,_Idaho',
  place: 'Nampa, Canyon County',
  workShort: 'Crack filling, sealcoating, striping and parking blocks',
  measure: { value: '18,738', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,080 ft', label: 'of cracks filled with hot rubber' } },
  sheet: [
    { label: 'Client', value: 'Chapala Mexican Restaurant' },
    { label: 'Location', value: 'Nampa, Canyon County' },
    { label: 'Property', value: 'Restaurant' },
    { label: 'Work', value: 'Hot rubber crack fill, two coats of sealer, restriping, 15 parking blocks, a sign' },
  ],
  problem: {
    title: 'What did the Chapala lot need?',
    paragraphs: [
      'Stalls run along the front of the restaurant and fill the open area next to it. A second, longer row lines the street. Both rows have accessible stalls with crosshatched aisles.',
      'The work order listed crack filling, sealcoating and a restripe, plus 15 parking blocks and a sign. The first three have to happen in order. A crack left open ends up hidden under the sealer, and the sealer covers every line on the lot, so the paint always goes on last.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a restaurant lot.',
    position: 'object-[55%_70%]',
  },
  work: {
    title: 'How we maintained the Chapala parking lot',
    intro: 'Cracks first, then the sealer, then the paint.',
    scope: {
      columns: ['Service', 'Scope'],
      rows: [
        ['Hot rubber crack filling', 'About 1,080 linear feet of cracks cleaned, prepped and filled with hot rubber'],
        ['Asphalt sealcoating', 'About 18,738 square feet cleaned, prepped and sealed with two coats'],
        ['Line striping', 'The lot restriped on its layout once the sealer had cured'],
        ['Parking blocks', '15 parking blocks installed'],
        ['Signage', 'One sign installed'],
      ],
    },
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits until the sealer has cured: at least 24 hours, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the Chapala lot look like now?',
    paragraphs: [
      'In the photo the lot is black from the building out to the street. Yellow stall lines run beside the restaurant and along the frontage, and the accessible stalls have their blue symbols. The cracks are sealed with rubber under the new surface.',
      'The work carries our 2-year written workmanship warranty. For a restaurant lot like this one we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Chapala lot in Nampa',
    text: 'The photo was taken from the air after the work. It looks down on the restaurant, the stalls beside it and the long row along the street.',
    described: 1,
    items: [{ image: img.lot, caption: 'Yellow stall lines beside the restaurant and along the street, with accessible stalls in both rows.' }],
  },
  cover: img.lot,
  related: {
    title: 'Restaurant parking lot maintenance in Nampa',
    html: [
      'Each part of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a>, <a href="/line-striping/">parking lot striping</a> and <a href="/bollards-parking-blocks-signage/">parking blocks and signage</a>. Booked together, they make up our <a href="/parking-lot-maintenance/">parking lot maintenance</a> service.',
      'Nampa is our home base. Superior Striping is a family-owned, veteran-owned <a href="/">asphalt contractor in Nampa</a>, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Chapala job',
    items: [
      {
        q: 'Was there more to this job than sealing and striping?',
        a: 'Yes. Along with the crack filling, sealer and new lines, we installed 15 parking blocks and one sign.',
      },
      {
        q: 'How were the cracks treated?',
        a: 'About 1,080 feet of cracks were cleaned, prepped and filled with hot rubber before any sealer went down. A crack left open would just end up hidden under the new coat.',
      },
      {
        q: 'Were both rows of stalls striped again?',
        a: 'Yes. Once the sealer had cured, we restriped the stalls beside the restaurant and the long row along the street, and the accessible stalls in both rows got their blue symbols back.',
      },
      {
        q: 'How often should a restaurant lot like Chapala\'s be resealed?',
        a: 'Every 3 to 4 years is what we recommend, with new cracks filled in between. The work carries our 2-year written workmanship warranty.',
      },
    ],
  },
  aboutServices: [
    '/parking-lot-maintenance/#service',
    '/crack-filling/#service',
    '/sealcoating/#service',
    '/line-striping/#service',
    '/bollards-parking-blocks-signage/#service',
  ],
};
