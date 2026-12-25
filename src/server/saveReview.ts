'use server';

import { revalidatePath } from 'next/cache';
import { QUOTE_MAX, QUOTE_MIN, type NewReview } from '@/data/reviews';
import { query } from './db';

const MAX_PER_HOUR = 100;

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** Range l'avis d'un client, sans le publier. Appelable par n'importe quel visiteur : tout est revérifié ici. */
export const saveReview = async (form: NewReview): Promise<boolean> => {
  if (!form || typeof form !== 'object') return false;
  if (text(form.website, 10)) return true; // robot : on ne garde rien, sans le lui dire

  const name = text(form.name, 200);
  const quote = text(form.quote, QUOTE_MAX);
  if (!name || quote.length < QUOTE_MIN || !Number.isInteger(form.stars) || form.stars < 1 || form.stars > 5) return false;

  try {
    const saved = await query(
      `INSERT INTO reviews (name, role, company, contact, stars, quote)
       SELECT $1::text, $2::text, $3::text, $4::text, $5::int, $6::text
       WHERE (SELECT count(*) FROM reviews WHERE created_at > now() - interval '1 hour') < $7::int
       RETURNING id`,
      [name, text(form.role, 200), text(form.company, 200), text(form.contact, 200), form.stars, quote, MAX_PER_HOUR],
    );
    if (!saved.length) return false;
    revalidatePath('/admin', 'layout');
    return true;
  } catch (error) {
    console.error('Avis non enregistré :', error);
    return false;
  }
};
