// Contenido de /recycled-asphalt-driveways/ (2026-12-14). Investigación: ../estrategia/keywords-recycled-asphalt.md y
// ../estrategia/raw/gravel/serp/top-pages-research.md. Hechos del trabajo: facturas de Invoice2go de los casos de Kuna
// (Zamzows) y Caldwell (shop pad); el de Nampa es grava 3/4" (alternativa). Sin precio propio: el cliente no ha dado
// rango (T3); el único importe es el precio público del material en un patio de Boise, con su fuente.
import type { SiteImage } from './images';
import heroImg from '../assets/img/recycled-asphalt-lot-kuna-hero.jpg';
import rolling from '../assets/img/cases/zamzows-recycled-asphalt-lot-kuna-3.jpg';
import pad from '../assets/img/cases/recycled-asphalt-shop-pad-caldwell-1.jpg';
import edge from '../assets/img/cases/zamzows-recycled-asphalt-lot-kuna-4.jpg';

const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const photos: Record<'hero' | 'rolling' | 'pad' | 'edge', SiteImage> = {
  hero: {
    src: heroImg,
    alt: 'Finished recycled asphalt parking lot in Kuna with rows of white concrete parking blocks',
    description: 'A recycled asphalt lot we built in Kuna, rolled flat with parking blocks pinned in place.',
    location: 'Kuna, Idaho',
  },
  rolling: {
    src: rolling,
    alt: 'Double drum roller compacting dark recycled asphalt over a graded yard in Kuna',
    description: 'Rolling the first strip of recycled asphalt on a store yard in Kuna.',
    location: 'Kuna, Idaho',
  },
  pad: {
    src: pad,
    alt: 'Recycled asphalt pad around a metal shop with two roll-up doors in Caldwell',
    description: 'A recycled asphalt pad around a shop in Caldwell, about 4 inches over a new base.',
    location: 'Caldwell, Idaho',
  },
  edge: {
    src: edge,
    alt: 'Compacted recycled asphalt beside an old paved alley in Kuna',
    description: 'Compacted recycled asphalt where it meets an old paved alley in Kuna.',
    location: 'Kuna, Idaho',
  },
};

export const meta = {
  title: 'Recycled Asphalt Driveways in Nampa & Boise | Superior Striping',
  description:
    'Recycled asphalt (millings) spread 3 to 4 inches deep and rolled with a double drum roller, for driveways, shop pads and lots in Nampa, Boise and Meridian.',
  h1: 'Recycled Asphalt Driveways in Nampa, Boise & Meridian',
  ogTitle: 'Recycled Asphalt Driveways | Superior Striping',
  ogDescription: 'Millings installed from the ground up: base, 3 to 4 inches of recycled asphalt and a double drum roller. Driveways, shop pads and lots in the Treasure Valley.',
  dateModified: '2026-12-14',
  schemaName: 'Recycled Asphalt Driveways in Nampa & Boise | Superior Striping',
  schemaDescription:
    'Recycled asphalt (millings) spread 3 to 4 inches deep and rolled with a double drum roller, for driveways, shop pads and lots in Nampa, Boise and Meridian.',
  serviceName: 'Recycled asphalt driveway installation',
  serviceDescription:
    'Recycled asphalt driveway and lot installation in the Treasure Valley: the area is cleared and leveled, base is added where needed, and recycled asphalt is spread 3 to 4 inches deep and compacted with a double drum roller.',
};

/** Casos propios del servicio (src/data/case-studies.ts) */
export const caseSlugs = ['zamzows-recycled-asphalt-lot-kuna', 'recycled-asphalt-shop-pad-caldwell', 'crushed-gravel-driveway-nampa'];

export const hero = {
  lead: 'We install recycled asphalt from the ground up: we level the area, add base where it needs it, spread 3 to 4 inches of millings and roll them hard with a double drum roller. The estimate is free and every job carries a 2-year written warranty.',
  aside:
    'Superior Striping installs recycled asphalt driveways, shop pads and parking areas across the Treasure Valley. Recycled asphalt, also called asphalt millings or RAP, is old pavement ground into small pieces. Spread thick and rolled, it packs into a dark, hard surface that costs less than paving and holds up better than loose gravel. We are a family-owned, veteran-owned contractor based in Nampa, licensed and insured.',
  facts: ['3 to 4 inches, rolled', 'Free estimates', '2-year written warranty'],
};

export const whatIs = {
  title: 'What is recycled asphalt?',
  paragraphs: [
    'Recycled asphalt is old asphalt pavement that has been milled or torn up, then crushed and screened into small pieces. You will also hear it called asphalt millings, crushed asphalt or RAP, short for reclaimed asphalt pavement. Each piece still carries some of the old asphalt binder.',
    'That binder is why it holds together where gravel stays loose. Spread thick and compacted, the pieces lock together, and summer heat and traffic soften the binder just enough to bind them tighter. The surface keeps getting harder for months after it goes down.',
  ],
  html: `If you want plain gravel instead, see ${a('/gravel-driveway-repair/', 'gravel driveway repair')} or a load of rock from our ${a('/rock-hauling/', 'rock hauling')} service. If you want a smooth, paved surface, that is ${a('/asphalt-paving/', 'asphalt paving')}.`,
};

export const uses = {
  title: 'Where does recycled asphalt make sense?',
  intro:
    'Anywhere you want a hard surface that cars and trucks can use, but paving costs more than the job is worth. The ones we see most in the valley:',
  items: [
    { text: 'Long gravel driveways that rut and turn to mud in the spring' },
    { text: 'Pads around shops, barns and garages, where trucks and trailers turn' },
    { text: 'Store yards and overflow parking on commercial properties' },
    { text: 'RV and equipment parking beside a house' },
    { text: 'Farm lanes and access roads on rural property' },
  ],
  after: 'It is a poor fit where you need a smooth, clean surface: a walkway, a play area, or a driveway you plan to stripe.',
};

export const process = {
  title: 'How we install a recycled asphalt driveway',
  intro: 'This is the order we work in. How much prep and base your ground needs is decided on site.',
  steps: [
    { title: 'Clear and level the area.', text: 'Debris comes out and the ground is leveled and shaped so water runs off the edges, not down the middle.' },
    { title: 'Add base where it needs it.', text: 'On soft dirt, or where heavy trucks will turn, we spread base material first and roll it. The base carries the weight.' },
    { title: 'Spread the millings 3 to 4 inches deep.', text: 'Our recent jobs went down at 3 to 4 inches on a store yard in Kuna and about 4 inches over new base at a shop in Caldwell.' },
    { title: 'Roll it with a double drum roller.', text: 'Left loose, millings behave like dark gravel. The roller is what locks them into one surface.' },
    { title: 'Finish the edges and extras.', text: 'Edges are cut clean against grass, concrete or old pavement, and parking blocks are set and pinned with rebar where the job calls for them.' },
  ],
  includedLabel: 'What the installation includes:',
  included: [
    'Clearing and leveling the area',
    'Base material where the ground needs it',
    'Recycled asphalt hauled in and spread 3 to 4 inches deep',
    'Compaction with a double drum roller',
  ],
  excludedLabel: 'Not included, or quoted as a different job:',
  excluded: ['Material dropped off and left in a pile. That is rock hauling.', 'A hot-mix asphalt driveway. That is asphalt paving.'],
};

export const compare = {
  title: 'Recycled asphalt, gravel or paving?',
  intro:
    'Recycled asphalt sits between the other two. It costs more than gravel and less than a paved driveway. It holds together better than gravel, throws less dust and turns less to mud, but it never gets as smooth or as clean as hot-mix asphalt.',
  columns: ['', 'Recycled asphalt', 'Crushed gravel', 'Asphalt paving'],
  rows: [
    ['Surface', 'Dark, firm, a little coarse', 'Light, stays loose on top', 'Smooth and sealed'],
    ['Dust and mud', 'Little once it has set', 'Dust in summer, mud in spring if the grade is wrong', 'None'],
    ['Upkeep', 'Fill low spots with more millings and roll', 'Regrade and top up rock', `Crack filling and ${a('/driveway-sealcoating/', 'sealcoating')} every 3 to 4 years`],
    ['Snow plowing', 'Fine once it has hardened. Keep the blade a little high at first', 'Plow pushes rock off the edges', 'Easiest to plow'],
    ['Up-front cost', 'Middle', 'Lowest', `Highest. A replaced driveway typically runs $10,000 to $15,000`],
  ],
  after: [`Paving figures are ballpark. Every job is quoted on site. Still deciding? Read ${a('/recycled-asphalt-vs-gravel-driveway/', 'recycled asphalt vs. gravel')} or the ${a('/asphalt-millings-driveway-pros-and-cons/', 'pros and cons of asphalt millings')}.`],
};

export const cost = {
  title: 'How much does a recycled asphalt driveway cost?',
  paragraphs: [
    'Installed recycled asphalt is quoted on site, and the estimate is free. The price comes from the square footage, the depth, whether the ground needs base first, how far the material travels and how easy the site is to reach. Small jobs have a $500 minimum charge. You get the quote in writing after the visit, before anything is scheduled.',
    `If you are comparing with buying the material yourself: Diamond Street Recycling in Boise lists premium crushed asphalt at $30.00 per cubic yard (price list, December 2026). That is the material alone, at the yard. Hauling, leveling, base and the roller are what turn it into a driveway. For published prices by driveway size, see ${a('/recycled-asphalt-driveway-cost/', 'recycled asphalt driveway cost in Idaho')}.`,
  ],
};

export const downsides = {
  cons: {
    id: 'disadvantages',
    title: 'What are the disadvantages of recycled asphalt?',
    paragraphs: [
      'It is not pavement. The surface stays coarser than hot-mix asphalt, and for the first weeks some small pieces stay loose on top until traffic and heat set them. It also wears out sooner than a paved driveway.',
      'Most of the problems people describe online come from millings dumped and spread thin, with no roller. Spread 3 to 4 inches deep over a sound base and compacted, it behaves much better.',
    ],
  },
  questions: {
    id: 'dirt-and-sealing',
    title: 'Can you put millings over dirt, and can you seal them?',
    paragraphs: [
      'Over dirt, yes, if the dirt is firm and drains. Over soft or wet ground, put base down first, as we did under the Caldwell shop pad, or the millings sink and rut with the soil.',
      `Sealing is possible but not right away. Fresh millings need time to settle and harden, and even then they take sealer less evenly than new asphalt. If a sealed, black surface is the goal, ask about ${a('/asphalt-paving/', 'paving')} instead.`,
    ],
  },
};

export const afterEstimate = {
  title: 'What happens after you ask for an estimate?',
  intro: 'We call back within one business day, come out to measure and look at the ground, give you a written quote and then schedule the job.',
  steps: [
    { text: 'You send the form or call (208) 249-2183. We call back within one business day, Monday to Friday, 8 am to 8 pm.' },
    { text: 'We walk the area, measure it and check how firm the ground is. The estimate is free.' },
    { text: 'You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the job on the schedule, bring the material and the roller and install it.' },
  ],
  warranty:
    'Recycled asphalt installation carries the same 2-year written workmanship warranty as the rest of our work. To make a claim, contact Scott Mitchell by phone, text or email with photos of the area.',
};

export const areas = {
  title: 'Where we install recycled asphalt',
  paragraphs: [
    'We install recycled asphalt across Ada and Canyon counties. Our recent jobs are a store yard in Kuna and a shop pad in Caldwell, and we are based in Nampa. Estimates are free in every city on the list.',
  ],
  list: [
    { html: `${a('/', 'Nampa')}, our home base` },
    { html: a('/boise-idaho/', 'Boise') },
    { html: a('/meridian-idaho/', 'Meridian') },
    { html: `${a('/caldwell-idaho/', 'Caldwell')}, shop pad` },
    { html: `${a('/kuna-idaho/', 'Kuna')}, store yard` },
    { html: a('/star-idaho/', 'Star') },
    { html: a('/eagle-idaho/', 'Eagle') },
  ],
};

export const faqTitle = 'Recycled asphalt questions';
export const faq = [
  {
    q: 'How thick should a recycled asphalt driveway be?',
    a: 'We install 3 to 4 inches, compacted. Thinner layers break up and rut. On soft ground or under heavy trucks, base material goes underneath.',
  },
  {
    q: 'Is recycled asphalt cheaper than gravel?',
    a: 'No, it usually costs more than gravel and less than paving. What you get for the difference is a surface that holds together, with less dust, mud and regrading.',
  },
  {
    q: 'How long until a recycled asphalt driveway hardens?',
    a: 'You can drive on it as soon as it is rolled. It keeps getting harder with traffic and summer heat, so it is at its best after its first warm season.',
  },
  {
    q: 'Do you sell recycled asphalt, or only install it?',
    a: 'We install it: prep, base, millings and the roller. If you only need gravel or rock delivered, that is our rock hauling service.',
  },
  {
    q: 'Do you do recycled asphalt for businesses?',
    a: 'Yes. In Kuna we covered about 9,106 square feet of a store yard at 3 to 4 inches and pinned about 20 concrete parking blocks along it.',
  },
  {
    q: 'Can a recycled asphalt driveway be fixed later?',
    a: 'Yes, and that is one of its advantages. Low spots and potholes are filled with more millings and rolled again.',
  },
];

export const closing = {
  title: 'Get a recycled asphalt estimate',
  html: `Send the form, call or text (208) 249-2183, or email ${a('mailto:estimates@superior-striping.com', 'estimates@superior-striping.com')}. Tell us roughly how big the area is and what drives on it. Scott Mitchell, the owner, calls back within one business day and sets a time to look at the ground. After the visit you get a written quote.`,
  updated: 'Updated December 2026.',
};
