// Contenido de /gravel-driveway-repair/. Texto literal de contenido/02-servicios/gravel-driveway-repair.md
// (actualizado el 2026-12-09). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.
// Bloques [[PENDIENTE]] del archivo que NO se publican: confirmación de que el servicio incluye nivelación y compactación
// y con qué equipo (proceso), rango de precio y si se presupuesta por fotos (precio), duración típica y qué pasa si
// llueve (como-funciona) y el trabajo real de gravel driveway repair con fotos (ciudades).
// Los enlaces a /asphalt-paving/ y /driveway-sealcoating/ (fase 2) no se añaden hasta que existan esas páginas.

const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Gravel Driveway Repair & Refurbishment | Superior Striping',
  description: 'We fix rutted, muddy gravel driveways at the grade and add fresh rock, across the Treasure Valley. 2-year written warranty. Get a free estimate.',
  h1: 'Gravel Driveway Repair & Refurbishment',
  ogTitle: 'Gravel Driveway Repair & Refurbishment | Superior Striping',
  ogDescription: 'Ruts, potholes, washboard and mud in a gravel driveway. We fix the grade first, then bring in and compact fresh rock. Treasure Valley, Idaho.',
  dateModified: '2026-12-09',
  schemaName: 'Gravel Driveway Repair & Refurbishment | Superior Striping',
  schemaDescription: 'We fix rutted, muddy gravel driveways at the grade and add fresh rock, across the Treasure Valley. 2-year written warranty. Get a free estimate.',
  serviceName: 'Gravel driveway repair',
  serviceDescription:
    'Gravel driveway repair and refurbishment in the Treasure Valley: ruts and potholes are graded out, drainage is corrected, and new rock is placed, leveled and compacted.',
};

/** Slugs de src/data/case-studies.ts que acompañan a la página hasta que llegue un caso de grava propio */
export const caseSlugs = ['crushed-gravel-driveway-nampa', 'recycled-asphalt-shop-pad-caldwell'];

export const hero = {
  lead: 'We fix ruts, potholes and mud at the grade, then compact fresh rock on top so they do not come back. We call back within one business day and the estimate is free. Every job carries a 2-year written warranty.',
  aside:
    'Superior Striping does gravel driveway repair across the Treasure Valley. When a gravel driveway is rutted, full of potholes, thin or muddy, we fix the grade so water runs off, then bring in fresh rock, level it and compact it. You get a written quote after a free on-site visit, before any work is scheduled. We are a family-owned, veteran-owned contractor based in Nampa, licensed and insured, with more than nine years of work in the valley.',
  facts: ['Grade fixed before rock goes down', 'Free estimates', '2-year written warranty'],
};

export const whatIs = {
  title: 'What is gravel driveway repair?',
  paragraphs: [
    'Gravel driveway repair, also called driveway refurbishment, means reshaping a worn gravel driveway and rebuilding its surface. We grade out the ruts and potholes, correct the drainage, then place, level and compact new rock. You end up with a solid driveway that sheds water, without paying for pavement.',
  ],
  html: `It is not the same as ordering a load of gravel. If your driveway only needs more rock on top, that is ${a('/rock-hauling/', 'rock hauling and gravel delivery')}. Repair starts lower down, with the shape of the driveway. For a harder surface than gravel, see ${a('/recycled-asphalt-driveways/', 'recycled asphalt driveways')}.`,
};

export const signs = {
  title: 'How do you know a gravel driveway needs repair?',
  intro:
    'A gravel driveway needs repair when adding rock has stopped helping. The usual signs are ruts in the wheel tracks, potholes that fill with water, washboard ripples, bare or muddy patches where the rock has worn through, and water that stands on the driveway or runs down the middle of it after rain.',
  items: [
    { text: 'Ruts where the tires run, with a ridge of loose rock between them' },
    { text: 'Potholes that hold water for days' },
    { text: 'Washboard, mostly on slopes and near the road' },
    { text: 'Thin spots where dirt shows through and turns to mud' },
    { text: 'Rock pushed out to the edges and into the grass' },
    { text: 'Water running down the driveway and cutting a channel' },
  ],
  after: 'One or two of these in a small area can be a spot repair. Several of them along the whole length mean the driveway has lost its shape.',
};

// Dos preguntas cortas que se leen juntas: por qué no basta la roca y qué es la corona
export const whyAndCrown = {
  why: {
    id: 'why-not-rock',
    title: 'Why does adding rock not fix a rutted gravel driveway?',
    paragraphs: [
      'Because ruts are a drainage problem before they are a rock problem. Water sits in the low spots and softens the ground, and tires push the rock down and out. New rock spread over that surface fills the ruts for a while. Then the same water and the same tires put it right back where it was.',
      'This is the most common mistake we see with gravel driveways in the Treasure Valley: paying for rock twice. The fix is to correct the grade first, so water leaves the driveway, and only then add material. Sometimes that means less new rock than you expected, because part of what you need is already there, pushed out to the edges.',
    ],
  },
  crown: {
    id: 'crown',
    title: 'What is a driveway crown, and why does it matter?',
    paragraphs: [
      'A crown is a slight slope from the center of the driveway down to both edges. It sends rain and snowmelt off to the sides, so water does not sit on the surface or run down the wheel tracks. A gravel driveway without a crown holds water, and standing water is where potholes start.',
      'A crown is not the only way to drain a driveway. On a hillside it can make more sense to tilt the whole surface to one side. What matters is that the water has somewhere to go, such as a ditch or a low edge that carries it away from the driveway and the house.',
    ],
  },
};

export const process = {
  title: 'How we refurbish a gravel driveway',
  intro: 'This is the standard sequence for the job. What your driveway needs is decided on site, after we look at how it drains.',
  steps: [
    { title: 'Assess the grade and drainage.', text: 'We walk the driveway and find where the water goes and where it stops.' },
    { title: 'Scarify and regrade.', text: 'We loosen the surface where needed and reshape it, so ruts and potholes are cut out, not covered over.' },
    { title: 'Haul in and place rock.', text: 'New aggregate makes up what the driveway has lost.' },
    { title: 'Spread and level to grade.' },
    { title: 'Compact.', text: 'A compacted surface holds its shape under traffic far longer than loose rock.' },
  ],
  includedLabel: 'What the repair includes:',
  included: [
    'Regrading that cuts out the ruts and potholes',
    'Drainage corrected so water leaves the driveway',
    'New rock hauled in, spread and leveled to grade',
    'Compaction',
  ],
  excludedLabel: 'Not included, or quoted as a different job:',
  excluded: ['A load of rock for a driveway that still has its shape. That is rock hauling.', 'Repairs to asphalt. That is asphalt patching.'],
};

export const compareRock = {
  title: 'Gravel driveway repair or just a load of rock?',
  intro:
    'Order a load of rock when the driveway still has its shape and has only gone thin. Choose gravel driveway repair when it has ruts, potholes, washboard or drainage trouble. If you are not sure, we look at it during the free estimate and tell you which one you would be paying for.',
  columns: ['', 'Gravel driveway repair', 'Rock hauling'],
  rows: [
    ['What it is', 'Reshaping and rebuilding the driveway surface', 'Delivering rock and spreading it'],
    ['Fixes ruts and potholes', 'Yes', 'No, it covers them for a while'],
    ['Fixes drainage', 'Yes, the grade is corrected first', 'No'],
    ['New rock', 'As much as the driveway has lost', 'The amount you order'],
    ['Fits', 'Worn, rutted, muddy driveways', 'Sound driveways, new pads, yards'],
  ],
};

export const comparePaving = {
  title: 'Gravel driveway repair compared with paving',
  intro:
    'For a long or rural driveway, gravel is often the budget option. A refurbished gravel driveway costs less than pavement and can be reshaped again when it wears. The trade-off is upkeep: gravel moves, so it needs regrading and a top-up from time to time.',
  columns: ['', 'Refurbished gravel driveway', 'Asphalt driveway'],
  rows: [
    ['Up-front cost', 'Lower. Quoted on site', `Replacing a driveway with ${a('/asphalt-paving/', 'asphalt paving')} typically runs $10,000 to $15,000 and can reach $30,000`],
    ['Upkeep', 'Periodic regrading and fresh rock', `Crack filling as cracks appear, ${a('/driveway-sealcoating/', 'driveway sealcoating')} every 3 to 4 years`],
    ['Best for', 'Long, rural or lightly used driveways', 'Driveways where a hard, clean surface is worth the cost'],
  ],
  after: [
    'The asphalt figures are ballpark. Every job is quoted on site.',
    `If you already have asphalt and it is the pavement that is failing, see ${a('/asphalt-patching/', 'asphalt repair and patching')}.`,
  ],
};

export const cost = {
  title: 'How much does gravel driveway repair cost?',
  paragraphs: [
    'Gravel driveway repair is quoted on site, and the estimate is free. The price depends on the length and width of the driveway, how much regrading it needs, how much new rock it takes and what kind, and how easy the site is to reach. Small jobs have a $500 minimum charge. The quote comes in writing after the visit, before any work is scheduled.',
    `We accept most payment methods. Ask about financing when you request your estimate. To see published price ranges before you call, read ${a('/gravel-driveway-repair-cost/', 'what gravel driveway repair costs in Idaho')}.`,
  ],
};

export const afterEstimate = {
  title: 'What happens after you ask for an estimate?',
  intro: 'Four steps take you from the first call to a finished driveway. We call back within one business day, walk the driveway to see how it drains, give you a written quote after that free visit, and then schedule the repair.',
  steps: [
    { text: 'You send the form or call (208) 249-2183. We call back within one business day, Monday to Friday, 8 am to 8 pm.' },
    { text: 'We set a time to walk the driveway and see how it drains. The estimate is free.' },
    { text: 'You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the job on the schedule and do the repair.' },
  ],
  warranty:
    'Gravel driveway repair carries the same 2-year written workmanship warranty as the rest of our work. To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

// Dos bloques que se leen juntos: el mantenimiento y a quién va dirigido
export const upkeepAndAudience = {
  upkeep: {
    id: 'upkeep',
    title: 'Keeping a gravel driveway in shape after the repair',
    paragraphs: [
      'Gravel does not stay where you put it. Tires and water move it, and over time the surface packs down in the tracks and loosens at the edges. Plan on regrading and topping up the rock now and then. How often depends on traffic, slope and how much water the driveway sees.',
      `A few habits stretch the time between repairs: keep the ditches and low edges open so water can leave, fix a pothole while it is small, and take the slope slowly so the tires do not dig. Our post with ${a('/gravel-driveway-maintenance-tips/', '5 tips for maintaining a gravel driveway in Idaho')} goes into each one. If mud is the trouble, see ${a('/how-to-fix-a-muddy-gravel-driveway/', 'how to fix a muddy gravel driveway')}, and in the cold months, ${a('/gravel-driveway-repair-in-winter/', 'what can be repaired in winter')}. Our guide to ${a('/driveway-gravel-delivery-idaho/', 'the best gravel and rock for an Idaho driveway')} helps when it is time to choose a top layer.`,
    ],
  },
  audience: {
    id: 'audiences',
    title: 'Who gravel driveway repair is for',
    paragraphs: [
      `Around the Treasure Valley, most gravel driveway repair is residential: homeowners with gravel driveways and private lanes, often long ones on rural properties. We also refurbish gravel surfaces on commercial properties. If part of the property is paved, our ${a('/parking-lot-maintenance/', 'parking lot maintenance')} page covers that side of it.`,
    ],
  },
};

export const areas = {
  title: 'Where we repair gravel driveways',
  paragraphs: [
    'We do gravel driveway repair in seven Treasure Valley cities in Ada and Canyon counties: Nampa and Caldwell on the Canyon side, and Boise, Meridian, Eagle, Kuna and Star in Ada. Estimates are free in all of them. For large jobs we travel outside the valley, including McCall.',
  ],
  // Cada ciudad lleva su enlace; Nampa es la home
  list: [
    { html: `${a('/', 'Nampa')}, our home base` },
    { html: a('/meridian-idaho/', 'Meridian') },
    { html: a('/boise-idaho/', 'Boise') },
    { html: a('/caldwell-idaho/', 'Caldwell') },
    { html: a('/kuna-idaho/', 'Kuna') },
    { html: a('/star-idaho/', 'Star') },
    { html: a('/eagle-idaho/', 'Eagle') },
  ],
};

export const faqTitle = 'Gravel driveway repair questions';
export const faq = [
  {
    q: 'Can gravel driveway repair fix a driveway that turns to mud every spring?',
    a: 'Usually, yes, once the cause is dealt with: regrading so the water runs off, then adding rock that packs, fixes most muddy driveways. Rock alone, on top of the mud, sinks into it.',
  },
  {
    q: 'How often does a gravel driveway need regrading?',
    a: 'There is no fixed interval, because it depends on traffic, slope and how well the driveway drains. When ruts and washboard start to come back, it is time.',
  },
  {
    q: 'Can you repair only the potholes in a gravel driveway?',
    a: 'Yes, when the rest of the driveway is sound. We loosen, reshape and compact the area around the pothole, because a hole filled with loose rock still holds water and comes back.',
  },
  {
    q: 'Do you need to see the driveway before quoting a refurbishment?',
    a: 'Yes. Every job is quoted on site for free, because we need to see how the driveway drains and how much rock it has lost before we can give you a real number.',
  },
  { q: 'Is driveway refurbishment only for homes?', a: 'No. Most of this work is residential, but we also refurbish gravel surfaces on commercial properties.' },
  {
    q: 'What rock goes on a repaired gravel driveway?',
    a: 'For a surface that carries vehicles, the usual choice is crushed rock with fines, often sold as road mix or road base, because it packs into a firm layer while rounded rock rolls under tires. We go over the options with you during the estimate.',
  },
  { q: 'Is Superior Striping licensed and insured for gravel driveway work?', a: 'Yes. Superior Striping is licensed and insured, and gravel driveway repair carries our 2-year written workmanship warranty.' },
];

export const closing = {
  title: 'Get a gravel driveway repair estimate',
  html: `Send the form, call or text (208) 249-2183, or email ${a('mailto:estimates@superior-striping.com', 'estimates@superior-striping.com')}. Tell us how long the driveway is and what it is doing: ruts, potholes, mud or all three. Scott Mitchell, the owner, calls back within one business day and sets a time to see how it drains. After the visit you get a written quote to put it right.`,
  updated: 'Updated December 2026.',
};
