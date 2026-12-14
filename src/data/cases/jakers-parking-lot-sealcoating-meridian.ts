// Caso: Jakers Bar and Grill, Meridian. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra. La factura no da la longitud de grietas.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/jakers-parking-lot-sealcoating-meridian-1.jpg';
import illustration from '../../assets/img/cases/jakers-parking-lot-sealcoating-meridian-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Jakers Bar and Grill in Meridian with fresh sealer and white stall lines between landscaped tree islands',
    description: 'Jakers Bar and Grill, Meridian: the restaurant lot after sealcoating and restriping.',
    location: 'Meridian, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a restaurant parking lot with gray, cracked asphalt and faded stall lines between tree islands',
    description: 'Illustration of worn asphalt and faded lines on a restaurant parking lot.',
    location: 'Meridian, Idaho',
  },
};

export const jakersParkingLotSealcoatingMeridian: CaseStudy = {
  slug: 'jakers-parking-lot-sealcoating-meridian',
  title: 'Parking Lot Sealcoating at Jakers in Meridian',
  metaTitle: 'Jakers Parking Lot Sealcoating, Meridian | Superior Striping',
  description:
    'Hot rubber in the cracks, two coats of sealer on about 37,000 sq ft and the stalls painted again on the same layout at Jakers Bar and Grill in Meridian.',
  ogDescription: 'A Meridian restaurant lot: cracks filled with hot rubber, about 37,000 sq ft sealed with two coats and the stalls restriped to the existing layout.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Jakers Bar and Grill in Meridian has parking around the building, set in rows between landscaped tree islands. We sealed about 37,000 square feet of it with two coats after filling the cracks, and striped it back the way it was.',
  city: 'Meridian',
  cityWiki: 'https://en.wikipedia.org/wiki/Meridian,_Idaho',
  place: 'Meridian, Ada County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '37,000', unit: 'sq ft', label: 'sealed with two coats', approx: true },
  sheet: [
    { label: 'Client', value: 'Jakers Bar and Grill' },
    { label: 'Location', value: 'Meridian, Ada County' },
    { label: 'Property', value: 'Restaurant' },
    { label: 'Work', value: 'Hot rubber crack fill, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Jakers lot need?',
    paragraphs: [
      'The lot wraps around the restaurant. Most of the stalls sit in front, in rows broken up by tree islands, and a long row runs down the side of the building. The job covered all of it.',
      'There were three steps, and their order matters. Cracks get filled with hot rubber first so none of them end up open under the sealer. The sealer goes on next and covers every old line, which is why the paint comes last.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a restaurant parking lot.',
    position: 'object-[45%_70%]',
  },
  work: {
    title: 'How we sealed and restriped the Jakers lot',
    steps: [
      { title: 'Crack filling with hot rubber', text: 'We cleaned and prepped the cracks across the lot and filled them with hot rubber.' },
      {
        title: 'Two coats of sealer',
        text: 'About 37,000 square feet of asphalt was cleaned, prepped and sealed with two coats, worked in around the tree islands and along the curbs.',
      },
      { title: 'Restriping', text: 'Once the sealer had cured, we striped the lot to match the layout it already had.' },
    ],
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits at least 24 hours after sealing, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the Jakers lot look like now?',
    paragraphs: [
      'From the air the lot is black from the street to the back of the building. Fresh white stall lines fill the rows between the tree islands, and a yellow line runs down the drive lane along the side. The cracks were filled before the sealer went on, so they sit sealed under the new surface.',
      'The work carries our 2-year written workmanship warranty. We recommend sealing a lot like this again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Jakers lot in Meridian',
    text: 'The photo was taken from the air after the work. It looks over the front lot toward the restaurant, with the row of stalls along the side of the building on the right.',
    described: 1,
    items: [{ image: img.lot, caption: 'Jakers Bar and Grill in Meridian: white stall lines between the landscaped tree islands.' }],
  },
  cover: img.lot,
  related: {
    title: 'Parking lot sealcoating in Meridian',
    html: [
      'Each stage of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Cure times, the sealer we use and the best months to do it are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Everything we do in the city is on our <a href="/meridian-idaho/">asphalt contractor in Meridian</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Jakers job',
    items: [
      { q: 'What did the Jakers job include?', a: 'Hot rubber in the cracks, two coats of sealer on about 37,000 square feet, and new stall lines once the sealer had cured.' },
      { q: 'How do you seal around the tree islands?', a: 'The sealer was worked in around the tree islands and along the curbs. Edges next to concrete are brushed by hand so the sealer stays on the asphalt.' },
      { q: 'Did the parking layout change?', a: 'No. We striped the lot to match the layout it already had.' },
      { q: 'How often should a restaurant lot like this be resealed?', a: 'Every 3 to 4 years, with new cracks filled as they show up in between.' },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
