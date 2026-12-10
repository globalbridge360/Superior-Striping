// JSON-LD compartido. Un solo LocalBusiness con @id; las páginas lo referencian.
import { site, cities } from './site';
import { pages } from './pages';

// Catálogo de servicios del negocio (solo en la home). Nombres de contenido/01-nucleo/home.md;
// solo entran los que ya tienen página publicada en pages.ts, así el schema nunca apunta a un 404.
const offerCatalog = [
  { name: 'Parking lot sealcoating', path: '/parking-lot-sealcoating/' },
  { name: 'Asphalt sealcoating', path: '/sealcoating/' },
  { name: 'Parking lot striping', path: '/line-striping/' },
  { name: 'Asphalt crack filling', path: '/crack-filling/' },
  { name: 'Asphalt patching', path: '/asphalt-patching/' },
  { name: 'Asphalt paving and overlays', path: '/asphalt-paving/' },
  { name: 'Bollards, parking blocks and signs', path: '/bollards-parking-blocks-signage/' },
  { name: 'Rock hauling', path: '/rock-hauling/' },
  { name: 'Gravel driveway repair', path: '/gravel-driveway-repair/' },
];

export const BUSINESS_ID = `${site.url}/#business`;

export function businessNode(logoUrl: string, imageUrl: string, opts: { offerCatalog?: boolean } = {}) {
  return {
    '@type': ['LocalBusiness', 'GeneralContractor'],
    '@id': BUSINESS_ID,
    name: site.name,
    legalName: 'Superior Striping, LLC',
    description:
      'Veteran-owned, family-owned asphalt maintenance contractor based in Nampa, Idaho. Parking lot sealcoating, parking lot striping, crack filling, asphalt patching, bollards and parking blocks across the Treasure Valley.',
    url: `${site.url}/`,
    telephone: '+1-208-249-2183',
    email: site.email,
    foundingDate: '2017',
    logo: logoUrl,
    image: imageUrl,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      addressLocality: site.city,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: 'US',
    },
    areaServed: cities.map((c) => ({ '@type': 'City', name: c.name, sameAs: c.wiki })),
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.schema,
      opens: h.o,
      closes: h.c,
    })),
    founder: { '@type': 'Person', '@id': `${site.url}/about-us/#scott-mitchell`, name: site.owner, jobTitle: 'Owner' },
    sameAs: site.sameAs,
    knowsAbout: [
      'Asphalt sealcoating',
      'Parking lot sealcoating',
      'Parking lot striping',
      'ADA parking striping',
      'Fire lane striping',
      'Warehouse floor striping',
      'Asphalt crack filling',
      'Asphalt patching',
      'Asphalt paving',
      'Bollard installation',
    ],
    ...(opts.offerCatalog && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Asphalt maintenance services',
        itemListElement: offerCatalog
          .filter((s) => pages.some((p) => p.path === s.path))
          .map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${site.url}${s.path}` } })),
      },
    }),
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/`,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-US',
  };
}

export function faqNode(items: { q: string; a: string }[], pageUrl: string) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}
