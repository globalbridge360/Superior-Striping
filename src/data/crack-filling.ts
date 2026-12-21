// Contenido de /crack-filling/. Texto literal de contenido/02-servicios/crack-filling.md
// (actualizado el 2026-11-29). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.

import { illustrations as ill } from './illustrations';

// Enlace dentro de una frase (clase global .text-link)
const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Asphalt Crack Filling & Sealing | Superior Striping',
  description:
    'Hot rubber crack filling that keeps water out of the base, for Treasure Valley lots and driveways. 2-year written warranty. Get a free estimate.',
  h1: 'Asphalt Crack Filling & Crack Sealing',
  ogTitle: 'Asphalt Crack Filling & Crack Sealing | Superior Striping',
  ogDescription:
    'We clean each crack, blow it out and fill it with hot rubber before water reaches the base. Parking lots and driveways across the Treasure Valley.',
  dateModified: '2026-12-07',
  serviceDescription:
    'Asphalt crack filling with hot rubber for parking lots and driveways in the Treasure Valley: cracks up to about half an inch wide are cleaned, blown out and filled flush so water cannot reach the base.',
};

// El párrafo del hero va en dos partes: las dos primeras frases bajo el H1 y las dos últimas en la tarjeta.
export const hero = {
  lead: 'We call back within one business day and fill cracks with hot rubber under a 2-year written warranty. Superior Striping does asphalt crack filling with hot rubber on parking lots and driveways across the Treasure Valley. We clean each crack out, blow it clear and fill it flush, so water stays out of the base before winter gets to it.',
  aside:
    'The on-site estimate is free, and you get a written quote before any work is scheduled. We are a family-owned, veteran-owned crew based in Nampa, licensed and insured.',
  facts: ['Hot rubber, for cracks up to about 1/2 inch', '2-year written warranty', 'Free estimates'],
};

export const whatIs = {
  title: 'What is asphalt crack filling?',
  paragraphs: [
    'Asphalt crack filling is cleaning out a crack in the pavement and filling it with hot rubber sealant so water cannot reach the base underneath. We use it on cracks up to about half an inch wide. It costs far less than patching or repaving, and it is the first repair most parking lots and driveways need.',
    'Water is what ruins asphalt. It runs into an open crack, soaks the base, and in a Treasure Valley winter it freezes and pushes the crack wider. A crack that is left open for a few seasons turns into a pothole, and a pothole is a patching job.',
    'People call this work crack filling, crack sealing or asphalt crack repair. On our jobs they are the same thing: a cleaned crack filled with hot-pour rubber.',
  ],
};

// Momento propio: el límite de media pulgada. La regla resume las tres primeras filas de la tabla.
export const threshold = {
  title: 'When is crack filling the right repair, and when is it not?',
  intro:
    'Crack filling is the right repair for single cracks up to about half an inch wide in pavement that is otherwise sound. Once a crack reaches half an inch or more, the area usually needs patching. Alligator cracking, potholes and sunken spots are structural failures, and rubber poured into them will not hold the pavement together.',
  figure: { value: '1/2', unit: 'inch', label: 'Hot rubber, for cracks up to about 1/2 inch' },
  scaleLabel:
    'Crack width scale: fine stress cracks get sealcoating, single cracks up to about 1/2 inch wide get crack filling, and cracks about 1/2 inch and wider get patching.',
  zones: [
    { see: 'Fine stress cracks', needs: 'Sealcoating' },
    { see: 'Up to about 1/2 inch', needs: 'Crack filling', active: true },
    { see: '1/2 inch and wider', needs: 'Patching' },
  ],
  mark: '1/2 inch',
  columns: ['What you see', 'What it needs'],
  rows: [
    ['Fine stress cracks, too narrow to take rubber', `${a('/sealcoating/', 'Asphalt sealcoating')} covers them`],
    ['Single cracks up to about 1/2 inch wide', 'Crack filling with hot rubber'],
    ['Cracks about 1/2 inch and wider, or with broken edges', a('/asphalt-patching/', 'Asphalt patching')],
    ['Alligator (spiderweb) cracking, potholes, sunken spots', 'Patching: the section is cut out and replaced'],
    ['Cracking and failure across the whole surface', `${a('/asphalt-paving/', 'Repaving')}. We will tell you, and the decision is yours`],
  ],
  highlight: 1,
  after: [
    'We would rather tell you a surface is past crack filling than sell you a repair that will not last. If we look at your lot or driveway and the honest answer is a patch or new asphalt, that is what you will hear from us.',
  ],
};

export const process = {
  title: 'How do we fill asphalt cracks?',
  intro:
    'We scratch out the edges of each crack and broom the surface with wire brooms, then blow the cracks clean with heavy-duty blowers. Hot rubber goes in next and is leveled flush with the pavement. The cleaning is the part that decides how long the repair lasts, because rubber does not stick to dirt.',
  steps: [
    { title: 'Scratch and broom', text: 'The edges of each crack are whipped out and the surface is swept with wire brooms.' },
    { title: 'Blow the cracks clean', text: 'Heavy-duty blowers clear the dust, sand and loose asphalt out of the crack.' },
    { title: 'Fill with hot rubber', text: 'The sealant is poured into the crack while it is hot.' },
    { title: 'Level flush', text: 'The rubber is finished level with the pavement so it does not leave a ridge.' },
  ],
  closing: 'If the job includes sealcoating, the two coats of sealer go on after the cracks are filled.',
};

export const material = [
  {
    id: 'materials',
    title: 'What do we fill cracks with?',
    art: ill.cracksFirst,
    stat: { value: '3 to 5 years', label: 'of service for a rubberized crack seal in ordinary conditions, in Federal Highway Administration field studies' },
    paragraphs: [
      'We fill cracks with hot rubber: a hot-pour rubberized crack sealant, made by SealMaster, that is melted in a heated applicator and poured into the cleaned crack. It goes in hot, grips the sides of the crack, and stays flexible when the pavement moves with the temperature. Wire brooms and heavy-duty blowers do the prep.',
      'Flexibility is the reason for rubber. Asphalt swells in a July afternoon and shrinks on a January night, and a filler that goes hard will pull away from the sides of the crack. As a general rule in the trade, the pourable cold fillers sold in jugs at hardware stores do not hold up as long as hot-pour rubber.',
      'No crack filler is permanent. Federal Highway Administration field studies put rubberized crack seals at roughly 3 to 5 years of service in ordinary conditions, and 5 to 8 years with longer-lasting sealants. How long yours holds depends on how much the crack moves and how well it was cleaned.',
      'We do not do hot tar or chip seal. Those are road treatments, not crack repair.',
    ],
  },
  {
    id: 'with-sealcoating',
    title: 'Is crack filling included with sealcoating?',
    art: ill.sealerCoats,
    stat: { value: 'May 15 to October 15', label: 'Our sealcoating season' },
    paragraphs: [
      'Usually, yes. Crack filling is part of every sealcoating job we do. The cracks are cleaned, blown out and filled with hot rubber before the first of two coats of sealer goes on, and the filling is normally in the sealcoating quote. When it is not, for example on a surface with a lot of cracking, we tell you before the job and quote it as its own line. We also fill cracks on their own, without sealcoating, and we do that regularly.',
      'The order matters. Sealer is a coating, and it is too thin to bridge an open crack. If a lot is sealed over unfilled cracks, they show back through the new surface. Sealer does cover the fine stress cracks that are too narrow to take rubber, which is why the two jobs work together: rubber for the cracks you can see, sealer for the ones that are starting.',
      'Our sealcoating season runs from May 15 to October 15.',
    ],
  },
];

export const includes = {
  title: 'What does a crack filling job include?',
  stat: { value: '2\u2011year', label: 'written workmanship warranty' },
  paragraphs: [
    'A crack filling job includes scratching out the crack edges, wire-brooming the surface, blowing each crack clean, and pouring in hot rubber that is leveled flush with the pavement. The work carries a 2-year written workmanship warranty.',
  ],
  notIncludedLabel: 'Not included, and quoted as separate work:',
  notIncluded: [
    'Cracks about half an inch and wider, and alligator cracking. Those need patching.',
    'Sealcoating over the filled cracks, when the cracks are done on their own',
    'Small jobs have a $500 minimum charge.',
  ],
  claim:
    'To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

export const compare = {
  title: 'Crack filling compared with sealcoating, patching and repaving',
  columns: ['Repair', 'What it does', 'When it fits', 'Ballpark'],
  rows: [
    ['Crack filling', 'Seals single cracks with hot rubber', 'Cracks up to about 1/2 inch', 'Quoted on site'],
    ['Sealcoating', 'Coats the whole surface, two coats', 'Sound asphalt, every 3 to 4 years', 'About $0.25 to $1.50 per sq ft, depending on prep'],
    ['Asphalt patching', 'Replaces a failed section', 'Potholes, alligator cracking, wide cracks', 'Quoted on site'],
    [a('/asphalt-paving/', 'Overlay'), 'New layer over a sound base', 'Worn surface, good base', 'About $3 per sq ft'],
    ['Repaving', 'Tears out and replaces the pavement', 'Failure across the surface', 'About $4 per sq ft'],
  ],
  note: 'These are ballpark figures. Every job is quoted on site.',
};

export const planning = [
  {
    id: 'cost',
    title: 'How much does asphalt crack filling cost?',
    art: ill.timePrices,
    stat: { value: '$0.35 to $3.00', label: 'per linear foot across the U.S. National figures, not our rates.' },
    paragraphs: [
      'We look at the cracks on site, and the estimate is free. The quote for asphalt crack filling comes in writing after the visit, before any work is scheduled. The price depends on how many feet of crack there are, how wide and deep they run, and how much cleaning they need before the rubber goes in. Filling cracks costs far less than patching or repaving the same pavement later.',
      'As a general reference, crack filling in the U.S. typically runs from about $0.35 to $3.00 per linear foot. Manufacturer guidance puts typical crack sealing at $0.35 to $1.00 per linear foot, and home-cost guides list $1 to $3 for driveway work. Those are national figures, not our rates. Every job is quoted on site.',
      `For a sense of scale, ${a('/sealcoating-cost/', 'sealcoating runs about $0.25 to $1.50 per square foot')} depending on prep, an overlay about $3 and a full repave about $4.`,
      'We accept most payment methods. Ask about financing when you request your estimate.',
    ],
  },
  {
    id: 'season',
    title: 'When should cracks be filled in the Treasure Valley?',
    art: ill.timeSeason,
    stat: { value: 'March through November', label: 'when we fill cracks' },
    paragraphs: [
      'Fill cracks as soon as they show up, and always before sealcoating. In the Treasure Valley the deadline is winter: water in an open crack freezes, expands and widens it, and by spring a crack that could have been filled may need a patch. Crack filling done with sealcoating falls in our season, May 15 to October 15.',
      `Summer does its own damage here. The sun dries the oils out of asphalt and turns it gray and brittle, and brittle asphalt cracks. Our post on ${a('/why-asphalt-cracks-fast-idaho/', 'why asphalt cracks so fast in Idaho')} goes through the causes.`,
      'Crack filling on its own has a wider window than sealcoating. Hot-pour sealant can generally go down in cooler weather, as low as about 40°F, and manufacturer guidance for places with cold winters puts the ideal air temperature between 45°F and 65°F. In the Treasure Valley that mostly means spring and fall. We fill cracks from March through November.',
      'Hot-pour sealant typically needs 15 to 20 minutes to cool before it takes traffic. On the day of the job we tell you when your lot or driveway can be walked and driven on.',
    ],
  },
  {
    id: 'audiences',
    title: 'Crack filling for parking lots and driveways',
    art: [ill.propRetail, ill.propDriveway],
    paragraphs: [
      `On a commercial lot, crack filling is one of the smallest lines in the maintenance budget, and it protects the rest of it. Property managers usually schedule it with sealcoating and ${a('/line-striping/', 'parking lot striping')}, in that order: cracks, sealer, then paint. Our ${a('/parking-lot-maintenance/', 'parking lot maintenance')} page explains how the pieces fit into a yearly plan.`,
      `On a driveway, the cracks usually come up when a homeowner calls about ${a('/driveway-sealcoating/', 'sealcoating')}. We look at them during the estimate and tell you which ones take rubber and which ones are too wide. If you want to understand the repair before you call, read ${a('/asphalt-crack-repair-idaho-driveways/', 'how to repair cracks in an asphalt driveway')}.`,
    ],
  },
];

export const jobs = {
  title: 'Crack filling on real jobs',
  stat: { value: '1,555', label: 'linear feet of cracks filled at a retail plaza in Nampa' },
  first: `Crack filling is part of every sealcoating job, so it usually shows up inside a larger project. The case study on ${a('/case-studies/eagle-forest-products-sealcoating-striping/', 'industrial sealcoating and striping in Eagle')} shows one of those from start to finish, and our ${a('/case-studies/', 'case studies')} page has the rest.`,
  quote: 'Scott did a great job on sealing the cracks on my driveway. Show up when he said he would and left the project clean and complete.',
  quoteBy: 'Keith Bucher, on Google, May 2026',
  last: `At Vision Bioenergy Oilseeds in Nampa, the cracks were filled with hot rubber before two coats of sealer went over about 66,400 square feet. The write-up is in the case study on ${a('/case-studies/vision-bioenergy-asphalt-maintenance-nampa/', 'asphalt maintenance at an industrial site in Nampa')}. At a retail plaza in Nampa we filled about 1,555 linear feet of cracks before sealing and restriping the lot.`,
};

export const howItWorks = {
  title: 'How it works, from first call to filled cracks',
  steps: [
    { text: 'You send the form or call (208) 249-2183. We call back within one business day, Monday to Friday 8 am to 8 pm.' },
    { text: 'We set a time to walk the lot or driveway and look at the cracks. The estimate is free.' },
    { text: 'You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the job on the schedule and fill the cracks. On the day of the job we tell you when the surface can be walked and driven on again.' },
  ],
};

export const areas = {
  title: 'Where we fill asphalt cracks',
  text: 'We work in seven cities in Ada and Canyon counties, from Boise and Meridian out to Caldwell, Kuna, Eagle and Star. Estimates are free in all of them.',
  extra: 'For large jobs we travel outside the valley, including McCall.',
};

export const faq = [
  { q: 'How wide a crack can asphalt crack filling handle?', a: 'Up to about half an inch. A crack that wide or wider usually needs to be patched instead of filled.' },
  { q: 'Can crack filling fix alligator cracking?', a: 'No. Alligator cracking is a structural failure, and that section needs to be cut out and patched.' },
  { q: 'Will the cracks disappear after crack filling?', a: 'No. A filled crack is still a visible line of black rubber, which shows less on freshly sealed asphalt than on old gray pavement.' },
  { q: 'Is crack sealing different from crack filling?', a: 'Around here people use both names for the same call. Either way, we clean the crack and fill it with hot rubber.' },
  { q: 'Is crack filling covered by a warranty?', a: 'Yes. Crack filling carries the same 2-year written workmanship warranty as the rest of our work.' },
  { q: 'Do you fill cracks in concrete?', a: 'Yes. We fill cracks in concrete as well as in asphalt. Show us the slab during the estimate and we will tell you what the repair involves.' },
  { q: 'Is Superior Striping licensed and insured for crack filling work?', a: 'Yes. We are licensed and insured, and the crack filling estimate is free.' },
];

export const closing = {
  title: 'Get a crack filling estimate',
};
