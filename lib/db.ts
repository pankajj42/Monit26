import { Pool } from "pg";
const g = globalThis as unknown as { pgPool?: Pool };
export const db = () =>
  (g.pgPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    max: 1, idleTimeoutMillis: 10000, connectionTimeoutMillis: 5000,
  }));