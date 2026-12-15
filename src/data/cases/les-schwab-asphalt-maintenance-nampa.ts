// Caso: Les Schwab, Nampa. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/les-schwab-asphalt-maintenance-nampa-1.jpg';
import illustration from '../../assets/img/cases/les-schwab-asphalt-maintenance-nampa-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Les Schwab in Nampa with black sealer, yellow stall lines and white arrows around the red-roofed building',
    description: 'Les Schwab, Nampa: the lot after sealcoating and restriping.',
    location: 'Nampa, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a tire shop parking lot with gray, worn asphalt, open cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a tire shop parking lot.',
    location: 'Nampa, Idaho',
  },
};

export const lesSchwabAsphaltMaintenanceNampa: CaseStudy = {
  slug: 'les-schwab-asphalt-maintenance-nampa',
  title: 'Tire Shop Asphalt Maintenance at Les Schwab in Nampa',
  metaTitle: 'Les Schwab Asphalt Maintenance, Nampa | Superior Striping',
  description:
    'Crack filling, two coats of sealer on about 40,960 sq ft, truck lane markings, a planter paved over and a new bollard at Les Schwab in Nampa.',
  ogDescription: 'A Nampa tire center lot: hot rubber in the cracks, about 40,960 sq ft sealed with two coats, new stencils and a centerline, plus a bollard.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Les Schwab in Nampa has asphalt on every side of its tire and service building. Besides two coats of sealer on about 40,960 square feet, the job changed a few things on the lot itself.',
  city: 'Nampa',
  cityWiki: 'https://en.wikipedia.org/wiki/Nampa,_Idaho',
  place: 'Nampa, Canyon County',
  workShort: 'Crack filling, sealcoating, striping, paving and a bollard',
  measure: { value: '40,960', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,500 ft', label: 'of cracks filled with hot rubber' } },
  sheet: [
    { label: 'Client', value: 'Les Schwab' },
    { label: 'Location', value: 'Nampa, Canyon County' },
    { label: 'Property', value: 'Tire and service center' },
    { label: 'Work', value: 'Hot rubber crack fill, two coats of sealer, restriping and new markings, curb and planter paved over, bollard' },
  ],
  problem: {
    title: 'What did the Les Schwab lot need?',
    paragraphs: [
      'The pavement wraps all the way around the building: stalls along the side, a drive past the service bays and parking by the front door.',
      'The work order had two kinds of items. Some were upkeep: fill the cracks, seal the asphalt and paint the lines back on their layout. The rest changed the lot. We added No Parking and Truck Lane stencils and a centerline, took out a curb and planter area and paved it, and set a bollard by the power box.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a tire shop lot.',
    position: 'object-[5%_75%]',
  },
  work: {
    title: 'How we did the asphalt maintenance at Les Schwab',
    intro: 'For the upkeep, cracks come first, then the sealer, then the paint.',
    scope: {
      columns: ['Service', 'Scope'],
      rows: [
        ['Curb and planter removal', 'The curb and planter area taken out, replaced with asphalt and packed to grade with a double drum roller'],
        ['Hot rubber crack filling', 'About 1,500 linear feet of cracks cleaned, prepped and filled with hot rubber'],
        ['Asphalt sealcoating', 'About 40,960 square feet cleaned, prepped and sealed with two coats'],
        ['Line striping', 'The lot restriped on its existing layout'],
        ['Added markings', '8 No Parking stencils, 8 Truck Lane stencils and 630 feet of centerline'],
        ['Bollard', 'One 6-foot bollard installed by the power box'],
      ],
    },
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits until the sealer has cured: at least 24 hours, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the Les Schwab lot look like now?',
    paragraphs: [
      'In the photo the asphalt is black around the red-roofed building. Yellow stall lines run along the planter strip, white arrows mark the drive past the service bays, and yellow crosshatched walkways lead to the front door next to the accessible stalls.',
      'The work carries our 2-year written workmanship warranty. For a lot like this we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Les Schwab lot in Nampa',
    text: 'The photo was taken from the air after the work, looking down on the building and the lot along its side and front.',
    described: 1,
    items: [{ image: img.lot, caption: 'Yellow stalls, white arrows and crosshatched walkways around the red-roofed tire center.' }],
  },
  cover: img.lot,
  related: {
    title: 'Asphalt maintenance in Nampa',
    html: [
      'The upkeep side of this job is on our <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a> pages. New asphalt like the old planter area falls under <a href="/asphalt-patching/">asphalt patching</a>, and bollards have their own page: <a href="/bollards-parking-blocks-signage/">bollards, parking blocks and signage</a>.',
      'Booked together, these make up our <a href="/parking-lot-maintenance/">parking lot maintenance</a> service. Nampa is our home base: Superior Striping is a family-owned, veteran-owned <a href="/">asphalt contractor in Nampa</a>. There are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Les Schwab job',
    items: [
      { q: 'What changed on the lot besides the upkeep?', a: 'We added 8 No Parking stencils, 8 Truck Lane stencils and 630 feet of centerline, and set one 6-foot bollard by the power box.' },
      { q: 'What happened to the old curb and planter?', a: 'We took out the curb and planter area, replaced it with asphalt and packed it to grade with a double drum roller.' },
      { q: 'In what order was the upkeep done?', a: 'About 1,500 linear feet of cracks were filled with hot rubber first. Then about 40,960 square feet got two coats of sealer, and the lines went on last once the sealer had cured.' },
    ],
  },
  aboutServices: [
    '/parking-lot-maintenance/#service',
    '/crack-filling/#service',
    '/sealcoating/#service',
    '/line-striping/#service',
    '/asphalt-patching/#service',
    '/bollards-parking-blocks-signage/#service',
  ],
};
