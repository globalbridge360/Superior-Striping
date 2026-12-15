// Caso: Savannah Plaza, Boise. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra. La ciudad es Boise, como en la factura.
// La factura no da el material del crack fill: no se dice "hot rubber".
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/savannah-plaza-sealcoating-boise-1.jpg';
import illustration from '../../assets/img/cases/savannah-plaza-sealcoating-boise-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Savannah Plaza in Boise with black sealer and white stall lines around orange-roofed buildings',
    description: 'Savannah Plaza, Boise: the lot after sealcoating and restriping.',
    location: 'Boise, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a plaza parking lot with gray, worn asphalt, open cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a plaza parking lot.',
    location: 'Boise, Idaho',
  },
};

export const savannahPlazaSealcoatingBoise: CaseStudy = {
  slug: 'savannah-plaza-sealcoating-boise',
  title: 'Parking Lot Sealcoating at Savannah Plaza in Boise',
  metaTitle: 'Savannah Plaza Sealcoating in Boise | Superior Striping',
  description:
    'About 1,031 ft of cracks filled, two coats of sealer on about 23,663 sq ft and the lot restriped at Savannah Plaza, a commercial plaza in Boise.',
  ogDescription: 'A Boise plaza with parking around its orange-roofed buildings: cracks filled, about 23,663 sq ft sealed with two coats and the stalls painted again.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Savannah Plaza in Boise is a cluster of orange-roofed buildings with the parking wrapped around them. We filled the cracks first, then sealed about 23,663 square feet with two coats.',
  city: 'Boise',
  cityWiki: 'https://en.wikipedia.org/wiki/Boise,_Idaho',
  place: 'Boise, Ada County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '23,663', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,031 ft', label: 'of cracks filled' } },
  sheet: [
    { label: 'Client', value: 'Savannah Plaza' },
    { label: 'Location', value: 'Boise, Ada County' },
    { label: 'Property', value: 'Commercial plaza' },
    { label: 'Work', value: 'Crack fill, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Savannah Plaza lot need?',
    paragraphs: [
      'There are rows of stalls by the street, a strip along the back fence and more down the far side. The accessible stalls sit close to the walkways between the buildings.',
      'The job covered crack filling, two coats of sealer and a restripe on the lot\'s layout. Cracks have to be filled before sealing or they end up hidden under it. The sealer also covers every line, so the paint goes on last.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a plaza lot.',
    position: 'object-[10%_60%]',
  },
  work: {
    title: 'How we sealed and restriped Savannah Plaza',
    steps: [
      { title: 'Crack filling', text: 'About 1,031 linear feet of cracks were cleaned, prepped and filled.' },
      {
        title: 'Two coats of sealer',
        text: 'About 23,663 square feet of asphalt was cleaned, prepped and sealed with two coats. Edges next to the concrete walks and curbs were brushed by hand.',
      },
      { title: 'Restriping', text: 'Once the sealer had cured (at least 24 hours, longer in cool or shaded spots), we striped the lot on its layout.' },
    ],
    outro: ['Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and the striping paint is Sherwin-Williams.'],
  },
  result: {
    title: 'What does Savannah Plaza look like now?',
    paragraphs: [
      'In the photo the asphalt is black around the buildings, with white stall lines along every row and blue accessible symbols by the walkways. The cracks are filled under the new surface.',
      'The work carries our 2-year written workmanship warranty. For a plaza lot like this one we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Savannah Plaza lot in Boise',
    text: 'The photo was taken from the air after the work, looking down on the orange roofs and the parking around them.',
    described: 1,
    items: [{ image: img.lot, caption: 'White stall lines and accessible stalls around the orange-roofed buildings.' }],
  },
  cover: img.lot,
  related: {
    title: 'Parking lot sealcoating in Boise',
    html: [
      'Each stage of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Cure times, the sealer we use and the best months to do it are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Everything we do in the city is on our <a href="/boise-idaho/">Boise asphalt contractor</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Savannah Plaza job',
    items: [
      { q: 'Which parts of the plaza lot were done?', a: 'The parking around the buildings: the stalls by the street, the strip along the back fence and the rows down the far side.' },
      { q: 'How were the edges along the walkways handled?', a: 'Edges next to the concrete walks and curbs were brushed by hand so the sealer stays on the asphalt.' },
      { q: 'What order was the work done in?', a: 'About 1,031 linear feet of cracks were filled first, then about 23,663 square feet got two coats of sealer. The lot was restriped on its layout once the sealer had cured, at least 24 hours later.' },
      { q: 'How often should a plaza lot be resealed?', a: 'Every 3 to 4 years, with new cracks filled in between. The work carries our 2-year written workmanship warranty.' },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
