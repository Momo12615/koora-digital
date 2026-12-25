/**
 * Prépare la base : `pnpm db:setup`.
 * Crée les tables manquantes et, la première fois seulement, y range les contenus de départ.
 * Peut être relancé sans risque : rien n'est écrasé.
 */
import { readFileSync } from 'node:fs';
import net from 'node:net';
import pg from 'pg';

net.setDefaultAutoSelectFamilyAttemptTimeout(5000);

const seed = JSON.parse(readFileSync(new URL('./contenus-de-depart.json', import.meta.url), 'utf8'));
const client = new pg.Client({
  connectionString: process.env.DATABASE_URL_DIRECT.replace('sslmode=require', 'sslmode=verify-full'),
});

await client.connect();
try {
  await client.query('BEGIN');
  const { rows: [{ existing }] } = await client.query("SELECT to_regclass('public.contents') AS existing");

  await client.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id serial PRIMARY KEY,
      name text NOT NULL,
      email text NOT NULL UNIQUE,
      password_salt text NOT NULL,
      password_hash text NOT NULL,
      failed_logins int NOT NULL DEFAULT 0,
      locked_until timestamptz,
      created_at timestamptz NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash text PRIMARY KEY,
      user_id int NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
      expires_at timestamptz NOT NULL
    );
    CREATE TABLE IF NOT EXISTS contents (
      id serial PRIMARY KEY,
      type text NOT NULL,
      slug text NOT NULL,
      position int NOT NULL,
      published boolean NOT NULL DEFAULT true,
      data jsonb NOT NULL,
      updated_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (type, slug)
    );
    CREATE TABLE IF NOT EXISTS site_settings (
      id int PRIMARY KEY CHECK (id = 1),
      data jsonb NOT NULL
    );
    -- Textes des pages, un enregistrement par page.
    CREATE TABLE IF NOT EXISTS site_pages (
      name text PRIMARY KEY,
      data jsonb NOT NULL
    );
    CREATE TABLE IF NOT EXISTS requests (
      id serial PRIMARY KEY,
      kind text NOT NULL CHECK (kind IN ('devis', 'message')),
      status text NOT NULL DEFAULT 'nouvelle' CHECK (status IN ('nouvelle', 'en-cours', 'terminee')),
      name text NOT NULL,
      email text NOT NULL,
      phone text NOT NULL,
      data jsonb NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );
    -- Une formation qui a des inscrits ne peut pas être supprimée (référence sans CASCADE).
    CREATE TABLE IF NOT EXISTS registrations (
      id serial PRIMARY KEY,
      formation_id int NOT NULL REFERENCES contents(id),
      status text NOT NULL DEFAULT 'nouveau' CHECK (status IN ('nouveau', 'confirme', 'annule')),
      name text NOT NULL,
      phone text NOT NULL,
      email text NOT NULL,
      message text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (formation_id, phone)
    );
    -- Avis écrits par les clients sur /avis. Publier un avis crée un témoignage dans contents.
    CREATE TABLE IF NOT EXISTS reviews (
      id serial PRIMARY KEY,
      seen boolean NOT NULL DEFAULT false,
      testimonial_id int REFERENCES contents(id) ON DELETE SET NULL,
      name text NOT NULL,
      role text NOT NULL,
      company text NOT NULL,
      contact text NOT NULL,
      stars int NOT NULL CHECK (stars BETWEEN 1 AND 5),
      quote text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );
    -- Formations créées avant les inscriptions en ligne : ouvertes par défaut.
    UPDATE contents SET data = data || '{"open": true}' WHERE type = 'formations' AND NOT data ? 'open';
    -- Photo, date, lieu et places, ajoutés ensuite : vides par défaut.
    UPDATE contents SET data = '{"image": "", "startDate": "", "place": "", "seats": ""}' || data
      WHERE type = 'formations' AND NOT data ? 'seats';
    UPDATE contents SET data = data || '{"url": ""}' WHERE type = 'services' AND NOT data ? 'url';
    CREATE INDEX IF NOT EXISTS requests_created_at ON requests (created_at DESC);
  `);

  const { infos, presentation, ...types } = seed;
  const addContents = async (names) => {
    const rows = names.flatMap((type) => (
      types[type].map(({ slug, data }, index) => ({ type, slug, position: index + 1, data }))
    ));
    await client.query(
      `INSERT INTO contents (type, slug, position, data)
       SELECT type, slug, position, data
       FROM jsonb_to_recordset($1::jsonb) AS r(type text, slug text, position int, data jsonb)`,
      [JSON.stringify(rows)],
    );
    console.log(`${rows.length} contenus ajoutés (${names.join(', ')}).`);
  };

  // La page Présentation et ses valeurs sont arrivées après les autres contenus.
  const { rowCount: newPresentation } = await client.query(
    "INSERT INTO site_pages (name, data) VALUES ('presentation', $1) ON CONFLICT DO NOTHING", [JSON.stringify(presentation)],
  );
  if (!existing) {
    await addContents(Object.keys(types));
    await client.query('INSERT INTO site_settings (id, data) VALUES (1, $1)', [JSON.stringify(infos)]);
  } else if (newPresentation) await addContents(['valeurs']);
  console.log('Base prête. Les contenus déjà présents sont laissés tels quels.');
  await client.query('COMMIT');
} catch (error) {
  await client.query('ROLLBACK');
  throw error;
} finally {
  await client.end();
}
