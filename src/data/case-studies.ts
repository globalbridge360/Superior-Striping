// Casos de estudio: datos del hub (/case-studies/) y de los cinco casos (/case-studies/{slug}/).
// La plantilla de caso (src/pages/case-studies/[slug]/index.astro) tiene un esqueleto fijo y huecos
// que eligen estos datos:
//  - `measure`  → el hero y el resultado muestran la cifra grande; sin ella, solo la ficha.
//  - `work.scope` → tabla de partidas (Compare oscuro); `work.steps` → pasos numerados (Steps);
//    `work.parts` + `work.image` → lista con la foto del detalle (SplitList).
//  - `photos.items` → sección de fotos; vacía, la sección no se muestra. `photos.text` describe todas las
//    fotos del caso publicado y solo se pinta cuando están todas (`photos.described`).
// Reglas de publicación: sin importes, ciudad de la obra, solo fotos de ese trabajo.
import { images, type SiteImage } from './images';

export interface CasePhoto {
  image: SiteImage;
  caption: string;
}

export interface CaseStudy {
  slug: string;
  /** H1 y nombre en tarjetas y migas */
  title: string;
  metaTitle: string;
  description: string;
  ogDescription: string;
  lastmod: string;
  /** Fecha de publicación del caso en el sitio anterior (datePublished del .md de contenido/04-casos) */
  published?: string;
  /** Texto de entrada (resumen del caso) */
  summary: string;
  city: string;
  cityWiki: string;
  /** Línea corta de la tarjeta "siguiente caso" y del hub */
  place: string;
  workShort: string;
  /** Medida documentada del trabajo. Sin ella el hero no muestra cifra */
  measure?: { value: string; unit: string; label: string; approx?: boolean; extra?: { value: string; label: string } };
  /** Ficha del trabajo en el hero */
  sheet: { label: string; value: string }[];
  /** `image` + `note`: ilustración del problema junto al texto, rotulada "Illustration" (no es una foto del trabajo) */
  problem: { title: string; paragraphs: string[]; image?: SiteImage; note?: string; position?: string };
  work: {
    title: string;
    intro?: string;
    scope?: { columns: string[]; rows: string[][] };
    steps?: { title: string; text: string }[];
    parts?: string[];
    image?: SiteImage;
    outro?: string[];
  };
  result: { title: string; paragraphs: string[] };
  photos: { title: string; text: string; described: number; items: CasePhoto[] };
  /** Foto de portada del caso (tarjetas del hub, de la home y del siguiente caso). Sin ella, la primera foto */
  cover?: SiteImage;
  /** Párrafos con enlaces (HTML) */
  related: { title: string; html: string[] };
  /** Preguntas del caso (Faq + FAQPage). Solo hechos del caso: sin direcciones, fechas ni precios */
  faq?: { title: string; items: { q: string; a: string }[] };
  /** @id de los servicios del caso para `about` del Article */
  aboutServices: string[];
}

// Casos nuevos (paquete de 2026-12-10): cada archivo de src/data/cases/ exporta un CaseStudy. El orden de la lista
// es el de "siguiente caso" y el de las tarjetas por ciudad del hub.
export const newCaseOrder = [
  'copart-asphalt-maintenance-nampa',
  'les-schwab-asphalt-maintenance-nampa',
  'dallan-woods-marketplace-sealcoating-nampa',
  'chapala-restaurant-parking-lot-maintenance-nampa',
  'church-god-prophecy-sealcoating-nampa',
  'hillview-church-sealcoating-boise',
  'savannah-plaza-sealcoating-boise',
  'meridian-library-parking-lot-maintenance',
  'jakers-parking-lot-sealcoating-meridian',
  'meineke-parking-lot-maintenance-meridian',
  'franklin-building-supply-sealcoating-caldwell',
  'edmark-plaza-sealcoating-striping-caldwell',
  'custom-rx-pharmacy-parking-lot-maintenance-kuna',
  'star-mercantile-parking-lot-maintenance-star',
  'foothills-church-sealcoating-striping-garden-city',
  'arctic-circle-sealcoating-payette',
  'zamzows-recycled-asphalt-lot-kuna',
  'recycled-asphalt-shop-pad-caldwell',
  'crushed-gravel-driveway-nampa',
];
function newCases(): CaseStudy[] {
  const mods = import.meta.glob<Record<string, CaseStudy>>('./cases/*.ts', { eager: true });
  const all = Object.values(mods).flatMap((m) => Object.values(m));
  return newCaseOrder.map((slug) => {
    const c = all.find((x) => x.slug === slug);
    if (!c) throw new Error(`Caso sin archivo en src/data/cases/: ${slug}`);
    return c;
  });
}

const withText = (image: SiteImage, alt: string, description: string): SiteImage => ({ ...image, alt, description });

export const caseStudies: CaseStudy[] = [
  {
    slug: 'vision-bioenergy-asphalt-maintenance-nampa',
    title: 'Industrial Asphalt Maintenance in Nampa',
    metaTitle: 'Industrial Asphalt Maintenance in Nampa | Superior Striping',
    description:
      'Patching, hot rubber crack filling, two coats of sealer on about 66,413 sq ft and new lines at Vision Bioenergy Oilseeds in Nampa. Get a free estimate.',
    ogDescription: 'Four services on one industrial lot in Nampa: saw-cut patches, hot rubber crack filling, about 66,413 sq ft of sealcoating and a restripe.',
    lastmod: '2026-11-29',
    published: '2026-11-06',
    summary:
      'Superior Striping patched, crack filled, sealcoated and restriped the parking lot at Vision Bioenergy Oilseeds in Nampa, Idaho. It was one asphalt maintenance project with four services on about 66,413 square feet, done in the order that makes each step last.',
    city: 'Nampa',
    cityWiki: 'https://en.wikipedia.org/wiki/Nampa,_Idaho',
    place: 'Nampa, Canyon County',
    workShort: 'Patching, crack filling, sealcoating and striping',
    measure: { value: '66,413', unit: 'sq ft', label: 'sealed with two coats', approx: true },
    sheet: [
      { label: 'Client', value: 'Vision Bioenergy Oilseeds' },
      { label: 'Location', value: 'Nampa, Canyon County' },
      { label: 'Property', value: 'Industrial site' },
      { label: 'Work', value: 'Saw-cut patching, hot rubber crack fill, two coats of sealer, restriping' },
    ],
    problem: {
      title: 'What was wrong with the lot in Nampa?',
      paragraphs: [
        'The lot had open cracks across it and two areas where the asphalt had failed. Open cracks let water get under the pavement and into the base, and that is how a lot starts to break up. The surface also needed sealer, and the lines needed repainting.',
        'Vision Bioenergy Oilseeds is an industrial site in Nampa, in Canyon County. The work was planned as a single asphalt maintenance job with the repairs first.',
      ],
    },
    work: {
      title: 'How we did the asphalt maintenance',
      intro: 'Structural repairs came first, then the sealer, then the paint.',
      scope: {
        columns: ['Service', 'Scope', 'Price'],
        rows: [
          ['Saw-cut asphalt patching', 'Two areas, 10 by 10 feet and 20 by 20 feet, 500 square feet in total, compacted with a double drum roller', '$2,500'],
          ['Hot rubber crack filling', 'Cracks across the lot cleaned, prepped and filled', '$3,320'],
          ['Asphalt sealcoating', 'About 66,413 square feet, two coats', '$16,603'],
          ['Line striping', 'Restriped to match the existing layout', '$995'],
          ['Total', 'Four line items', '$23,418'],
        ],
      },
      outro: [
        'These are the invoiced amounts for this lot. The sealcoating works out to about $0.25 per square foot, the low end of the typical <a class="text-link" href="/sealcoating-cost/">sealcoating cost</a> range, because this was a large lot. Another lot will price differently, because every job is quoted on site and the condition of the surface decides the prep.',
        'The two failed areas were saw cut, replaced and rolled. The crew then cleaned the cracks and sealed them with hot-pour rubber from a walk-behind melter, working across the lot and along the parking curbs.',
        'Before the sealer, a primer was squeegeed along the transition joints and the concrete aprons, where asphalt meets concrete. The sealcoat went on in two coats, with hand squeegee work along the curbs and the stalls. When the sealer had cured, the lot was striped again on the same layout.',
      ],
    },
    result: {
      title: 'What was the result of the project?',
      paragraphs: [
        'The two broken areas are new asphalt, the cracks are sealed with rubber, the full 66,413 square feet has two coats of sealer over it and the stalls are marked again. Water has no open path into the base, which was the problem the project set out to fix.',
        'All four parts of the work carry our 2-year written workmanship warranty. For a lot like this we recommend sealing again every 3 to 4 years, sooner with heavy traffic, and filling new cracks as they show up in between.',
      ],
    },
    photos: {
      title: 'Photos of the Nampa asphalt maintenance job',
      text: 'The photos show the work in progress: cracks being prepped and filled, the walk-behind melter laying hot rubber next to a parking curb and across the lot, the primer going down along a pavement joint, and fresh sealer being worked in along the stalls and the concrete.',
      described: 5,
      items: [
        { image: images.caseVisPrep, caption: 'A crew member cleaning out and prepping the cracks across the lot.' },
        { image: images.galCrackVision, caption: 'Hot rubber crack sealer going down with a walk-behind melter applicator next to a parking curb.' },
        { image: images.galCrackVisionLot, caption: 'Crack sealing with the melter across the industrial lot.' },
        { image: images.caseVisPrimer, caption: 'Primer spread with a squeegee along the pavement transition joint before sealcoating.' },
        { image: images.galSealVisionSpray, caption: 'Fresh black sealer going down along the stalls and the concrete joints.' },
      ],
    },
    cover: images.galSealVisionSqueegee,
    related: {
      title: 'Asphalt maintenance for Nampa and the Treasure Valley',
      html: [
        'This is what <a href="/parking-lot-maintenance/">parking lot maintenance</a> looks like when it is done as one plan. Each part has its own page: <a href="/asphalt-patching/">asphalt patching</a>, <a href="/crack-filling/">crack filling</a>, <a href="/sealcoating/">asphalt sealcoating</a> and <a href="/line-striping/">line striping</a>.',
        'Nampa is our home base. Superior Striping is a family-owned, veteran-owned <a href="/">asphalt contractor in Nampa</a>, and we work across the Treasure Valley. Other jobs are in our <a href="/case-studies/">case studies</a>.',
      ],
    },
    aboutServices: ['/parking-lot-maintenance/#service'],
  },
  {
    slug: 'maverik-gas-station-asphalt-patching-boise',
    title: 'Gas Station Asphalt Patching in Boise',
    metaTitle: 'Gas Station Asphalt Patching in Boise | Superior Striping',
    description:
      'How we repaired a sunken section of a Maverik gas station lot in Boise with a full-depth asphalt patch: saw cut, new base, hot mix. Get a free estimate.',
    ogDescription: 'A sunken section along the curb at a Boise gas station, cut out and rebuilt from the base up with hot-mix asphalt.',
    lastmod: '2026-11-29',
    published: '2026-11-07',
    summary:
      'A section of the parking lot at a Maverik gas station in Boise had sunk along a concrete curb line. Superior Striping cut it out and rebuilt it from the base up with a full-depth asphalt patch. This is how the repair went.',
    city: 'Boise',
    cityWiki: 'https://en.wikipedia.org/wiki/Boise,_Idaho',
    place: 'Boise, Ada County',
    workShort: 'Full-depth asphalt patch',
    sheet: [
      { label: 'Client', value: 'Maverik gas station' },
      { label: 'Location', value: 'Boise, Ada County' },
      { label: 'Property', value: 'Fuel station lot' },
      { label: 'Documented size', value: 'One sunken section' },
      { label: 'Work', value: 'Saw cut, new base, hot-mix patch, compaction' },
    ],
    problem: {
      title: 'What was wrong with the lot at the Boise gas station?',
      paragraphs: [
        'One section of asphalt next to a concrete curb had sunk below the rest of the lot. A sunken area like that means the support under the asphalt has given way, so new asphalt laid over the top would settle again. The repair had to go down to the base.',
        'The station is in Boise, in Ada County. Asphalt patching fits damage like this, where the failure is limited to one spot and the rest of the lot does not need to be repaved.',
      ],
    },
    work: {
      title: 'How we did the asphalt patching',
      intro: 'We used a full-depth repair instead of a surface patch. The work went in four steps.',
      steps: [
        { title: 'Saw cut and removal', text: 'We cut clean, vertical edges around the damaged area and took out the broken asphalt with a tracked skid steer and hand tools.' },
        { title: 'New base', text: 'Aggregate base was brought in, graded and packed so the patch had stable support under it.' },
        { title: 'Paving', text: 'We filled the excavation with new hot-mix asphalt and raked it level with the surrounding lot and the curb.' },
        { title: 'Compaction', text: 'The patch was compacted with a double drum vibratory roller, then blocked off with orange cones while it cured.' },
      ],
      outro: ['The saw cut matters. Straight, vertical edges give the new asphalt a clean face to sit against.'],
    },
    result: {
      title: 'What was the result of the asphalt patch?',
      paragraphs: [
        'The sunken area is gone. The base under it was rebuilt and packed, and the new asphalt sits flush with the concrete curb and the pavement around it. The patch is a clean rectangle, and like all of our work it carries a 2-year written workmanship warranty.',
        'The patch dimensions and the invoice total were not published for this job.',
        'As a general guide, we keep vehicles off a new patch for 1 to 4 hours, and a patch lasts 5 to 10 years depending on the method. The saw, the roller and the skid steer we patch with are our own.',
      ],
    },
    photos: {
      title: 'Photos of the Boise asphalt patching job',
      text: 'The photos follow the repair in order: the saw-cut excavation with two crew members grading the base, the skid steer bringing in aggregate in front of the fuel canopy, the packed base next to the plate compactor, the roller on the fresh hot mix and the finished patch behind its cones.',
      described: 5,
      items: [
        { image: images.caseMavGrading, caption: 'Two crew members clearing broken asphalt and grading the aggregate base inside the saw-cut patch.' },
        { image: images.galPatchMaverikSkid, caption: 'A crew member running the tracked skid steer past the patch area, in front of the Maverik fuel canopy.' },
        { image: images.galPatchMaverikBase, caption: 'Clean vertical saw-cut edges and a leveled, packed aggregate base, ready for hot-mix asphalt.' },
        { image: images.caseMavRoller, caption: 'A double drum vibratory roller compacting the new hot-mix patch flush with the lot.' },
        { image: images.caseMaverik, caption: 'The roller on the new patch near the fuel pumps.' },
        { image: images.galPatchMaverikDone, caption: 'The finished saw-cut patch along the curb line, behind orange traffic cones.' },
      ],
    },
    cover: images.caseMaverik,
    related: {
      title: 'Asphalt patching for Boise parking lots',
      html: [
        'A sunken spot, a pothole or a broken edge can usually be repaired without <a href="/asphalt-paving/">repaving the lot</a>. Our <a href="/asphalt-patching/">asphalt patching</a> page explains when a patch is enough and when it is not. Cracks narrower than about half an inch are a different job: <a href="/crack-filling/">crack filling</a>.',
        'We are based in Nampa and work in Boise as part of our regular service area. See everything we do there on our <a href="/boise-idaho/">asphalt contractor in Boise</a> page, including <a href="/boise-idaho/sealcoating/">parking lot sealcoating in Boise</a> once the repairs are done. More jobs are in our <a href="/case-studies/">case studies</a>.',
      ],
    },
    aboutServices: ['/asphalt-patching/#service'],
  },
  {
    slug: 'eagle-forest-products-sealcoating-striping',
    title: 'Commercial Sealcoating & Striping in Eagle',
    metaTitle: 'Commercial Sealcoating & Striping in Eagle | Superior Striping',
    description: 'Crack filling, two coats of sealcoating on about 11,022 sq ft and a full restripe for Eagle Forest Products in Eagle, Idaho. Get a free estimate.',
    ogDescription: 'Eagle Forest Products: cracks filled with hot rubber, about 11,022 sq ft sealed with two coats and the lot restriped to its existing layout.',
    lastmod: '2026-11-29',
    published: '2026-11-07',
    summary:
      'Superior Striping filled the cracks, sealcoated and restriped the parking lot at Eagle Forest Products in Eagle, Idaho. The job covered about 11,022 square feet of asphalt and went in three stages, in the order this kind of work has to go.',
    city: 'Eagle',
    cityWiki: 'https://en.wikipedia.org/wiki/Eagle,_Idaho',
    place: 'Eagle, Ada County',
    workShort: 'Crack filling, sealcoating and striping',
    measure: { value: '11,022', unit: 'sq ft', label: 'sealed with two coats', approx: true },
    sheet: [
      { label: 'Client', value: 'Eagle Forest Products' },
      { label: 'Location', value: 'Eagle, Ada County' },
      { label: 'Property', value: 'Commercial lot' },
      { label: 'Work', value: 'Hot rubber crack fill, two coats of sealer, restriping' },
    ],
    problem: {
      title: 'What did the Eagle Forest Products lot need?',
      paragraphs: [
        'The lot needed three things: its cracks sealed, the whole surface sealcoated and its markings repainted. Eagle Forest Products is a commercial property in Eagle, in Ada County, with a parking lot in front of the office that includes curbs, a walkway apron and a landscaped island.',
        'Doing the three jobs together matters because of the order. Cracks have to be filled before the sealer goes on, and sealcoating covers the old paint, so the striping has to come last.',
      ],
    },
    work: {
      title: 'How we did the sealcoating and striping',
      steps: [
        { title: 'Crack cleaning and hot rubber filling', text: 'We cleaned the debris out of the cracks, then sealed them with hot-applied rubberized filler before any sealer went down.' },
        {
          title: 'Surface cleaning and two coats of sealer',
          text: 'About 11,022 square feet of asphalt was cleaned, prepped and given two coats of commercial asphalt sealer. The crew worked around the curbs, the walkway apron and the landscaped island.',
        },
        {
          title: 'Restriping',
          text: 'Once the sealer had cured (we wait at least 24 hours after sealing, longer in cool or shaded conditions), we painted the stalls, the diagonal crosshatch aisles and a blue-and-white accessible parking symbol to match the layout that was there before.',
        },
      ],
      outro: [
        'Two coats is our standard on every sealcoating job. The sealer is a cold-applied, water-based asphalt emulsion from SealMaster, and edges next to concrete are brushed by hand so the sealer stays on the asphalt. The striping paint is Sherwin-Williams.',
      ],
    },
    result: {
      title: 'What was the result in Eagle?',
      paragraphs: [
        'The lot is a uniform black from curb to curb, the cracks are sealed with rubber under the sealcoat, and the white stall lines and the accessible stall stand out against the new surface. The layout is the same one the property had, so nothing changed for the people who park there.',
        'The work carries our 2-year written workmanship warranty. We recommend sealcoating a lot like this again every 3 to 4 years, sooner with heavy traffic, and restriping each time it is sealed.',
      ],
    },
    photos: {
      title: 'Photos of the Eagle sealcoating job',
      text: 'The published photo shows the finished lot in front of the office: fresh sealcoat, white stall lines and the accessible stall.',
      described: 1,
      items: [{ image: images.caseEagle, caption: 'Eagle Forest Products, Eagle: about 11,022 sq ft sealed with two coats and restriped.' }],
    },
    related: {
      title: 'Sealcoating and striping for Eagle properties',
      html: [
        'Each stage of this job has its own page: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">parking lot striping</a>. The season, the sealer and the cure times are on our main <a href="/sealcoating/">asphalt sealcoating</a> page.',
        'We are based in Nampa and Eagle is part of our regular service area. See our <a href="/eagle-idaho/">asphalt contractor in Eagle</a> page for everything we do there, and our other <a href="/case-studies/">case studies</a> for more jobs.',
      ],
    },
    aboutServices: ['/sealcoating/#service', '/line-striping/#service'],
  },
  {
    slug: 'church-parking-lot-striping-boise',
    title: 'Church Parking Lot Striping in Boise',
    metaTitle: 'Church Parking Lot Striping in Boise | Superior Striping',
    description: 'A full restripe of a church parking lot in Boise: stall lines, crosshatch aisles, accessible parking symbols and a yellow crosswalk. Get a free estimate.',
    ogDescription: 'Every line on a Boise church lot repainted to match the existing layout, from the stalls by the fence to the crosswalk at the entrance.',
    lastmod: '2026-11-29',
    published: '2026-11-07',
    summary:
      'Superior Striping restriped the full parking lot of a church and community facility in Boise. Every marking was repainted to match the layout that was already there: stall lines, the accessible stalls with their access aisles, and the crosswalk to the entrance.',
    city: 'Boise',
    cityWiki: 'https://en.wikipedia.org/wiki/Boise,_Idaho',
    place: 'Boise, Ada County',
    workShort: 'Full parking lot restripe',
    sheet: [
      { label: 'Client', value: 'Church and community facility' },
      { label: 'Location', value: 'Boise, Ada County' },
      { label: 'Documented size', value: 'Full lot' },
      { label: 'Work', value: 'Blower prep, stall lines, accessible stalls, crosshatched aisles, crosswalk' },
    ],
    problem: {
      title: 'What did the church parking lot in Boise need?',
      paragraphs: [
        'The church needed a full parking lot restripe, with every existing marking repainted in the same place. The layout was not changing. The job was to clean the asphalt and put fresh paint on the stalls, the aisles, the symbols and the crosswalk so drivers and people on foot could read the lot again.',
        'The property is in Boise, in Ada County. The lot has a row of stalls along a perimeter fence, central bays, and parking around landscaped tree and grass islands. The church name and street address were not released.',
      ],
    },
    work: {
      title: 'How we did the parking lot striping',
      intro:
        'Prep came before paint. Crew members went over the lot with commercial backpack blowers and cleared the dust, sand, leaves and debris, because paint bonds to clean asphalt and not to what is sitting on top of it. Then the striping went down in three parts.',
      parts: [
        'Standard stalls. White single-line stalls along the fence row, through the central bays and around the landscaped islands.',
        'Accessible stalls. The accessible parking stalls near the church entrance got their blue-and-white symbols back, with the white diagonal crosshatch access aisles beside them.',
        'Crosswalk. A yellow hatched, ladder-style crosswalk between the two facing rows of accessible stalls. It crosses the drive lane and leads to the entrance walkway.',
      ],
      image: withText(
        images.segChurch,
        'Yellow hatched crosswalk leading to a church entrance with blue accessible stalls on both sides',
        'The yellow crosswalk between the two rows of accessible stalls.',
      ),
      outro: ['All of it follows the existing layout, so the stall positions and the way traffic moves through the lot stayed the same. The paint we stripe with is Sherwin-Williams.'],
    },
    result: {
      title: 'What was the result of the striping?',
      paragraphs: [
        'The lot has clean white stall lines from the fence row to the islands, and the markings by the entrance are easy to pick out: blue symbols, white crosshatching and a yellow crosswalk. The striping carries our 2-year written workmanship warranty.',
        'The stall count and the price were not published for this job.',
      ],
    },
    photos: {
      title: 'Photos of the Boise church striping job',
      text: 'Four photos show the job: a wide view of the finished lot, a crew member blowing debris off the stalls by the perimeter fence, a close view of the yellow crosswalk between the blue-and-white symbols, and the white stall lines around a tree island.',
      described: 4,
      items: [
        {
          image: withText(
            images.caseChurch,
            'Finished church parking lot in Boise with white stalls, crosshatch aisle, blue symbols and a yellow crosswalk',
            'The finished restripe at a church parking lot in Boise.',
          ),
          caption: 'The finished restripe at a church parking lot in Boise.',
        },
        { image: images.caseChuPrep, caption: 'A crew member blowing dust and debris off the stall lines by the perimeter fence before painting.' },
        { image: images.caseChuIsland, caption: 'Fresh white stall lines around the landscaped tree island.' },
      ],
    },
    related: {
      title: 'Parking lot striping for Boise churches and businesses',
      html: [
        'This job was a restripe: same layout, new paint. Our <a href="/line-striping/">parking lot striping</a> page explains the service in full, including accessible stalls and fire lanes. If your lot is in the city, our page on <a href="/boise-idaho/line-striping/">parking lot striping in Boise</a> covers scheduling and what to have ready for the estimate. When the asphalt under the lines has gone gray, the sealer goes on first and the paint second, which we explain under <a href="/boise-idaho/sealcoating/">sealcoating in Boise</a>.',
        'We are based in Nampa and Boise is part of our regular service area. The rest of what we do there is on our <a href="/boise-idaho/">asphalt contractor in Boise</a> page, and more jobs are in our <a href="/case-studies/">case studies</a>.',
      ],
    },
    aboutServices: ['/line-striping/#service'],
  },
  {
    slug: 'asphalt-driveway-paving-caldwell',
    title: 'Asphalt Driveway Paving in Caldwell',
    metaTitle: 'Asphalt Driveway Paving in Caldwell | Superior Striping',
    description: 'An asphalt driveway in Caldwell, Idaho: about 2,500 sq ft graded, paved with a 2.5 to 3 inch hot-mix mat and compacted. Call us for a free estimate.',
    ogDescription: 'About 2,500 sq ft of driveway in Caldwell graded, paved with hot-mix asphalt and compacted with a roller and a plate compactor.',
    lastmod: '2026-11-29',
    published: '2026-11-07',
    summary:
      'Superior Striping paved an asphalt driveway of about 2,500 square feet in Caldwell, Idaho, with our own crew and paving equipment. The crew graded the area, laid a hot-mix asphalt mat 2.5 to 3 inches thick and compacted it out to the fence line. This is how the job went.',
    city: 'Caldwell',
    cityWiki: 'https://en.wikipedia.org/wiki/Caldwell,_Idaho',
    place: 'Caldwell, Canyon County',
    workShort: 'Asphalt driveway paving',
    measure: { value: '2,500', unit: 'sq ft', label: 'of driveway paved', approx: true, extra: { value: '2.5 to 3 in', label: 'hot-mix asphalt mat' } },
    sheet: [
      { label: 'Location', value: 'Caldwell, Canyon County' },
      { label: 'Property', value: 'Residential driveway' },
      { label: 'Work', value: 'Base grading, hot-mix paving, compaction' },
    ],
    problem: {
      title: 'What did the Caldwell driveway need?',
      paragraphs: [
        'The property needed a new asphalt driveway surface over an area of about 2,500 square feet. The driveway runs along a chain-link fence and a gate, so the edges had to be finished tight against both. The work was a full paving job: grade the base, lay the asphalt and compact it.',
        'The property is in Caldwell, in Canyon County. The street address is left out.',
      ],
    },
    work: {
      title: 'How we paved the asphalt driveway',
      steps: [
        { title: 'Layout and grading', text: 'We marked about 2,500 square feet with layout paint and graded the base with a track skid steer loader.' },
        {
          title: 'Paving',
          text: 'A loader fed hot-mix asphalt into the hopper of a self-propelled paver, which laid a mat 2.5 to 3 inches thick. Crew members leveled the transitions and the seams by hand with lutes.',
        },
        {
          title: 'Compaction',
          text: 'A ride-on double-drum vibratory roller did the main compaction. A walk-behind plate compactor packed the edges along the fence and the gate, where the roller does not fit.',
        },
      ],
      outro: [
        'The hand work is what makes the difference at the edges. A paver leaves a straight mat, and the lutes and the plate compactor are what tie it into the spots a machine cannot reach.',
      ],
    },
    result: {
      title: 'What was the result of the driveway paving?',
      paragraphs: [
        'The driveway has a graded base, a uniform asphalt mat and dense compaction from the middle out to the fence line. The roller handled the open area and the plate compactor finished the edges by the fence and the gate.',
        'The asphalt tonnage and the price were not published for this job. New asphalt needs time to set. We tell every owner to wait 6 months to a year before <a class="text-link" href="/driveway-sealcoating/">the first sealcoat</a>, and we offer to come back and seal it at a discount once that time has passed.',
        'Paving is work we do ourselves. The skid steer, the paver and the roller on this job are ours, and none of it was subcontracted.',
      ],
    },
    photos: {
      title: 'Photos of the Caldwell driveway paving job',
      text: 'Five photos follow the work: the skid steer grading along a painted layout line, the loader bucket tipping hot mix into the paver hopper, a crew member raking the fresh mat with a lute behind the paver, the plate compactor on the edge by the chain-link fence and the yellow roller compacting the new asphalt.',
      described: 5,
      items: [
        { image: images.galPaveCaldwellGrading, caption: 'A track skid steer grading the 2,500 sq ft driveway base along a pink layout line.' },
        { image: images.galPaveCaldwellLoading, caption: 'A loader bucket tipping steaming hot-mix asphalt into the paver hopper.' },
        { image: images.caseCalLute, caption: 'A crew member leveling the fresh 2.5 to 3 inch mat with a lute right behind the paver screed.' },
        { image: images.galPaveCaldwellPlate, caption: 'A walk-behind plate compactor finishing the asphalt edge along the chain-link fence.' },
        { image: images.galPaveCaldwellRoller, caption: 'A double-drum roller compacting the new driveway mat.' },
      ],
    },
    cover: images.galPaveCaldwellRoller,
    related: {
      title: 'Asphalt driveway work in Caldwell',
      html: [
        'Not every worn driveway needs <a href="/asphalt-paving/">new asphalt</a>. When the damage is in one area, <a href="/asphalt-patching/">asphalt patching</a> replaces that section and leaves the rest. When the surface is sound, <a href="/sealcoating/">asphalt sealcoating</a> protects it. If a driveway is past sealing, we will tell you so before you spend money on it.',
        'We are based in Nampa, next door to Caldwell. See our <a href="/caldwell-idaho/">asphalt contractor in Caldwell</a> page for the work we do there, and our other <a href="/case-studies/">case studies</a> for more jobs.',
      ],
    },
    aboutServices: ['/asphalt-paving/#service'],
  },
  // Casos del paquete de 2026-12-10: uno por archivo en src/data/cases/, en el orden de `newCaseOrder`
  ...newCases(),
];

export const casePath = (c: Pick<CaseStudy, 'slug'>) => `/case-studies/${c.slug}/`;
/** Foto principal del caso (la primera publicada), si tiene */
export const caseCover = (c: CaseStudy): SiteImage | undefined => c.cover ?? c.photos.items[0]?.image ?? c.work.image;

// ---------------- Hub ----------------

export const hub = {
  title: 'Asphalt Project Case Studies',
  metaTitle: 'Asphalt Project Case Studies | Superior Striping',
  description:
    'Twenty-one documented asphalt jobs across the Treasure Valley: sealcoating, crack filling, patching, striping and paving, with photos from the site.',
  ogDescription: 'Real jobs by Superior Striping in Nampa, Boise, Meridian, Caldwell, Eagle, Kuna, Star and nearby, with the scope of work and photos.',
  lastmod: '2026-12-14',
  intro:
    'These are 21 asphalt jobs Superior Striping finished around the Treasure Valley, each one written up on its own page. Most are in Nampa, Boise and Meridian, and the biggest lot is a little over 150,000 square feet.',
  // La cifra del hero (superficie sellada total) se suma en src/pages/case-studies/index.astro con la medida de cada caso
  sheet: [
    { label: 'Projects', value: 'Twenty-one, written up job by job' },
    { label: 'Cities', value: 'Nampa, Boise, Meridian, Caldwell, Eagle, Kuna, Star, Garden City and Payette' },
    { label: 'Work', value: 'Sealcoating, crack filling, asphalt patching, parking lot striping and driveway paving' },
  ],
  answer: {
    title: 'What will you find in each asphalt case study?',
    paragraphs: [
      'Each case study covers one real job: what the property needed, the scope of work step by step, the square footage where it was documented, and photos taken on site.',
      'Street addresses are left out, and so are completion dates. The work is described the way it was done, without rounding anything up.',
    ],
  },
  listTitle: 'A few jobs to start with',
  /** Casos destacados del hub (CaseIndex), en orden; el resto sale solo en las tarjetas por ciudad */
  featured: [
    'vision-bioenergy-asphalt-maintenance-nampa',
    'hillview-church-sealcoating-boise',
    'copart-asphalt-maintenance-nampa',
    'maverik-gas-station-asphalt-patching-boise',
    'asphalt-driveway-paving-caldwell',
  ],
  /** Texto y línea de ciudad de la tarjeta grande de un caso (hub y páginas de servicio, `service-cases.ts`) */
  cards: [
    {
      slug: 'zamzows-recycled-asphalt-lot-kuna',
      text: 'A bare store yard at Zamzows in Kuna, covered with recycled asphalt 3 to 4 inches deep over about 9,106 square feet, rolled with a double drum roller and lined with about 20 concrete parking blocks pinned with rebar.',
      meta: 'Kuna, Ada County. Services: <a href="/recycled-asphalt-driveways/">recycled asphalt</a> and <a href="/bollards-parking-blocks-signage/">parking blocks</a>. More about our work in <a href="/kuna-idaho/">Kuna</a>.',
    },
    {
      slug: 'recycled-asphalt-shop-pad-caldwell',
      text: 'About 6,000 square feet around a shop in Caldwell, cleared, leveled and rolled, then covered with base material and recycled asphalt about 4 inches deep.',
      meta: 'Caldwell, Canyon County. Service: <a href="/recycled-asphalt-driveways/">recycled asphalt</a>. More about our work in <a href="/caldwell-idaho/">Caldwell</a>.',
    },
    {
      slug: 'crushed-gravel-driveway-nampa',
      text: 'A long driveway and the yard around a shop in Nampa: about 8,431 square feet of 3/4-inch chip, about 2 inches deep, spread with a skid steer and rakes and rolled with a double drum roller.',
      meta: 'Nampa, Canyon County. Services: <a href="/gravel-driveway-repair/">gravel driveways</a> and <a href="/rock-hauling/">rock hauling</a>. More about our work in <a href="/">Nampa</a>.',
    },
    {
      slug: 'vision-bioenergy-asphalt-maintenance-nampa',
      text: 'At Vision Bioenergy Oilseeds we saw-cut and replaced 500 square feet of failed asphalt in two sections, sealed the cracks with hot rubber, applied two coats of sealer across about 66,413 square feet and restriped the lot to match its existing layout.',
      meta: 'Nampa, Canyon County. Services: <a href="/asphalt-patching/">asphalt patching</a>, <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and striping. More about our work in <a href="/">Nampa</a>.',
    },
    {
      slug: 'hillview-church-sealcoating-boise',
      text: 'Two lots around a Boise church campus. We filled about 6,200 feet of cracks with hot rubber, sealed about 104,455 square feet with two coats and painted the stalls again.',
      meta: 'Boise, Ada County. Services: <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and striping. More about our work in <a href="/boise-idaho/">Boise</a>.',
    },
    {
      slug: 'franklin-building-supply-sealcoating-caldwell',
      text: 'The biggest lot in these case studies: about 151,978 square feet of asphalt at a building supply yard, cleaned, prepped and sealed with two coats, then striped once the sealer was ready.',
      meta: 'Caldwell, Canyon County. Services: <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and <a href="/line-striping/">striping</a>. More about our work in <a href="/caldwell-idaho/">Caldwell</a>.',
    },
    {
      slug: 'maverik-gas-station-asphalt-patching-boise',
      text: 'A section of the lot at a Maverik gas station had sunk along the curb. We saw-cut the perimeter, removed the broken asphalt, graded and compacted new base, paved it with hot-mix asphalt and rolled the patch flush with the lot around it.',
      meta: 'Boise, Ada County. Service: <a href="/asphalt-patching/">asphalt repair and patching</a>. More about our work in <a href="/boise-idaho/">Boise</a>.',
    },
    {
      slug: 'asphalt-driveway-paving-caldwell',
      text: 'A driveway of about 2,500 square feet, paved by our own crew with our own equipment. We graded the base with a track skid steer, laid a hot-mix asphalt mat 2.5 to 3 inches thick, leveled the transitions by hand and compacted the surface with a double-drum roller and a plate compactor along the fence.',
      meta: 'Caldwell, Canyon County. Service: <a href="/asphalt-paving/">asphalt paving</a>. More about our work in <a href="/caldwell-idaho/">Caldwell</a>.',
    },
    {
      slug: 'eagle-forest-products-sealcoating-striping',
      text: 'At Eagle Forest Products we cleaned and prepped the lot, filled the cracks with hot rubber, applied two coats of sealer across about 11,022 square feet and restriped the stalls to match the layout that was there before.',
      meta: 'Eagle, Ada County. Services: <a href="/sealcoating/">asphalt sealcoating</a>, crack filling and striping. More about our work in <a href="/eagle-idaho/">Eagle</a>.',
    },
    {
      slug: 'church-parking-lot-striping-boise',
      text: 'A full restripe for a church lot. The crew cleared dust and debris with power blowers, then repainted the white stall lines, the accessible stalls with their symbols and crosshatched aisles, and a yellow crosswalk to the entrance, all in the same places as before.',
      meta: 'Boise, Ada County. Service: <a href="/line-striping/">parking lot striping</a>. See also <a href="/boise-idaho/line-striping/">parking lot striping in Boise</a>.',
    },
    {
      slug: 'chapala-restaurant-parking-lot-maintenance-nampa',
      text: 'At Chapala Mexican Restaurant we installed 15 parking blocks and a sign, along with about 1,080 feet of hot rubber crack fill, two coats of sealer on about 18,738 square feet and a restripe.',
      meta: 'Nampa, Canyon County. Services: <a href="/bollards-parking-blocks-signage/">parking blocks and signage</a>, <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and striping. More about our work in <a href="/">Nampa</a>.',
    },
    {
      slug: 'les-schwab-asphalt-maintenance-nampa',
      text: 'At Les Schwab we set a 6-foot bollard by the power box, paved over an old curb and planter, filled about 1,500 feet of cracks, sealed about 40,960 square feet with two coats and added truck lane markings.',
      meta: 'Nampa, Canyon County. Services: <a href="/bollards-parking-blocks-signage/">bollards</a>, <a href="/asphalt-patching/">asphalt repair</a>, <a href="/crack-filling/">crack filling</a>, <a href="/parking-lot-sealcoating/">parking lot sealcoating</a> and striping. More about our work in <a href="/">Nampa</a>.',
    },
    {
      slug: 'copart-asphalt-maintenance-nampa',
      text: 'The biggest paved area we have documented in Nampa: about 1,963 feet of cracks filled with hot tar, about 132,973 square feet sealed with two coats, and new yellow lane lines beside the warehouse.',
      meta: 'Nampa, Canyon County. Services: <a href="/crack-filling/">crack filling</a>, <a href="/sealcoating/">asphalt sealcoating</a> and <a href="/line-striping/">line striping</a>. More about our work in <a href="/">Nampa</a>.',
    },
  ],
  cities: {
    title: 'Every project, city by city',
    intro: 'Look for a job near your property. Each card opens the full write-up, with the scope and the photos.',
  },
  compare: {
    title: 'Which cities and properties do these projects cover?',
    intro:
      'Most of these jobs are commercial lots that we crack filled, sealed and restriped in one visit. The table counts the projects in each city and adds up the square footage that was documented for sealcoating.',
    columns: ['City', 'Projects', 'Sealed, documented', 'Properties'],
  },
  cta: { title: 'Have a lot or driveway like one of these?' },
};
