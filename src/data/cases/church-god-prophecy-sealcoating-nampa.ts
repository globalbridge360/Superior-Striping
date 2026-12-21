// Caso: Church of God of Prophecy, Nampa. Fuente: paquete de casos (factura pagada, 1 foto de dron).
// Sin importes, sin dirección y sin fecha de obra. La cancha de baloncesto no sale en la foto y su superficie no consta.
import type { CaseStudy } from '../case-studies';
import lot from '../../assets/img/cases/church-god-prophecy-sealcoating-nampa-1.jpg';
import illustration from '../../assets/img/cases/church-god-prophecy-sealcoating-nampa-illustration.webp';

const img = {
  lot: {
    src: lot,
    alt: 'Aerial view of the Church of God of Prophecy parking lot in Nampa with fresh sealer, white stall lines and two accessible stalls by the walkway',
    description: 'Church of God of Prophecy, Nampa: the parking lot after sealcoating and restriping.',
    location: 'Nampa, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a church parking lot with gray, worn asphalt, cracks and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a church parking lot.',
    location: 'Nampa, Idaho',
  },
};

export const churchGodProphecySealcoatingNampa: CaseStudy = {
  slug: 'church-god-prophecy-sealcoating-nampa',
  title: 'Sealcoating at Church of God of Prophecy in Nampa',
  metaTitle: 'Church of God of Prophecy Sealcoating, Nampa | Superior Striping',
  description:
    'Two coats of sealer on about 18,320 sq ft, new stall lines and a sealed, restriped basketball court at Church of God of Prophecy in Nampa.',
  ogDescription: 'A Nampa church lot sealed with two coats over about 18,320 sq ft and restriped on its layout. The church basketball court was sealed and striped too.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Church of God of Prophecy in Nampa parks its congregation on one lot between the road and the church, with two planted islands in the middle. We sealed about 18,320 square feet of it with two coats, and the church had us do its basketball court as well.',
  city: 'Nampa',
  cityWiki: 'https://en.wikipedia.org/wiki/Nampa,_Idaho',
  place: 'Nampa, Canyon County',
  workShort: 'Sealcoating and striping, lot and court',
  measure: { value: '18,320', unit: 'sq ft', label: 'sealed with two coats', approx: true },
  sheet: [
    { label: 'Client', value: 'Church of God of Prophecy' },
    { label: 'Location', value: 'Nampa, Canyon County' },
    { label: 'Property', value: 'Church with a parking lot and basketball court' },
    { label: 'Work', value: 'Two coats of sealer and restriping on the lot and the court' },
  ],
  problem: {
    title: 'What did the Church of God of Prophecy lot need?',
    paragraphs: [
      'One drive comes in from the road. Stalls run around the edges of the lot and between two planted islands, and two accessible stalls face the walkway to the church. The basketball court was part of the same job.',
      'Both surfaces got two coats of sealer and then new paint. That order is fixed: sealer covers every line on the pavement, so striping has to wait until it has cured.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a church lot.',
    position: 'object-[50%_70%]',
  },
  work: {
    title: 'How we sealed and striped the lot and the court',
    scope: {
      columns: ['Service', 'Scope'],
      rows: [
        ['Parking lot sealcoating', 'About 18,320 square feet cleaned, prepped and sealed with two coats'],
        ['Parking lot striping', 'Restriped on the existing layout once the sealer had cured'],
        ['Basketball court sealcoating', 'Sealed with two coats'],
        ['Basketball court striping', 'Court lines painted after the sealer'],
      ],
    },
    outro: [
      'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'We wait at least 24 hours after sealing before we paint, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the church lot look like now?',
    paragraphs: [
      'The lot is black from the road to the walkway. White stall lines frame the edges and the two islands, and the accessible stalls by the door have their blue symbols and a striped aisle between them.',
      'The work carries our 2-year written workmanship warranty. For a church lot like this one we recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photo of the church lot in Nampa',
    text: 'The photo was taken from the air after the work, with the road at the top and the church roof at the bottom edge. The basketball court is outside the frame.',
    described: 1,
    items: [{ image: img.lot, caption: 'The finished lot: white stalls around two planted islands and the accessible stalls by the walkway.' }],
  },
  cover: img.lot,
  related: {
    title: 'Church lot sealcoating in Nampa',
    html: [
      'The two stages of this job have their own pages: <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Cure times, the sealer we use and the best months to seal are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
      'Nampa is our home base. Superior Striping is a family-owned, veteran-owned <a href="/">asphalt contractor in Nampa</a>, and there are more jobs like this one in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Church of God of Prophecy job',
    items: [
      {
        q: 'Was the basketball court part of the same job?',
        a: 'Yes. The church had us seal the court with two coats and paint its lines after the sealer, the same way we did the parking lot.',
      },
      {
        q: 'Does the 18,320 square feet include the court?',
        a: 'No. That figure is the parking lot only. The court was listed as its own piece of work, and its area is not part of that number.',
      },
      {
        q: 'Were the parking stalls laid out the same way?',
        a: 'Yes. Once the sealer had cured we painted the lot on its existing layout: white stall lines around the edges and the two planted islands, and the accessible stalls by the door with their blue symbols and striped aisle.',
      },
      {
        q: 'How often should a church lot like this be resealed?',
        a: 'We recommend sealing again every 3 to 4 years and filling new cracks as they show up in between.',
      },
    ],
  },
  aboutServices: ['/sealcoating/#service', '/line-striping/#service'],
};
