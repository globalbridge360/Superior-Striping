// Caso: Zamzows, Kuna. Fuente: Invoice2go, factura pagada (recycled asphalt ~9,106 sq ft a 3–4 in, rodillo de doble
// tambor; ~20 topes de concreto anclados con varilla). Fotos del trabajo de la carpeta "commercial gravel - kuna".
// Sin importes, sin dirección y sin fecha de obra. La factura no dice quién preparó la base: no se afirma.
import type { CaseStudy } from '../case-studies';
import finished from '../../assets/img/cases/zamzows-recycled-asphalt-lot-kuna-1.jpg';
import base from '../../assets/img/cases/zamzows-recycled-asphalt-lot-kuna-2.jpg';
import rolling from '../../assets/img/cases/zamzows-recycled-asphalt-lot-kuna-3.jpg';
import edge from '../../assets/img/cases/zamzows-recycled-asphalt-lot-kuna-4.jpg';

const img = {
  finished: {
    src: finished,
    alt: 'Finished recycled asphalt lot at Zamzows in Kuna with white concrete parking blocks along both sides',
    description: 'Zamzows, Kuna: the lot after the recycled asphalt was rolled and the parking blocks were pinned down.',
    location: 'Kuna, Idaho',
  },
  base: {
    src: base,
    alt: 'Bare graded yard behind the Zamzows store in Kuna before the recycled asphalt went down',
    description: 'Zamzows, Kuna: the yard before the recycled asphalt, with skid steer tracks across the graded surface.',
    location: 'Kuna, Idaho',
  },
  rolling: {
    src: rolling,
    alt: 'Double drum roller compacting a strip of dark recycled asphalt next to the light graded yard at Zamzows in Kuna',
    description: 'Zamzows, Kuna: the roller compacting the first strip of recycled asphalt along the edge of the yard.',
    location: 'Kuna, Idaho',
  },
  edge: {
    src: edge,
    alt: 'Compacted recycled asphalt strip beside an old paved alley at Zamzows in Kuna',
    description: 'Zamzows, Kuna: the compacted recycled asphalt where it meets the old paved alley.',
    location: 'Kuna, Idaho',
  },
};

export const zamzowsRecycledAsphaltLotKuna: CaseStudy = {
  slug: 'zamzows-recycled-asphalt-lot-kuna',
  title: 'Recycled Asphalt Parking Lot at Zamzows in Kuna',
  metaTitle: 'Zamzows Recycled Asphalt Lot, Kuna | Superior Striping',
  description:
    'About 9,106 sq ft of recycled asphalt, 3 to 4 inches deep and rolled with a double drum roller, plus 20 pinned concrete parking blocks at Zamzows in Kuna.',
  ogDescription: 'A bare store yard in Kuna turned into a parking lot: about 9,106 sq ft of recycled asphalt, rolled tight, with concrete parking blocks pinned with rebar.',
  lastmod: '2026-12-14',
  published: '2026-12-14',
  summary:
    'Zamzows in Kuna had a bare yard next to the store. We covered about 9,106 square feet of it with recycled asphalt, 3 to 4 inches deep, compacted it with a double drum roller and set about 20 concrete parking blocks pinned down with rebar.',
  city: 'Kuna',
  cityWiki: 'https://en.wikipedia.org/wiki/Kuna,_Idaho',
  place: 'Kuna, Ada County',
  workShort: 'Recycled asphalt lot and parking blocks',
  measure: { value: '9,106', unit: 'sq ft', label: 'of recycled asphalt, 3 to 4 inches deep', approx: true, extra: { value: '20', label: 'concrete parking blocks pinned with rebar' } },
  sheet: [
    { label: 'Client', value: 'Zamzows' },
    { label: 'Location', value: 'Kuna, Ada County' },
    { label: 'Property', value: 'Retail store yard' },
    { label: 'Work', value: 'Recycled asphalt 3 to 4 in deep, double drum roller, concrete parking blocks' },
  ],
  problem: {
    title: 'What did the Zamzows yard need?',
    paragraphs: [
      'A parking surface that holds up without the cost of a paved lot. Before the job the yard was bare, graded dirt and gravel, with skid steer tracks across it. Dirt like that turns to mud in the spring and dust in the summer, and cars park wherever they fit.',
      'Recycled asphalt fixes both. It is old asphalt ground into small pieces, and when it is spread thick and rolled it packs into a hard, dark surface that sheds water. Parking blocks then give the cars a place to stop.',
    ],
  },
  work: {
    title: 'How we built the recycled asphalt lot',
    steps: [
      {
        title: 'Spread the recycled asphalt',
        text: 'We spread recycled asphalt over about 9,106 square feet of the yard, 3 to 4 inches deep, working out from the edge by the alley.',
      },
      {
        title: 'Compact it with a double drum roller',
        text: 'A double drum roller went over the whole area. Rolling is what turns loose millings into a firm surface: the pieces lock together and the old asphalt binder helps them stick.',
      },
      {
        title: 'Set and pin the parking blocks',
        text: 'We picked up and delivered about 20 concrete parking blocks, set them in rows along both sides of the lot and pinned each one down with rebar so it stays put when a tire hits it.',
      },
    ],
  },
  result: {
    title: 'What does the Zamzows lot look like now?',
    paragraphs: [
      'The yard is one dark, even surface from the alley to the far edge. Two rows of white concrete blocks mark where the cars park, with a lane down the middle.',
      'Recycled asphalt keeps settling and getting harder with traffic and summer heat. If low spots show up later, they are filled with more millings and rolled again.',
    ],
  },
  photos: {
    title: 'Photos of the Zamzows lot in Kuna',
    text: 'The first photo shows the finished lot with the parking blocks in place. The other three were taken during the job: the bare yard, the roller on the first strip of recycled asphalt and the compacted edge next to the alley.',
    described: 4,
    items: [
      { image: img.finished, caption: 'The finished lot: recycled asphalt rolled flat, with rows of parking blocks on both sides.' },
      { image: img.base, caption: 'Before: the bare, graded yard with skid steer tracks across it.' },
      { image: img.rolling, caption: 'During: the double drum roller on the first strip of recycled asphalt.' },
      { image: img.edge, caption: 'The compacted recycled asphalt where it meets the old paved alley.' },
    ],
  },
  cover: img.finished,
  related: {
    title: 'Recycled asphalt in Kuna',
    html: [
      'How recycled asphalt works, how deep it goes and how it compares with gravel is on our <a href="/recycled-asphalt-driveways/">recycled asphalt driveways</a> page. The blocks are covered on our <a href="/bollards-parking-blocks-signage/">parking blocks and signage</a> page.',
      'For a gravel surface instead, see <a href="/gravel-driveway-repair/">gravel driveway repair</a> and <a href="/rock-hauling/">rock hauling</a>. Everything we do in town is on our <a href="/kuna-idaho/">asphalt contractor in Kuna</a> page, and there are more jobs in our <a href="/case-studies/">case studies</a>.',
    ],
  },
  faq: {
    title: 'Questions about the Zamzows job',
    items: [
      {
        q: 'How much recycled asphalt went down?',
        a: 'Enough to cover about 9,106 square feet at 3 to 4 inches deep, compacted with a double drum roller.',
      },
      {
        q: 'Why use recycled asphalt instead of paving the lot?',
        a: 'It gives a store yard a hard, dark surface that sheds water, at a lower cost than a paved lot. It packs tighter than gravel because the pieces still carry some of the old asphalt binder.',
      },
      {
        q: 'How were the parking blocks installed?',
        a: 'We picked up and delivered about 20 concrete parking blocks, set them in rows on both sides of the lot and pinned each one down with rebar.',
      },
      {
        q: 'Does a recycled asphalt lot need upkeep?',
        a: 'Little. It keeps hardening with traffic and heat. If low spots or potholes show up, they are filled with more millings and rolled again.',
      },
    ],
  },
  aboutServices: ['/recycled-asphalt-driveways/#service', '/bollards-parking-blocks-signage/#service'],
};
