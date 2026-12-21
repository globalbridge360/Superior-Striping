// Caso: Franklin Building Supply, Caldwell. Fuente: paquete de casos (factura pagada, 1 panorámica tomada durante la obra).
// Sin importes, sin dirección y sin fecha de obra. La factura no lista relleno de grietas: no se menciona.
import type { CaseStudy } from '../case-studies';
import yard from '../../assets/img/cases/franklin-building-supply-sealcoating-caldwell-1.jpg';
import coverYard from '../../assets/img/cases/franklin-building-supply-sealcoating-caldwell-cover.jpg';
import illustration from '../../assets/img/cases/franklin-building-supply-sealcoating-caldwell-illustration.webp';

const img = {
  yard: {
    src: yard,
    alt: 'Panoramic view of the Franklin Building Supply yard in Caldwell during sealcoating, with the warehouse on the left and covered storage bays on the right',
    description: 'Franklin Building Supply, Caldwell: the asphalt yard during sealcoating.',
    location: 'Caldwell, Idaho',
  },
  cover: {
    src: coverYard,
    alt: 'Fresh black sealer across the Franklin Building Supply yard in Caldwell, seen from on top of the equipment during the job',
    description: 'Franklin Building Supply, Caldwell: fresh sealer on the yard.',
    location: 'Caldwell, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a wide supply yard with gray, worn asphalt and open cracks',
    description: 'Illustration of worn asphalt on a building supply yard.',
    location: 'Caldwell, Idaho',
  },
};

export const franklinBuildingSupplySealcoatingCaldwell: CaseStudy = {
  slug: 'franklin-building-supply-sealcoating-caldwell',
  title: 'Supply Yard Sealcoating at Franklin Building Supply in Caldwell',
  metaTitle: 'Franklin Supply Sealcoating, Caldwell | Superior Striping',
  description:
    'Two coats of sealer on about 151,978 sq ft of asphalt at the Franklin Building Supply yard in Caldwell, with striping once the sealer had cured.',
  ogDescription: 'A Caldwell building supply yard: about 151,978 sq ft of asphalt cleaned, prepped and sealed with two coats, then striped when it was ready.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Franklin Building Supply in Caldwell keeps its stock around a wide asphalt yard, with a warehouse on one side and a long row of covered storage on the other. We sealed about 151,978 square feet of that yard with two coats and striped it once the sealer was ready.',
  city: 'Caldwell',
  cityWiki: 'https://en.wikipedia.org/wiki/Caldwell,_Idaho',
  place: 'Caldwell, Canyon County',
  workShort: 'Sealcoating and striping',
  measure: { value: '151,978', unit: 'sq ft', label: 'sealed with two coats', approx: true },
  sheet: [
    { label: 'Client', value: 'Franklin Building Supply' },
    { label: 'Location', value: 'Caldwell, Canyon County' },
    { label: 'Property', value: 'Building supply yard' },
    { label: 'Work', value: 'Cleaning and prep, two coats of sealer, striping' },
  ],
  problem: {
    title: 'What did the Franklin Building Supply yard need?',
    paragraphs: [
      'This is a working yard more than a parking lot. A forklift and stacks of material sit out on open asphalt between the warehouse and the covered storage bays, and the pavement runs well past them toward the fields.',
      'The job covered about 151,978 square feet: clean and prep the surface, seal it with two coats, then stripe it. Striping was written into the same job, to go down once the sealer was ready for paint.',
    ],
    image: img.illustration,
    note: 'What worn, unsealed asphalt looks like on a supply yard.',
    position: 'object-[85%_60%]',
  },
  work: {
    title: 'How we sealed and striped the yard',
    steps: [
      { title: 'Cleaning and prep', text: 'Before any sealer went down, the crew cleaned and prepped the full area.' },
      { title: 'Two coats of sealer', text: 'About 151,978 square feet of asphalt was sealed with two coats.' },
      { title: 'Striping', text: 'The lines went down once the sealer was ready for paint. We wait at least 24 hours after sealing, longer in cool or shaded spots.' },
    ],
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, edges next to concrete are brushed by hand, and our striping paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What was the result at the Caldwell yard?',
    paragraphs: [
      'About 151,978 square feet of the yard now has two coats of sealer over it, and the striping went on top once the sealer had cured.',
      'The work carries our 2-year written workmanship warranty. We recommend sealing a yard like this again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Franklin Building Supply yard',
    text: 'The panorama was taken during the job from on top of our equipment. Most of the yard already has its fresh black coat. The stretch in front of the covered storage, on the right, had not been sealed yet.',
    described: 1,
    items: [{ image: img.yard, caption: 'Fresh sealer across the yard, with the warehouse on the far left and the covered storage bays on the right.' }],
  },
  cover: img.cover,
  related: {
    title: 'Asphalt sealcoating in Caldwell',
    html: [
      'Commercial lots and yards are on our <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> page, and lines and markings on our <a href="/line-striping/">line striping</a> page. Cure times, the sealer we use and the best months to seal are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Caldwell is a short drive from our base in Nampa. See our <a href="/caldwell-idaho/">asphalt contractor in Caldwell</a> page for everything we do there, and our <a href="/case-studies/">case studies</a> for more jobs.',
    ],
  },
  faq: {
    title: 'Questions about the Franklin yard',
    items: [
      { q: 'What was included in the Franklin Building Supply job?', a: 'Cleaning and prep, two coats of sealer on about 151,978 square feet of the yard, and striping once the sealer was ready for paint.' },
      { q: 'How is a supply yard different from a regular parking lot?', a: 'Most of it is working space, not parking. A forklift and stacks of material sit out on the asphalt between the warehouse and the covered storage bays, and the pavement runs past them toward the fields.' },
      { q: 'When did the striping go down?', a: 'After the sealer had cured. We wait at least 24 hours after sealing, longer in cool or shaded spots.' },
      { q: 'How often should a yard this size be resealed?', a: 'We recommend sealing it again every 3 to 4 years and filling new cracks as they show up in between.' },
    ],
  },
  aboutServices: ['/sealcoating/#service', '/line-striping/#service'],
};
