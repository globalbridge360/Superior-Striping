// Caso: Dallan Woods Marketplace, Nampa. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/dallan-woods-marketplace-sealcoating-nampa-1.jpg';
import illustration from '../../assets/img/cases/dallan-woods-marketplace-sealcoating-nampa-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Dallan Woods Marketplace in Nampa with fresh sealer and rows of white stalls between planted islands in front of the storefronts',
    description: 'Dallan Woods Marketplace, Nampa: the parking lot after crack filling, sealcoating and restriping.',
    location: 'Nampa, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a retail parking lot with gray, worn asphalt, open cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a retail parking lot.',
    location: 'Nampa, Idaho',
  },
};

export const dallanWoodsMarketplaceSealcoatingNampa: CaseStudy = {
  slug: 'dallan-woods-marketplace-sealcoating-nampa',
  title: 'Retail Parking Lot Sealcoating at Dallan Woods Marketplace in Nampa',
  metaTitle: 'Dallan Woods Marketplace Sealcoating, Nampa | Superior Striping',
  description:
    'Hot rubber in about 1,000 ft of cracks, two coats of sealer on about 34,834 sq ft and new lines at Dallan Woods Marketplace in Nampa.',
  ogDescription: 'A Nampa retail lot: cracks filled with hot rubber, about 34,834 sq ft sealed with two coats and the stalls restriped on the same layout.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Dallan Woods Marketplace in Nampa parks its shoppers in long rows facing the storefronts, with planted islands between them. We sealed about 34,834 square feet of that lot with two coats, after filling its cracks with hot rubber.',
  city: 'Nampa',
  cityWiki: 'https://en.wikipedia.org/wiki/Nampa,_Idaho',
  place: 'Nampa, Canyon County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '34,834', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,000 ft', label: 'of cracks filled with hot rubber' } },
  sheet: [
    { label: 'Client', value: 'Dallan Woods Marketplace' },
    { label: 'Location', value: 'Nampa, Canyon County' },
    { label: 'Property', value: 'Retail center' },
    { label: 'Work', value: 'Hot rubber crack fill, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Dallan Woods Marketplace lot need?',
    paragraphs: [
      'The lot runs the length of the building. One row of stalls faces the storefronts, more rows sit between three planted islands, and a drive wraps around to another set of stalls on the side. The accessible stalls are close to the walkway.',
      'Each part of the job depended on the one before it. Cracks get filled first, because a crack sealed over is still open underneath. Then comes the sealer, and since it covers the old paint, the lines go on last.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a retail lot.',
    position: 'object-[65%_75%]',
  },
  work: {
    title: 'How we filled, sealed and restriped the lot',
    steps: [
      { title: 'Crack cleaning and hot rubber filling', text: 'About 1,000 linear feet of cracks were cleaned out, prepped and filled with hot rubber before any sealer went down.' },
      { title: 'Cleaning and two coats of sealer', text: 'About 34,834 square feet of asphalt was cleaned, prepped and sealed with two coats, worked around the curbs and the planted islands.' },
      { title: 'Restriping', text: 'Once the sealer had cured, we painted the lot again on its existing layout, accessible stalls included.' },
    ],
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand. Striping waits at least 24 hours after sealing, longer in cool or shaded spots, and the paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What was the result at Dallan Woods Marketplace?',
    paragraphs: [
      'The lot is black from the storefront walk to the far row, and the white stall lines are easy to read against it. Under the sealer, the cracks are filled with rubber, so water has no easy way down into the base.',
      'The work carries our 2-year written workmanship warranty. For a lot like this we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Dallan Woods Marketplace lot',
    text: 'The photo was taken from the air after the work, looking across the whole lot toward the storefronts.',
    described: 1,
    items: [{ image: img.lot, caption: 'Rows of white stalls between the planted islands, with the accessible stalls by the storefront walk.' }],
  },
  cover: img.lot,
  related: {
    title: 'Retail lot sealcoating in Nampa',
    html: [
      'This job used three of our services, and each has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. The sealer, the cure times and the best season are covered on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Superior Striping is a family-owned, veteran-owned <a href="/">asphalt contractor in Nampa</a>, so this lot is close to home. Other jobs are in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Dallan Woods Marketplace job',
    items: [
      {
        q: 'Why were the cracks filled first?',
        a: 'A crack that gets sealed over is still open underneath. About 1,000 feet of cracks were cleaned out, prepped and filled with hot rubber before the sealer went down.',
      },
      {
        q: 'How was the sealer put down around the planted islands?',
        a: 'About 34,834 square feet was sealed with two coats, worked around the curbs and the islands. Edges next to concrete were brushed by hand.',
      },
      {
        q: 'Were the stalls moved or added?',
        a: 'No. Once the sealer had cured we painted the lot again on its existing layout, accessible stalls included.',
      },
      {
        q: 'How often should a retail center lot be resealed?',
        a: 'We recommend sealing again every 3 to 4 years and filling new cracks as they show up in between. The work carries our 2-year written workmanship warranty.',
      },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
