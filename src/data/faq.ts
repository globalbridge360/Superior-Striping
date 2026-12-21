// Contenido de /faq/. Texto literal de contenido/01-nucleo/faq.md (actualizado el 2026-11-29).
// 28 preguntas en 6 grupos. `html` es la respuesta visible (con enlaces); el JSON-LD usa el mismo texto sin etiquetas.
import { images, type SiteImage } from './images';

export interface FaqTable {
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface FaqItem {
  q: string;
  /** Respuesta visible: HTML sin clases (va dentro de .rich-text) */
  html: string;
  /** Tabla bajo la respuesta. No entra en el schema. */
  table?: FaqTable;
}

export interface FaqGroup {
  /** Ancla del grupo: no cambiar, la enlazan otras páginas */
  id: string;
  /** Nombre corto para el índice por tema */
  label: string;
  /** H2 del grupo */
  title: string;
  /** Respuesta directa bajo un H2 en forma de pregunta (HTML) */
  intro?: string;
  /** Foto pequeña junto a la respuesta directa */
  image?: SiteImage;
  items: FaqItem[];
}

export const hero = {
  title: 'Asphalt Sealcoating & Parking Lot Striping FAQ',
  lead: 'These are the questions we hear most about asphalt sealcoating, parking lot striping, crack filling and patching in the Treasure Valley. The answers come from how we do the work at Superior Striping, with our own numbers for season, cure time, coats and cost.',
  // Datos cortos sacados de las respuestas de esta página
  facts: ['Season: May 15 to October 15', 'Walk on it in 2 hours, drive in 24', 'Two coats on every job', 'About $0.25 to $1.50 per sq ft'],
};

export const groups: FaqGroup[] = [
  {
    id: 'sealcoating',
    label: 'Sealcoating',
    title: 'What does a sealcoating job include?',
    intro:
      '<p>Every <a href="/sealcoating/">asphalt sealcoating</a> job we do follows the same order. We cut back the grass at the edges, broom the asphalt with wire brooms, clean out the cracks and blow the surface down to bare asphalt. Then we fill the cracks with hot rubber, brush the edges by hand and spray two coats of sealer.</p>',
    image: images.sealcoatEdge,
    items: [
      {
        q: 'How often should asphalt be sealcoated in the Treasure Valley?',
        html: '<p>Every 3 to 4 years, and sooner on a surface that gets heavy traffic. Winters here are not especially hard, so the sun does most of the damage: hot summers bleach the surface and dry the oils out of the asphalt. A fresh coat looks its best for two years and starts to fade in years three and four, which is when <a href="/sealcoating/">sealcoating on a regular cycle</a> pays off.</p>',
      },
      {
        q: 'Do you use hot tar or a cold sealer for sealcoating?',
        html: '<p>Cold. We apply a commercial-grade, water-based asphalt emulsion with a pulverized slate filler, mixed at the batch plant. Our sealer and our hot rubber crack sealant are both SealMaster products. Hot tar is what road crews use to chip seal a road, and we do not do that work. We are a cold-seal contractor on home driveways and on <a href="/parking-lot-sealcoating/">commercial parking lots</a>.</p>',
      },
      {
        q: 'How many coats of sealcoat do you apply, and is it sprayed or brushed?',
        html: '<p>Two coats, on every job. Plenty of contractors put down one. We do both methods on the same job: the edges are cut in by brush where the asphalt meets concrete, so no sealer lands on it, and the body of the driveway or lot is sprayed. Our <a href="/sealcoating/">sealcoating process</a> does not change with the size of the job.</p>',
      },
      {
        q: 'How long does sealcoat need before I can walk or drive on it?',
        html: '<p>You can walk on it after about 2 hours and drive on it after 24. Shaded areas do better with a little extra time. Those numbers hold from spring to fall because we only seal inside the right temperature window. The work itself takes 3 to 6 hours on a typical driveway and up to 8 on a large one. Our sealcoating page lists the <a href="/sealcoating/">sealcoating cure times</a> next to the rest of the process.</p>',
      },
      {
        q: 'What should I do to get a driveway ready for sealcoating?',
        html: '<p>Three things. Turn the sprinklers and any other water off, move every vehicle off the asphalt, and keep people and pets inside until the surface has cured. We handle the cleaning. Sealcoat does not stick to dirt, so the <a href="/driveway-sealcoating/">sealcoating crew</a> brooms and blows the surface down to bare asphalt before any sealer goes on.</p>',
      },
      {
        q: 'Does sealcoating keep potholes from forming?',
        html: '<p>Yes. Sealcoating covers the fine stress cracks that are too small to fill with rubber, and those cracks are where potholes start. It does not repair a pothole that is already there. That takes <a href="/asphalt-patching/">asphalt patching</a>, and sealing the pavement around a repair helps protect it.</p>',
      },
      {
        q: 'Is DIY driveway sealcoating worth it?',
        html: '<p>Not in our experience. Hardware-store sealer runs $50 to $70 for a 5-gallon bucket and covers very little, and a typical driveway takes about 50 gallons, so the cost ends up about the same. DIY jobs also tend to flake, and a bucket does not come with a warranty. Our <a href="/sealcoating/">driveway and lot sealcoating</a> carries a 2-year written workmanship warranty.</p>',
      },
    ],
  },
  {
    id: 'striping',
    label: 'Striping',
    title: 'Parking lot striping questions',
    items: [
      {
        q: 'Do you restripe a parking lot after sealcoating it?',
        html: '<p>Yes. Sealer covers the old lines, so <a href="/line-striping/">parking lot striping</a> is the last step. We wait at least 24 hours after sealing in warm, dry weather, and 36 to 48 hours when it is cool, cloudy, humid or shaded. The restripe goes in the same proposal as the sealcoat, as its own line item. At <a href="/case-studies/eagle-forest-products-sealcoating-striping/">Eagle Forest Products</a> we sealed 11,022 square feet with two coats and restriped the lot to match its existing layout.</p>',
      },
      {
        q: 'How often does parking lot striping need to be redone?',
        html: '<p>Most lots need restriping every 1 to 2 years, and lots with light traffic go longer. A lot also needs new lines any time it is sealcoated. If you are not sure whether your lines have another season in them, ask us to look when we come out to quote the <a href="/line-striping/">line striping</a>.</p>',
      },
      {
        q: 'Should parking lot striping be done before or after asphalt repairs?',
        html: '<p>After. Crack filling, patching and sealcoating come first and the lines go down last. Paint a lot before the surface work and the new markings get cut out with the patches or buried under sealer. When a lot needs several things, we do the repairs first and the <a href="/line-striping/">striping</a> last.</p>',
      },
      {
        q: 'Does Superior Striping paint ADA stalls, fire lanes and warehouse floor lines?',
        html: '<p>Yes, all three. We stripe ADA accessible stalls with their access aisles and symbols, paint fire lane curbs and lettering, and stripe warehouse floors. We repaint what is there or lay out new markings, and we can install the ADA and fire lane signs on posts along with the striping. The paint is Sherwin-Williams. Our <a href="/line-striping/">line striping service</a> also covers EV charging stalls and logo stencils.</p>',
      },
    ],
  },
  {
    id: 'crack-filling-patching',
    label: 'Crack filling and patching',
    title: 'When does an asphalt crack need filling, and when does it need a patch?',
    intro:
      '<p>Cracks up to about half an inch wide get cleaned out and filled with hot rubber. That is <a href="/crack-filling/">asphalt crack filling</a>. Once a crack is around half an inch or wider, or the asphalt has broken into an alligator pattern, a pothole or a sunken spot, filler will not hold and the area needs patching.</p>',
    image: images.blogCrack,
    items: [
      {
        q: 'Is crack filling included when you sealcoat?',
        html: '<p>Crack filling is a step in every sealcoating job we do. The cracks are cleaned, blown out and filled with hot rubber before the first coat of sealer goes down. It is normally in the sealcoating quote. When it is not, for example when there is a lot of cracking, we tell you before the job and quote it as its own line. You can also book <a href="/crack-filling/">crack filling on its own</a> between sealcoats, as new cracks open.</p>',
      },
      {
        q: 'What do you use for asphalt crack filling?',
        html: '<p>Hot rubber, which is a hot-pour rubberized crack sealant. Before it goes in, we broom the crack with wire brooms and blow it out with heavy blowers, because sealant does not stick to dirt. The point of <a href="/crack-filling/">crack sealing</a> is to keep water out of the crack and out of the base under it.</p>',
      },
      {
        q: 'Will crack filling fix alligator cracking or a pothole?',
        html: '<p>No. Alligator cracking, the pattern that looks like scales, means the asphalt in that spot has failed, and a pothole is past what filler can do. Both need <a href="/asphalt-patching/">asphalt repair</a>: the failed section is repaired instead of filled. Crack filling is for single cracks before they get that far.</p>',
      },
      {
        q: 'Should I patch my asphalt or repave it?',
        html: '<p>Patch it when the damage is in a few places: a pothole, a broken edge, a sunken spot. Once alligator cracking covers 25 to 35 percent of the surface, repaving makes more sense than patching. When a surface is past sealing we will tell you, and <a href="/asphalt-paving/">we pave with our own equipment</a>. If only parts of it have failed, <a href="/asphalt-patching/">pothole repair and patching</a> is the cheaper way to keep it in service.</p>',
      },
      {
        q: 'How long does an asphalt patch last, and when can I drive on it?',
        html: '<p>Keep vehicles off a new patch for 1 to 4 hours. A patch lasts 5 to 10 years, depending on the method we use: a full-depth cut, a surface patch or a pothole fill. In most cases the rest of the lot stays open while we do the <a href="/asphalt-patching/">patching work</a>. Crack filling, sealing and restriping after the patch are quoted as separate items.</p>',
      },
    ],
  },
  {
    id: 'pricing-scheduling',
    label: 'Pricing and scheduling',
    title: 'Pricing and scheduling questions',
    items: [
      {
        q: 'How much does sealcoating cost per square foot?',
        html: '<p><a href="/sealcoating-cost/">About $0.25 to $1.50 per square foot</a>. Every job is quoted on site, because the condition of the asphalt decides how much cleaning and prep it needs, and prep is most of the price. Small jobs have a $500 minimum charge. <a href="/sealcoating/">A sealcoating estimate</a> is free. Call (208) 249-2183 or send the form on our contact page.</p>',
      },
      {
        q: 'What makes a sealcoating quote go up or down?',
        html: '<p>Prep, mostly. A dirty surface takes longer to clean, and so does one where grass has grown over the edges. The number and depth of the cracks matter, and so does a surface left pitted by years without sealer. Slope is not a big factor, and light oil stains are part of normal prep. We quote heavy, soaked-in stains separately. Asphalt that still shows some sealer from 3 or 4 years ago is in better shape, which is a reason to keep <a href="/sealcoating/">sealcoating on schedule</a>.</p>',
      },
      {
        q: 'Is sealcoating cheaper than resurfacing or repaving?',
        html: '<p>By a wide margin. As ballparks, <a href="/sealcoating/">sealcoating</a> runs from about $0.25 to $1.50 per square foot depending on prep, an overlay about $3 and a full repave about $4. Replacing a driveway costs $10,000 to $30,000. Sealing every few years can make asphalt last roughly three times as long, but only on a surface that is still sound.</p>',
        table: {
          columns: ['Option', 'Ballpark cost', 'When it fits'],
          rows: [
            ['Sealcoating', 'About $0.25 to $1.50 per sq ft, depending on prep', 'The asphalt is sound and needs protection'],
            ['<a href="/asphalt-paving/">Overlay (resurfacing)</a>', 'About $3 per sq ft', 'The surface is worn but the base is sound'],
            ['Full repave', 'About $4 per sq ft', 'The asphalt is alligatored or cracked past what sealer can do'],
          ],
          note: 'These are ballpark figures. Every job is quoted on site.',
        },
      },
      {
        q: 'How far ahead should I book sealcoating?',
        html: '<p>Plan on 2 to 3 weeks of lead time once the season is under way. Our schedule usually fills up in June, so the people who call in spring get the dates they want. The <a href="/sealcoating/">sealcoating season</a> is short here, and a job that has to wait until fall depends on the overnight temperatures holding.</p>',
      },
      {
        q: 'What payment methods does Superior Striping accept, and is there financing?',
        html: '<p>We accept most payment methods. Ask about financing when you request your estimate. The estimate itself is free, and you get the price in a written quote before any work is scheduled.</p>',
      },
    ],
  },
  {
    id: 'season',
    label: 'Season',
    title: 'When is sealcoating season in the Treasure Valley?',
    intro:
      '<p>Sealcoating season in the Treasure Valley runs from May 15 to October 15. Sealer needs a daytime high around 70°F and an overnight low of 40°F or more to bond. Applied cold or wet, it flakes. October 15 is the cutoff for <a href="/sealcoating/">our sealcoating work</a>, and the overnight low is the number that decides a late job.</p>',
    items: [
      {
        q: 'Can you sealcoat in late October or during the winter?',
        html: '<p>No. After October 15 the nights in the valley are too cold for sealer to bond, and sealer applied cold or wet flakes off. We have done late-season jobs, and they have needed a return visit the following year. We tell the owner that up front. Our post on <a href="/is-it-too-cold-to-sealcoat-my-driveway-in-october-in-boise/">sealcoating in October in Boise</a> covers that one case, and the <a href="/sealcoating/">sealcoating page</a> has the full season.</p>',
      },
      {
        q: 'How soon can new asphalt be sealcoated?',
        html: '<p>Wait 6 to 12 months. New asphalt has to set before it takes sealer, so we do not seal a surface that was just paved. After that first coat, the pavement goes on <a href="/sealcoating/">the same sealcoating cycle</a> as any other asphalt: every 3 to 4 years.</p>',
      },
      {
        q: 'What wears sealcoat out fastest in Idaho?',
        html: '<p>Water from sprinklers. Overspray or runoff crossing the asphalt every day tears sealer up faster than most owners expect. Sun is next, since summer heat bleaches the surface, and then traffic. Freeze and thaw matter less here than people assume. Aim the sprinklers off the pavement and <a href="/sealcoating/">a coat of sealer</a> lasts longer.</p>',
      },
    ],
  },
  {
    id: 'company',
    label: 'About Superior Striping',
    title: 'About Superior Striping',
    items: [
      {
        q: 'Is Superior Striping licensed and insured?',
        html: '<p>Yes. Superior Striping is licensed and insured. We are a family-owned, veteran-owned asphalt maintenance contractor based in Nampa, and we have worked in the Treasure Valley since 2017. Scott Mitchell, a U.S. Navy veteran, is the owner. There is more <a href="/about-us/">about Superior Striping</a> on our company page.</p>',
      },
      {
        q: 'Does Superior Striping warranty its sealcoating and striping work?',
        html: '<p>Yes. Every job comes with a 2-year written workmanship warranty, and it covers every service we offer: sealcoating, striping, crack filling, patching, bollards, rock hauling and gravel work. To make a warranty claim, contact Scott Mitchell by phone, text or email with photos of the area. We will tell you when we can come back out. You can also read what customers say on our <a href="/reviews/">customer reviews</a> page.</p>',
      },
      {
        q: 'Which Treasure Valley cities does Superior Striping work in?',
        html: '<p>Seven: <a href="/">Nampa</a>, <a href="/boise-idaho/">Boise</a>, <a href="/meridian-idaho/">Meridian</a>, <a href="/caldwell-idaho/">Caldwell</a>, <a href="/eagle-idaho/">Eagle</a>, <a href="/kuna-idaho/">Kuna</a> and <a href="/star-idaho/">Star</a>, in Ada and Canyon counties. We work on commercial parking lots and on home driveways in all of them. The <a href="/areas-we-serve/">areas we serve</a> page links to each one.</p>',
      },
      {
        q: 'How do I check out a sealcoating contractor before hiring one?',
        html: '<p>Ask three questions: are you insured, do you offer a warranty, and how many years have you been in business. Our answers are yes, a 2-year written warranty, and more than nine years. Be careful with door-knockers offering a deal today. Watered-down sealer is the most common shortcut in this market. Look at the truck and equipment too, then compare what you hear with our <a href="/sealcoating/">sealcoating service</a>.</p>',
      },
    ],
  },
];

/** Texto plano de una respuesta (sin etiquetas), para el JSON-LD */
export const plain = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** Todas las preguntas visibles, en orden, con la forma que espera `faqNode` */
export const faqItems = groups.flatMap((g) => g.items.map((i) => ({ q: i.q, a: plain(i.html) })));

export const closing = {
  title: 'Still have a question about your asphalt?',
};
