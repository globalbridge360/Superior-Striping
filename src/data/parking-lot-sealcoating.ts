// Contenido de /parking-lot-sealcoating/. Texto literal de contenido/02-servicios/parking-lot-sealcoating.md
// (actualizado el 2026-11-29). No se edita aquí: se corrige en ese archivo y se vuelve a copiar.

import { illustrations as ill } from './illustrations';
import { images } from './images';

// Enlace dentro de una frase (clase global .text-link)
const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Commercial Parking Lot Sealcoating | Superior Striping',
  description:
    'We seal most commercial lots in 1 to 2 days, in phases if yours has to stay open. Crack filling first, 2-year written warranty. Get a free estimate.',
  h1: 'Commercial Parking Lot Sealcoating',
  ogTitle: 'Commercial Parking Lot Sealcoating | Superior Striping',
  ogDescription:
    'Two coats of commercial-grade sealer over a parking lot cleaned to bare asphalt, cracks filled with hot rubber, lines repainted. 2-year written warranty.',
  crumb: 'Parking Lot Sealcoating',
  dateModified: '2026-12-07',
  updated: 'Updated November 2026',
  serviceDescription:
    'Two-coat sealcoating for commercial parking lots, with the lot cleaned to bare asphalt, cracks filled with hot rubber and stall lines repainted after sealing.',
};

// El párrafo del hero va en dos partes: las dos primeras frases bajo el H1 y la tercera en la tarjeta.
export const hero = {
  lead: 'We seal most commercial lots in 1 to 2 days, in 2 or 3 phases if needed, with a 2-year written warranty. Two coats of commercial-grade sealer over a parking lot cleaned down to bare asphalt, with every crack filled in hot rubber first and the stall lines repainted by the same crew. Superior Striping seals lots across the Treasure Valley.',
  aside: 'We call back within one business day, the on-site estimate is free, and you get a written quote before any work is scheduled.',
  facts: ['Two coats standard', '2-year written warranty', 'Season: May 15 to October 15'],
};

export const included = {
  title: 'What is included in a parking lot sealcoating job?',
  intro:
    'A commercial sealcoating job covers the prep, the crack filling and two coats of sealer. We clean the parking lot to bare asphalt, fill the cracks with hot rubber, brush the edges by hand and spray the rest. Then the lot gets its lines back, as a separate line on the same proposal. All of it is covered by a 2-year written warranty.',
  items: [
    { text: 'Edges trimmed back and the whole surface wire-broomed' },
    { text: 'Cracks cleaned out and filled with hot rubber.', href: '/crack-filling/', linkLabel: 'Asphalt crack filling' },
    { text: 'The lot blown down to bare asphalt before any sealer' },
    { text: 'Edges cut in by brush, so no sealer lands on the concrete' },
    { text: 'Two sprayed coats of commercial-grade sealer' },
    { text: 'New stall lines once the sealer has cured, quoted as its own line on the same proposal.', href: '/line-striping/', linkLabel: 'Parking lot striping' },
    { text: 'A 2-year written warranty' },
  ],
  notIncludedLabel: 'Not included, and quoted as separate work:',
  notIncluded: [
    { text: 'Patching broken areas before the lot is sealed' },
    { text: 'Bollards and parking blocks', href: '/bollards-parking-blocks-signage/' },
    { text: 'Changes to the stall layout' },
  ],
  warranty:
    'The warranty covers the sealcoating, the crack filling and the striping. To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
};

export const howItWorks = {
  title: 'How does a parking lot sealcoating job go, from first call to reopened lot?',
  intro:
    'We call back within one business day, walk the lot for free and send a written quote before any work is scheduled. If you approve it, the job goes on the schedule, with a wait of 2 to 3 weeks in June. A sealed commercial lot typically reopens to light vehicles after 24 to 48 hours, and we can seal it in phases so part of it stays open.',
  steps: [
    'You send the form, or call or text (208) 249-2183. We call back within one business day, Monday to Friday 8 am to 8 pm.',
    'We set a time to walk the lot. The estimate is free.',
    'You get a written quote after the visit, before any work is scheduled.',
    'We put the job on the schedule. In June the wait runs 2 to 3 weeks. Each sealed section typically stays closed to vehicles for 24 to 48 hours.',
  ],
};

export const process = {
  title: 'How we sealcoat a commercial parking lot',
  intro: 'Six steps, and four of them happen before any sealer leaves the tank.',
  quote: 'The rule on our crew is "Sealcoat doesn\'t stick to dirt."',
  steps: [
    { title: 'Scratch out the edges', text: 'Grass and dirt that have crept over the asphalt get cut back, so the sealer reaches the real edge of the parking lot.' },
    { title: 'Broom the surface', text: 'Wire brooms loosen the packed dirt and grit that a blower alone leaves behind.' },
    { title: 'Clean out the cracks', text: 'Every crack is cleared of weeds and debris. Rubber only holds on clean asphalt.' },
    { title: 'Blow the lot off', text: 'Heavy-duty blowers take the parking lot down to bare asphalt, curb to curb.' },
    { title: 'Fill the cracks with hot rubber', text: 'Hot rubber goes into each crack before any sealer, so water stays out of the base.' },
    { title: 'Brush the edges, spray two coats', text: 'We cut in by brush where asphalt meets concrete, then spray the body of the lot. Both coats, on every commercial sealcoating job.' },
  ],
};

export const stayingOpen = {
  title: 'Can my business stay open during parking lot sealcoating?',
  paragraphs: [
    'Yes, in most cases. We can seal a parking lot in 2 or 3 phases, so the entrances, the exits and part of the parking stay open while each section cures. That is the usual way to do a large commercial lot, a shopping center or an apartment community that has to stay open. If the job needs it, we also work at night or on a weekend.',
    'Which sections close, and on which days, is settled before the job is scheduled. Tell us your hours and your busiest days when we walk the lot. A typical commercial lot takes us 1 or 2 days in total.',
    'As a general guide, a sealed commercial lot typically takes foot traffic after about 3 to 4 hours and light vehicles after 24 to 48 hours, and the sealer can take up to 30 days to cure fully. Those are typical figures for the trade, and the weather on the day decides. A home driveway is a smaller job, and there we plan on about 2 hours on foot and 24 hours for a car.',
  ],
  planLabel: 'What else to plan around:',
  plan: [
    'Cool, cloudy or humid weather slows the cure, and so does shade. Those sections need longer before cars go back on.',
    'Sealer covers the old paint. We repaint the lines at least 24 hours after the final coat in warm, dry weather, and 36 to 48 hours after it when the weather is cool, cloudy or humid or the lot is shaded.',
    'Our schedule usually fills in June and the wait runs 2 to 3 weeks. If you need a specific week, for example before a busy season or a tenant move-in, ask early.',
  ],
  closing: 'Tenants and customers handle a closure better when they hear about it ahead of time, so post notices as soon as the date is set.',
};

export const sealer = {
  title: 'Commercial-grade sealer, two coats standard',
  intro: 'Watered-down sealer is the most common shortcut in this trade. Here is what goes on your parking lot.',
  features: [
    { art: ill.sealerEmulsion, title: 'Cold-applied asphalt emulsion', text: 'A water-based commercial sealer made by SealMaster. It is not hot tar, which is what road crews use for chip seal.' },
    { art: ill.sealerSlate, title: 'Pulverized slate, not sand', text: 'Slate lies flat in the coating. Sand rolls. That is why our sealer is filled with slate.' },
    { art: ill.sealerPlant, title: 'Mixed at the batch plant', text: 'The sealer is dialed in to spec at the plant. It is a different product from the buckets at a hardware store.' },
    { art: ill.sealerCoats, title: 'Two coats, every job', text: 'Plenty of contractors spray a single coat. Two is our standard, and we do not sell three or four.' },
  ],
  // Tabla "One coat | Two coats" del contenido
  coats: {
    columns: ['One coat', 'Two coats'],
    rows: [
      ['Who does it', 'Many sealcoating contractors', 'Our standard on every parking lot'],
      ['How it holds up', 'Wears through sooner', 'Holds up better under traffic'],
      ['What to check on a bid', 'Whether the price is for one coat', 'Whether both coats are written into the bid'],
    ],
  },
};

export const cost = {
  title: 'How much does parking lot sealcoating cost in Idaho?',
  intro:
    'Parking lot sealcoating runs from about $0.25 to $1.50 per square foot. Large, open lots in good shape sit at the low end, and lots that need more cleaning and crack filling run higher. Even the high end is a fraction of what an overlay or a repave costs, and regular sealing can roughly triple the life of the asphalt. These are ballpark figures. We walk every commercial parking lot and send a written quote before any work is scheduled.',
  columns: ['Option', 'Ballpark cost', 'When it is the right call'],
  rows: [
    ['Sealcoating', 'About $0.25 to $1.50 per sq ft, depending on prep', 'The asphalt is structurally sound and needs protecting'],
    [a('/asphalt-paving/', 'Resurfacing (overlay)'), 'About $3 per sq ft', 'The surface is worn but the base is still sound'],
    ['Full repave', 'About $4 per sq ft', 'The lot is alligatored or cracked beyond what sealer can do'],
  ],
  note: 'Ballpark figures from our own jobs. Your written quote is the price.',
  after: [
    'Our <a class="text-link" href="/sealcoating-cost/">sealcoating cost</a> guide shows what that per-square-foot figure comes to at different lot sizes.',
    'As a general reference, sealcoating in the U.S. typically runs from about $0.10 to $0.50 per square foot. Manufacturer guidance puts it at $0.10 to $0.30, and one maintenance guide written for commercial lot owners lists $0.25 to $0.50. Those are national figures, not our rates. Every lot is quoted on site.',
  ],
  factorsTitle: 'What moves a sealcoating quote',
  factors: [
    'A dirty surface. Prep is the biggest part of the price.',
    'How many cracks there are, and how deep they run',
    'Grass and dirt grown over the edges',
    'A deep, pitted surface after years without sealer',
  ],
  outro: [
    'If you are comparing bids, line them up on the same things: how many coats, whether crack filling is in the price, whether the lines get repainted, and whether the warranty is in writing. Prices in this market vary a lot from one operator to the next, and a low number can mean a single coat or watered-down sealer.',
    'The restripe goes on the same proposal as its own line, so it is not part of the per-square-foot sealcoating price. Patching, bollards, parking blocks and layout changes are quoted separately too.',
    'Small jobs have a $500 minimum charge, because a crew and a full set of equipment have to be loaded and driven to the site.',
    'We accept most payment methods. Ask about financing when you request your estimate.',
  ],
};

export const interval = {
  title: 'How often should a parking lot be sealcoated?',
  intro:
    'Every 3 to 4 years, and sooner on a lot with heavy traffic. In the Treasure Valley the summer sun wears asphalt harder than the winters do, and sprinkler overspray strips sealer faster than most owners expect. The season runs May 15 to October 15, and the schedule fills in June.',
  label: 'A parking lot is due when:',
  signs: [
    'Little of the last sealcoat is still visible on the surface',
    'The asphalt looks pitted or rough instead of smooth',
    'Dirt is building up where the asphalt meets the curb',
  ],
  closing:
    'Check where your sprinklers land. Water running across the same strip of asphalt every morning is the wear most owners do not expect, so it is worth adjusting any head that sprays the pavement.',
};

export const notRight = {
  title: 'When sealcoating is not the right call',
  intro:
    'Sealer protects sound asphalt. It does not rebuild a parking lot that has already failed. If you are not sure yours is worth sealing, we walk the lot and tell you before you spend the money.',
  items: [
    { text: 'Alligatored or broken-up asphalt. It needs repair first.', href: '/asphalt-patching/', linkLabel: 'Asphalt patching' },
    { text: 'New asphalt. It has to set for 6 months to a year before its first coat.' },
    { text: 'Cold or wet weather. Below about 70°F by day or 40°F overnight, sealer flakes and will not bond.' },
  ],
};

export const properties = {
  title: 'What kinds of commercial properties do we sealcoat?',
  intro:
    'We sealcoat retail and restaurant lots, office and medical buildings, HOA and apartment parking, and industrial yards. The work is the same on every commercial property: clean to bare asphalt, fill the cracks, spray two coats and repaint the lines. What changes is why the owner is doing it and how the closure has to be handled.',
  items: [
    { title: 'Retail and restaurants', text: 'The parking lot is the first thing a customer sees. A black surface with sharp lines also makes stalls and drive lanes easier to read.', image: images.segRetail },
    { title: 'Offices and medical buildings', text: 'Owners want a lot that looks kept up for tenants and a maintenance record that shows the asphalt has been protected.', image: images.lotRestriped },
    { title: 'HOAs and apartment communities', text: 'Boards budget years ahead, and a 3 to 4 year sealing cycle is easy to plan around. Residents need notice to move their cars.', image: images.segHoa },
    { title: 'Industrial yards and warehouses', text: 'Truck traffic wears a surface faster, so these lots tend to sit at the short end of the interval.', image: images.segIndustrial },
  ],
  notes: [
    'Businesses we have worked for include Burger King, Dutch Bros Coffee, Dairy Queen, Family Dollar, AutoZone, Camping World and Franklin Building Supply.',
    `Sealing is one part of looking after a lot. If you manage several properties or want cracks, patches, lines and sealer on one schedule, see our ${a('/parking-lot-maintenance/', 'parking lot maintenance')} page. For the basics of the coating itself, the ${a('/sealcoating/', 'asphalt sealcoating')} page covers what it is and how it cures.`,
  ],
};

export const projects = {
  title: 'Recent parking lot sealcoating projects',
  caseTitle: 'Eagle Forest Products, Eagle',
  caseText: `A commercial office parking lot of about 11,022 square feet that needed its cracks sealed, the surface sealcoated and its markings repainted. We cleaned out the cracks and filled them with hot rubber, then cleaned the lot and sealed it with two coats, working around the concrete curbs, the walkway in front of the building and a rock landscaping island. After the sealer dried we repainted the stalls and markings to match the existing layout. The full write-up is in the ${a('/case-studies/eagle-forest-products-sealcoating-striping/', 'Eagle Forest Products sealcoating and striping')} case study.`,
  more: `Other jobs, including patching and striping work, are in our ${a('/case-studies/', 'case studies')}.`,
  // Pie de foto de la tabla de imágenes del contenido, en la tarjeta montada sobre la foto
  card: { title: '11,022 sq ft', text: 'Sealcoated with two coats and restriped' },
};

export const areas = {
  title: 'Where do we sealcoat parking lots in the Treasure Valley?',
  text: 'We sealcoat parking lots in seven Treasure Valley cities: Nampa, Boise, Meridian, Caldwell, Eagle, Kuna and Star. That covers Ada and Canyon counties. Our crew is based in Nampa, and the season, the two-coat standard and the 2-year written warranty are the same in every one of them.',
  links: [
    `Boise is the largest city in the valley and has its own page: ${a('/boise-idaho/sealcoating/', 'parking lot sealcoating in Boise')}.`,
    `${a('/', 'Nampa')} is our home base.`,
    `Meridian lots are covered on our ${a('/meridian-idaho/', 'asphalt contractor in Meridian')} page.`,
  ],
  closing: `The other cities are listed on our ${a('/areas-we-serve/', 'Treasure Valley service areas')} page. For large jobs we travel outside the valley, including McCall.`,
};

export const faq = [
  {
    q: 'How much is sealcoating a parking lot?',
    a: 'From about $0.25 to $1.50 per square foot. Large, clean lots sit at the low end, and every parking lot is quoted in writing after we see it, because a dirty or badly cracked surface takes more prep.',
  },
  {
    q: 'How often should an asphalt parking lot be resealed?',
    a: 'We recommend every 3 to 4 years. Busy lots wear faster and need it sooner.',
  },
  {
    q: 'How long does a parking lot stay closed after sealcoating?',
    a: 'A sealed commercial lot typically takes foot traffic after about 3 to 4 hours and light vehicles after 24 to 48 hours, depending on the weather. Shaded areas need longer.',
  },
  {
    q: 'Can you sealcoat a parking lot in sections so the business stays open?',
    a: 'Yes. We seal a lot in 2 or 3 phases, so the entrances, the exits and part of the parking stay open while each section cures. It is the usual approach on large lots, shopping centers and apartment communities.',
  },
  {
    q: 'Do you re-stripe a parking lot after sealcoating?',
    a: 'Yes. Sealer covers the old lines, so our crew repaints them at least 24 hours after the final coat, or 36 to 48 hours after it in cool or shaded conditions. The striping is its own line on the same proposal.',
  },
  {
    q: 'What is the best time of year to sealcoat a parking lot in Idaho?',
    a: 'Between May 15 and October 15, when daytime highs are near 70°F and nights stay at 40°F or warmer. The schedule tends to fill in June, with a lead time of 2 to 3 weeks.',
  },
  {
    q: 'Is there a warranty on commercial sealcoating?',
    a: 'Yes, a 2-year written warranty. To make a claim, contact Scott Mitchell by phone, text or email with photos of the area, and we will tell you when we can come back out.',
  },
  {
    q: 'Is parking lot sealcoating the same as hot tar or chip seal?',
    a: 'No. Chip seal is a road treatment that uses hot tar, and we apply a cold, water-based asphalt emulsion instead.',
  },
  {
    q: 'Is Superior Striping licensed and insured for commercial parking lot sealcoating?',
    a: 'Yes. We are licensed and insured, and the 2-year warranty on a commercial sealcoating job is in writing.',
  },
];

export const contact = {
  title: 'Request a parking lot sealcoating bid',
};
