import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * Ohne DATABASE_URL (und in der Entwicklung) greift der Pool auf die lokale
 * Docker-DB zu. Fehlt die Variable in Produktion, melden wir das deutlich im
 * Log – die Seite bleibt aber nutzbar und zeigt überall ihren Fallback, statt
 * beim Import zu crashen.
 */
const fallbackUrl = "postgres://user:pass@127.0.0.1:5432/ikarus";
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl && process.env.NODE_ENV === "production") {
  console.error("DATABASE_URL ist nicht gesetzt – Petitionen zeigen keinen Stand und speichern nichts.");
}

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl ?? fallbackUrl,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
