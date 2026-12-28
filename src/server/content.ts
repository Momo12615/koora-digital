import 'server-only';
import { cache } from 'react';
import { remainingSeats } from '@/data/formations';
import type { ContentType, Entry, Formation, Presentation, SiteSettings } from '@/data/types';
import { query } from './db';

/** Contenus visibles sur le site, dans l'ordre choisi dans le back-office. */
export const getEntries = cache(async <T extends ContentType>(type: T): Promise<Entry<T>[]> => {
  const rows = await query<{ id: number; slug: string; data: object }>(
    'SELECT id, slug, data FROM contents WHERE type = $1 AND published ORDER BY position, id', [type],
  );
  return rows.map(({ id, slug, data }) => ({ ...data, id, slug }) as Entry<T>);
});

export const getSettings = cache(async (): Promise<SiteSettings> => {
  const [row] = await query<{ data: SiteSettings }>('SELECT data FROM site_settings WHERE id = 1');
  if (!row) throw new Error('Base non préparée : lancez « pnpm db:setup ».');
  return row.data;
});

export const getPresentation = cache(async (): Promise<Presentation> => {
  const [row] = await query<{ data: Presentation }>("SELECT data FROM site_pages WHERE name = 'presentation'");
  if (!row) throw new Error('Base non préparée : lancez « pnpm db:setup ».');
  return row.data;
});

/** Formations du catalogue, avec les places restantes (`null` : sans limite). */
export const getFormations = cache(async () => {
  const [formations, counts] = await Promise.all([
    getEntries('formations'),
    query<{ id: number; taken: number }>(
      "SELECT formation_id AS id, count(*)::int AS taken FROM registrations WHERE status <> 'annule' GROUP BY 1",
    ),
  ]);
  const taken = new Map(counts.map((row) => [row.id, row.taken]));
  // Ces données arrivent dans le navigateur : le lien du groupe WhatsApp reste sur le serveur.
  return formations.map((formation) => (
    { ...formation, whatsappGroup: undefined, remaining: remainingSeats(formation, taken.get(formation.id)) }
  ));
});

/** Formation d'un lien d'inscription : le lien marche même si elle est cachée du catalogue. */
export const findFormation = cache(async (slug: string) => {
  const [row] = await query<{ id: number; published: boolean; data: Formation; taken: number }>(
    `SELECT id, published, data, (
       SELECT count(*)::int FROM registrations WHERE formation_id = contents.id AND status <> 'annule'
     ) AS taken FROM contents WHERE type = 'formations' AND slug = $1`, [slug],
  );
  return row && { ...row.data, id: row.id, slug, published: row.published, remaining: remainingSeats(row.data, row.taken) };
});
