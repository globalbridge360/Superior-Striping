// Caso: Edmark Plaza, Caldwell. Fuente: paquete de casos (factura pagada, segunda mitad; 1 foto).
// Sin importes, sin dirección y sin fecha de obra. La factura no incluye crack filling.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/edmark-plaza-sealcoating-striping-caldwell-1.jpg';
import illustration from '../../assets/img/cases/edmark-plaza-sealcoating-striping-caldwell-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Edmark Plaza parking lot in Caldwell with fresh black sealer, white stall lines, planted islands and a blue accessible symbol',
    description: 'Edmark Plaza, Caldwell: the plaza lot after sealcoating and restriping.',
    location: 'Caldwell, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a retail plaza parking lot with gray, worn asphalt, cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a retail plaza lot.',
    location: 'Caldwell, Idaho',
  },
};

export const edmarkPlazaSealcoatingStripingCaldwell: CaseStudy = {
  slug: 'edmark-plaza-sealcoating-striping-caldwell',
  title: 'Sealcoating and Striping at Edmark Plaza in Caldwell',
  metaTitle: 'Edmark Plaza Sealcoating in Caldwell | Superior Striping',
  description:
    'Two coats of sealer on about 122,339 sq ft of asphalt, then the stalls striped again on the lot layout at Edmark Plaza, a retail plaza in Caldwell, Idaho.',
  ogDescription: 'A retail plaza lot in Caldwell: about 122,339 sq ft cleaned, prepped and sealed with two coats, then the stalls and accessible spaces striped again.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Edmark Plaza in Caldwell is a row of storefronts with a wide lot out front, broken up by planted islands and light poles. We cleaned and sealed about 122,339 square feet of it with two coats, then striped the stalls again.',
  city: 'Caldwell',
  cityWiki: 'https://en.wikipedia.org/wiki/Caldwell,_Idaho',
  place: 'Caldwell, Canyon County',
  workShort: 'Sealcoating and striping',
  measure: { value: '122,339', unit: 'sq ft', label: 'sealed with two coats', approx: true },
  sheet: [
    { label: 'Client', value: 'Edmark Plaza' },
    { label: 'Location', value: 'Caldwell, Canyon County' },
    { label: 'Property', value: 'Retail plaza' },
    { label: 'Work', value: 'Cleaning and prep, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Edmark Plaza lot need?',
    paragraphs: [
      'The work covered the whole customer lot in front of the shops. It was a sealcoat and restripe: clean and prep the asphalt, put down two coats of sealer and paint the lines again.',
      'Prep comes first because sealer needs a clean surface to hold on to. The paint goes last, once the sealer has cured, since the new coat covers every line that was there.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a plaza lot.',
    position: 'object-[55%_80%]',
  },
  work: {
    title: 'How we sealed and restriped Edmark Plaza',
    steps: [
      { title: 'Cleaning and prep', text: 'We cleaned and prepped the asphalt across the lot, up to the curbs of the planted islands and along the concrete edges.' },
      { title: 'Two coats of sealer', text: 'About 122,339 square feet of asphalt was sealed with two coats.' },
      { title: 'Restriping', text: 'Once the sealer had cured, we striped the lot on its layout: the white stall rows and the accessible stalls with their blue symbols.' },
    ],
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits at least 24 hours after sealing, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the Edmark Plaza lot look like now?',
    paragraphs: [
      'In the photo the lot is solid black. White stall lines run in rows around the planted islands, and a bright blue accessible symbol sits in the stall closest to the camera, with the storefronts at the back.',
      'The work carries our 2-year written workmanship warranty. We recommend sealing a lot like this again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Edmark Plaza lot in Caldwell',
    text: 'The photo was taken at ground level after the work. It looks across the lot toward the storefronts, past the planted islands and light poles, with an accessible stall in the foreground.',
    described: 1,
    items: [{ image: img.lot, caption: 'Edmark Plaza in Caldwell: white stall lines around the planted islands and a blue accessible symbol up close.' }],
  },
  cover: img.lot,
  related: {
    title: 'Sealcoating and striping in Caldwell',
    html: [
      'This job had two parts, and each has its own page: <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Cure times and the sealer we use are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Everything we do in the city is on our <a href="/caldwell-idaho/">asphalt contractor in Caldwell</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>, including an <a href="/case-studies/arctic-circle-sealcoating-payette/">Arctic Circle lot in Payette</a>, farther west.',
    ],
  },
  faq: {
    title: 'Questions about the Edmark Plaza job',
    items: [
      {
        q: 'Was crack filling part of this job?',
        a: 'No. This was a sealcoat and restripe: clean and prep the asphalt, put down two coats of sealer and paint the lines again.',
      },
      {
        q: 'What did prep involve on a lot with this many islands?',
        a: 'We cleaned and prepped the asphalt across the whole lot, up to the curbs of the planted islands and along the concrete edges. Sealer needs a clean surface to hold on to.',
      },
      {
        q: 'What was striped after the sealer?',
        a: 'Once the sealer had cured, we striped the white stall rows and the accessible stalls with their blue symbols. Striping waits at least 24 hours after sealing, longer in cool or shaded spots.',
      },
      {
        q: 'How often should a retail plaza lot be resealed?',
        a: 'We recommend every 3 to 4 years, with new cracks filled as they show up in between.',
      },
    ],
  },
  aboutServices: ['/sealcoating/#service', '/line-striping/#service'],
};
