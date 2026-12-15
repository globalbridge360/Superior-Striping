// Caso: Meineke, Meridian. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra. La factura no dice el material del relleno de grietas: no se nombra.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/meineke-parking-lot-maintenance-meridian-1.jpg';
import illustration from '../../assets/img/cases/meineke-parking-lot-maintenance-meridian-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of the Meineke lot in Meridian with fresh sealer, white stalls on both sides and yellow arrows leading to the service bays',
    description: 'Meineke, Meridian: the parking lot after patching, crack filling, sealcoating and restriping.',
    location: 'Meridian, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of an auto shop parking lot with gray, worn asphalt, open cracks and faded lines',
    description: 'Illustration of worn asphalt and faded lines on an auto shop parking lot.',
    location: 'Meridian, Idaho',
  },
};

export const meinekeParkingLotMaintenanceMeridian: CaseStudy = {
  slug: 'meineke-parking-lot-maintenance-meridian',
  title: 'Parking Lot Maintenance at Meineke in Meridian',
  metaTitle: 'Meineke Asphalt Maintenance in Meridian | Superior Striping',
  description:
    'A skim patch at a drain, about 1,000 ft of cracks filled, two coats of sealer on about 19,467 sq ft and new lines at Meineke in Meridian.',
  ogDescription: 'A Meridian auto shop lot: a skim patch around a drain, cracks filled, about 19,467 sq ft sealed with two coats, and the stalls and arrows repainted.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'The Meineke shop in Meridian sits in the middle of its own lot, with stalls along both sides and the service bays facing an open lane. We sealed about 19,467 square feet of it with two coats and painted the stalls and the arrows to the bays again.',
  city: 'Meridian',
  cityWiki: 'https://en.wikipedia.org/wiki/Meridian,_Idaho',
  place: 'Meridian, Ada County',
  workShort: 'Patching, crack filling, sealcoating and striping',
  measure: { value: '19,467', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,000 ft', label: 'of cracks cleaned and filled' } },
  sheet: [
    { label: 'Client', value: 'Meineke' },
    { label: 'Location', value: 'Meridian, Ada County' },
    { label: 'Property', value: 'Auto service center' },
    { label: 'Work', value: 'Skim patch, crack filling, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Meineke lot need?',
    paragraphs: [
      'Cars at Meineke either park or pull up to a bay, and the lot is laid out for both. Stalls line the edges, yellow arrows point drivers to the bay doors, and an accessible stall sits next to the building.',
      'The job had four parts: a skim patch around a drain, crack filling, two coats of sealer and new paint. Repairs and cracks go first so nothing is left open under the sealer. Paint goes last, because the sealer covers the old lines.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on an auto shop lot.',
    position: 'object-[60%_70%]',
  },
  work: {
    title: 'How we did the parking lot maintenance',
    scope: {
      columns: ['Service', 'Scope'],
      rows: [
        ['Skim patch', 'Patch around the drain'],
        ['Crack filling', 'About 1,000 linear feet of cracks cleaned, prepped and filled'],
        ['Asphalt sealcoating', 'About 19,467 square feet cleaned, prepped and sealed with two coats'],
        ['Line striping', 'Restriped on the existing layout, with the arrows and the accessible stall'],
      ],
    },
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'We stripe at least 24 hours after sealing, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the Meineke lot look like now?',
    paragraphs: [
      'The lot is black from behind the building to the far row of stalls. The yellow arrows lead to the bays again, the white stalls stand out on both sides, and the accessible stall has its blue symbol and a striped aisle.',
      'The work carries our 2-year written workmanship warranty. For a lot like this we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Meineke lot in Meridian',
    text: 'The photo was taken from the air after the work, with the bays in the middle of the frame and the yellow arrows in front of them.',
    described: 1,
    items: [{ image: img.lot, caption: 'Yellow arrows lead to the service bays, with white stalls along both sides of the lot.' }],
  },
  cover: img.lot,
  related: {
    title: 'Parking lot maintenance in Meridian',
    html: [
      'This is what <a href="/parking-lot-maintenance/">parking lot maintenance</a> looks like when the whole lot is done in one visit. Each part has its own page: <a href="/asphalt-patching/">asphalt patching</a>, <a href="/crack-filling/">crack filling</a>, <a href="/sealcoating/">asphalt sealcoating</a> and <a href="/line-striping/">line striping</a>.',
      'We are based in Nampa. See our <a href="/meridian-idaho/">asphalt contractor in Meridian</a> page for everything we do there, and our <a href="/case-studies/">case studies</a> for more jobs.',
    ],
  },
  faq: {
    title: 'Questions about the Meineke job',
    items: [
      { q: 'Where was the asphalt patched?', a: 'Around a drain. The skim patch and the crack filling went in before the sealer, so nothing was left open under the new surface.' },
      { q: 'Were the arrows to the service bays repainted?', a: 'Yes. The lot was restriped on its existing layout, with the yellow arrows to the bay doors and the accessible stall next to the building.' },
      { q: 'How much of the lot was covered?', a: 'About 19,467 square feet was sealed with two coats, after about 1,000 linear feet of cracks were cleaned and filled.' },
    ],
  },
  aboutServices: ['/parking-lot-maintenance/#service', '/asphalt-patching/#service', '/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
