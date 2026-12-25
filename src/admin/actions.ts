'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { RegistrationStatus, RequestStatus } from '@/server/admin';
import { findEntry, getGroups } from '@/server/admin';
import {
  checkPassword, closeOtherSessions, hashPassword, requireUser, signIn, signOut,
} from '@/server/auth';
import { query } from '@/server/db';
import { deleteImage } from '@/server/storage';
import { isContentType, PRESENTATION_GROUPS, SCHEMAS, SETTINGS_GROUPS } from './schema';
import { isEmail, readForm, type Errors } from './validate';

export interface Result {
  ok: boolean;
  /** Message général, affiché en haut du formulaire. */
  message?: string;
  errors?: Errors;
}

const DONE: Result = { ok: true };
const TO_FIX = 'Il reste des champs à corriger.';
const MIN_PASSWORD = 10;

/** Met à jour les pages du site et les écrans du back-office. */
const refresh = () => {
  revalidatePath('/(site)', 'layout');
  revalidatePath('/sitemap.xml');
  revalidatePath('/admin', 'layout');
};

const requireType = (type: string) => {
  if (!isContentType(type)) throw new Error('Type de contenu inconnu');
  return type;
};

const readField = (form: FormData, name: string) => String(form.get(name) ?? '').trim();

/* ─── Connexion ─── */

export const login = async (form: FormData): Promise<Result> => {
  const message = await signIn(readField(form, 'email'), String(form.get('password') ?? '').slice(0, 200));
  if (message) return { ok: false, message };
  redirect('/admin');
};

export const logout = async () => {
  await signOut();
  redirect('/admin/connexion');
};

/* ─── Contenus ─── */

const slugify = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'contenu';

export const saveContent = async (typeName: string, id: number | null, form: FormData): Promise<Result> => {
  await requireUser();
  const type = requireType(typeName);
  const { values, errors } = readForm(await getGroups(type), form);
  if (Object.keys(errors).length) return { ok: false, message: TO_FIX, errors };
  const published = form.get('published') === 'on';
  const { imageField, titleField } = SCHEMAS[type];

  if (id !== null) {
    const before = await findEntry(type, id);
    if (!before) return { ok: false, message: 'Ce contenu a été supprimé entre-temps.' };
    await query(
      'UPDATE contents SET data = $3, published = $4, updated_at = now() WHERE type = $1 AND id = $2',
      [type, id, JSON.stringify(values), published],
    );
    if (imageField && before.data[imageField] !== values[imageField]) await deleteImage(String(before.data[imageField]));
  } else {
    // Une nouvelle réalisation passe en tête ; les autres contenus vont à la fin.
    const position = type === 'realisations' ? 'min(position) - 1' : 'max(position) + 1';
    const base = slugify(String(values[titleField]));
    await query(
      `INSERT INTO contents (type, slug, position, published, data)
       SELECT $1::text, CASE WHEN EXISTS (SELECT 1 FROM contents WHERE type = $1 AND slug = $2) THEN $3::text ELSE $2::text END,
              coalesce(${position}, 1), $4::boolean, $5::jsonb
       FROM contents WHERE type = $1`,
      [type, base, `${base}-${Date.now().toString(36)}`, published, JSON.stringify(values)],
    );
  }
  refresh();
  return DONE;
};

export const setPublished = async (typeName: string, id: number, published: boolean) => {
  await requireUser();
  await query('UPDATE contents SET published = $3 WHERE type = $1 AND id = $2', [requireType(typeName), id, published]);
  refresh();
};

export const moveContent = async (typeName: string, id: number, step: -1 | 1) => {
  await requireUser();
  await query(
    `WITH ranked AS (
       SELECT id, row_number() OVER (ORDER BY position, id)::int AS place FROM contents WHERE type = $1
     ), moved AS (SELECT place FROM ranked WHERE id = $2)
     UPDATE contents SET position = CASE
       WHEN contents.id = $2 THEN ranked.place + $3::int
       WHEN ranked.place = moved.place + $3::int THEN moved.place
       ELSE ranked.place END
     FROM ranked, moved WHERE contents.id = ranked.id`,
    [requireType(typeName), id, step === 1 ? 1 : -1],
  );
  refresh();
};

/** `known` : nombre d'inscrits annoncé avant la confirmation. S'il y en a eu d'autres depuis, rien n'est supprimé. */
export const deleteContent = async (typeName: string, id: number, known = 0): Promise<Result> => {
  await requireUser();
  const type = requireType(typeName);
  const [deleted] = await query<{ data: Record<string, unknown> }>(
    `WITH target AS (
       SELECT id FROM contents WHERE type = $1 AND id = $2
         AND (SELECT count(*) FROM registrations WHERE formation_id = $2) <= $3::int
     ), people AS (DELETE FROM registrations WHERE formation_id IN (SELECT id FROM target))
     DELETE FROM contents WHERE id IN (SELECT id FROM target) RETURNING data`,
    [type, id, known],
  );
  if (!deleted && await findEntry(type, id)) {
    refresh();
    return { ok: false, message: 'Une personne vient de s’inscrire. Vérifiez la liste des inscrits avant de supprimer.' };
  }
  const { imageField } = SCHEMAS[type];
  if (deleted && imageField) await deleteImage(String(deleted.data[imageField]));
  refresh();
  return DONE;
};

/* ─── Infos du site ─── */

export const saveSettings = async (form: FormData): Promise<Result> => {
  await requireUser();
  const { values, errors } = readForm(SETTINGS_GROUPS, form);
  if (Object.keys(errors).length) return { ok: false, message: TO_FIX, errors };
  await query('UPDATE site_settings SET data = $1 WHERE id = 1', [JSON.stringify(values)]);
  refresh();
  return DONE;
};

export const savePresentation = async (form: FormData): Promise<Result> => {
  await requireUser();
  const { values, errors } = readForm(PRESENTATION_GROUPS, form);
  if (Object.keys(errors).length) return { ok: false, message: TO_FIX, errors };
  await query("UPDATE site_pages SET data = $1 WHERE name = 'presentation'", [JSON.stringify(values)]);
  refresh();
  return DONE;
};

/* ─── Demandes ─── */

const STATUSES: RequestStatus[] = ['nouvelle', 'en-cours', 'terminee'];

export const setRequestStatus = async (id: number, status: RequestStatus) => {
  await requireUser();
  if (!STATUSES.includes(status)) return;
  await query('UPDATE requests SET status = $2 WHERE id = $1', [id, status]);
  revalidatePath('/admin', 'layout');
};

export const deleteRequest = async (id: number): Promise<Result> => {
  await requireUser();
  await query('DELETE FROM requests WHERE id = $1', [id]);
  revalidatePath('/admin', 'layout');
  return DONE;
};

/* ─── Avis des clients ─── */

/** Crée un témoignage à partir de l'avis. L'avis déjà publié n'est pas ajouté deux fois. */
export const publishReview = async (id: number): Promise<Result> => {
  await requireUser();
  const [published] = await query(
    `WITH review AS (
       SELECT * FROM reviews WHERE id = $1 AND testimonial_id IS NULL FOR UPDATE
     ), added AS (
       INSERT INTO contents (type, slug, position, published, data)
       SELECT 'temoignages', 'avis-' || id, (SELECT coalesce(max(position), 0) + 1 FROM contents WHERE type = 'temoignages'), true,
              jsonb_build_object('name', name, 'role', role, 'company', company, 'quote', quote, 'stars', stars::text)
       FROM review RETURNING id
     )
     UPDATE reviews SET seen = true, testimonial_id = added.id FROM added WHERE reviews.id = $1 RETURNING reviews.id`,
    [id],
  );
  refresh();
  return published ? DONE : { ok: false, message: 'Cet avis a déjà été publié ou supprimé.' };
};

export const dismissReview = async (id: number): Promise<Result> => {
  await requireUser();
  await query('UPDATE reviews SET seen = true WHERE id = $1', [id]);
  revalidatePath('/admin', 'layout');
  return DONE;
};

export const deleteReview = async (id: number): Promise<Result> => {
  await requireUser();
  await query('DELETE FROM reviews WHERE id = $1', [id]);
  revalidatePath('/admin', 'layout');
  return DONE;
};

/* ─── Inscrits aux formations ─── */

const REGISTRATION_STATUSES: RegistrationStatus[] = ['nouveau', 'confirme', 'annule'];

export const setRegistrationStatus = async (id: number, status: RegistrationStatus) => {
  await requireUser();
  if (!REGISTRATION_STATUSES.includes(status)) return;
  await query('UPDATE registrations SET status = $2 WHERE id = $1', [id, status]);
  refresh();
};

export const deleteRegistration = async (id: number): Promise<Result> => {
  await requireUser();
  await query('DELETE FROM registrations WHERE id = $1', [id]);
  refresh();
  return DONE;
};

/* ─── Comptes ─── */

export const changePassword = async (form: FormData): Promise<Result> => {
  const user = await requireUser();
  const next = String(form.get('next') ?? '');
  const errors: Errors = {};
  if (next.length < MIN_PASSWORD || next.length > 200) errors.next = `Choisissez au moins ${MIN_PASSWORD} caractères.`;
  else if (!(await checkPassword(user.id, String(form.get('current') ?? '')))) errors.current = 'Mot de passe actuel incorrect.';
  if (Object.keys(errors).length) return { ok: false, errors };
  const { salt, hash } = await hashPassword(next);
  await query('UPDATE admin_users SET password_salt = $2, password_hash = $3 WHERE id = $1', [user.id, salt, hash]);
  await closeOtherSessions(user.id);
  return DONE;
};

export const addUser = async (form: FormData): Promise<Result> => {
  await requireUser();
  const name = readField(form, 'name');
  const email = readField(form, 'email').toLowerCase();
  const password = String(form.get('password') ?? '');
  const errors: Errors = {};
  if (!name || name.length > 200) errors.name = 'Écrivez le nom de la personne.';
  if (!isEmail(email)) errors.email = 'Adresse email incorrecte, par exemple nom@exemple.com.';
  if (password.length < MIN_PASSWORD || password.length > 200) errors.password = `Choisissez au moins ${MIN_PASSWORD} caractères.`;
  if (Object.keys(errors).length) return { ok: false, errors };
  const { salt, hash } = await hashPassword(password);
  const added = await query(
    `INSERT INTO admin_users (name, email, password_salt, password_hash) VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING RETURNING id`,
    [name, email, salt, hash],
  );
  if (!added.length) return { ok: false, errors: { email: 'Un compte existe déjà avec cet email.' } };
  revalidatePath('/admin/compte');
  return DONE;
};

export const deleteUser = async (id: number): Promise<Result> => {
  const user = await requireUser();
  if (id === user.id) return { ok: false, message: 'Vous ne pouvez pas supprimer votre propre compte.' };
  await query('DELETE FROM admin_users WHERE id = $1', [id]);
  revalidatePath('/admin/compte');
  return DONE;
};
