import { isProfile, servicePath } from '@/data/links';
import { SITE_NAME, SITE_URL } from '@/data/seo';
import { getEntries, getSettings } from '@/server/content';
import { JsonLd } from './JsonLd';

export const AGENCY_ID = `${SITE_URL}/#agence`;

/** Fiche d'identité de l'agence, tirée du back-office. */
export const AgencyData = async () => {
  const [settings, services, formations] = await Promise.all([getSettings(), getEntries('services'), getEntries('formations')]);
  const { phone, email, facebook, linkedin, tiktok, youtube } = settings;
  return (
    <JsonLd
      data={{
        '@graph': [
          {
            '@type': 'ProfessionalService',
            '@id': AGENCY_ID,
            name: SITE_NAME,
            description: 'Agence de communication et de marketing digital basée à Conakry, en Guinée.',
            url: SITE_URL,
            logo: `${SITE_URL}/koora_logo.jpeg`,
            image: `${SITE_URL}/koora_logo.jpeg`,
            telephone: phone,
            email,
            address: { '@type': 'PostalAddress', addressLocality: 'Conakry', addressCountry: 'GN' },
            areaServed: { '@type': 'Country', name: 'Guinée' },
            // Une adresse sans page précise (« https://facebook.com ») n'identifie pas l'agence.
            sameAs: [facebook, linkedin, tiktok, youtube].filter(isProfile),
            knowsAbout: formations.map(({ title }) => title),
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Services',
              itemListElement: services.map(({ slug, title, shortDesc }) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: title, description: shortDesc, url: SITE_URL + servicePath(slug) },
              })),
            },
          },
          { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, name: SITE_NAME, url: SITE_URL, inLanguage: 'fr', publisher: { '@id': AGENCY_ID } },
        ],
      }}
    />
  );
};
