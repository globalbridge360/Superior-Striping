// Caso: Hillview United Methodist Church, Boise. Fuente: paquete de casos 2026-12-10 (factura pagada, 2 fotos de dron).
// Sin importes, sin dirección y sin fecha de obra (la fecha de la factura no es la del trabajo ni la de las fotos).
import type { CaseStudy } from '../case-studies';
import entrance from '../../assets/img/cases/hillview-church-boise-entrance.jpg';
import rearLot from '../../assets/img/cases/hillview-church-boise-rear-lot.jpg';
import illustration from '../../assets/img/cases/hillview-church-boise-illustration.webp';

const img = {
  entrance: {
    src: entrance,
    alt: 'Aerial view of Hillview United Methodist Church in Boise with fresh sealcoat and accessible stalls by the entrance',
    description: 'Hillview United Methodist Church, Boise: the entrance-side parking after sealcoating and restriping.',
    location: 'Boise, Idaho',
  },
  rearLot: {
    src: rearLot,
    alt: 'Rear parking lot at Hillview church in Boise with long rows of yellow stall lines around a planted island',
    description: 'Hillview United Methodist Church, Boise: the rear lot with its rows of yellow stall lines.',
    location: 'Boise, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a church parking lot with gray, worn asphalt, open cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a church parking lot.',
    location: 'Boise, Idaho',
  },
};

export const hillviewChurchBoise: CaseStudy = {
  slug: 'hillview-church-sealcoating-boise',
  title: 'Church Parking Lot Sealcoating at Hillview in Boise',
  metaTitle: 'Hillview Church Lot Sealcoating, Boise | Superior Striping',
  description:
    'Hot rubber in about 6,200 ft of cracks, two coats of sealer on about 104,455 sq ft and new lines at Hillview United Methodist Church in Boise.',
  ogDescription: 'A Boise church campus with two big lots: cracks filled with hot rubber, about 104,455 sq ft sealed with two coats and the lines painted again.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Hillview United Methodist Church in Boise parks its congregation on two lots: rows of stalls along the entrance and a much bigger lot behind the buildings. We filled the cracks in both with hot rubber, sealed about 104,455 square feet with two coats and painted the lines again.',
  city: 'Boise',
  cityWiki: 'https://en.wikipedia.org/wiki/Boise,_Idaho',
  place: 'Boise, Ada County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '104,455', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '6,200 ft', label: 'of cracks filled with hot rubber' } },
  sheet: [
    { label: 'Client', value: 'Hillview United Methodist Church' },
    { label: 'Location', value: 'Boise, Ada County' },
    { label: 'Property', value: 'Church campus' },
    { label: 'Work', value: 'Hot rubber crack fill, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Hillview lots need?',
    paragraphs: [
      'The parking at Hillview wraps around the church. There are stalls along the entrance, a large rear lot with long rows and a planted island, and the drive lanes that tie the two together. The job covered all of it.',
      'It had three parts: fill the cracks, seal the whole surface and repaint the markings. On a lot this size the order matters more than usual. Any crack left open ends up under the sealer, and the sealer covers every line that was there before.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a church lot.',
    position: 'object-[80%_75%]',
  },
  work: {
    title: 'How we sealed and restriped the church lots',
    intro: 'Cracks first, then the sealer, then the paint.',
    scope: {
      columns: ['Service', 'Scope'],
      rows: [
        ['Hot rubber crack filling', 'About 6,200 linear feet of cracks cleaned, prepped and filled with hot rubber'],
        ['Asphalt sealcoating', 'About 104,455 square feet cleaned, prepped and sealed with two coats'],
        ['Line striping', 'Stall lines, accessible stalls and lane markings painted once the sealer had cured'],
      ],
    },
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits until the sealer has cured: at least 24 hours, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What do the Hillview lots look like now?',
    paragraphs: [
      'Both lots are black from curb to curb. Yellow stall lines run down the long rows in back, and the accessible stalls by the entrance have their blue symbols again. The cracks are sealed with rubber under the new surface, so water has no easy way into the base.',
      'The work carries our 2-year written workmanship warranty. For a church lot like this one we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photos of the Hillview church lots',
    text: 'Both photos were taken from the air after the work: one over the stalls by the entrance, the other over the long rows of the rear lot.',
    described: 2,
    items: [
      { image: img.entrance, caption: 'The entrance side of the church, with the accessible stalls next to the door.' },
      { image: img.rearLot, caption: 'The rear lot: long rows of yellow stall lines around a planted island.' },
    ],
  },
  cover: img.entrance,
  related: {
    title: 'Church lot sealcoating in Boise',
    html: [
      'Each stage of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Cure times, the sealer we use and the best months to do it are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'We also <a href="/case-studies/church-parking-lot-striping-boise/">restriped another church lot in Boise</a>. Everything we do in the city is on our <a href="/boise-idaho/">Boise asphalt contractor</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Hillview job',
    items: [
      { q: 'Which parts of the church property were sealed?', a: 'All of the parking: the stalls along the entrance, the large rear lot with its planted island and the drive lanes that connect them.' },
      { q: 'Why were the cracks filled first?', a: 'A crack left open ends up under the sealer. We filled about 6,200 linear feet of cracks with hot rubber, then sealed about 104,455 square feet with two coats.' },
      { q: 'Were the accessible stalls by the entrance repainted?', a: 'Yes. The stall lines, lane markings and accessible stalls were painted after the sealer cured, and the accessible stalls have their blue symbols again.' },
      { q: 'How often should a church lot be resealed?', a: 'Every 3 to 4 years, with new cracks filled as they show up in between. The work carries our 2-year written workmanship warranty.' },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
