// Caso: Meridian Library, Meridian. Fuente: paquete de casos (factura pagada, 2 fotos de dron).
// Sin importes, sin dirección y sin fecha de obra. La factura no dice cuántas capas de sellador: no se dice "two coats".
import type { CaseStudy } from '../case-studies';
import frontLot from '../../assets/img/cases/meridian-library-parking-lot-maintenance-1.jpg';
import sideLot from '../../assets/img/cases/meridian-library-parking-lot-maintenance-2.jpg';
import illustration from '../../assets/img/cases/meridian-library-parking-lot-maintenance-illustration.webp';

const img = {
  frontLot: {
    src: frontLot,
    alt: 'Aerial view of the Meridian Library parking lot with white stalls, a yellow crosshatched walkway and blue accessible symbols',
    description: 'Meridian Library, Meridian: the lot between the library and the street after sealcoating and restriping.',
    location: 'Meridian, Idaho',
  },
  sideLot: {
    src: sideLot,
    alt: 'Aerial view of a smaller lot at Meridian Library with a center walkway, white stall rows, accessible stalls and yellow arrows',
    description: 'Meridian Library, Meridian: a smaller lot on the property with a walkway down the middle.',
    location: 'Meridian, Idaho',
  },
  illustration: {
    src: illustration,
    alt: 'Illustration of a library parking lot with gray, cracked asphalt and faded stall lines',
    description: 'Illustration of worn asphalt and faded lines on a library parking lot.',
    location: 'Meridian, Idaho',
  },
};

export const meridianLibraryParkingLotMaintenance: CaseStudy = {
  slug: 'meridian-library-parking-lot-maintenance',
  title: 'Parking Lot Maintenance at Meridian Library',
  metaTitle: 'Meridian Library Parking Lot Maintenance | Superior Striping',
  description:
    'Tar in about 1,000 ft of cracks, sealcoating on about 58,603 sq ft of asphalt and the lot striped again on its layout at Meridian Library in Meridian, Idaho.',
  ogDescription: 'Meridian Library: about 1,000 ft of cracks filled with tar, about 58,603 sq ft of asphalt sealcoated and the stalls and walkways striped again.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Meridian Library has a lot between the building and the street, split down the middle by a marked walkway to the entrance. We filled the cracks, sealcoated about 58,603 square feet of asphalt and striped it again.',
  city: 'Meridian',
  cityWiki: 'https://en.wikipedia.org/wiki/Meridian,_Idaho',
  place: 'Meridian, Ada County',
  workShort: 'Crack filling, sealcoating and striping',
  measure: { value: '58,603', unit: 'sq ft', label: 'of asphalt sealcoated', approx: true, extra: { value: '1,000 ft', label: 'of cracks filled with tar' } },
  sheet: [
    { label: 'Client', value: 'Meridian Library' },
    { label: 'Location', value: 'Meridian, Ada County' },
    { label: 'Property', value: 'Public library' },
    { label: 'Work', value: 'Tar crack fill, sealcoating, restriping' },
  ],
  problem: {
    title: 'What did the Meridian Library lot need?',
    paragraphs: [
      'The job covered the parking around the library: the stall rows, the accessible stalls next to the walkways and the drive lanes between them. Cracks were cleaned and filled with tar, the asphalt was cleaned, prepped and sealed, and then the lot was striped.',
      'The order matters. A crack left open ends up under the sealer, and the sealer covers every line on the lot, so the paint always goes on last.',
    ],
    image: img.illustration,
    note: 'What worn sealer and faded lines look like on a library lot.',
    position: 'object-[40%_75%]',
  },
  work: {
    title: 'How we did the library parking lot maintenance',
    steps: [
      { title: 'Crack filling', text: 'We cleaned about 1,000 feet of cracks and filled them with tar.' },
      { title: 'Sealcoating', text: 'About 58,603 square feet of asphalt was cleaned, prepped and sealcoated.' },
      {
        title: 'Restriping',
        text: 'Once the sealer had cured, we striped the lot on its layout: the stall rows, the crosshatched walkway and aisles, the accessible stalls and the arrows on the drive lanes.',
      },
    ],
    outro: [
      'The sealer we use is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt.',
      'Striping waits at least 24 hours after sealing, longer in cool or shaded spots. The paint is Sherwin-Williams.',
    ],
  },
  result: {
    title: 'What does the library lot look like now?',
    paragraphs: [
      'In the lot by the street, white stalls line both sides of the yellow crosshatched walkway, and the accessible stalls have blue symbols with white crosshatched aisles beside them. The smaller lot has two rows of stalls on either side of a center walkway, with yellow arrows on the drive lanes. The cracks were filled before the sealer went down, so they are sealed under the new surface.',
      'The work carries our 2-year written workmanship warranty. We recommend sealing a lot like this again every 3 to 4 years and filling new cracks as they show up in between.',
    ],
  },
  photos: {
    title: 'Photos of the Meridian Library lots',
    text: 'Both photos were taken from the air after the work: one over the lot between the library and the street, the other over a smaller lot on the property with a walkway down its middle.',
    described: 2,
    items: [
      { image: img.frontLot, caption: 'The lot by the street, with the yellow crosshatched walkway and the accessible stalls near the entrance.' },
      { image: img.sideLot, caption: 'The smaller lot: stall rows on both sides of a center walkway and yellow arrows on the drive lanes.' },
    ],
  },
  cover: img.frontLot,
  related: {
    title: 'Parking lot maintenance in Meridian',
    html: [
      'Each stage of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. Done together in one plan, they are what we call <a href="/parking-lot-maintenance/">parking lot maintenance</a>.',
      'Everything we do in the city is on our <a href="/meridian-idaho/">asphalt contractor in Meridian</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the library job',
    items: [
      { q: 'Is there more than one lot at the library?', a: 'Yes. Besides the lot between the library and the street, there is a smaller lot on the same property with stall rows on both sides of a center walkway. The photos show both after the work.' },
      { q: 'What went into the cracks?', a: 'Tar. We cleaned about 1,000 feet of cracks and filled them before the asphalt was sealcoated.' },
      { q: 'Which markings were painted again?', a: 'The stall rows, the crosshatched walkway and aisles, the accessible stalls and the arrows on the drive lanes, all on the lot\'s existing layout.' },
      { q: 'How often should a library lot be resealed?', a: 'We recommend every 3 to 4 years, with new cracks filled as they show up in between.' },
    ],
  },
  aboutServices: ['/crack-filling/#service', '/sealcoating/#service', '/line-striping/#service'],
};
