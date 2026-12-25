import 'server-only';
import { cache } from 'react';
import { SCHEMAS, type FieldGroup } from '@/admin/schema';
import type { Values } from '@/admin/validate';
import type { ContentType } from '@/data/types';
import { query } from './db';

export interface AdminEntry {
  id: number;
  slug: string;
  published: boolean;
  data: Values;
  updated_at: Date;
}

export type RequestStatus = 'nouvelle' | 'en-cours' | 'terminee';

export interface SiteRequest {
  id: number;
  kind: 'devis' | 'message';
  status: RequestStatus;
  name: string;
  email: string;
  phone: string;
  data: Record<string, string>;
  created_at: Date;
}

export type RegistrationStatus = 'nouveau' | 'confirme' | 'annule';

export interface Registration {
  id: number;
  status: RegistrationStatus;
  name: string;
  phone: string;
  email: string;
  message: string;
  created_at: Date;
}

export const listEntries = (type: ContentType) => query<AdminEntry>(
  'SELECT id, slug, published, data, updated_at FROM contents WHERE type = $1 ORDER BY position, id', [type],
);

export const findEntry = async (type: ContentType, id: number): Promise<AdminEntry | undefined> => (
  (await query<AdminEntry>('SELECT id, slug, published, data, updated_at FROM contents WHERE type = $1 AND id = $2', [type, id]))[0]
);

/** Formulaire d'un contenu, avec la liste des services à jour. */
export const getGroups = async (type: ContentType): Promise<FieldGroup[]> => {
  const { groups } = SCHEMAS[type];
  if (type !== 'realisations') return groups;
  const options = await query<{ value: string; label: string }>(
    `SELECT slug AS value, data->>'title' AS label FROM contents WHERE type = 'services' ORDER BY position, id`,
  );
  return groups.map((group) => ({
    ...group,
    fields: group.fields.map((field) => (
      field.name === 'service' && field.kind === 'choice' ? { ...field, options } : field
    )),
  }));
};

export const listRequests = (status?: RequestStatus, limit = 200) => query<SiteRequest>(
  'SELECT * FROM requests WHERE $1::text IS NULL OR status = $1 ORDER BY created_at DESC LIMIT $2', [status ?? null, limit],
);

export const findRequest = async (id: number): Promise<SiteRequest | undefined> => (
  (await query<SiteRequest>('SELECT * FROM requests WHERE id = $1', [id]))[0]
);

export const countRequests = cache(async () => {
  const rows = await query<{ status: RequestStatus; count: number }>(
    'SELECT status, count(*)::int AS count FROM requests GROUP BY status',
  );
  const counts = { nouvelle: 0, 'en-cours': 0, terminee: 0 };
  rows.forEach(({ status, count }) => { counts[status] = count; });
  return counts;
});

export const listRegistrations = (formationId: number) => query<Registration>(
  `SELECT id, status, name, phone, email, message, created_at FROM registrations
   WHERE formation_id = $1 ORDER BY created_at DESC`, [formationId],
);

export interface RegistrationCounts {
  /** Inscrits, sans les annulés. */
  total: number;
  fresh: number;
  confirmed: number;
  cancelled: number;
}

export const NO_REGISTRATIONS: RegistrationCounts = { total: 0, fresh: 0, confirmed: 0, cancelled: 0 };

/** Nombre d'inscrits par formation. */
export const countRegistrations = cache(async () => {
  const rows = await query<RegistrationCounts & { formation_id: number }>(
    `SELECT formation_id, count(*) FILTER (WHERE status <> 'annule')::int AS total,
            count(*) FILTER (WHERE status = 'nouveau')::int AS fresh,
            count(*) FILTER (WHERE status = 'confirme')::int AS confirmed,
            count(*) FILTER (WHERE status = 'annule')::int AS cancelled
     FROM registrations GROUP BY formation_id`,
  );
  return new Map(rows.map(({ formation_id, ...counts }) => [formation_id, counts]));
});

export type RecentRegistration = Pick<Registration, 'id' | 'name' | 'created_at'> & { formation_id: number; formation: string };

/** Dernières inscriptions qui attendent une réponse. */
export const listNewRegistrations = (limit: number) => query<RecentRegistration>(
  `SELECT r.id, r.name, r.created_at, r.formation_id, c.data->>'title' AS formation
   FROM registrations r JOIN contents c ON c.id = r.formation_id
   WHERE r.status = 'nouveau' ORDER BY r.created_at DESC LIMIT $1`, [limit],
);

export type ReviewStatus = 'nouveau' | 'publie' | 'ecarte';

export interface Review {
  id: number;
  status: ReviewStatus;
  /** Témoignage créé à partir de cet avis. */
  testimonial_id: number | null;
  name: string;
  role: string;
  company: string;
  contact: string;
  stars: number;
  quote: string;
  created_at: Date;
}

// Un témoignage caché ou supprimé n'est plus sur le site : son avis non plus.
const REVIEWS = `SELECT r.*, CASE WHEN c.published THEN 'publie' WHEN r.seen THEN 'ecarte' ELSE 'nouveau' END AS status
  FROM reviews r LEFT JOIN contents c ON c.id = r.testimonial_id`;

export const listReviews = (status?: ReviewStatus, limit = 200) => query<Review>(
  `SELECT * FROM (${REVIEWS}) AS reviews WHERE $1::text IS NULL OR status = $1 ORDER BY created_at DESC LIMIT $2`,
  [status ?? null, limit],
);

export const countReviews = cache(async () => (
  (await query<Record<ReviewStatus, number> & { average: number | null }>(
    `SELECT count(*) FILTER (WHERE status = 'nouveau')::int AS nouveau, count(*) FILTER (WHERE status = 'publie')::int AS publie,
            count(*) FILTER (WHERE status = 'ecarte')::int AS ecarte, avg(stars)::float AS average
     FROM (${REVIEWS}) AS reviews`,
  ))[0]
));

export interface DayActivity {
  /** « 2027-01-12 » */
  day: string;
  registrations: number;
  requests: number;
}

/** Inscriptions et demandes reçues chaque jour, sur les 30 derniers jours (heure de Conakry, soit UTC). */
export const getActivity = () => query<DayActivity>(
  `SELECT to_char(day AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS day,
          (SELECT count(*)::int FROM registrations WHERE created_at >= day AND created_at < day + interval '1 day') AS registrations,
          (SELECT count(*)::int FROM requests WHERE created_at >= day AND created_at < day + interval '1 day') AS requests
   FROM (
     SELECT generate_series(date_trunc('day', now() AT TIME ZONE 'UTC') - interval '29 days',
                            date_trunc('day', now() AT TIME ZONE 'UTC'), interval '1 day') AT TIME ZONE 'UTC' AS day
   ) AS days ORDER BY 1`,
);

/** Contenus visibles et total, par type. */
export const countContents = async () => {
  const rows = await query<{ type: ContentType; total: number; visible: number }>(
    'SELECT type, count(*)::int AS total, count(*) FILTER (WHERE published)::int AS visible FROM contents GROUP BY type',
  );
  return new Map(rows.map(({ type, ...counts }) => [type, counts]));
};

export const countSameSender = async (email: string) => (
  (await query<{ count: number }>('SELECT count(*)::int AS count FROM requests WHERE lower(email) = lower($1)', [email]))[0].count
);

/** Demandes de devis : au total, et par service. Une demande enregistre les noms des services, séparés par des virgules. */
export const countQuotes = async () => {
  const [[{ total }], rows] = await Promise.all([
    query<{ total: number }>("SELECT count(*)::int AS total FROM requests WHERE kind = 'devis'"),
    query<{ id: number; count: number }>(
      `SELECT c.id, count(*)::int AS count FROM contents c
       JOIN requests r ON r.kind = 'devis'
         AND strpos(', ' || (r.data->>'Services') || ', ', ', ' || (c.data->>'title') || ', ') > 0
       WHERE c.type = 'services' GROUP BY c.id`,
    ),
  ]);
  return { total, byService: new Map(rows.map(({ id, count }) => [id, count])) };
};
