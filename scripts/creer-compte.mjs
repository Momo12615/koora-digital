/**
 * Crée un compte du back-office, ou change son mot de passe s'il existe déjà :
 *   pnpm db:compte "Prénom Nom" nom@exemple.com
 */
import crypto from 'node:crypto';
import net from 'node:net';
import pg from 'pg';

const [name, email] = process.argv.slice(2);
if (!name || !email?.includes('@')) {
  console.error('Utilisation : pnpm db:compte "Prénom Nom" nom@exemple.com');
  process.exit(1);
}

net.setDefaultAutoSelectFamilyAttemptTimeout(5000);
const password = crypto.randomBytes(9).toString('base64url');
// Mêmes réglages que `hashPassword` dans src/server/auth.ts.
const salt = crypto.randomBytes(32).toString('hex');
const hash = crypto.pbkdf2Sync(password, salt, 600_000, 32, 'sha256').toString('hex');

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL_DIRECT.replace('sslmode=require', 'sslmode=verify-full'),
});
await client.connect();
await client.query(
  `INSERT INTO admin_users (name, email, password_salt, password_hash) VALUES ($1, $2, $3, $4)
   ON CONFLICT (email) DO UPDATE SET password_salt = $3, password_hash = $4, failed_logins = 0, locked_until = NULL`,
  [name, email.trim().toLowerCase(), salt, hash],
);
await client.query('DELETE FROM admin_sessions WHERE user_id = (SELECT id FROM admin_users WHERE email = $1)', [email.trim().toLowerCase()]);
await client.end();
console.log(`Compte prêt.\n  Email : ${email}\n  Mot de passe : ${password}\nÀ changer dans « Mon compte » après la première connexion.`);
