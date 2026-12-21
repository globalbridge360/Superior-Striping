// Caso: Copart, Nampa. Fuente: paquete de casos (factura pagada, 1 foto).
// Sin importes (el total de la factura puede ser una cuota), sin dirección y sin fecha de obra.
import type { CaseStudy } from '../case-studies';
import yard from '../../assets/img/cases/copart-asphalt-maintenance-nampa-1.jpg';
import illustration from '../../assets/img/cases/copart-asphalt-maintenance-nampa-illustration.webp';

const img = {
  yard: {
    src: yard,
    alt: 'Copart operating area in Nampa with fresh black sealer and yellow lane lines beside the warehouse and the fence along the rail line',
    description: 'Copart, Nampa: the paved operating area after sealcoating and striping.',
    location: 'Nampa, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a large paved yard with gray, cracked asphalt and faded yellow lines',
    description: 'Illustration of worn asphalt and faded lines on a large paved yard.',
    location: 'Nampa, Idaho',
  },
};

export const copartAsphaltMaintenanceNampa: CaseStudy = {
  slug: 'copart-asphalt-maintenance-nampa',
  title: 'Asphalt Maintenance at Copart in Nampa',
  metaTitle: 'Copart Asphalt Maintenance in Nampa | Superior Striping',
  description:
    'Hot tar in about 1,963 ft of cracks, two coats of sealer on about 132,973 sq ft and new striping front and back at the Copart vehicle yard in Nampa.',
  ogDescription: 'A big paved operating area at Copart in Nampa: cracks filled with hot tar, about 132,973 sq ft sealed with two coats and the lanes striped again.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Copart in Nampa has a long paved operating area beside its warehouse, with the vehicle yard at the far end. We sealed about 132,973 square feet of that asphalt with two coats and painted the striping in the front and back.',
  city: 'Nampa',
  cityWiki: 'https://en.wikipedia.org/wiki/Nampa,_Idaho',
  place: 'Nampa, Canyon County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '132,973', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,963 ft', label: 'of cracks filled with hot tar' } },
  sheet: [
    { label: 'Client', value: 'Copart' },
    { label: 'Location', value: 'Nampa, Canyon County' },
    { label: 'Property', value: 'Auto auction and vehicle yard' },
    { label: 'Work', value: 'Hot tar crack fill, two coats of sealer, striping' },
  ],
  problem: {
    title: 'What did the Copart pavement need?',
    paragraphs: [
      'The paved area at Copart runs the length of the warehouse, with a fence and a rail line on the other side. The job had three parts: fill the cracks, seal the asphalt with two coats and paint all the striping marked for the front and back of the property.',
      'On pavement this big the order matters. A crack left open ends up under the sealer and keeps letting water into the base. And because sealer covers paint, the striping has to wait until the sealing is done.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a large paved yard.',
    position: 'object-[55%_85%]',
  },
  work: {
    title: 'How we did the asphalt maintenance at Copart',
    intro: 'Cracks first, then the sealer, then the paint.',
    scope: {
      columns: ['Service', 'Scope'],
      rows: [
        ['Hot tar crack filling', 'About 1,963 linear feet of cracks cleaned and filled with hot tar'],
        ['Asphalt sealcoating', 'About 132,973 square feet cleaned, prepped and sealed with two coats'],
        ['Line striping', 'All the striping marked for the front and back of the property, painted once the sealer had cured'],
      ],
    },
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits at least 24 hours after sealing, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the Copart pavement look like now?',
    paragraphs: [
      'The photo shows the operating area black again. Solid yellow lines split the side next to the warehouse into wide lanes, and rows of dashed yellow lines run along the fence side. The cracks were filled before the sealer went down, so they sit sealed under the new surface.',
      'The work carries our 2-year written workmanship warranty. For pavement like this we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Copart job in Nampa',
    text: 'The photo looks down the length of the operating area after the work: fresh sealer and yellow lane lines, the warehouse and a loader on the right, the fence along the rail line on the left and the parked vehicles of the yard at the far end.',
    described: 1,
    items: [{ image: img.yard, caption: 'The operating area at Copart in Nampa, with yellow lane lines beside the warehouse and the fence along the rail line.' }],
  },
  cover: img.yard,
  related: {
    title: 'Asphalt maintenance for Nampa properties',
    html: [
      'Each stage of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/sealcoating/">asphalt sealcoating</a> and <a href="/line-striping/">line striping</a>. Done together in one plan, they are what we call <a href="/parking-lot-maintenance/">parking lot maintenance</a>.',
      'Nampa is our home base. Superior Striping is a family-owned, veteran-owned <a href="/">asphalt contractor in Nampa</a>, and there are more jobs in our <a href="/case-studies/">case studies</a>. Two smaller Nampa lots we sealed and restriped are <a href="/case-studies/dallan-woods-marketplace-sealcoating-nampa/">Dallan Woods Marketplace</a> and the <a href="/case-studies/church-god-prophecy-sealcoating-nampa/">Church of God of Prophecy</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Copart job',
    items: [
      {
        q: 'How was the work sequenced on pavement this big?',
        a: 'About 1,963 feet of cracks were filled with hot tar first. Then about 132,973 square feet got two coats of sealer, and the striping went on only after the sealer had cured, at least 24 hours.',
      },
      {
        q: 'What striping was painted?',
        a: 'All the striping marked for the front and back of the property. Solid yellow lines split the side by the warehouse into wide lanes, and rows of dashed yellow lines run along the fence side.',
      },
      {
        q: 'Was the vehicle yard repaved?',
        a: 'No. The job was crack filling, sealcoating and striping on the paved operating area beside the warehouse. There was no paving in it.',
      },
      {
        q: 'How often should an operating area like this be resealed?',
        a: 'For pavement like this we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
      },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
