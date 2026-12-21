// Contenido de /about-us/. Texto literal de contenido/01-nucleo/about-us.md (actualizado el 2026-11-29).
// Los párrafos con enlaces (cierre de "How we work", credenciales, zonas y CTA) van escritos en la página.

import { illustrations as ill } from './illustrations';
import { site, platforms } from './site';

export const whoWeAre = [
  'Superior Striping is a local asphalt maintenance company in Nampa, owned by Scott Mitchell. We are veteran-owned, family-owned, licensed and insured. Our work is sealcoating, parking lot striping, crack filling, asphalt patching, and bollards, parking blocks and signs, for businesses and homeowners in the Treasure Valley. We also <a class="text-link" href="/asphalt-paving/">pave with our own equipment</a>, haul rock and repair gravel driveways. Every job has a 2-year written workmanship warranty.',
  'We are not a franchise and we are not a crew that follows the season from state to state. We are local to the Treasure Valley and have been for a long time.',
];

export const owner = [
  'Scott Mitchell owns Superior Striping. He is a U.S. Navy veteran, and the company has been family-owned since it started in 2017. Scott is involved in the jobs himself. When you call with a question about your lot or your driveway, you can talk to him directly.',
  "Scott's son works with him. We also hire young people who are going through a hard time and help them get on their feet.",
  'Scott is also a Christian missionary who travels the world, and the work we do here helps pay for that mission.',
  'Customers mention Scott by name in their Google reviews. One wrote that he showed up when he said he would and left the project clean. Another pointed to the communication.',
];

export const history = [
  'Superior Striping started in 2017 as a small family project. At first we only did striping: clean, straight lines in parking lots. Customers kept asking whether we also did sealcoating and other asphalt work, and the company added those services one at a time because people asked for them.',
  'For a while the answer to those customers was no. After hearing the same request again and again, we decided to learn the work. That meant a lot of hours of study and hands-on practice, and learning from other people in the trade. Today the same crew patches, paves, sealcoats, fills cracks, stripes and installs signs, so an owner can hand the whole parking lot to one company.',
  'We are a faith-driven company. Our relationship with God guides how we work and how we treat people, and we see each job as a chance to serve and to act with integrity. Being veteran-owned shapes the discipline and work ethic we bring to a job.',
];

export const howWeWork = [
  {
    art: ill.cracksFirst,
    title: 'Cracks get filled first',
    text: "We broom the surface, clean out the cracks and blow everything down to bare asphalt. Then every crack gets hot rubber before any sealer goes on. Sealer doesn't stick to dirt, so the cleaning is most of the job.",
  },
  {
    art: ill.sealerCoats,
    title: 'Two coats of sealer, always',
    text: 'Plenty of contractors put down one coat. We put down two. The edges are cut in by brush where the asphalt meets concrete, and the rest is sprayed.',
  },
  {
    art: ill.sealerPlant,
    title: 'Sealer from a batch plant',
    text: "We use a cold-applied, water-based asphalt emulsion with pulverized slate, mixed at a batch plant. We don't use hot tar and we don't chip seal. The sealer and the crack sealant are SealMaster products, and the striping paint is Sherwin-Williams.",
  },
  {
    art: ill.unsure,
    title: 'We tell you when sealing is the wrong call',
    html: "If the asphalt is badly alligatored or broken up, sealcoat won't fix it. We say that before you pay for it, and we point you to patching or <a class=\"text-link\" href=\"/asphalt-paving/\">repaving</a>.",
  },
];

export const warranty = [
  'Every job Superior Striping does comes with a 2-year written workmanship warranty. It covers our workmanship for 24 months after we finish the job, and you get it in writing, on a driveway the same as on a commercial lot.',
  'A warranty is one of three things worth asking any asphalt contractor about. The other two are insurance and years in business. Our answers are yes, yes and nine, going on ten.',
  'The warranty covers every service we offer: sealcoating, striping (including the restripe that follows a sealcoat), crack filling, patching, bollards, rock hauling and gravel work. It applies under normal use and weather, and the surface has to be properly maintained.',
  'It does not cover damage from heavy equipment, vehicle fluid spills such as oil, gasoline or chemicals, flooding, snowplows, natural disasters, structural failure of the pavement, or changes someone else makes after we finish. A claim has to be reported within 24 months of the day the project was completed.',
  'To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.',
];

export const credentials = [
  { text: 'Veteran-owned and family-owned' },
  { text: 'Licensed and insured' },
  { text: 'In business since 2017, with more than nine years of asphalt work in the Treasure Valley' },
  { text: '4.9 stars from 34 reviews on Google', href: site.googleProfileUrl },
  { text: 'Free estimates and a written quote after we walk the property' },
];

// Reseñas de Angi, literales de la página About publicada (solo se enderezaron comillas y apóstrofos).
export const angiReviews = [
  {
    name: 'Wally P.',
    initials: 'WP',
    quote: 'As a Parking Services company I can attest that Superior Striping LLC, owned and operated by Scott, does great work. Very professional, honest and knowledgeable - I will be using them for all my asphalt and striping needs.',
  },
  {
    name: 'Jason M.',
    initials: 'JM',
    quote: 'Overall Superior Striping was great to work with. Scott took the time to make sure that the schedule worked for us. They made our parking lot look like a million bucks. I would definitely hire Superior Striping again.',
  },
  {
    name: 'Gino P.',
    initials: 'GP',
    quote: "Couldn't be happier with the work that has been done. This was an A++ job and certainly appreciate the communication and the efforts from Scott himself. We look forward to a long lasting professional relationship with any projects we have in the future.",
  },
  {
    name: 'Ed K.',
    initials: 'EK',
    quote: 'They are very professional and hard working.',
  },
  {
    name: 'Josh D.',
    initials: 'JD',
    quote: 'Scott is great with communication and always does a great job. Will continue to use.',
  },
];

const href = (name: string) => platforms.find((p) => p.name === name)?.href ?? '';
export const profiles = { yelp: href('Yelp'), angi: href('Angi'), homeAdvisor: href('HomeAdvisor') };
