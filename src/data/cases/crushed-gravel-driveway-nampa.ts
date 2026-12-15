// Caso: driveway de grava triturada (3/4" chip), Nampa. Fuente: Invoice2go, estimate aprobado convertido en factura
// (~8,431 sq ft a ~2 in, extendido con skid steer y rastrillos, rodillo de doble tambor). Fotos de la carpeta del
// estimate, todas del resultado. Cliente particular: sin nombre. Sin importes, sin dirección y sin fecha de obra.
import type { CaseStudy } from '../case-studies';
import wide from '../../assets/img/cases/crushed-gravel-driveway-nampa-1.jpg';
import shop from '../../assets/img/cases/crushed-gravel-driveway-nampa-2.jpg';
import house from '../../assets/img/cases/crushed-gravel-driveway-nampa-3.jpg';

const img = {
  wide: {
    src: wide,
    alt: 'Fresh crushed gravel driveway in Nampa running back to a red shed, with a white rail fence and a planted island',
    description: 'Nampa: the 3/4-inch chip driveway after it was spread and rolled.',
    location: 'Nampa, Idaho',
  },
  shop: {
    src: shop,
    alt: 'Crushed gravel yard around a dark carport and a red shed behind a house in Nampa',
    description: 'Nampa: the gravel around the shop and carport in back.',
    location: 'Nampa, Idaho',
  },
  house: {
    src: house,
    alt: 'Crushed gravel driveway beside a gray two-story house and a green barn in Nampa',
    description: 'Nampa: the gravel driveway along the side of the house.',
    location: 'Nampa, Idaho',
  },
};

export const crushedGravelDrivewayNampa: CaseStudy = {
  slug: 'crushed-gravel-driveway-nampa',
  title: 'Crushed Gravel Driveway in Nampa',
  metaTitle: 'Crushed Gravel Driveway in Nampa | Superior Striping',
  description:
    'About 8,431 sq ft of 3/4-inch chip, about 2 inches deep, spread with a skid steer and rakes and rolled with a double drum roller on a driveway in Nampa.',
  ogDescription: 'A long driveway and the yard around a shop in Nampa, covered with 3/4-inch chip and rolled flat with a double drum roller.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'A property in Nampa has a long driveway that opens into a big yard around a shop and a carport. We spread 3/4-inch chip over about 8,431 square feet of it, about 2 inches deep, and rolled it with a double drum roller.',
  city: 'Nampa',
  cityWiki: 'https://en.wikipedia.org/wiki/Nampa,_Idaho',
  place: 'Nampa, Canyon County',
  workShort: 'Crushed gravel driveway',
  measure: { value: '8,431', unit: 'sq ft', label: 'of 3/4-inch chip, about 2 inches deep', approx: true },
  sheet: [
    { label: 'Client', value: 'Private property owner' },
    { label: 'Location', value: 'Nampa, Canyon County' },
    { label: 'Property', value: 'Home with a shop' },
    { label: 'Work', value: '3/4-inch chip about 2 in deep, skid steer and rakes, double drum roller' },
  ],
  problem: {
    title: 'What did the driveway need?',
    paragraphs: [
      'A fresh layer of gravel over a lot of ground. The driveway runs from the road past the house and opens into a wide yard around a shop, a carport and a red shed, with a planted island in the middle.',
      'On an area that size the gravel has to go down at an even depth, or the thin spots wear through first and the thick spots stay loose underfoot.',
    ],
  },
  work: {
    title: 'How we spread and rolled the gravel',
    steps: [
      {
        title: 'Spread the chip',
        text: 'We spread 3/4-inch chip over the driveway and the yard around the shop, about 8,431 square feet, with a skid steer.',
      },
      {
        title: 'Rake it even',
        text: 'Rakes took care of the edges along the fence, the planted island and the buildings, and brought the layer to about 2 inches across the whole area.',
      },
      {
        title: 'Roll it',
        text: 'A double drum roller went over all of it. Rolled chip sits tighter, ruts less and is easier to walk and drive on than gravel dumped and left loose.',
      },
    ],
  },
  result: {
    title: 'What does the driveway look like now?',
    paragraphs: [
      'The driveway and the yard are one light, even surface, from the side of the house back to the shed and the carport. The edges follow the fence and the planted island, and the roller left the chip flat enough to show the tire tracks of the first car through.',
    ],
  },
  photos: {
    title: 'Photos of the gravel driveway in Nampa',
    text: 'All three photos were taken after the job: the long view back to the red shed, the yard around the carport and the driveway beside the house.',
    described: 3,
    items: [
      { image: img.wide, caption: 'The driveway running back to the red shed, with the planted island on the right.' },
      { image: img.shop, caption: 'The gravel around the carport and the shed in back.' },
      { image: img.house, caption: 'The driveway along the side of the house.' },
    ],
  },
  cover: img.wide,
  related: {
    title: 'Gravel driveways in Nampa',
    html: [
      'Grading, gravel types and repairs are on our <a href="/gravel-driveway-repair/">gravel driveway repair</a> page, and bulk deliveries on our <a href="/rock-hauling/">rock hauling</a> page. If you want a harder, darker surface than gravel, see <a href="/recycled-asphalt-driveways/">recycled asphalt driveways</a>.',
      'Everything we do in town is on our <a href="/">Nampa asphalt contractor</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Nampa gravel driveway',
    items: [
      {
        q: 'What gravel went on the driveway?',
        a: '3/4-inch chip, a crushed gravel, about 2 inches deep over about 8,431 square feet.',
      },
      {
        q: 'Was the gravel compacted?',
        a: 'Yes. It was spread with a skid steer, raked even and rolled with a double drum roller.',
      },
      {
        q: 'Did the job cover more than the driveway?',
        a: 'Yes. The same layer went over the yard around the shop, the carport and the shed in back.',
      },
    ],
  },
  aboutServices: ['/gravel-driveway-repair/#service', '/rock-hauling/#service'],
};
