import 'server-only';
import crypto from 'node:crypto';
import { promisify } from 'node:util';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { query } from './db';

const COOKIE = 'koora-admin';
const SESSION_DAYS = 14;
const MAX_FAILURES = 5;
const LOCK_MINUTES = 10;

export interface AdminUser {
  id: number;
  name: string;
  email: string;
}

const pbkdf2 = promisify(crypto.pbkdf2);
const derive = (password: string, salt: string) => pbkdf2(password, salt, 600_000, 32, 'sha256');
const hashToken = (token: string) => crypto.createHash('sha256').update(token).digest('hex');

export const hashPassword = async (password: string) => {
  const salt = crypto.randomBytes(32).toString('hex');
  return { salt, hash: (await derive(password, salt)).toString('hex') };
};

const openSession = async (userId: number) => {
  const token = crypto.randomBytes(32).toString('base64url');
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 3600 * 1000);
  await query(
    `WITH cleanup AS (DELETE FROM admin_sessions WHERE expires_at < now())
     INSERT INTO admin_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)`,
    [hashToken(token), userId, expires],
  );
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires,
  });
};

/** Ouvre la session, ou renvoie le message à afficher. Le même message couvre email et mot de passe. */
export const signIn = async (email: string, password: string): Promise<string | null> => {
  // L'essai est compté avant la vérification : des envois simultanés ne contournent pas la limite.
  const [user] = await query<{ id: number; password_salt: string; password_hash: string; locked: boolean }>(
    `UPDATE admin_users u SET
       failed_logins = CASE WHEN old.locked THEN u.failed_logins ELSE u.failed_logins % $2 + 1 END,
       locked_until = CASE WHEN NOT old.locked AND u.failed_logins % $2 + 1 = $2
         THEN now() + make_interval(mins => $3) ELSE u.locked_until END
     FROM (SELECT id, coalesce(locked_until > now(), false) AS locked
           FROM admin_users WHERE email = $1 FOR UPDATE) old
     WHERE u.id = old.id
     RETURNING u.id, u.password_salt, u.password_hash, old.locked`,
    [email.trim().toLowerCase(), MAX_FAILURES, LOCK_MINUTES],
  );
  const hash = await derive(password, user?.password_salt ?? 'compte-inconnu');
  if (user?.locked) return `Trop d'essais. Attendez ${LOCK_MINUTES} minutes puis réessayez.`;
  if (!user || !crypto.timingSafeEqual(hash, Buffer.from(user.password_hash, 'hex'))) {
    return 'Email ou mot de passe incorrect.';
  }
  await query('UPDATE admin_users SET failed_logins = 0, locked_until = NULL WHERE id = $1', [user.id]);
  await openSession(user.id);
  return null;
};

export const signOut = async () => {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) await query('DELETE FROM admin_sessions WHERE token_hash = $1', [hashToken(token)]);
  store.delete(COOKIE);
};

/** Ferme les autres sessions d'un compte, par exemple après un changement de mot de passe. */
export const closeOtherSessions = async (userId: number) => {
  const token = (await cookies()).get(COOKIE)?.value ?? '';
  await query('DELETE FROM admin_sessions WHERE user_id = $1 AND token_hash <> $2', [userId, hashToken(token)]);
};

export const getUser = cache(async (): Promise<AdminUser | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [user] = await query<AdminUser>(
    `SELECT u.id, u.name, u.email FROM admin_sessions s JOIN admin_users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [hashToken(token)],
  );
  return user ?? null;
});

/** À appeler en tête de chaque page et de chaque action du back-office. */
export const requireUser = async () => (await getUser()) ?? redirect('/admin/connexion');

export const checkPassword = async (userId: number, password: string) => {
  const [user] = await query<{ password_salt: string; password_hash: string }>(
    'SELECT password_salt, password_hash FROM admin_users WHERE id = $1', [userId],
  );
  if (!user) return false;
  return crypto.timingSafeEqual(await derive(password, user.password_salt), Buffer.from(user.password_hash, 'hex'));
};
