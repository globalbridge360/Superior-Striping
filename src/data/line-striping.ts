// Contenido de /line-striping/. Texto literal de contenido/02-servicios/line-striping.md
// (actualizado el 2026-11-29). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.

import { illustrations as ill } from './illustrations';
import { images } from './images';

// Enlace dentro de una frase (clase global .text-link)
const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Parking Lot Striping in the Treasure Valley | Superior Striping',
  description:
    'Faded parking lot lines repainted in 2 to 4 hours on a typical restripe, at night or on weekends if needed. 2-year warranty. Get a free estimate.',
  h1: 'Parking Lot Striping & Line Painting',
  ogTitle: 'Parking Lot Striping & Line Painting | Superior Striping',
  ogDescription:
    'New layouts, restripes and stenciled markings for parking lots across the Treasure Valley. Family-owned, veteran-owned, 2-year written warranty.',
  dateModified: '2026-12-07',
  serviceDescription:
    'Layout and painting of parking lot markings, including stall lines, arrows, crosswalks and stenciled markings, as a restripe of an existing layout or a new layout.',
};

// El párrafo del hero va en dos partes: las tres primeras frases bajo el H1 y las cuatro últimas en la tarjeta.
export const hero = {
  lead: 'We restripe a typical lot in 2 to 4 hours, and every job has a 2-year written warranty. We can work at night or on a weekend if the lot can\'t close. Faded lines make a lot harder to use. Drivers guess where the stalls are, park across two spaces and cut through the walkways. Superior Striping does parking lot striping for businesses, property managers, churches and HOAs across the Treasure Valley, from our base in Nampa.',
  aside:
    'We lay out and paint stall lines, arrows, crosswalks and stenciled markings. We call back within one business day, the on-site estimate is free, and you get a written quote before any work is scheduled.',
  facts: [
    'Family-owned and veteran-owned, licensed and insured',
    'More than nine years of striping and asphalt maintenance in the Treasure Valley',
    'Free estimates, quoted on site',
    'Sealcoating and striping from the same crew',
  ],
};

export const whatIs = {
  title: 'What is parking lot striping?',
  paragraphs: [
    'Parking lot striping is the layout and painting of the markings that tell drivers and pedestrians where to go: stall lines, directional arrows, crosswalks, stop bars and stenciled words or numbers. On new or freshly sealed pavement the layout is measured and marked first. On an existing lot the old lines are cleaned and repainted.',
    'You will also hear it called line striping, line painting or pavement marking. It is the same work.',
    'Good striping does three practical things. It fits more cars into the same pavement, because nobody leaves half a stall empty when the lines are easy to see. It keeps traffic moving one way through the aisles. And it is one of the first things a customer or tenant sees when they pull in.',
  ],
};

export const when = {
  title: 'When should you stripe a parking lot, and when should you wait?',
  paragraphs: [
    "Stripe when the lines are hard to see from the driver's seat, after every sealcoat (sealer covers the old paint) and when a lot is newly paved. Wait if the pavement needs patching, crack filling or sealcoating first. Paint goes on last, so that repairs and sealer do not cover the new lines.",
  ],
  goTitle: 'It is a good time to stripe when:',
  go: [
    'The white or yellow has worn thin and drivers are parking by habit',
    'The lot was just sealed and is solid black from curb to curb',
    'New asphalt has been laid and has no markings yet',
    'You are changing how the lot is used: a new entrance, a drive-through lane, more stalls',
  ],
  waitTitle: 'Hold off when:',
  wait: [
    `There are potholes or broken areas. Those need ${a('/asphalt-patching/', 'asphalt patching')} before anyone paints over them.`,
    `Cracks are open. ${a('/crack-filling/', 'Crack filling')} comes first, and the rubber needs to be in before the lines are.`,
    `The surface is gray and dried out and due for ${a('/sealcoating/', 'asphalt sealcoating')}. Striping now means paying to stripe again after the sealer goes down.`,
  ],
  outro:
    `If you are sealing and striping in the same visit, plan around the sealcoating season. We seal from May 15 to October 15, and the striping follows at least 24 hours after the final coat, or 36 to 48 hours after it when the weather is cool, cloudy or humid or the lot is shaded. And if we look at a lot and the pavement is past sealing, we will tell you and point you to ${a('/asphalt-paving/', 'repaving')} before you spend money on paint.`,
};

export const process = {
  title: 'How does the parking lot striping process work?',
  intro:
    'It starts with a call back within one business day and a free on-site estimate, where we measure the lot and count the stalls and markings. You get a written quote before any work is scheduled. On striping day the surface is cleaned, lines go down with a striping machine and symbols with stencils, and the paint dries before the lot reopens.',
  steps: [
    { text: 'You send the form, or call or text (208) 249-2183. We call back within one business day, Monday to Friday 8 am to 8 pm.' },
    { text: 'We walk the lot with you and look at the pavement and the old paint. The estimate is free.' },
    { text: 'You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the job on the schedule and stripe the lot, at night or on a weekend if the job needs it.' },
  ],
  day: 'On striping day we blow or sweep the areas to be painted, because paint does not stick to dirt. A typical restripe takes 2 to 4 hours. A restripe follows the lines that are there, and a new layout is measured and marked before any paint goes down. Stall lines and long runs are painted with a striping machine, and arrows, lettering and numbers are sprayed through stencils. Cars stay off the fresh paint until it is dry. As a general guide, waterborne traffic paint typically takes light traffic within 30 minutes to 2 hours, depending on the product, the temperature and the humidity, and repainting an existing layout typically takes from 30 minutes to a few hours, depending on the size of the lot. Those are typical figures for the trade, and the conditions on the day decide. We tell you the reopening time before we start, so you can plan the closure.',
};

export const include = {
  title: 'What does a parking lot striping job include?',
  paragraphs: [
    'A parking lot striping job includes blowing or sweeping the areas to be painted, painting the stall lines and long runs by machine to the existing layout or a new one, and stenciling the arrows, lettering and numbers. Crosswalks and stop bars are part of it. The work carries a 2-year written workmanship warranty.',
    'We also paint the regulated and specialty markings: ADA accessible stalls and their access aisles, fire lanes, warehouse floor lines, EV charging stalls and stencils with your logo. Tell us at the estimate which ones your lot has or needs.',
  ],
  // Tres fotos de obra: la primera va alta (paso de peatones), las otras dos apaisadas (máquina y flecha)
  photos: [images.segChurch, images.blogStriper, images.contactStriping],
  notTitle: 'Not included, and quoted as separate work:',
  not: ['Patching, crack filling or sealcoating the lot needs before paint', a('/bollards-parking-blocks-signage/', 'Bollards, parking blocks and signs')],
  warranty: 'To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

export const equipment = {
  title: 'Paint, equipment and what we confirm at the estimate',
  paragraphs: [
    'We paint with Sherwin-Williams traffic paint, which is made for pavement and for tires. Which product goes on your lot depends on the surface, the weather and how much traffic it carries, and we tell you what we plan to use when we quote the job.',
    'Lines are applied by machine. We run walk-behind and ride-on stripers. A striping machine holds a constant width and a straight edge over a long run, which a roller or a brush cannot do. Symbols and lettering are stenciled so that every arrow on the lot matches the next one. White and yellow are the standard colors for stalls and traffic markings.',
  ],
};

export const layout = {
  title: 'New layout or restripe: which one does your lot need?',
  intro:
    'A restripe repaints the lines you already have, in the same places. It fits a lot whose layout works and whose paint has faded. A new layout is measured from scratch. It fits new pavement, or a lot where the stalls, aisles or traffic flow no longer work for the way the property is used.',
  columns: ['', 'Restripe', 'New layout'],
  rows: [
    ['What happens', 'Existing lines are cleaned and repainted where they are', 'Stalls, aisles and markings are measured and marked, then painted'],
    ['Fits', 'Faded paint on a layout that works', 'New asphalt, or a lot that needs a different stall count or traffic flow'],
    ['After sealcoating', 'Lines go back where they were', 'A chance to change the layout, since the old lines are covered'],
    ['What to bring to the estimate', 'Nothing, we follow what is there', 'A site plan if you have one, and what is not working today'],
  ],
  after: ['We do both. We also take partial restripes, when only a few stalls or one faded lane need paint.'],
};

// Frecuencia y precio comparten sección (Duo): cada bloque conserva su H2 y abre con su cifra.
export const planning = [
  {
    id: 'how-often',
    title: 'How often should a parking lot be restriped?',
    // Leyenda de la cifra redactada al maquetar, a partir de la primera frase del bloque
    stat: { value: '1 to 2 years', label: 'between restripes' },
    paragraphs: [
      'We recommend restriping a parking lot every 1 to 2 years. A quiet office lot holds its lines longer than a drive-through or a grocery entrance. A lot also needs new lines after every sealcoat, because the sealer covers the paint.',
      'That ties striping to the sealcoating cycle. We recommend sealing a commercial lot every 3 to 4 years, sooner with heavy traffic, and the lot is restriped each time. Between seals, the lanes that take the most turning traffic fade first.',
      `Traffic and sun do most of the wear. Summers in the Treasure Valley are hot and bright, and the same sun that bleaches asphalt works on paint. Our post on ${a('/what-affects-parking-lot-line-striping-longevity-treasure-valley/', 'what affects parking lot line striping longevity in the Treasure Valley')} goes through each factor.`,
    ],
  },
  {
    id: 'cost',
    title: 'What does parking lot striping cost?',
    stat: { value: '$500 to $1,200', label: 'most striping jobs' },
    paragraphs: [
      'Most of our parking lot striping jobs run from $500 to $1,200. Striping is priced by the job, and the quote depends on how many stalls and markings there are, whether it is a restripe or a new layout, how many stencils the lot needs and how much cleaning the surface takes. Estimates are free. We see the lot first, and the quote comes in writing after the visit, before any work is scheduled.',
    ],
    listTitle: 'What moves the number:',
    list: [
      'More stalls and longer runs mean more paint and more time.',
      'Measuring and marking a layout from scratch takes longer than following old lines.',
      'Arrows, numbers and lettering are stenciled and counted one by one.',
      'A dirty lot or one with flaking old paint needs more prep.',
    ],
    outro: [
      'Small jobs have a $500 minimum charge. If the lot is also due for sealing, the sealcoating and the striping go on one proposal, each as its own line. We accept most payment methods. Ask about financing when you request your estimate.',
    ],
  },
];

export const audiences = {
  title: 'Striping for businesses, property managers and HOAs',
  items: [
    {
      art: ill.propRetail,
      title: 'Retail and restaurants',
      html: 'Customers judge the lot before they reach the door. Clear stalls and arrows keep cars moving through a busy entrance or a drive-through lane.',
    },
    {
      art: ill.propHoa,
      title: 'Property managers',
      html: `Striping is one line in a longer list that includes sealing, cracks and potholes. Our ${a('/parking-lot-maintenance/', 'parking lot maintenance')} page lays out how those jobs fit on one schedule.`,
    },
    {
      art: ill.propChurch,
      title: 'Churches, offices and HOAs',
      html: 'These lots fill and empty all at once. Lines that are easy to read keep that orderly, and a restripe is a small job next to sealing or paving.',
    },
    {
      art: ill.propIndustrial,
      title: 'Industrial yards',
      html: 'Employee parking, truck lanes and no-parking areas need to be marked where drivers can see them from a cab.',
    },
  ],
};

export const areas = {
  title: 'Where we stripe parking lots in the Treasure Valley',
  text: 'We are based in Nampa and stripe parking lots in seven cities across Ada and Canyon counties. Each city has its own page with the services we offer there.',
};

export const jobs = {
  title: 'Recent parking lot striping jobs',
  // Una foto por trabajo, con su pie (figcaption del contenido)
  photos: [images.caseChurch, images.caseEagle],
  items: [
    {
      title: 'Church parking lot in Boise',
      html: `The church needed every existing marking repainted in the same place, so drivers and people on foot could read the lot again. It was a full restripe to the existing layout. The job took 1 to 2 days. We cleaned the old stall lines with a power blower, then repainted the white stall lines across the perimeter, center and tree-island bays and a yellow hatched crosswalk from the stalls to the building walkway. The details are in the ${a('/case-studies/church-parking-lot-striping-boise/', 'church parking lot striping case study')}.`,
    },
    {
      title: 'Eagle Forest Products in Eagle',
      html: `We sealed 11,022 square feet with two coats and then restriped the lot. More jobs are in our ${a('/case-studies/', 'case studies')}.`,
    },
  ],
};

export const faq = [
  {
    q: 'Can you do parking lot striping right after sealcoating?',
    a: 'Yes, once the sealer has cured. Our crew stripes a sealed lot at least 24 hours after the final coat, or 36 to 48 hours after it when the weather is cool, cloudy or humid or the lot is shaded.',
  },
  {
    q: 'How long does parking lot striping need to dry before cars can park?',
    a: 'Waterborne traffic paint typically takes light traffic within 30 minutes to 2 hours, depending on the product, the temperature and the humidity. We tell you the reopening time before we start, so you can let tenants and customers know.',
  },
  {
    q: 'Does line striping have to be done while the lot is empty?',
    a: 'The area being painted has to be clear of cars, and it stays closed until the paint is dry. Tell us your business hours and your busiest days at the estimate. If the job needs it, we stripe at night or on a weekend.',
  },
  {
    q: 'Is your line striping covered by a warranty?',
    a: 'Yes. Every striping job comes with our 2-year written workmanship warranty, the same one that covers our sealcoating, crack filling and patching.',
  },
  {
    q: 'Do you take on small parking lot striping jobs?',
    a: 'Yes, including a partial restripe of a few stalls. Small jobs have a $500 minimum charge.',
  },
  {
    q: 'Do you paint ADA stalls, fire lanes and EV charging stalls as part of parking lot striping?',
    a: 'Yes. We paint accessible stalls and access aisles, fire lanes, warehouse floor lines, EV charging stalls and logo stencils, with a restripe or as their own job.',
  },
  {
    q: 'Which cities do you cover for parking lot striping?',
    a: 'Nampa, Boise, Meridian, Caldwell, Eagle, Kuna and Star, all in the Treasure Valley.',
  },
  {
    q: 'Is Superior Striping licensed and insured for parking lot striping?',
    a: 'Yes. We are licensed and insured, and we are a family-owned, veteran-owned company based in Nampa.',
  },
];

export const closing = {
  title: 'Get a free striping estimate',
};
