import 'server-only';
import net from 'node:net';
import pg from 'pg';

// Par défaut, Node abandonne une connexion après 250 ms : trop court pour joindre Neon depuis l'Afrique.
net.setDefaultAutoSelectFamilyAttemptTimeout(5000);

const createPool = () => {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL est absente du fichier .env');
  const pool = new pg.Pool({
    connectionString: url.replace('sslmode=require', 'sslmode=verify-full'),
    max: 5,
    keepAlive: true,
    // Ouvrir une connexion vers Neon est lent : on les garde une minute.
    idleTimeoutMillis: 60_000,
    connectionTimeoutMillis: 8_000,
    query_timeout: 8_000,
  });
  // Neon ferme les connexions inactives ; sans écouteur, Node s'arrêterait.
  pool.on('error', (error) => console.error('Connexion à la base perdue :', error.message));
  return pool;
};

// En développement, le rechargement du code ne doit pas ouvrir une nouvelle réserve à chaque fois.
const store = globalThis as typeof globalThis & { kooraPool?: pg.Pool };

const isReadOnly = (text: string) => /^\s*SELECT\b/i.test(text);
/** Une erreur SQL porte un code à cinq caractères ; une coupure du réseau, non. */
const isNetworkError = (error: unknown) => !(error instanceof pg.DatabaseError);

const attempt = async <Row extends pg.QueryResultRow>(text: string, values: unknown[]) => {
  const pool = (store.kooraPool ??= createPool());
  let sent = false;
  try {
    const client = await pool.connect();
    sent = true;
    try {
      const { rows } = await client.query<Row>(text, values);
      client.release();
      return { rows };
    } catch (error) {
      client.release(isNetworkError(error));
      throw error;
    }
  } catch (error) {
    if (!isNetworkError(error)) throw error;
    // Après une coupure, les autres connexions gardées sont sans doute mortes aussi : on repart à neuf.
    if (store.kooraPool === pool) {
      store.kooraPool = undefined;
      pool.end().catch(() => undefined);
    }
    // Une écriture déjà envoyée a pu être enregistrée : la relancer risquerait un doublon.
    if (sent && !isReadOnly(text)) throw error;
    return { error };
  }
};

/** Exécute une requête, avec un second essai si le réseau a coupé. */
export const query = async <Row extends pg.QueryResultRow>(text: string, values: unknown[] = []) => {
  const first = await attempt<Row>(text, values);
  if (first.rows) return first.rows;
  const second = await attempt<Row>(text, values);
  if (second.rows) return second.rows;
  throw second.error;
};
