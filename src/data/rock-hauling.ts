// Contenido de /rock-hauling/. Texto literal de contenido/02-servicios/rock-hauling.md (actualizado el 2026-12-09).
// No se edita aquí: se corrige en ese archivo y se vuelve a copiar.
// Bloques [[PENDIENTE]] del archivo que NO se publican (hasta que Scott los resuelva): lista de áridos y proveedor
// (sección materiales), camión, tamaño de carga y compactación (proceso), cálculo del precio y rango (precio),
// recargo por distancia (ciudades) y las tres fotos de Nampa y el trabajo real de entrega (trabajos).

// Enlace dentro de una frase (clase global .text-link)
const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Rock Hauling & Gravel Delivery | Superior Striping',
  description: 'Rock hauling and gravel delivery, spread where you need it, in Nampa, Boise, Caldwell and nearby. 2-year written warranty. Get a free estimate.',
  h1: 'Rock Hauling & Gravel Delivery',
  ogTitle: 'Rock Hauling & Gravel Delivery | Superior Striping',
  ogDescription: 'We haul gravel and rock to your driveway, yard or job site and spread it where it goes. Nampa, Boise, Caldwell, Eagle, Kuna, Star and Meridian.',
  dateModified: '2026-12-09',
  // Nodos de schema tal como los trae el archivo
  schemaName: 'Rock Hauling & Gravel Delivery | Superior Striping',
  schemaDescription: 'Rock hauling and gravel delivery, spread where you need it, in Nampa, Boise, Caldwell and nearby. 2-year written warranty. Get a free estimate.',
  serviceName: 'Rock hauling and gravel delivery',
  serviceDescription:
    'Rock hauling and gravel delivery in the Treasure Valley: gravel, crushed rock or road base hauled to driveways, yards and job sites and spread where it is needed.',
};

/** Slugs de src/data/case-studies.ts que acompañan a la página hasta que llegue un caso de roca propio */
export const caseSlugs = ['crushed-gravel-driveway-nampa', 'zamzows-recycled-asphalt-lot-kuna'];

// El párrafo del hero va en dos partes: las dos primeras frases bajo el H1 y el resto en el párrafo siguiente.
export const hero = {
  lead: 'We top up thin, muddy or washed-out gravel with fresh rock, hauled in and spread. We call back within one business day and the estimate is free. Every job carries a 2-year written warranty.',
  aside:
    'Superior Striping does rock hauling and gravel delivery for driveways, yards and job sites across the Treasure Valley. Tell us what the rock is for and where it goes, and we bring it in and spread it. You get a written quote after a free on-site visit, before any work is scheduled. We are a family-owned, veteran-owned contractor based in Nampa, licensed and insured, with more than nine years of work in the valley.',
  facts: ['Delivered and spread', 'Free estimates', '2-year written warranty'],
};

export const whatIncludes = {
  title: 'What does rock hauling include?',
  paragraphs: [
    'Rock hauling means we bring gravel, crushed rock or road base to your property and put it where you need it. We haul the load in, dump it in the spot we agreed on and spread it over the area. It is for gravel driveways, parking pads, yards and job sites. A rutted driveway that holds water needs repair first, and that is a different job.',
  ],
  // Los párrafos 2 y 3 llevan enlace y entran por el slot
  html: [
    'Most calls are one of two things. Some people need a load of rock delivered and spread over a surface that is already in decent shape. Others have a driveway that has gone thin or muddy and want it brought back. The first is rock hauling. The second is usually ' +
      a('/gravel-driveway-repair/', 'gravel driveway repair') +
      '.',
  ],
  includedLabel: 'What a delivery includes:',
  included: ['The rock you chose, hauled to your property', 'The load dumped where we agreed at the estimate', 'The rock spread over the area'],
  excludedLabel: 'Not included, or quoted as a different job:',
  excluded: ['Fixing the grade or drainage of a rutted driveway', 'Potholes in a paved surface'],
};

export const which = {
  title: 'Rock hauling or gravel driveway repair: which do you need?',
  intro:
    'You need rock hauling when the ground already has the shape you want and only lacks material. You need gravel driveway repair when the surface has ruts, potholes, washboard or standing water. New rock dumped on a bad grade ends up in the same ruts before long, so the grade gets fixed first.',
  columns: ['Your situation', 'Service'],
  rows: [
    ['The driveway is in good shape but the rock has gone thin', 'Rock hauling: a fresh layer, delivered and spread'],
    ['A new parking pad, RV pad or side yard needs rock', 'Rock hauling'],
    ['A job site or commercial yard needs gravel brought in', 'Rock hauling'],
    ['Ruts, potholes or washboard in a gravel driveway', 'Gravel driveway repair'],
    ['Water stands on the driveway or runs down the middle', 'Gravel driveway repair: the grade is fixed first'],
    ['A paved surface with potholes', `${a('/asphalt-patching/', 'Asphalt patching')}, not rock`],
  ],
  outro: ['Not sure if it needs rock or repair? We look at it during the free estimate and tell you.'],
};

export const materials = {
  title: 'What kinds of rock and gravel get delivered in the Treasure Valley?',
  intro:
    'Most gravel delivery in the Treasure Valley falls into four groups: road base or road mix for driveways, crushed 3/4 inch rock for a clean top layer, pea gravel for paths and patios, and cobble or decorative rock for landscaping. The right one depends on whether vehicles will drive on it.',
  columns: ['Material', 'What it is', 'Common use'],
  rows: [
    ['Road mix or road base', 'Crushed rock blended with fines, so it packs tight', 'Driveways, parking pads, anything that carries vehicles'],
    ['3/4 inch crushed rock (chip)', 'Angular stone that locks together', 'Top layer on driveways, parking areas'],
    ['Pea gravel', 'Small rounded stone', 'Walkways, patios, play areas'],
    ['Cobble and decorative rock', 'Larger natural stone', 'Landscaping, drainage, erosion control'],
  ],
  after: [
    `This table describes the materials in general. Rounded rock looks good but rolls under a tire. Angular rock with fines stays put. If the rock is going under vehicles, start from road mix. Our post on ${a('/driveway-gravel-delivery-idaho/', 'the best gravel and rock for an Idaho driveway')} compares them in more detail.`,
    `For a darker surface that packs harder than rock, we also install ${a('/recycled-asphalt-driveways/', 'recycled asphalt driveways')}: millings spread 3 to 4 inches deep and rolled.`,
  ],
};

export const process = {
  title: 'How does gravel delivery work?',
  intro:
    'Gravel delivery takes four steps. You call or send the form, we come out for a free estimate and measure, you get a written quote for the rock you picked, and on delivery day we haul it in, dump it where we agreed and spread it over the area.',
  steps: [
    { text: 'You send the form or call (208) 249-2183. We call back within one business day, Monday to Friday, 8 am to 8 pm.' },
    {
      text: 'We set a time to come out. The estimate is free. We measure the area and agree on where the truck comes in and where the load goes, so gates, overhead lines and soft ground do not cause surprises.',
    },
    { text: 'You choose the rock, and we work out how much the area takes. You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the delivery on the schedule, haul the rock in and spread it over the area.' },
  ],
};

// Dos bloques que se leen juntos: cuánta grava y cuánto cuesta
export const quantityAndCost = {
  quantity: {
    id: 'quantity',
    title: 'How much gravel do you need?',
    paragraphs: [
      'Multiply the length of the area by its width and by the depth of rock, all in feet, then divide by 27 to get cubic yards. A 12 by 100 foot driveway with 3 inches of rock (0.25 feet) is 300 cubic feet, or about 11 cubic yards. Suppliers sell by the ton, and the weight per yard varies by rock.',
      'You do not have to do the math. We measure during the estimate and work out the quantity for the rock you chose. A thin top-up takes far less than a new pad built from bare ground, so tell us which one it is when you call.',
    ],
  },
  cost: {
    id: 'cost',
    title: 'How much does rock hauling cost?',
    paragraphs: [
      'Rock hauling is quoted per job, and the estimate is free. Five things move the price: the kind of rock, how much of it you need, how far it has to be hauled, how easy the site is to get into and how much spreading there is. Small jobs have a $500 minimum charge. The quote comes in writing after the visit, before any work is scheduled.',
      'We accept most payment methods. Ask about financing when you request your estimate.',
    ],
  },
};

export const audiences = {
  title: 'Who we haul rock for',
  paragraphs: [
    `Most of our rock hauling is residential: homeowners with gravel driveways, long rural lanes, RV pads and side yards. On a long driveway, gravel is often the budget option next to ${a('/asphalt-paving/', 'asphalt paving')}, and a fresh layer of rock every so often comes with owning one. Our post with ${a('/gravel-driveway-maintenance-tips/', 'tips for maintaining a gravel driveway in Idaho')} covers what to do between loads.`,
    `We also haul for commercial properties and job sites that need gravel brought in. If the lot is paved, the work is different: see ${a('/parking-lot-maintenance/', 'parking lot maintenance')} for sealing, striping and repairs.`,
  ],
};

export const cities = {
  title: 'Rock hauling and gravel delivery by city',
  intro:
    'We haul rock in seven Treasure Valley cities in Ada and Canyon counties. Our base is in Nampa, so Canyon County deliveries start close to home, and we run to Boise, Eagle, Kuna, Star and Meridian the same way.',
  columns: ['City', 'County', 'City page'],
  rows: [
    ['Nampa', 'Canyon', a('/', 'Superior Striping in Nampa')],
    ['Caldwell', 'Canyon', a('/caldwell-idaho/', 'Asphalt contractor in Caldwell')],
    ['Boise', 'Ada', a('/boise-idaho/', 'Asphalt contractor in Boise')],
    ['Meridian', 'Ada', a('/meridian-idaho/', 'Asphalt contractor in Meridian')],
    ['Eagle', 'Ada', a('/eagle-idaho/', 'Asphalt contractor in Eagle')],
    ['Kuna', 'Ada', a('/kuna-idaho/', 'Asphalt contractor in Kuna')],
    ['Star', 'Ada', a('/star-idaho/', 'Asphalt contractor in Star')],
  ],
  after: [
    'If you searched for rock hauling in Caldwell, gravel hauling in Kuna or rock delivery in Eagle or Star, you are on the right page. The service is the same in each city, and the estimate is free in all seven. For large jobs we travel outside the valley, including McCall.',
  ],
};

export const work = {
  title: 'Rock work we have done',
  paragraphs: [`Finished jobs from our other services are in the ${a('/gallery/', 'project gallery')}.`],
  // Sin PENDIENTE: la garantía está confirmada (2026-11-29)
  warranty:
    'Rock hauling carries the same 2-year written workmanship warranty as the rest of our work. To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

export const faqTitle = 'Rock hauling and gravel delivery questions';
export const faq = [
  {
    q: 'Do you deliver gravel to both homes and commercial properties?',
    a: 'Yes. We haul rock for residential driveways and yards and for commercial properties and job sites across the Treasure Valley.',
  },
  {
    q: 'Can I choose the rock for my gravel delivery?',
    a: 'Yes. Tell us what the rock is for and the look you want, and we will steer anything that carries vehicles toward rock that packs, because rounded rock moves under tires.',
  },
  {
    q: 'Do you spread the rock or only dump it?',
    a: 'We deliver the rock and spread it over the area. If the driveway needs its grade or drainage fixed before the rock goes down, that is gravel driveway repair, and we quote it as that.',
  },
  {
    q: 'Where does the truck dump the rock?',
    a: 'We agree on the spot and the route at the estimate. A loaded truck is heavy and tall, so we check gates, overhead lines, soft ground and sprinkler lines before delivery day.',
  },
  {
    q: 'Will a fresh layer of rock help with mud and dust?',
    a: 'Often, yes, in the wet months and in summer. If the mud comes from water that has nowhere to drain, new rock sinks into it, and the grade has to be fixed first.',
  },
  { q: 'Do you haul rock outside Nampa?', a: 'Yes. We haul rock in Nampa, Caldwell, Boise, Meridian, Eagle, Kuna and Star.' },
  { q: 'Is Superior Striping licensed and insured for rock hauling?', a: 'Yes. Superior Striping is licensed and insured, and rock hauling carries our 2-year written workmanship warranty.' },
];

export const closing = {
  title: 'Get a gravel delivery quote',
  // Párrafo con enlace de correo: entra por el slot de Season
  html: `Send the form, call or text (208) 249-2183, or email ${a('mailto:estimates@superior-striping.com', 'estimates@superior-striping.com')}. Tell us the size of the area, what the rock is for and where the property is. Scott Mitchell, the owner, calls back within one business day, Monday to Friday 8 am to 8 pm, and sets a time to come out and measure. After the visit you get a written quote for the rock delivered and spread.`,
  updated: 'Updated December 2026.',
};
