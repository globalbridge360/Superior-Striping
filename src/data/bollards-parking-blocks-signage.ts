// Contenido de /bollards-parking-blocks-signage/. Texto literal de contenido/02-servicios/bollards-parking-blocks-signage.md
// (actualizado el 2026-12-09). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.
// Bloques [[PENDIENTE]] del archivo que NO se publican: si el presupuesto incluye suministro de piezas, hormigón y
// permisos (sección incluye) y el trabajo real de bollards o blocks con ciudad, cantidad y fotos (sección trabajos).
// El enlace a /ada-fire-lane-striping/ (fase 2) no se añade hasta que exista esa página.

const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Bollard, Parking Block & Sign Installation | Superior Striping',
  description: 'Bollards, parking blocks and signs for cars that ignore the paint, across the Treasure Valley. 2-year written warranty. Get a free estimate today.',
  h1: 'Bollard, Parking Block & Sign Installation',
  ogTitle: 'Bollard, Parking Block & Sign Installation | Superior Striping',
  ogDescription: 'Steel bollards, parking blocks and parking lot signs installed across the Treasure Valley by a family-owned, veteran-owned crew. 2-year written warranty.',
  dateModified: '2026-12-09',
  schemaName: 'Bollard, Parking Block & Sign Installation | Superior Striping',
  schemaDescription: 'Bollards, parking blocks and signs for cars that ignore the paint, across the Treasure Valley. 2-year written warranty. Get a free estimate today.',
  serviceName: 'Bollard, parking block and sign installation',
  serviceDescription: 'Installation and replacement of bollards, parking blocks and parking lot signs for commercial properties.',
};

/** Slugs de src/data/case-studies.ts que acompañan a la página hasta que llegue un caso de bollards propio */
export const caseSlugs = ['les-schwab-asphalt-maintenance-nampa', 'chapala-restaurant-parking-lot-maintenance-nampa'];

export const hero = {
  lead: 'We set bollards, parking blocks and signs where drivers keep ignoring the paint. We call back within one business day and the estimate is free. Every job carries a 2-year written warranty.',
  aside:
    'Paint tells drivers where to go. Bollards, parking blocks and signs stop the car that does not follow the paint. Superior Striping handles bollard installation, parking blocks and parking lot signs for businesses and property managers across the Treasure Valley, from Nampa and Meridian to Boise. We walk the site for free, and you get a written quote before any work is scheduled.',
  facts: [
    'Family-owned and veteran-owned, licensed and insured',
    'More than nine years working on Treasure Valley parking lots',
    'Free estimates, quoted on site',
    'The same crew that seals and stripes the lot',
  ],
};

export const whatTheyDo = {
  title: 'What do bollards, parking blocks and signs do for a parking lot?',
  paragraphs: [
    'Bollards are posts that keep vehicles away from a building, a storefront, a pump or a piece of equipment. Parking blocks, also called wheel stops, mark the front of a stall and stop a car before it rolls onto the sidewalk. Signs tell drivers the rules that paint cannot. Together they back up the striped layout with something a bumper can hit.',
    'A lot can be freshly sealed and striped and still have a gas meter one bad parking job away from a bumper. These three fixtures close that gap. They usually go in as part of a striping or sealcoating project, and we also install them on their own when something gets hit.',
  ],
};

export const bollards = {
  title: 'How does bollard installation work?',
  intro:
    'Bollard installation is done one of two ways. A surface-mounted bollard has a base plate anchored to existing concrete or asphalt. An embedded bollard is set into a cored or dug hole and fixed in concrete. Surface mounting is faster. Embedding takes more work and stands up to a harder hit.',
  before: [
    'That is how the trade does it in general. The right method for your site depends on what the bollard protects, what the surface is and what is under it. We look at all three at the estimate and tell you what we recommend before you approve anything.',
    'Where bollards usually go:',
  ],
  items: [
    { text: 'In front of storefront glass and entry doors that face head-in parking' },
    { text: 'Around gas meters, electrical gear, tanks and other equipment a vehicle could reach' },
    { text: 'Along a building wall next to a drive lane or a loading area' },
    { text: 'At the corners of a drive-through lane' },
    { text: 'Beside outdoor seating and walkways' },
  ],
  after:
    'The bollards we install on commercial sites are steel safety bollards, most often yellow so drivers see them. On past jobs we have set a row along a metal building wall and placed them around a fuel tank and its containment.',
};

export const blocks = {
  title: 'Parking blocks: concrete or rubber?',
  intro:
    'Parking blocks come in two main materials. Concrete blocks are heavy and stay put under their own weight once they are pinned down. Rubber blocks, usually made from recycled rubber, are lighter, flex when they are hit and often come with molded reflective stripes. Both are pinned through the block into the pavement.',
  columns: ['', 'Concrete parking blocks', 'Rubber parking blocks'],
  rows: [
    ['Weight', 'Heavy', 'Light, one person can carry one'],
    ['When hit', 'Can chip or crack', 'Flexes'],
    ['Visibility', 'Gray unless painted', 'Often molded with yellow or white stripes'],
    ['Common use', 'Commercial lots, long rows of stalls', 'Garages, smaller lots, stalls near walkways'],
  ],
  after: [
    'This comparison is general to the product, and we will tell you which one we would put on your lot once we see it. Placement matters as much as material. A block set too far forward lets the bumper hang over the sidewalk, and one set too far back shortens the stall. On a striped lot we line the blocks up with the stall lines so every space parks the same.',
  ],
};

export const signs = {
  title: 'Parking lot signs',
  paragraphs: [
    'Signs do the jobs paint on the ground cannot, because drivers see them from a distance and when the pavement is covered in snow or leaves. Most lots need stop signs at the exits, directional and one-way signs, reserved and tenant parking signs, and no parking signs.',
    'A sign is only as good as its post. We set posts in the ground or mount them to a base, at a height and position where a driver can read the sign with a vehicle parked in front of it.',
    'We also install ADA and fire lane signs on posts, and we offer them together with the striping. Those signs have their own rules for wording, size and placement, so tell us at the estimate what your lot has and what it needs.',
  ],
};

export const when = {
  title: 'When should bollards, parking blocks and signs go in?',
  intro:
    'Usually last. The normal order on a lot is patching, crack filling, sealcoating, striping and then the fixtures, so parking blocks sit on a finished surface and line up with the new stalls. Bollards and signs that do not depend on the stall layout can go in at any point.',
  before: ['It makes sense to add them when:'],
  items: [
    { text: 'A new lot is being finished and striped' },
    { text: 'A vehicle has already hit the building, a meter or a sign' },
    { text: 'Blocks are cracked, loose or missing and cars are overhanging the walk' },
    { text: 'A tenant changes and the reserved or directional signs no longer match' },
    { text: 'You are sealing the lot, since blocks often come up for the sealer and go back down afterward' },
  ],
  after: `If the lot is due for surface work, do that first. Our pages on ${a('/sealcoating/', 'asphalt sealcoating')} and ${a('/line-striping/', 'parking lot striping')} cover those steps, and ${a('/parking-lot-maintenance/', 'parking lot maintenance')} shows how the whole sequence fits on one schedule.`,
};

export const howItWorks = {
  title: 'How it works, from first call to installed fixtures',
  steps: [
    { text: 'You send the form, or call or text (208) 249-2183. We call back within one business day, Monday to Friday 8 am to 8 pm.' },
    { text: 'We set a time to walk the site and see what needs protecting. The estimate is free.' },
    { text: 'You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the job on the schedule and install the fixtures, at night or on a weekend if the job needs it. The timing comes with the estimate.' },
  ],
  warranty:
    'Every bollard, block and sign we install carries a 2-year written workmanship warranty. To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

export const includes = {
  title: 'What a bollard, block or sign job includes',
  items: [
    { text: 'Installing the bollards, parking blocks or signs listed on the quote' },
    { text: 'Parking blocks lined up with the stall lines' },
    { text: 'A 2-year written workmanship warranty' },
  ],
  after: [
    'Surface work the lot needs first, such as patching, sealcoating or striping, is not included and is quoted as separate work.',
  ],
};

// Dos bloques que se leen juntos: el precio y quién lo necesita
export const priceAndAudience = {
  cost: {
    id: 'cost',
    title: 'What does bollard installation cost?',
    paragraphs: [
      'Bollard installation is priced by the job. The quote depends on how many bollards there are, whether they are surface-mounted or set in concrete, what the surface is and how easy the spot is to reach. Parking blocks and signs are counted per piece. Estimates are free, and the quote comes in writing after we see the site, before any work is scheduled.',
      'Small jobs have a $500 minimum charge. One block or one sign costs more per piece on its own than when we are already on site for striping or sealing, so make a list of everything that is broken before you call.',
      'We accept most payment methods. Ask about financing when you request your estimate.',
    ],
  },
  audience: {
    id: 'audiences',
    title: 'Who needs bollards and parking blocks?',
    paragraphs: [
      'Any property where cars park facing something that should not be hit. That means storefronts with head-in parking, restaurants with drive-through lanes or outdoor seating, industrial sites with tanks and equipment near a drive lane, and offices, churches and HOAs with walkways along the front of the stalls.',
      'For a retail or restaurant owner, the worry is usually the front glass and the people behind it. For an industrial operator, it is equipment that costs a lot to replace and is dangerous to hit. For a property manager, it is the steady list of small repairs: a block broken in half, a sign leaning after someone backed into it.',
    ],
  },
};

export const areas = {
  title: 'Do you install bollards in Meridian, Boise and the rest of the Treasure Valley?',
  paragraphs: [
    'Yes. We install bollards, parking blocks and parking lot signs in Meridian, Boise, Nampa, Caldwell, Eagle, Kuna and Star. We are based in Nampa, in Canyon County, and Meridian is the next city east on the way to Boise, so most commercial lots in the Treasure Valley are a short drive for our crew.',
  ],
  cities: [
    {
      id: 'meridian',
      title: 'Bollards and parking blocks in Meridian',
      html: `Meridian sits in Ada County between Nampa and Boise. We install bollards, wheel stops and parking lot signs there for commercial properties. See everything we do in the city on our ${a('/meridian-idaho/', 'asphalt contractor in Meridian')} page.`,
    },
    {
      id: 'boise',
      title: 'Boise',
      html: `Boise is the largest commercial market in the valley. Bollard installation and parking block replacement are part of what we do for lots there: ${a('/boise-idaho/', 'asphalt contractor in Boise')}.`,
    },
    {
      id: 'nampa',
      title: 'Nampa',
      html: `Our home base. The crew that installs your bollards is the same one you will find on ${a('/', "Superior Striping's Nampa page")}.`,
    },
    {
      id: 'rest',
      title: 'Caldwell, Eagle, Kuna and Star',
      html: `We cover the rest of Canyon and Ada counties too: ${a('/caldwell-idaho/', 'asphalt contractor in Caldwell')}, ${a('/eagle-idaho/', 'asphalt contractor in Eagle')}, ${a('/kuna-idaho/', 'asphalt contractor in Kuna')} and ${a('/star-idaho/', 'asphalt contractor in Star')}. For large jobs we travel outside the valley, including McCall.`,
    },
  ],
};

export const work = {
  title: 'Recent bollard and parking block work',
  html: `Photos of our installations are in the ${a('/gallery/', 'project gallery')}: a row of yellow steel safety bollards along a commercial building wall, surface-mounted bollards around a fuel tank and containment bin, and a lot with red bollards, concrete parking blocks and new yellow striping.`,
};

export const faqTitle = 'Bollard, parking block and sign FAQ';
export const faq = [
  {
    q: 'Can bollards be installed on existing asphalt or concrete?',
    a: 'Yes. We either surface-mount the bollard to existing pavement with anchors or set it in a cored hole filled with concrete, and we check which one fits at the estimate.',
  },
  {
    q: 'How long does bollard installation take?',
    a: 'It depends on how many bollards there are and how they are mounted, since bollards set in concrete need time to cure. We give you the timing with the estimate.',
  },
  {
    q: 'Why do concrete parking blocks crack?',
    a: 'Mostly from being hit, and from water that gets into small cracks and freezes. A block that has broken in half or come loose from its pins should be replaced.',
  },
  {
    q: 'Can you install parking blocks and parking lot signs at the same time as striping?',
    a: 'Yes. Parking blocks line up with the stall lines, so doing both in one visit saves a trip and keeps every stall even.',
  },
  { q: 'Do you replace a single damaged parking block or parking lot sign?', a: 'Yes. Small jobs have a $500 minimum charge, so it pays to list everything that needs fixing before we come out.' },
  {
    q: 'Are bollards, parking blocks and signs covered by your warranty?',
    a: 'Yes. Our 2-year written workmanship warranty covers every job we do, including bollard installation, parking blocks and signs.',
  },
  {
    q: 'Do you install ADA and fire lane signs?',
    a: 'Yes. We install accessible parking and fire lane signs on posts, by themselves or together with the striping.',
  },
  {
    q: 'Is Superior Striping licensed and insured for bollard installation?',
    a: 'Yes. We are licensed and insured, and the estimate for bollards, parking blocks or signs is free.',
  },
];

export const closing = {
  buttonLabel: 'Request an installation estimate',
  title: 'Get a free estimate for bollards, blocks or signs',
  html: `Send the form, call or text (208) 249-2183, or email ${a('mailto:estimates@superior-striping.com', 'estimates@superior-striping.com')}. Tell us what needs protecting or what is broken, and where the property is. Scott Mitchell, the owner, calls back within one business day to set a time to look at the site, and you get a written quote after the visit. We answer Monday to Friday from 8 am to 8 pm and Saturday from 8 am to noon.`,
  updated: 'Updated December 2026',
};
