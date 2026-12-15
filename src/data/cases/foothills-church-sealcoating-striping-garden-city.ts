// Caso: Foothills Church, Garden City. Fuente: paquete de casos (dos facturas pagadas, 2 fotos de dron).
// Dos trabajos separados: sellado con crack fill y restripe, y más tarde un restripe con recuento de plazas.
// No se suman alcances, no se fechan los trabajos ni las fotos. Sin importes y sin dirección.
import type { CaseStudy } from '../case-studies';
import sideLot from '../../assets/img/cases/foothills-church-sealcoating-striping-garden-city-1.jpg';
import frontLot from '../../assets/img/cases/foothills-church-sealcoating-striping-garden-city-2.jpg';
import illustration from '../../assets/img/cases/foothills-church-sealcoating-striping-garden-city-illustration.webp';

const img = {
  sideLot: {
    src: sideLot,
    alt: 'Aerial view of the parking lot beside Foothills Church in Garden City with white stall lines and blue accessible stalls along the building',
    description: 'Foothills Church, Garden City: the lot beside the building.',
    location: 'Garden City, Idaho',
  },
  frontLot: {
    src: frontLot,
    alt: 'Aerial view of the front parking at Foothills Church in Garden City with rows of white stalls between planted islands',
    description: 'Foothills Church, Garden City: the rows of stalls in front of the church.',
    location: 'Garden City, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a church parking lot with gray, worn asphalt, open cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a church parking lot.',
    location: 'Garden City, Idaho',
  },
};

export const foothillsChurchSealcoatingStripingGardenCity: CaseStudy = {
  slug: 'foothills-church-sealcoating-striping-garden-city',
  title: 'Sealcoating and Striping at Foothills Church in Garden City',
  metaTitle: 'Foothills Church Sealcoating, Garden City | Superior Striping',
  description:
    'Two jobs at Foothills Church in Garden City: cracks filled and about 62,000 sq ft sealed with two coats, then a later restripe of about 220 stalls.',
  ogDescription: 'Two jobs on a Garden City church lot: crack fill and two coats of sealer on about 62,000 sq ft, and later a restripe with curbs and arrows.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Foothills Church in Garden City has a big lot beside the building and more rows of parking out front. We have worked on it twice, first to fill the cracks and seal about 62,000 square feet with two coats, and later to paint the lines again.',
  city: 'Garden City',
  cityWiki: 'https://en.wikipedia.org/wiki/Garden_City,_Idaho',
  place: 'Garden City, Ada County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '62,000', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '220', label: 'stalls in the later restripe' } },
  sheet: [
    { label: 'Client', value: 'Foothills Church' },
    { label: 'Location', value: 'Garden City, Ada County' },
    { label: 'Property', value: 'Church campus' },
    { label: 'Work', value: 'Crack fill, two coats of sealer and restriping; later, a second restripe' },
  ],
  problem: {
    title: 'What did the Foothills Church lot need?',
    paragraphs: [
      'The church parks its congregation on a large lot along one side of the building and on rows of stalls in front, split by planted islands. Accessible stalls sit close to the entrances.',
      'There are two jobs on record. The first covered crack filling, two coats of sealer on about 62,000 square feet and a restripe on the existing layout. In that one the order mattered: cracks filled before the sealer, and paint only once the sealer had cured, because the sealer covers every line. The second job, some time later, was a restripe on its own.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a church lot.',
    position: 'object-[35%_60%]',
  },
  work: {
    title: 'How we sealed and restriped the church lot',
    intro: 'The table lists both jobs: the sealcoating job first, then the later restripe.',
    scope: {
      columns: ['Service', 'Scope'],
      rows: [
        ['Crack filling', 'Cracks filled as part of the sealcoating job'],
        ['Asphalt sealcoating', 'About 62,000 square feet cleaned, prepped and sealed with two coats'],
        ['Line striping', 'The lot restriped on its existing layout after the sealer had cured'],
        ['Later restripe', 'About 220 stalls, 11 accessible stalls and 7 crosshatched areas painted on the existing layout'],
        ['Curbs and arrows', '881 feet of curb and 4 directional arrows painted on the same restripe'],
      ],
    },
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Our striping paint is Sherwin-Williams. After sealing, it waits at least 24 hours, longer in cool or shaded spots.',
    ],
  },
  result: {
    title: 'What does the Foothills Church lot look like?',
    paragraphs: [
      'In the photos the asphalt is dark and the white stall lines are sharp. Accessible stalls with blue symbols and crosshatched aisles line the building and the main entrance, and the rows out front run between planted islands.',
      'The work carries our 2-year written workmanship warranty. For a church lot this size we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photos of the Foothills Church lot',
    text: 'Both photos were taken from the air: one over the big lot beside the building, the other over the rows of stalls in front of the church.',
    described: 2,
    items: [
      { image: img.sideLot, caption: 'The lot beside the church, with white stalls and accessible stalls along the building.' },
      { image: img.frontLot, caption: 'The front of the church: rows of stalls between planted islands and accessible stalls by the entrance.' },
    ],
  },
  cover: img.sideLot,
  related: {
    title: 'Church lot sealcoating and striping in Garden City',
    html: [
      'Each part of this work has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Cure times and the sealer we use are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Garden City borders Boise, so the closest city page is our <a href="/boise-idaho/">Boise asphalt contractor</a> page. The full list of towns is under <a href="/areas-we-serve/">areas we serve</a>, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Foothills Church jobs',
    items: [
      {
        q: 'Were the sealcoating and the 220-stall restripe one job?',
        a: 'No, they were two separate jobs. The first was crack filling, two coats of sealer on about 62,000 square feet and a restripe. Some time later we came back for a restripe on its own.',
      },
      {
        q: 'What did the later restripe include?',
        a: 'About 220 stalls, 11 accessible stalls and 7 crosshatched areas, all on the existing layout. We also painted 881 feet of curb and 4 directional arrows.',
      },
      {
        q: 'How often should a church lot this size be resealed?',
        a: 'We recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
      },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
