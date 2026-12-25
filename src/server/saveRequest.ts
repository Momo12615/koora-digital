'use server';

import type { NewRequest } from '@/data/requests';
import { isEmail } from '@/admin/validate';
import { query } from './db';

const MAX_PER_HOUR = 60;

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** Enregistre une demande du site. Appelable par n'importe quel visiteur : tout est revérifié ici. */
export const saveRequest = async (request: NewRequest): Promise<boolean> => {
  if (!request || typeof request !== 'object') return false;
  if (text(request.website, 10)) return true; // robot : on ne garde rien, sans le lui dire

  const { kind } = request;
  const name = text(request.name, 200);
  const email = text(request.email, 200);
  if ((kind !== 'devis' && kind !== 'message') || !name || !isEmail(email)) return false;

  const details = Object.fromEntries(
    Object.entries(request.details ?? {}).slice(0, 10)
      .map(([label, value]) => [label.slice(0, 60), text(value, 5000)])
      .filter(([, value]) => value),
  );

  try {
    const saved = await query(
      `INSERT INTO requests (kind, name, email, phone, data)
       SELECT $1::text, $2::text, $3::text, $4::text, $5::jsonb
       WHERE (SELECT count(*) FROM requests WHERE created_at > now() - interval '1 hour') < $6::int
       RETURNING id`,
      [kind, name, email, text(request.phone, 60), JSON.stringify(details), MAX_PER_HOUR],
    );
    return saved.length > 0;
  } catch (error) {
    console.error('Demande non enregistrée :', error);
    return false;
  }
};
