// Casos de estudio que acompañan a una página de servicio sin caso propio.
// Decisión del cliente (2026-12-09): hasta que llegue el caso definitivo del servicio, la página enseña un caso
// existente de otro servicio o ciudad, presentado con su ciudad y su servicio reales (la línea `meta` de cada tarjeta
// es la del hub de casos). Cada página guarda su lista de slugs en su archivo de datos (`caseSlugs`): al llegar el
// caso propio se cambia el slug y la sección no se toca.
import { caseStudies, casePath, caseCover, hub } from './case-studies';

export const caseSectionTitle = hub.title;

/** Tarjetas de CaseIndex para una lista de slugs, en el orden dado. Un slug que no existe rompe la compilación. */
export function caseItems(slugs: readonly string[]) {
  return slugs.map((slug) => {
    const c = caseStudies.find((x) => x.slug === slug);
    const card = hub.cards.find((x) => x.slug === slug);
    if (!c || !card) throw new Error(`service-cases: no existe el caso "${slug}" en src/data/case-studies.ts`);
    return { title: c.title, href: casePath(c), text: card.text, meta: card.meta, image: caseCover(c), measure: c.measure };
  });
}
