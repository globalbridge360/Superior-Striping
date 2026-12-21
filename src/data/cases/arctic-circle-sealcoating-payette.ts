// Caso: Arctic Circle, Payette. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/arctic-circle-sealcoating-payette-1.jpg';
import illustration from '../../assets/img/cases/arctic-circle-sealcoating-payette-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of Arctic Circle in Payette with yellow stalls and arrows around the restaurant and its drive-through island',
    description: 'Arctic Circle, Payette: the lot around the restaurant after sealcoating and restriping.',
    location: 'Payette, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a restaurant parking lot with gray, worn asphalt, cracks and faded yellow lines',
    description: 'Illustration of worn asphalt and faded lines on a restaurant parking lot.',
    location: 'Payette, Idaho',
  },
};

export const arcticCircleSealcoatingPayette: CaseStudy = {
  slug: 'arctic-circle-sealcoating-payette',
  title: 'Sealcoating and Striping at Arctic Circle in Payette',
  metaTitle: 'Arctic Circle Sealcoating in Payette | Superior Striping',
  description:
    'Hot tar in about 1,100 ft of cracks, Gator-AID on the alligatored spots and two coats of sealer on about 34,360 sq ft at Arctic Circle in Payette.',
  ogDescription: 'A restaurant lot in Payette: cracks filled with hot tar, alligatored areas treated, about 34,360 sq ft sealed with two coats and the lines painted again.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Arctic Circle in Payette has parking around the restaurant and a drive-through lane that curves past a concrete island. We sealed about 34,360 square feet of that asphalt with two coats and painted the yellow lines back on.',
  city: 'Payette',
  cityWiki: 'https://en.wikipedia.org/wiki/Payette,_Idaho',
  place: 'Payette, Payette County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '34,360', unit: 'sq ft', label: 'sealed with two coats', approx: true, extra: { value: '1,100 ft', label: 'of cracks filled with hot tar' } },
  sheet: [
    { label: 'Client', value: 'Arctic Circle' },
    { label: 'Location', value: 'Payette, Payette County' },
    { label: 'Property', value: 'Restaurant with drive-through' },
    { label: 'Work', value: 'Hot tar crack fill, Gator-AID, two coats of sealer, restriping' },
  ],
  problem: {
    title: 'What did the Arctic Circle lot need?',
    paragraphs: [
      'The job covered all the pavement around the restaurant: the stalls on each side, the drive lanes and the drive-through route. Cracks were filled with hot tar. The areas with the worst alligator cracking, where small cracks join up into a web, got a separate Gator-AID treatment. Then came the sealer and the paint.',
      'Cracks and alligatored spots have to be dealt with before any sealer goes down, and the sealer covers every old line, so striping always comes last.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a restaurant lot.',
    position: 'object-[15%_60%]',
  },
  work: {
    title: 'How we sealed and restriped the Arctic Circle lot',
    steps: [
      { title: 'Crack filling with hot tar', text: 'We cleaned and prepped about 1,100 feet of cracks and filled them with hot tar.' },
      { title: 'Gator-AID on the alligatored areas', text: 'The more severe alligatored areas were cleaned and prepped, then treated with about 35 gallons of Gator-AID.' },
      {
        title: 'Two coats of sealer',
        text: 'About 34,360 square feet of asphalt was cleaned, prepped and sealed with two coats, up to the building, the concrete island and the edges of the drive-through lane.',
      },
      { title: 'Restriping', text: 'Once the sealer had cured, we striped the lot to match the layout it already had.' },
    ],
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits at least 24 hours after sealing, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the Arctic Circle lot look like now?',
    paragraphs: [
      'Seen from above, the lot is black from edge to edge. Yellow stall lines, arrows and a long curved lane line show drivers where to go, and the two accessible stalls by the building have their blue symbols. The cracks and the alligatored areas were treated first, so they are sealed under the new surface.',
      'The work carries our 2-year written workmanship warranty. We recommend sealing a lot like this again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the Arctic Circle lot in Payette',
    text: 'The photo was taken from the air after the work. It looks straight down on the restaurant, the drive-through lane around its concrete island and the parking on both sides.',
    described: 1,
    items: [{ image: img.lot, caption: 'Arctic Circle in Payette: yellow stalls and arrows around the restaurant and its drive-through island.' }],
  },
  cover: img.lot,
  related: {
    title: 'Restaurant lot sealcoating and striping',
    html: [
      'Each stage of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. When a lot needs all of them in one visit, see <a href="/parking-lot-maintenance/">parking lot maintenance</a>.',
      'We are based in Nampa, and Payette is farther out than the Treasure Valley cities where we usually work. Our <a href="/areas-we-serve/">areas we serve</a> page lists where we go, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Arctic Circle job',
    items: [
      {
        q: 'What was done about the alligatored areas?',
        a: 'The worst spots, where small cracks had joined up into a web, were cleaned, prepped and treated with about 35 gallons of Gator-AID. That went on before the sealer, so those areas sit under the two new coats.',
      },
      {
        q: 'Was the drive-through lane part of the job?',
        a: 'Yes. We sealed up to the building, the concrete island and the edges of the drive-through lane, brushing the edges by hand where the asphalt meets concrete. The curved lane line and the arrows were painted back on with the rest of the lot.',
      },
      {
        q: 'In what order was the work done?',
        a: 'First about 1,100 feet of cracks were filled with hot tar, then the Gator-AID went on the alligatored areas. After that came two coats of sealer, and the striping waited until the sealer had cured.',
      },
      {
        q: 'How often should a drive-through lot like this be resealed?',
        a: 'We recommend every 3 to 4 years, with new cracks filled as they show up in between.',
      },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
