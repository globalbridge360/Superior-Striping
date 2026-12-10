// Contenido de /sealcoating/. Texto literal de contenido/02-servicios/sealcoating.md (actualizado el 2026-11-29).
// No se edita aquí: se corrige en ese archivo y se vuelve a copiar.
// Los párrafos con enlaces van escritos en la página (slots); aquí queda lo que entra por props.

// Enlace dentro de una frase (clase global .text-link)
const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Asphalt Sealcoating in the Treasure Valley | Superior Striping',
  description:
    'We seal gray, dried-out asphalt: most lots in 1 to 2 days, driveways in 3 to 6 hours. Two coats and a 2-year written warranty. Get a free estimate.',
  h1: 'Asphalt Sealcoating',
  ogTitle: 'Asphalt Sealcoating in the Treasure Valley | Superior Striping',
  ogDescription:
    'What sealcoating is, how we apply it, when the season runs and what it costs next to an overlay or a repave. Two coats and a 2-year written warranty.',
  dateModified: '2026-12-07',
  serviceDescription:
    'Two coats of cold-applied, water-based asphalt emulsion sprayed over asphalt that has been cleaned to bare surface and crack filled with hot rubber, for parking lots and driveways in the Treasure Valley.',
};

export const hero = {
  lead: 'We seal most commercial lots in 1 to 2 days and driveways in 3 to 6 hours, with a 2-year written warranty. Superior Striping applies asphalt sealcoating to parking lots and driveways across the Treasure Valley: the surface cleaned down to bare asphalt, cracks filled with hot rubber, edges cut in by brush and two sprayed coats of commercial-grade sealer. We call back within one business day, the on-site estimate is free, and you get a written quote before any work is scheduled.',
  facts: ['Two coats standard', '2-year written warranty', 'Season: May 15 to October 15'],
};

export const whatIs = {
  title: 'What is asphalt sealcoating?',
  paragraphs: [
    'Sealcoating is a protective coating applied over sound asphalt to keep out water, sun, oil and traffic wear. We use a cold-applied, water-based asphalt emulsion, sprayed in two coats after the cracks are filled. It restores a uniform black surface and slows the drying and cracking that send a parking lot or driveway toward replacement.',
    'Scott Mitchell, who owns the company, puts it this way: "It literally does what it says. It seals out the weather." Water getting into the base is the main reason pavement fails. Sealer closes the surface, and it also covers the fine stress cracks that are too small to take rubber. Those hairline cracks are where potholes start.',
    'Asphalt that is sealed on a regular cycle can last roughly three times as long as asphalt that is left alone. You may also see the service written as seal coating or asphalt sealing. It is the same work.',
  ],
};

export const rightCall = {
  title: 'When sealcoating is the right call, and when it is not',
  intro: 'Sealer protects asphalt that is still structurally sound. It is the right call when:',
  items: [
    { text: 'The surface has gone gray and dry but is not breaking up' },
    { text: 'The cracks are narrow enough to fill, up to about half an inch wide' },
    { text: 'The last coat has worn thin and you can see more bare asphalt than sealer' },
    { text: 'The pavement is at least 6 months old' },
  ],
  wrongLabel: 'It is the wrong call when:',
  wrong: [
    `The asphalt is alligatored or broken up. That is a structural failure, and it needs ${a('/asphalt-patching/', 'asphalt patching')} or ${a('/asphalt-paving/', 'repaving')} first.`,
    'The asphalt is brand new. It has to set for 6 months to a year before its first coat.',
    'The weather is cold or wet. Sealer put down outside the temperature window flakes and does not bond.',
  ],
  outro:
    'If your pavement is past what sealcoating can do, we tell you before you spend the money. Some owners still want it blacked out for looks, and we will do that, but we say plainly that crack fill will not fix everything and that the surface should probably be repaved.',
};

export const howItWorks = {
  title: 'How it works, from first call to finished job',
  steps: [
    { text: 'You send the form, or call or text (208) 249-2183. We call back within one business day, Monday to Friday 8 am to 8 pm.' },
    { text: 'We set a time to walk the lot or driveway. The estimate is free.' },
    { text: 'You get a written quote after the visit, before any work is scheduled.' },
    { text: 'We put the job on the schedule. In June the wait runs 2 to 3 weeks. A typical driveway takes 3 to 6 hours, and you can walk on it after 2 hours and drive on it after 24.' },
  ],
};

export const include = {
  title: 'What does a sealcoating job include?',
  paragraphs: [
    'A sealcoating job includes scratching out the edges, brooming and blowing the surface down to bare asphalt, filling cracks up to about half an inch wide with hot rubber, cutting in the edges by brush and spraying two coats of sealer. The work carries a 2-year written workmanship warranty.',
  ],
  notLabel: 'Not part of the sealcoating, and quoted as separate work:',
  not: [
    'Patching broken or alligatored areas',
    'Repainting the lines. It goes on the same proposal as its own line, and we paint at least 24 hours after the final coat.',
    'Small jobs have a $500 minimum charge.',
  ],
  claim: 'To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

export const process = {
  title: 'How we sealcoat asphalt, step by step',
  intro: "Four of the six steps happen before any sealer leaves the tank. Scott's rule for the crew is short:",
  quote: '"Sealcoat doesn\'t stick to dirt."',
  steps: [
    { text: 'Scratch out the edges. Grass and dirt that have grown over the asphalt get cut back so the sealer reaches the real edge.' },
    { text: 'Broom the surface with wire brooms to loosen packed dirt and grit.' },
    { text: 'Clean out the cracks.' },
    { text: 'Blow everything off with heavy-duty blowers, down to bare asphalt.' },
    { html: `Fill the cracks with hot rubber. This is the same ${a('/crack-filling/', 'asphalt crack filling')} we do as a standalone service, and it is part of every sealcoating job.` },
    { text: 'Cut in the edges by brush where asphalt meets concrete, then spray the body of the surface. Two coats.' },
  ],
  outro: 'Larger jobs than a typical driveway run up to 8 hours.',
};

export const sealer = {
  title: 'What sealer do we use for sealcoating?',
  paragraphs: [
    'We use a commercial-grade, cold-applied, water-based asphalt emulsion made by SealMaster and mixed at the batch plant. The filler is pulverized slate instead of sand, and the mix includes bonding agents, fiberglass and dye. We apply two coats on every job. We do not use hot tar, and we do not do chip seal.',
    'Hot tar is what road crews use to chip seal roads. It is a different treatment from sealcoating, and people confuse the two all the time.',
    'The slate matters. Under a microscope slate lies flat in the coating, while sand rolls. Scott has not run into a driveway that needed sand added. And because the sealer is dialed in to spec at the plant, it is a different product from the buckets sold at a hardware store.',
    'Plenty of contractors spray one coat. Two is our standard because it holds up better. We do not sell three or four coats, which is more than the surface needs.',
    'The equipment is simple: a spray system for the body of the lot or driveway, brushes for the edges, wire brooms, heavy-duty blowers and a hot rubber applicator for the cracks.',
  ],
};

// Momento propio: los tiempos de una capa, en cifras. Las cifras salen del texto; las leyendas (title) son un resumen
// redactado al maquetar, y el texto literal va completo en la misma sección.
export const cure = {
  title: 'How long does sealcoating take to cure?',
  intro:
    'You can walk on fresh sealcoating after about 2 hours and drive or park on it after 24 hours. Those times are the same in summer and fall, because we only seal inside the right temperature window. Shaded areas set up more slowly, so give them a little longer.',
  figures: [
    { figure: '2', unit: 'hours', title: 'To walk on it' },
    { figure: '24', unit: 'hours', title: 'To drive or park on it' },
    { figure: '2', unit: 'years', title: 'At its darkest' },
    { figure: '3 to 4', unit: 'years', title: 'Between coats' },
  ],
  after: [
    'Those are the times we plan on for a driveway. A commercial lot is a bigger surface with more traffic, and a sealed lot typically stays closed to vehicles for 24 to 48 hours. We can seal a lot in 2 or 3 phases so part of it stays open.',
    'The sealer comes out very dark. It looks its best for the first two years and starts to mellow in years three and four.',
  ],
};

export const season = {
  title: 'When is sealcoating season in the Treasure Valley?',
  paragraphs: [
    'Sealcoating season in the Treasure Valley runs from May 15 to October 15. The sealer needs a daytime high around 70°F and an overnight low of 40°F or warmer. October 15 is our cutoff. Sealer applied in cold or wet conditions flakes and does not bond.',
  ],
  // Cifra del primer párrafo; la leyenda resume la misma frase
  stat: { value: '70°F', label: 'daytime high, with nights at 40°F or warmer' },
  closing: 'The schedule usually fills up in June, and the wait runs 2 to 3 weeks. If you want a date early in the season, call in spring.',
};

export const often = {
  title: 'How often should asphalt be sealcoated?',
  intro:
    'We recommend sealcoating every 3 to 4 years. A surface that carries a lot of traffic needs it sooner. That interval matches how the coating ages: it stays dark for about two years and fades over the next two. Cracks that open between coats should be filled as they appear.',
  before: [
    'Winters in the Treasure Valley are not especially hard, so freeze and thaw is not what wears pavement out here. The sun is. Hot summers bleach the surface, dry the oils out of the asphalt and can soften it along the edges.',
    'Three signs tell us a surface is due:',
  ],
  items: [
    { text: 'Little of the previous sealcoat is left on the surface' },
    { text: 'The asphalt looks pitted or rough instead of smooth' },
    { text: 'Dirt is collecting where the asphalt meets the concrete' },
  ],
};

export const cost = {
  title: 'Is sealcoating cheaper than resurfacing or repaving?',
  intro:
    'Yes, by a wide margin. Sealcoating runs from about $0.25 to $1.50 per square foot, depending on prep. An overlay runs about $3 per square foot and a full repave about $4. Those are ballpark figures, and every job is quoted on site. Sealer only makes sense while the asphalt underneath is still sound.',
  columns: ['Option', 'Ballpark cost', 'When it is the right call'],
  rows: [
    ['Sealcoating', 'About $0.25 to $1.50 per sq ft, depending on prep', 'The asphalt is structurally sound and needs protecting'],
    [a('/asphalt-paving/', 'Resurfacing (overlay)'), 'About $3 per sq ft', 'The surface is worn but the base is still sound'],
    ['Full repave', 'About $4 per sq ft', 'The pavement is alligatored or cracked beyond what sealer can do'],
  ],
  after: [
    'A dirty surface, a lot of deep cracks and overgrown edges all add prep time, and prep is most of what moves a quote. The quote comes in writing after we walk the site, before any work is scheduled. We accept most payment methods. Ask about financing when you request your estimate.',
    'Our <a class="text-link" href="/sealcoating-cost/">sealcoating cost</a> guide breaks the numbers down for driveways and parking lots.',
  ],
};

export const audience = {
  title: 'Sealcoating for parking lots and driveways',
  paragraphs: ['The process is the same on a commercial lot and a home driveway. What changes is what surrounds the job.'],
  house: 'For a home, our <a class="text-link" href="/driveway-sealcoating/">driveway sealcoating</a> page covers what to do before the crew arrives and how to keep the coating looking good.',
  // Leyenda de la foto del caso, de la tabla de imágenes del contenido
  card: { title: 'Eagle Forest Products', text: 'Eagle: two coats of sealer and a full restripe.' },
  review: {
    quote: "I've had many asphalt sealers do work for me but this one is the best! Did a great job of filling the cracks and the sealer they use is superb! Great job.",
    source: 'Jim Z, on Google, June 2026',
  },
};

export const areas = {
  title: 'Where we sealcoat in the Treasure Valley',
  text: 'We are based in Nampa and seal asphalt in seven cities across Ada and Canyon counties. Each city page lists the work we do there.',
  after: 'The season, the cure times and the two-coat standard are the same whether the job is in Nampa, Boise or Meridian. For large jobs we travel outside the valley, including McCall.',
};

export const faq = [
  {
    q: 'Does sealcoating prevent potholes?',
    a: 'Yes. Sealer covers the fine stress cracks where potholes start and keeps water out of the base, but it will not repair a pothole that has already opened.',
  },
  {
    q: 'Is sealcoating sprayed or squeegeed?',
    a: 'Both. We brush the edges by hand where the asphalt meets concrete, then spray the body of the surface.',
  },
  {
    q: 'Does sealcoating fill cracks in asphalt?',
    a: 'No. Sealer only covers hairline stress cracks, so anything up to about half an inch wide is cleaned out and filled with hot rubber before we seal.',
  },
  {
    q: 'What happens if sealcoating is applied in cold or wet weather?',
    a: 'It flakes and does not bond. Sealer needs a daytime high near 70°F and nights no colder than 40°F, which is why our season ends October 15.',
  },
  {
    q: 'Why does sealcoating have a reputation as a scam?',
    a: 'Because of door-knocking operators who offer a deal today and spray watered-down sealer. Ask any sealcoating contractor if they are insured, if they give a written warranty and how many years they have been in business.',
  },
  {
    q: 'Does sealcoating make old asphalt look new?',
    a: 'It makes it black again, and it stays very dark for about two years. It does not level a rough surface or hide broken pavement.',
  },
  {
    q: 'Is Superior Striping licensed and insured for sealcoating work?',
    a: 'Yes. We are licensed and insured, and every sealcoating job carries a 2-year written workmanship warranty.',
  },
];

export const closing = {
  title: 'Get a sealcoating estimate',
};
