import type { MetadataRoute } from 'next';
import { registrationPath, servicePath } from '@/data/links';
import { SITE_URL } from '@/data/seo';
import { getEntries } from '@/server/content';

const PAGES = ['', '/a-propos', '/services', '/formations', '/realisations', '/contact', '/devis', '/avis'];

/** Refait après chaque enregistrement dans le back-office. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, formations] = await Promise.all([getEntries('services'), getEntries('formations')]);
  return [
    ...PAGES,
    ...services.map(({ slug }) => servicePath(slug)),
    ...formations.map(({ slug }) => registrationPath(slug)),
  ].map((path) => ({ url: SITE_URL + path }));
}
