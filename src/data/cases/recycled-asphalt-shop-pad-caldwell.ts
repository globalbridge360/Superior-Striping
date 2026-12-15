// Caso: pad de recycled asphalt alrededor de un shop, Caldwell. Fuente: Invoice2go, factura pagada (prep ~6,000 sq ft:
// limpiar, nivelar y compactar; material base; recycled asphalt ~4 in compactado con rodillo de doble tambor). 1 foto.
// Cliente particular: sin nombre. Sin importes, sin dirección y sin fecha de obra.
import type { CaseStudy } from '../case-studies';
import pad from '../../assets/img/cases/recycled-asphalt-shop-pad-caldwell-1.jpg';

const img = {
  pad: {
    src: pad,
    alt: 'Dark recycled asphalt pad around a gray metal shop with two roll-up doors on a rural property in Caldwell',
    description: 'Caldwell: the recycled asphalt pad around the shop after it was rolled.',
    location: 'Caldwell, Idaho',
  },
};

export const recycledAsphaltShopPadCaldwell: CaseStudy = {
  slug: 'recycled-asphalt-shop-pad-caldwell',
  title: 'Recycled Asphalt Shop Pad in Caldwell',
  metaTitle: 'Recycled Asphalt Shop Pad in Caldwell | Superior Striping',
  description:
    'About 6,000 sq ft around a shop in Caldwell: cleared, leveled, a base added, then recycled asphalt about 4 inches deep, rolled with a double drum roller.',
  ogDescription: 'A metal shop on open ground in Caldwell, with about 6,000 sq ft of base and recycled asphalt around it, rolled flat.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'A metal shop on a rural property in Caldwell needed solid ground around it. We prepped about 6,000 square feet around it, added base material, spread recycled asphalt about 4 inches deep and rolled each layer with a double drum roller.',
  city: 'Caldwell',
  cityWiki: 'https://en.wikipedia.org/wiki/Caldwell,_Idaho',
  place: 'Caldwell, Canyon County',
  workShort: 'Base prep and recycled asphalt pad',
  measure: { value: '6,000', unit: 'sq ft', label: 'prepped and covered with recycled asphalt', approx: true, extra: { value: '4 in', label: 'of recycled asphalt over a new base' } },
  sheet: [
    { label: 'Client', value: 'Private property owner' },
    { label: 'Location', value: 'Caldwell, Canyon County' },
    { label: 'Property', value: 'Rural shop' },
    { label: 'Work', value: 'Clear and level, base material, recycled asphalt about 4 in deep, double drum roller' },
  ],
  problem: {
    title: 'What did the shop need?',
    paragraphs: [
      'Solid ground in front of the doors. The area around the shop had debris on it and was not level, and bare dirt like that ruts under trucks and trailers as soon as it gets wet.',
      'The job was to clear and level about 6,000 square feet around the building, build a base and finish it with recycled asphalt, a hard surface that takes vehicles without being paved.',
    ],
  },
  work: {
    title: 'How we built the shop pad',
    intro: 'The base first, then the recycled asphalt, and the roller after each layer.',
    scope: {
      columns: ['Step', 'Scope'],
      rows: [
        ['Site prep', 'About 6,000 square feet around the shop cleared of debris, leveled and packed with a double drum roller'],
        ['Base material', 'Base material spread over the prepped area'],
        ['Recycled asphalt', 'Spread about 4 inches deep over the base and packed with a double drum roller'],
      ],
    },
    outro: [
      'The base does the structural work. Recycled asphalt on top of it gives a surface that drains, does not throw much dust and keeps getting harder with traffic.',
    ],
  },
  result: {
    title: 'What does the shop pad look like now?',
    paragraphs: [
      'The shop sits on a dark, flat pad that reaches out past both roll-up doors and down the side of the building. There is room to turn a truck and park a trailer, and the edge of the pad is cut clean against the field.',
    ],
  },
  photos: {
    title: 'Photo of the shop pad in Caldwell',
    text: 'The photo was taken after the job, from the front corner of the pad looking at the two roll-up doors.',
    described: 1,
    items: [{ image: img.pad, caption: 'The rolled recycled asphalt pad in front of the shop doors.' }],
  },
  cover: img.pad,
  related: {
    title: 'Recycled asphalt in Caldwell',
    html: [
      'Depth, base and how recycled asphalt compares with gravel are on our <a href="/recycled-asphalt-driveways/">recycled asphalt driveways</a> page. For a gravel surface, see <a href="/gravel-driveway-repair/">gravel driveway repair</a> and <a href="/rock-hauling/">rock hauling</a>.',
      'We also <a href="/case-studies/asphalt-driveway-paving-caldwell/">paved a driveway in Caldwell</a>. Everything we do in the city is on our <a href="/caldwell-idaho/">Caldwell asphalt contractor</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Caldwell shop pad',
    items: [
      {
        q: 'How big is the pad?',
        a: 'About 6,000 square feet around the shop, with recycled asphalt about 4 inches deep over a new base.',
      },
      {
        q: 'Why put base under the recycled asphalt?',
        a: 'The base carries the weight. On bare dirt, trucks and trailers push the surface down and leave ruts. Base material, rolled, gives the recycled asphalt something firm to sit on.',
      },
      {
        q: 'How was it compacted?',
        a: 'With a double drum roller: first the cleared and leveled ground, then the recycled asphalt on top.',
      },
    ],
  },
  aboutServices: ['/recycled-asphalt-driveways/#service'],
};
