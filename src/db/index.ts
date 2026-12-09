import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

type AppDb = ReturnType<typeof drizzle>;

/**
 * Conexão preguiçosa: o projeto funciona em dois modos.
 *
 * 1. Com `DATABASE_URL` definida → usa PostgreSQL.
 * 2. Sem `DATABASE_URL` (ou com banco fora do ar) → o site roda apenas com o catálogo
 *    estático de `src/lib/catalog.ts`. Nenhuma página quebra: todas as leituras em
 *    `src/lib/data.ts` já têm fallback. Newsletter e contador de cliques ficam inertes.
 */
const globalForDb = globalThis as typeof globalThis & {
  __curadoriaPool?: Pool;
  __curadoriaDb?: AppDb;
};

function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function getPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL?.trim();

  if (!databaseUrl) {
    throw new Error("DATABASE_URL não configurada: rodando em modo catálogo estático.");
  }

  globalForDb.__curadoriaPool ??= new Pool({ connectionString: databaseUrl });
  return globalForDb.__curadoriaPool;
}

function getDb(): AppDb {
  if (!hasDatabase()) {
    throw new Error("DATABASE_URL não configurada: rodando em modo catálogo estático.");
  }

  globalForDb.__curadoriaDb ??= drizzle(getPool());
  return globalForDb.__curadoriaDb;
}

/**
 * Proxy que só abre a conexão na primeira query de verdade.
 * Assim o import do módulo nunca derruba o build nem o `next dev` sem banco.
 */
export const db = new Proxy({} as AppDb, {
  get(_target, property, receiver) {
    const instance = getDb();
    const value = Reflect.get(instance as object, property, receiver);

    return typeof value === "function" ? value.bind(instance) : value;
  },
}) as AppDb;

export function isDatabaseConfigured(): boolean {
  return hasDatabase();
}
