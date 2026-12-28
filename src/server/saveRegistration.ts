'use server';

import { revalidatePath } from 'next/cache';
import { isEmail } from '@/admin/validate';
import { withCountry } from '@/data/links';
import type { NewRegistration, RegistrationResult } from '@/data/requests';
import { query } from './db';

const MAX_PER_HOUR = 300;

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** Inscrit une personne à une formation. Appelable par n'importe quel visiteur : tout est revérifié ici. */
export const saveRegistration = async (form: NewRegistration): Promise<RegistrationResult> => {
  if (!form || typeof form !== 'object') return { status: 'failed' };
  if (text(form.website, 10)) return { status: 'saved' }; // robot : on ne garde rien, sans le lui dire

  const name = text(form.name, 200);
  const phone = withCountry(text(form.phone, 60));
  const email = text(form.email, 200);
  if (!name || phone.length < 8 || phone.length > 15 || (email && !isEmail(email))) return { status: 'failed' };

  try {
    // Un numéro déjà inscrit n'est pas ajouté deux fois ; s'il avait été annulé, il redevient « nouveau ».
    const [result] = await query<{ accepted: boolean | null; limited: boolean | null; allowed: boolean; group: string | null }>(
      `WITH formation AS (
         SELECT id, whatsapp_group, seats IS NOT NULL AS limited, seats IS NULL OR taken < seats OR known AS accepted FROM (
           SELECT id, nullif(data->>'seats', '')::int AS seats, data->>'whatsappGroup' AS whatsapp_group,
                  (SELECT count(*) FROM registrations WHERE formation_id = contents.id AND status <> 'annule') AS taken,
                  EXISTS (SELECT 1 FROM registrations WHERE formation_id = contents.id AND phone = $3 AND status <> 'annule') AS known
           FROM contents WHERE type = 'formations' AND slug = $1 AND (data->>'open')::boolean
         ) AS chosen
       ), quota AS (
         SELECT count(*) < $6::int AS allowed FROM registrations WHERE created_at > now() - interval '1 hour'
       ), added AS (
         INSERT INTO registrations (formation_id, name, phone, email, message)
         SELECT formation.id, $2::text, $3::text, $4::text, $5::text FROM formation, quota WHERE quota.allowed AND formation.accepted
         ON CONFLICT (formation_id, phone) DO UPDATE SET status = 'nouveau', created_at = now()
           WHERE registrations.status = 'annule'
       )
       SELECT accepted, limited, allowed, whatsapp_group AS "group" FROM quota LEFT JOIN formation ON true`,
      [text(form.formation, 120), name, phone, email, text(form.message, 2000), MAX_PER_HOUR],
    );
    if (!result.accepted) return { status: 'closed' };
    if (!result.allowed) return { status: 'failed' };
    // Le nombre de places restantes est affiché sur le site.
    if (result.limited) revalidatePath('/(site)', 'layout');
    return { status: 'saved', whatsappGroup: result.group || undefined };
  } catch (error) {
    console.error('Inscription non enregistrée :', error);
    return { status: 'failed' };
  }
};
