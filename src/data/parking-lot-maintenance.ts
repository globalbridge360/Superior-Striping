// Contenido de /parking-lot-maintenance/. Texto literal de contenido/02-servicios/parking-lot-maintenance.md
// (actualizado el 2026-11-29). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.

import { illustrations as ill } from './illustrations';
import { images } from './images';

// Enlace dentro de una frase (clase global .text-link)
const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Parking Lot Maintenance for Property Managers | Superior Striping',
  description:
    'Crack filling, sealcoating, restriping and patching on one schedule. Most lots sealed in 1 to 2 days, 2-year written warranty. Get a free estimate.',
  h1: 'Parking Lot Maintenance for Property Managers & Businesses',
  ogTitle: 'Parking Lot Maintenance for Property Managers & Businesses',
  ogDescription:
    'A maintenance schedule for your lot: crack filling, sealcoating, restriping and patching from one Treasure Valley crew, with a 2-year written warranty.',
  dateModified: '2026-12-07',
  serviceDescription:
    'Scheduled maintenance for commercial parking lots: hot rubber crack filling, two-coat sealcoating, restriping and asphalt patching from one crew.',
};

// El párrafo del hero va en dos partes: las tres primeras frases bajo el H1 y las dos últimas en la tarjeta.
export const hero = {
  lead: 'We seal most commercial lots in 1 to 2 days and restripe them in 2 to 4 hours, with a 2-year written warranty. A parking lot wears out slowly and then all at once. Cracks let water in, the surface dries out and turns gray, the lines fade, and one spring there is a pothole at the entrance. Parking lot maintenance is the work that keeps that from happening on your budget year.',
  aside:
    'Superior Striping handles crack filling, sealcoating, restriping and patching for commercial properties across the Treasure Valley, with one crew. We call back within one business day, the on-site estimate is free, and you get a written quote before any work is scheduled.',
  facts: [
    'Family-owned and veteran-owned, based in Nampa',
    'Licensed and insured',
    'More than nine years maintaining asphalt in the Treasure Valley',
    'Free estimates, quoted on site',
  ],
};

export const include = {
  title: 'What does parking lot maintenance include?',
  paragraphs: [
    'Parking lot maintenance is four jobs done in the right order and on a repeating schedule: filling cracks with hot rubber, sealcoating the surface with two coats, restriping the lines the sealer covers, and patching the spots that have already failed. Bollards, parking blocks and signs are replaced as they get damaged.',
    'Each job protects the one before it. Crack filling keeps water out of the base. Sealcoat shields the surface from sun, water and oil. Patching removes the failed areas so they stop spreading. Striping goes on last, on a clean black surface. When they are planned together you pay for one visit and close the lot once.',
  ],
};

export const jobs = {
  title: 'The four jobs in a parking lot maintenance plan',
  items: [
    {
      art: ill.crack,
      title: 'Crack filling',
      html: `We clean each crack out, blow it clear and fill it with hot rubber, a hot-pour sealant made by SealMaster. Cracks up to about 1/2 inch wide are crack-fill work. It is the cheapest job on the list and the one that prevents the most damage, because water in the base is what breaks a lot apart. More on our ${a('/crack-filling/', 'asphalt crack filling')} page.`,
    },
    {
      art: ill.sealcoating,
      title: 'Sealcoating',
      html: `We apply two coats of a cold-applied, water-based asphalt emulsion: edges cut in by brush, the body of the lot sprayed. Sealer covers the fine stress cracks that are too small to take rubber, which is where potholes start. The details for commercial lots are on our ${a('/parking-lot-sealcoating/', 'parking lot sealcoating')} page.`,
    },
    {
      art: ill.striping,
      title: 'Restriping',
      html: `Sealer covers the old paint, so the lot is striped again at least 24 hours after the final coat, with Sherwin-Williams traffic paint. Our crew does the sealing and the ${a('/line-striping/', 'parking lot striping')}, so there is no second contractor to schedule. The restripe can include ADA stalls, fire lanes, EV charging stalls and logo stencils.`,
    },
    {
      art: ill.patching,
      title: 'Patching',
      html: `When a crack is about 1/2 inch or wider, or the surface has broken into alligator cracking or a pothole, filling will not hold. That area needs ${a('/asphalt-patching/', 'asphalt patching')} before anything is sealed over it.`,
    },
  ],
  notes: [
    `Damaged wheel stops, bollards and signs can be replaced in the same project. See ${a('/bollards-parking-blocks-signage/', 'bollards and parking blocks')}.`,
    'An overlay or a repave is not part of a maintenance plan. If a lot is past maintenance, we tell you, and we quote the paving as its own job, done with our own crew and equipment.',
    'Each job is its own line on the written quote.',
  ],
};

export const cycles = {
  title: 'How often does a parking lot need each service?',
  intro:
    'Sealcoat a commercial lot every 3 to 4 years, sooner with heavy traffic. Fill cracks as they appear and always before sealing. Restripe after every sealcoat, and we recommend new paint every 1 to 2 years. Patch whenever a pothole or failed area shows up.',
  columns: ['Work', 'How often', 'What triggers it'],
  rows: [
    ['Crack filling (hot rubber)', 'As cracks appear, and before every sealcoat', 'Open cracks up to about 1/2 inch wide'],
    ['Sealcoating (two coats)', 'Every 3 to 4 years, sooner with heavy traffic', 'Surface looks gray, pitted or rough; little of the last sealcoat is left'],
    ['Restriping', 'After every sealcoat, and every 1 to 2 years', "Lines hard to read from the driver's seat"],
    ['Patching', 'As needed', 'Potholes, alligator cracking, cracks about 1/2 inch or wider'],
    ['Parking blocks, bollards, signs', 'As needed', 'Broken, loose or missing'],
    ['First sealcoat on new asphalt', 'Once, 6 to 12 months after paving', 'New pavement needs to set before it is sealed'],
  ],
  // Tabla "Year | Work" del contenido, en tarjetas numeradas
  years: {
    intro: 'Here is how that plays out on a lot that gets the full treatment in year 1. Traffic moves the dates, so treat it as an example and not a contract.',
    unit: 'Year',
    items: [
      'Patch failed areas, fill cracks, sealcoat with two coats, restripe',
      'Walk the lot. Fill new cracks. Restripe the busiest lanes if they have faded',
      'Walk the lot. Fill new cracks, patch anything that has opened up. Busy lots are due for sealcoat',
      'Sealcoat and restripe if it was not done in year 3. The cycle starts over',
    ],
  },
};

export const calendar = {
  title: 'What does a year of parking lot maintenance look like in the Treasure Valley?',
  intro:
    'The year turns on the sealcoating season, which runs from May 15 to October 15 here. Sealer needs daytime highs around 70°F and nights that stay at 40°F or above. Crack filling has a longer season, March to November, and hot-mix patching runs from April to mid-November. Winter is for walking the lot and getting the estimate into the budget. Our schedule fills in June, with a 2 to 3 week wait.',
  columns: ['Time of year', 'What to do'],
  rows: [
    ['November to March', "Walk the lot and note cracks, potholes and faded lines. Get an estimate and put the work in next year's budget. No sealcoating: it is too cold for sealer to bond"],
    ['April to mid May', 'Approve the work and get on the schedule before it fills'],
    ['May 15 to October 15', 'Sealcoating season. Cracks are filled and failed areas patched ahead of the sealer, two coats go down, and the lot is restriped once the sealer has cured'],
    ['June', 'The schedule is usually full by now. Expect a wait of 2 to 3 weeks'],
    ['October 15', 'Hard cutoff for sealcoating. Sealer put down cold or wet flakes and does not bond'],
    ['Mid-November', 'Last hot-mix patching of the year, before the asphalt plants close. Crack filling runs through November'],
  ],
  after: [
    'Winters in the Treasure Valley are not especially hard on asphalt. The sun is. Hot summers bleach the surface and dry the oils out of it, which is why a lot that looked fine three years ago is gray and rough now.',
  ],
};

export const cost = {
  title: 'What does parking lot maintenance cost compared with repaving?',
  intro:
    'As a ballpark, sealcoating runs from about $0.25 to $1.50 per square foot depending on prep, an overlay around $3 and a full repave around $4. Every job is quoted in writing after we walk the lot, and the price moves with how dirty the surface is and how many cracks it has. Maintenance is the low number and it puts off the high one.',
  columns: ['Option', 'Ballpark per square foot', 'When it is the right call'],
  rows: [
    ['Sealcoating', 'Around $0.25 to $1.50, depending on prep', 'The pavement is structurally sound and needs protecting'],
    [a('/asphalt-paving/', 'Overlay'), 'Around $3', 'The surface is worn but the base is sound'],
    ['Full repave', 'Around $4', 'Alligator cracking and failure across the whole lot'],
  ],
  after: [
    `At those ballparks, ${a('/sealcoating-cost/', 'sealing a 20,000 square foot lot')} is in the range of $5,000 and repaving it is in the range of $80,000. Those are arithmetic on the figures above and not a quote for your lot. In our experience, asphalt that is sealed on schedule lasts roughly three times as long as asphalt that is left alone.`,
  ],
  factorsTitle: 'What moves a maintenance quote',
  factors: [
    'How much cleaning the surface needs. Sealcoat does not stick to dirt, so prep is the biggest factor.',
    'The number and depth of the cracks.',
    'Grass and soil that have grown over the edges.',
    'How pitted the surface is after years without sealer.',
  ],
  outro: [
    'We are also straight about the limit. If a lot is too far gone for sealer to help, we will tell you and point you to repaving.',
    'We accept most payment methods. Ask about financing when you request your estimate.',
  ],
};

export const howItWorks = {
  title: 'How it works, from first call to finished lot',
  steps: [
    { text: 'You send the form, or call or text (208) 249-2183. We call back within one business day, Monday to Friday 8 am to 8 pm.' },
    { text: 'We set a time to walk the lot. The estimate is free, and winter is a good time for it.' },
    { text: 'You get a written quote after the visit, before any work is scheduled, with each service on its own line.' },
    { text: 'We put the job on the schedule. Sealcoating runs from May 15 to October 15, and in June the wait is 2 to 3 weeks.' },
  ],
};

export const closures = {
  title: 'How long is a parking lot closed during maintenance?',
  paragraphs: [
    'Sealcoating is the job that closes pavement. As a general guide, a sealed commercial lot typically takes foot traffic after about 3 to 4 hours and light vehicles after 24 to 48 hours, depending on the weather. Tell us your business hours, delivery times and which entrances have to stay open when we walk the lot, so the closure is planned before any dates are set.',
    'The whole lot does not have to close at once. We can seal it in 2 or 3 phases, so the entrances, the exits and part of the parking stay open while each section cures. That is the usual way to do a large lot, a shopping center or an apartment community. If the job needs it, we work at night or on a weekend.',
    'Shaded areas take longer to set, and so does a lot sealed in cool, cloudy or humid weather. Before the crew arrives, the sprinklers need to be off and the cars moved out of the area being worked on.',
  ],
};

export const oneContractor = {
  title: 'One contractor for the whole lot',
  paragraphs: [
    'Most lots end up with one company for sealing, another for lines and a third for the pothole by the dumpster. We do all of it, so there is one estimate, one schedule and one warranty.',
    'Every job carries a 2-year written workmanship warranty, and it covers every service we do. To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out. We are licensed and insured, family-owned and veteran-owned. We issue certificates of insurance naming the property owner as additional insured, and we fill out vendor onboarding packets. We also set up multi-year maintenance agreements and scheduled yearly inspections. Scott Mitchell owns the company and is involved in the work. We are based in Nampa and have worked in the Treasure Valley for more than nine years.',
    'Businesses we have worked for include Burger King, Dutch Bros Coffee, Dairy Queen, Family Dollar, AutoZone, Camping World, Farmers Insurance, Franklin Building Supply, Idaho Equine Hospital and U.S. Customs and Border Protection.',
  ],
};

export const caseStudy = {
  title: 'A parking lot maintenance job in Nampa: Vision Bioenergy Oilseeds',
  paragraphs: [
    'This is what the four jobs look like on one property. The lot at Vision Bioenergy Oilseeds in Nampa had open cracks across it and two areas where the asphalt had failed. The surface also needed sealer, and the lines needed repainting. We:',
  ],
  done: [
    'Cleaned, prepped and filled the cracks across the lot with hot rubber',
    'Saw-cut and patched two failed areas, one 10 by 10 feet and one 20 by 20 feet, 500 square feet in all, compacted with a double drum roller',
    'Sealcoated about 66,413 square feet with two coats',
    'Restriped the lot to its existing layout',
  ],
};

export const audiences = {
  title: 'Who is a parking lot maintenance plan for?',
  intro:
    'A maintenance plan fits anyone who answers for a paved lot and a budget: property managers with several sites, owners of a single retail or restaurant building, HOA boards, churches and industrial operators. What they share is a need to know what the lot needs this year and what can wait until the next one.',
  items: [
    { title: 'Property managers', text: 'One estimate per property with each service listed, so ownership can see what is being approved.', image: images.segHoa },
    { title: 'Retail and restaurants', text: 'The lot is the first thing a customer sees. Faded lines and potholes at the entrance come first.', image: images.segRetail },
    { title: 'HOAs and churches', text: 'Boards plan a year or more ahead. A schedule with the next sealcoat on it makes the reserve conversation easier.', image: images.segChurch },
    { title: 'Industrial sites and offices', text: 'Truck traffic and turning wear the same lanes every day. Those lots tend to sit at the short end of the 3 to 4 year cycle.', image: images.segIndustrial },
  ],
};

export const faq = [
  {
    q: 'How often should parking lot maintenance include sealcoating?',
    a: 'Every 3 to 4 years for most commercial lots, sooner with heavy traffic. It is due when the surface looks gray, pitted or rough.',
  },
  {
    q: 'What time of year is parking lot maintenance done in the Treasure Valley?',
    a: 'Sealcoating runs from May 15 to October 15. Our schedule usually fills in June with a 2 to 3 week wait, so winter and early spring are the time to get an estimate.',
  },
  {
    q: 'Is parking lot maintenance work covered by a warranty?',
    a: 'Yes. Every job we do comes with a 2-year written workmanship warranty, including sealcoating, crack filling, patching, striping and bollards.',
  },
  {
    q: 'Can parking lot maintenance be done in phases so the property stays open?',
    a: 'Yes. We seal a lot in 2 or 3 phases, so the entrances, the exits and part of the parking stay open while each section cures. If the job needs it, we work at night or on a weekend.',
  },
  {
    q: 'When is a lot past parking lot maintenance and ready for repaving?',
    a: 'When alligator cracking and failed areas cover most of the surface, sealer and patches will not hold it together. We tell you that at the estimate.',
  },
  {
    q: 'How soon does a newly paved lot need parking lot maintenance?',
    a: 'New asphalt needs 6 to 12 months to set before its first sealcoat. After that, the lot goes onto the normal cycle of sealing every 3 to 4 years.',
  },
  {
    q: 'How do we get a parking lot maintenance estimate for our property?',
    a: 'Call or text (208) 249-2183, email estimates@superior-striping.com or send the contact form with the address of the property. We call back within one business day, walk the lot for free and send a written quote.',
  },
  {
    q: 'Is Superior Striping licensed and insured for commercial parking lot maintenance?',
    a: 'Yes. We are licensed and insured, and the 2-year warranty on our work is in writing.',
  },
];

export const closing = {
  title: "Get your lot on next season's schedule",
};
