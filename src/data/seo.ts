import type { Metadata } from 'next';

/** Adresse publique du site : la seule que les moteurs de recherche doivent retenir. */
export const SITE_URL = 'https://www.koora-digital.site';
export const SITE_NAME = 'Koora Digital';

interface PageSeo {
  title: string;
  description: string;
  /** « /services » */
  path: string;
}

/** Titre, description, adresse officielle et aperçu de partage d'une page. */
export const pageMetadata = ({ title, description, path }: PageSeo): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: SITE_NAME, type: 'website', locale: 'fr_FR', images: '/koora_logo.jpeg' },
});
