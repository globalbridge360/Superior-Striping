// Contenido de /reviews/. Texto literal de contenido/01-nucleo/reviews.md (actualizado el 2026-12-09).
// Solo las 7 reseñas reales que el archivo trae, citadas sin tocar. No se inventa ni se parafrasea ninguna.
// Bloque [[PENDIENTE]] del archivo que NO se publica: las 24 reseñas restantes del perfil de Google (tarea de la agencia).
// El hueco de fotos de trabajos de clientes (emparejar reseña y foto) tampoco se publica.
// El archivo pide `lotRestriped` en el hero, pero mide 1431 px de ancho y PageHero exige 1920 px: la página usa otra foto real del catálogo.

import { site } from './site';

const a = (href: string, label: string) => `<a class="text-link" href="${href}">${label}</a>`;

export const meta = {
  title: 'Customer Reviews | 4.9 Stars on Google - Superior Striping',
  description: 'Superior Striping has 4.9 stars from 34 Google reviews. Read what Treasure Valley customers say, then leave your own review or get a free estimate.',
  h1: 'Superior Striping Customer Reviews',
  ogTitle: 'Superior Striping Customer Reviews',
  ogDescription: '4.9 stars from 34 reviews on Google. Read what customers wrote about our sealcoating, crack filling and driveway work, word for word.',
  dateModified: '2026-12-09',
  schemaName: 'Customer Reviews | 4.9 Stars on Google - Superior Striping',
  schemaDescription: 'Superior Striping has 4.9 stars from 34 Google reviews. Read what Treasure Valley customers say, then leave your own review or get a free estimate.',
};

export const hero = {
  lead: 'Superior Striping has 4.9 stars from 34 reviews on Google. Every review on this page is copied word for word from our Google profile, under the name of the person who wrote it. We call back within one business day, estimates are free, and every job has a 2-year written warranty.',
  buttonLabel: 'Leave a Google review',
};

export const whatTheySay = {
  title: 'What do customers say about Superior Striping?',
  paragraphs: [
    'Customers rate Superior Striping 4.9 out of 5 on Google, across 34 reviews. The reviews below are about crack filling and sealcoating, on home driveways and on business lots. Several name the owner, Scott Mitchell: he showed up when he said he would, was easy to work with and did more than he was asked.',
  ],
  html: `We are a veteran-owned, family-owned asphalt contractor based in Nampa. To see the kind of jobs behind these reviews, look through our ${a('/case-studies/', 'case studies')} and the ${a('/gallery/', 'project gallery')}.`,
};

export type Review = {
  name: string;
  initials: string;
  /** Fecha visible (mes y año) y fecha completa para el schema: salen del widget del sitio actual y hay que cotejarlas con el perfil */
  dateLabel: string;
  datePublished: string;
  quote: string;
  /** Cuenta de empresa: va como Organization en el schema */
  organization?: boolean;
};

export const reviewsTitle = 'Reviews from our Google profile';
export const reviews: Review[] = [
  {
    name: 'Jim Z',
    initials: 'JZ',
    dateLabel: 'June 2026',
    datePublished: '2026-06-01',
    quote: "I've had many asphalt sealers do work for me but this one is the best! Did a great job of filling the cracks and the sealer they use is superb! Great job.",
  },
  { name: 'Donald Sturtevant', initials: 'DS', dateLabel: 'May 2026', datePublished: '2026-05-17', quote: 'Superior paving did a great job seal coating my driveway.' },
  {
    name: 'Keith Bucher',
    initials: 'KB',
    dateLabel: 'May 2026',
    datePublished: '2026-05-16',
    quote: 'Scott did a great job on sealing the cracks on my driveway. Show up when he said he would and left the project clean and complete.',
  },
  {
    name: 'Antonio Granados',
    initials: 'AG',
    dateLabel: 'September 2025',
    datePublished: '2025-09-15',
    quote: 'Scott was great to work with! Great pricing and flexible to make things happen fast.',
  },
  {
    name: 'Tyler Stapleton',
    initials: 'TS',
    dateLabel: 'April 2025',
    datePublished: '2025-04-17',
    quote:
      'Scott came out and took care of our business. Definitely impressed by his work. They went above and beyond our expectations to meet our actual needs. Thank you and God bless you, from the entire Empty Hand Warrior team!',
  },
  {
    name: 'Empty Hand Warrior',
    initials: 'EH',
    dateLabel: 'April 2025',
    datePublished: '2025-04-17',
    organization: true,
    quote:
      "Thank you so much! Scott came out and did an amazing job. He went above and beyond working with us. Can't express our gratitude enough. God bless you, from everyone at Empty Hand Combat!",
  },
  { name: 'Jessica Greenberg', initials: 'JG', dateLabel: 'April 2025', datePublished: '2025-04-15', quote: 'Great Communication and Quality Service!' },
];

export const readAll = `You can read all 34 reviews on our ${a(site.googleProfileUrl, 'Google profile')}.`;

export const leave = {
  title: 'How do you leave a review for Superior Striping?',
  paragraphs: [
    'Use the button below. It opens the review box on our Google profile, where you pick a star rating and write as much or as little as you like. You need to be signed in to a Google account. Every review goes straight to Google, whatever the rating, and we read every one.',
  ],
  buttonLabel: 'Leave a Google review',
  after: [
    'Other owners get more out of a review that says what kind of property it was, what we did (sealcoating, striping, crack filling, patching) and what city you are in.',
    `If something about a job is not right, call or text ${a(site.phoneHref, site.phone)} too. Our work has a 2-year written workmanship warranty, and we would rather fix a problem now than read about it later. To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out.`,
    'Superior Striping is a BBB Accredited Business with an A+ rating. Business Rate named Superior Striping the #1 asphalt and sealcoating contractor in Nampa.',
    `Superior Striping is also on ${a('https://www.yelp.com/biz/superior-striping-nampa', 'Yelp')}, ${a('https://www.angi.com/companylist/us/id/nampa/superior-striping-llc-reviews-10941535.htm', 'Angi')} and ${a('https://www.homeadvisor.com/rated.SuperiorStriping.91076899.html', 'HomeAdvisor')}.`,
  ],
};

export const closing = {
  title: 'Want the same work on your lot?',
  html: `We give free estimates for ${a('/sealcoating/', 'asphalt sealcoating')}, ${a('/driveway-sealcoating/', 'driveway sealcoating')}, ${a('/line-striping/', 'parking lot striping')} and ${a('/crack-filling/', 'crack filling')} in Nampa and across the Treasure Valley. Scott Mitchell calls back within one business day, and you get a written quote before any work is scheduled. Read more ${a('/about-us/', 'about Superior Striping')}, or go back to the ${a('/', 'Superior Striping')} home page.`,
};
