import 'server-only';
import { headers } from 'next/headers';

/** Adresse complète d'une page du site, à partager. */
export const siteUrl = async (path: string) => {
  const request = await headers();
  return `${request.get('x-forwarded-proto') ?? 'http'}://${request.get('host')}${path}`;
};
