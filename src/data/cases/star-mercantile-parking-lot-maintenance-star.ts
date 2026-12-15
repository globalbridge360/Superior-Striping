// Caso: Star Mercantile and Lumber, Star. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra. "With new layout": se dice que se repintó sobre su trazado, sin inventar qué cambió.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/star-mercantile-parking-lot-maintenance-star-1.jpg';
import illustration from '../../assets/img/cases/star-mercantile-parking-lot-maintenance-star-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Star Mercantile and Lumber in Star with fresh sealer, yellow angled stalls and arrows in front of the store and in the lot beside it',
    description: 'Star Mercantile and Lumber, Star: the parking lot after crack filling, sealcoating and restriping.',
    location: 'Star, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a store parking lot with gray, worn asphalt, open cracks and faded yellow stall lines',
    description: 'Illustration of worn asphalt and faded lines on a store parking lot.',
    location: 'Star, Idaho',
  },
};

export const starMercantileParkingLotMaintenanceStar: CaseStudy = {
  slug: 'star-mercantile-parking-lot-maintenance-star',
  title: 'Parking Lot Maintenance at Star Mercantile in Star',
  metaTitle: 'Star Mercantile Asphalt Maintenance in Star | Superior Striping',
  description:
    'Hot tar in about 1,850 ft of cracks, two coats of sealer on about 24,374 sq ft and restriping at Star Mercantile and Lumber in Star, Idaho.',
  ogDescription: 'A store lot in Star, Idaho: about 1,850 ft of cracks filled with hot tar, about 24,374 sq ft sealed with two coats and the lot restriped.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Star Mercantile and Lumber in Star parks its customers in angled stalls, some right in front of the store and more in the open lot beside it. We sealed about 24,374 square feet of that pavement with two coats after filling the cracks with hot tar.',
  city: 'Star',
  cityWiki: 'https://en.wikipedia.org/wiki/Star,_Idaho',
  place: 'Star, Ada County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '24,374', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,850 ft', label: 'of cracks filled with hot tar' } },
  sheet: [
    { label: 'Client', value: 'Star Mercantile and Lumber' },
    { label: 'Location', value: 'Star, Ada County' },
    { label: 'Property', value: 'Mercantile and lumber store' },
    { label: 'Work', value: 'Hot tar crack fill, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Star Mercantile lot need?',
    paragraphs: [
      'The pavement runs from the storefront out to the street, and a power line splits it into two lots. Yellow angled stalls, arrows and crosshatched areas tell drivers where to park and which way to go.',
      'The work went in the usual order. Cracks were filled with hot tar first, then the whole surface got two coats of sealer, and the lines came last because the sealer covers every marking that was there.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a store lot.',
    position: 'object-[30%_80%]',
  },
  work: {
    title: 'How we filled, sealed and restriped the lot',
    steps: [
      { title: 'Crack cleaning and hot tar filling', text: 'About 1,850 linear feet of cracks were cleaned out, prepped and filled with hot tar.' },
      { title: 'Cleaning and two coats of sealer', text: 'About 24,374 square feet of asphalt was cleaned, prepped and sealed with two coats.' },
      { title: 'Restriping', text: 'After the sealer cured, the lot was striped again on its layout, angled stalls and arrows included.' },
    ],
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand. Striping waits at least 24 hours after sealing, longer in cool or shaded spots, and the paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What was the result at Star Mercantile?',
    paragraphs: [
      'Both lots are black now, and the yellow stalls and arrows are easy to pick out against the new surface. The cracks are filled under the sealer, so water has a harder time getting into the base.',
      'The work carries our 2-year written workmanship warranty. For a store lot like this we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Star Mercantile lot',
    text: 'The photo was taken from the air after the work, from above the street, with the storefront at the top and both lots below it.',
    described: 1,
    items: [{ image: img.lot, caption: 'Yellow angled stalls and arrows on fresh sealer, in front of the store and in the lot beside it.' }],
  },
  cover: img.lot,
  related: {
    title: 'Parking lot maintenance in Star',
    html: [
      'This job was one round of <a href="/parking-lot-maintenance/">parking lot maintenance</a>, and each part has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>.',
      'Star is part of our regular service area from Nampa. See our <a href="/star-idaho/">asphalt contractor in Star</a> page for everything we do there, and our <a href="/case-studies/">case studies</a> for more jobs.',
    ],
  },
  faq: {
    title: 'Questions about the Star Mercantile job',
    items: [
      { q: 'A power line splits the lot in two. Were both sides done?', a: 'Yes. The angled stalls in front of the store and the open lot beside it were both sealed and restriped.' },
      { q: 'Were the angled stalls kept?', a: 'Yes. The lot was striped again on its layout, with the yellow angled stalls and arrows.' },
      { q: 'What was used in the cracks?', a: 'Hot tar. About 1,850 linear feet of cracks were cleaned out and filled before two coats of sealer went on about 24,374 square feet.' },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
