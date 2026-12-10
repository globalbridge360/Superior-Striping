// Contenido de /asphalt-patching/. Texto literal de contenido/02-servicios/asphalt-patching.md
// (actualizado el 2026-11-29). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.

import { illustrations as ill } from './illustrations';

// Enlace dentro de una frase (clase global .text-link)
const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Asphalt Repair & Patching | 4.9 on Google - Superior Striping',
  description:
    'We patch potholes and failed asphalt across the Treasure Valley. Drive on it in 1 to 4 hours, 2-year written warranty. Get a free estimate today.',
  h1: 'Asphalt Repair & Patching',
  ogTitle: 'Asphalt Repair & Patching | Superior Striping',
  ogDescription:
    'Potholes, alligator cracking, sunken spots and broken edges cut out and replaced with new asphalt. Parking lots and driveways in the Treasure Valley.',
  dateModified: '2026-12-07',
  serviceDescription:
    'Asphalt repair and patching for parking lots and driveways in the Treasure Valley: potholes, alligator cracking, sunken spots and broken edges are replaced with new asphalt without repaving the whole surface.',
};

// El párrafo del hero va en dos partes: las dos primeras frases bajo el H1 y las dos últimas en la tarjeta.
export const hero = {
  lead: 'You can drive on a patch 1 to 4 hours after we finish, and every job has a 2-year written warranty. Most lots stay open while we work. Superior Striping does asphalt repair on parking lots and driveways across the Treasure Valley: pothole repair, asphalt patching of sunken or broken sections, and failed edges. We replace the part of the pavement that has failed and leave the rest alone.',
  aside:
    'We call back within one business day, the on-site estimate is free, and you get a written quote before any work is scheduled. We are family-owned and veteran-owned, based in Nampa, licensed and insured.',
  facts: ['2-year written warranty', 'Free estimates', 'Parking lots and driveways'],
};

export const whatIs = {
  title: 'What is asphalt patching?',
  paragraphs: [
    'Asphalt patching is replacing a failed section of pavement with new asphalt without repaving the whole lot or driveway. It is the repair for potholes, alligator cracking, sunken spots, broken edges and utility cuts. A patch makes the surface safe to drive and walk on again and keeps the damage from spreading into the pavement around it.',
    'Asphalt repair is a wide term. On this page it means patching: work on a section. Single cracks are a smaller job, and a surface that has failed everywhere is a bigger one.',
  ],
};

export const when = {
  title: 'When does asphalt need patching instead of crack filling or repaving?',
  intro:
    'Patching fits when the damage is in one place. Cracks up to about half an inch wide can be filled with hot rubber. From half an inch up, and for potholes, alligator cracking and sunken spots, the section needs a patch. When the whole surface has failed, patching stops making sense and the honest answer is repaving.',
  columns: ['What you see', 'What it needs'],
  rows: [
    ['Single cracks up to about 1/2 inch wide', `${a('/crack-filling/', 'Asphalt crack filling')} with hot rubber`],
    ['Cracks about 1/2 inch and wider, broken edges', 'Asphalt patching'],
    ['Potholes', 'Pothole repair: the hole and the weak asphalt around it are replaced'],
    ['Alligator cracking in one area', 'Patching: the section is cut out and replaced'],
    ['A sunken spot or a utility cut', 'Patching, with the base rebuilt where it has settled'],
    ['Sound asphalt that has gone gray', `${a('/sealcoating/', 'Sealcoating')}, not a patch`],
    ['Alligator cracking and failure across the whole surface', `${a('/asphalt-paving/', 'Repaving')}. We will tell you, and the decision is yours`],
  ],
};

export const howItWorks = {
  title: 'How it works, from first call to finished patch',
  steps: [
    { text: 'You send the form or call (208) 249-2183. We call back within one business day, Monday to Friday 8 am to 8 pm.' },
    { text: 'We set a time to walk the lot or driveway and see how deep the damage goes. The estimate is free.' },
    { text: 'You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the job on the schedule and do the repair. The patch stays coned off, and we tell you on the day when it can reopen.' },
  ],
};

export const methods = {
  title: 'Asphalt repair methods',
  intro: 'We do three kinds of asphalt repair. Which one fits your pavement is decided on site, after we see how deep the damage goes.',
  columns: ['Method', 'What it is', 'Where it fits'],
  rows: [
    ['Remove and replace (full depth)', 'The failed area is saw-cut, dug out and rebuilt from the base up', 'Sunken spots, alligator cracking, potholes that keep coming back. The most durable repair'],
    ['Surface patch', 'New asphalt is placed over the damaged area', 'Surface damage over a base that is still sound'],
    ['Pothole repair', 'The hole is cleaned and filled with asphalt mix, hot or cold', 'Single potholes'],
  ],
  after: [
    'A common mistake is cold-patching a structural failure. If the base under the pavement has given way, new asphalt on top of it will sink the same way the old asphalt did.',
    'We work with hot-mix asphalt, cold mix and tack coat, and the equipment is our own: saw, roller and skid steer.',
  ],
};

// Los cinco pasos del trabajo de Maverik: el contenido los trae como "Título. Frase."
export const process = {
  title: 'How is a full-depth asphalt patch done?',
  intro:
    'A full-depth patch starts with a saw cut around the failed area. The broken asphalt comes out, the base is rebuilt and compacted, and new hot-mix asphalt is placed and rolled. That is how we repaired a sunken section along the curb at a Maverik gas station in Boise.',
  lead: 'On that job the steps were:',
  steps: [
    { title: 'Mark and saw-cut', text: 'The crew marked a rectangle around the sunken area and cut straight vertical edges.' },
    { title: 'Dig out', text: 'The broken asphalt came out with a tracked skid steer and hand shovels.' },
    { title: 'Rebuild the base', text: 'New aggregate base was brought in, leveled and compacted to an even height.' },
    { title: 'Pave and compact', text: 'Hot-mix asphalt was raked up to the curb line and compacted with a double drum roller.' },
    { title: 'Cone it off', text: 'The patch stayed coned off while it cooled.' },
  ],
};

export const includes = {
  title: 'What an asphalt repair job includes',
  // "A 2-year written workmanship warranty", cuarto ítem de la lista, también como cifra bajo el título
  stat: { value: '2', label: 'year written workmanship warranty' },
  included: [
    'The failed section taken out and replaced with new asphalt',
    'The base rebuilt where it has settled',
    'The patch coned off until it can reopen',
    'A 2-year written workmanship warranty',
  ],
  excludedLabel: 'Not included, and quoted as separate work:',
  excluded: ['Filling single cracks in the rest of the surface', 'Sealcoating after the patch', 'Repainting the lines once the repairs are done'],
  minimum: 'Small jobs have a $500 minimum charge.',
  claim: 'To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

export const potholes = {
  title: 'Why do potholes form in Treasure Valley asphalt?',
  paragraphs: [
    'Potholes start as cracks. Water gets into the crack and soaks the base, and in winter it freezes, expands and breaks the asphalt from below. Traffic knocks the loose pieces out and the hole grows. In the Treasure Valley the sun adds to it: asphalt dries out, turns brittle and cracks sooner.',
    'That is why pothole repair and prevention are two different jobs. A patch fixes the hole. Filling cracks and sealcoating keep the next one from starting: sealer covers the fine stress cracks that are too narrow to fill with rubber, and those are where potholes begin.',
  ],
  link: `If you are deciding between the two repairs, our post on ${a('/asphalt-patching-vs-crack-filling-boise-id/', 'whether a Boise parking lot needs asphalt patching or crack filling')} compares them.`,
};

export const cost = {
  title: 'How much does asphalt repair cost?',
  paragraphs: [
    'We look at the damage on site, and the estimate is free. The asphalt repair quote comes in writing after the visit, before any work is scheduled. The price depends on how many patches there are, how big and how deep they are, and whether the base under them has to be rebuilt. Patching a failed section costs less than repaving, which runs about $4 per square foot as a ballpark.',
    `For comparison, ${a('/asphalt-paving/', 'an overlay')} runs about $3 per square foot and sealcoating about $0.25 to $1.50, depending on prep. Those are ballpark figures; every job is quoted on site.`,
    'As a general reference, U.S. home-cost guides put asphalt driveway repairs at about $2 to $5 per square foot, and a single pothole or saw-cut patch at roughly $150 to $400. Those are national figures for small residential repairs, not our rates. A full-depth patch with a rebuilt base costs more per square foot than a surface patch.',
    'We accept most payment methods. Ask about financing when you request your estimate.',
  ],
  link: `More on what moves the price: ${a('/asphalt-patching-cost-nampa-id/', 'How Much Does Asphalt Patching Cost in Nampa, ID?')}`,
};

// Dos temas vecinos del precio, en tarjetas bajo la prosa
export const decisions = [
  {
    id: 'patch-or-repave',
    title: 'Should you patch or repave?',
    paragraphs: [
      `Patch when the damage is in a few places and the rest of the pavement is sound. Repave when the surface is alligatored or cracked all over, because each patch will sit next to asphalt that is about to fail. Our rule of thumb: once alligator cracking covers 25 to 35 percent of the surface, ${a('/asphalt-paving/', 'repaving makes more sense')}. We tell you which one we are looking at, and the decision is yours.`,
      'Some owners patch the worst spots to get a few more years out of a lot before replacing it. That can be a reasonable call. We will tell you it is a stopgap and not a fix.',
    ],
  },
  {
    id: 'after-a-patch',
    title: 'What should happen after an asphalt patch?',
    paragraphs: [
      'A patch repairs one section. The pavement around it still needs care, so the usual order is: patch first, fill the cracks, sealcoat, then stripe. Sealcoating protects the new patch and the old asphalt together, and line striping always goes last, on top of the finished surface.',
      'Cars can drive on a new patch 1 to 4 hours after it goes down. We cone it off until then. A patch lasts 5 to 10 years, depending on the method: a full-depth patch lasts longest because the base is rebuilt, and a surface patch depends on what is under it.',
    ],
  },
];

// Los títulos de tarjeta ("Parking lots", "Driveways") salen del H2; los párrafos son literales.
export const audiences = {
  title: 'Asphalt repair for parking lots and driveways',
  items: [
    {
      art: ill.propRetail,
      title: 'Parking lots',
      html: `On a commercial lot, a pothole is a liability before it is a maintenance item: it is a trip hazard and it damages cars. Property managers usually call us for a few patches and then fold them into a larger plan with ${a('/line-striping/', 'parking lot striping')} once the repairs are done. Our ${a('/parking-lot-maintenance/', 'parking lot maintenance')} page lays out that plan.`,
    },
    {
      art: ill.propDriveway,
      title: 'Driveways',
      html: 'On a driveway, patching is usually one or two spots: a broken edge where a tire drops off the pavement, or a low spot that holds water. We look at the rest of the driveway at the same visit and tell you if anything else is close to failing. Once the patch has set, our <a class="text-link" href="/driveway-sealcoating/">driveway sealcoating</a> page explains how sealer protects it and the asphalt around it.',
    },
  ],
};

export const areas = {
  title: 'Where we repair asphalt',
  text: 'We patch asphalt in seven cities in Ada and Canyon counties, from Boise and Meridian to Caldwell, Eagle, Kuna and Star. Estimates are free in all of them.',
  extra: 'For large jobs we travel outside the valley, including McCall.',
};

export const faqTitle = 'Asphalt repair and patching questions';

export const faq = [
  {
    q: 'Do you do pothole repair on both parking lots and driveways?',
    a: 'Yes. On a commercial parking lot or a residential driveway the repair is the same: we take out the weak asphalt around the hole and replace it.',
  },
  {
    q: 'Why does a pothole come back after asphalt patching?',
    a: 'Usually because the cause is under the pavement. If the base is soft or water collects there, new asphalt on top will fail again.',
  },
  {
    q: 'Is hardware store cold patch a permanent asphalt repair?',
    a: 'In general, no. Bagged cold patch can get you through a season, but it does not fix a base that has failed and it tends to work loose under traffic.',
  },
  {
    q: 'How soon can cars drive on a new asphalt patch?',
    a: 'After 1 to 4 hours, depending on the size of the patch and the weather. A hot-mix patch has to cool before it takes traffic, so we cone it off and tell you on the day when it can reopen.',
  },
  {
    q: 'Can the parking lot stay open during asphalt patching?',
    a: 'In most cases, yes. A patch only closes the section being repaired, and we cone that off.',
  },
  {
    q: 'Can asphalt be patched in late fall in the Treasure Valley?',
    a: 'Often, yes, while the days are still mild. We patch with hot-mix asphalt from April to mid-November, when the asphalt plants close for the winter. Hot-mix asphalt needs warmth to compact: the Idaho Transportation Department, for one, requires 40 degrees and rising for its paving. Call before the cold sets in and we will tell you if there is still time this year.',
  },
  {
    q: 'Are asphalt patches covered by the 2-year warranty?',
    a: 'Yes. Patching carries our 2-year written workmanship warranty, the same as the rest of our work.',
  },
  {
    q: 'Is Superior Striping licensed and insured for asphalt repair?',
    a: 'Yes. We are licensed and insured, and the asphalt repair estimate is free.',
  },
];

export const closing = {
  title: 'Get an asphalt repair estimate',
};
