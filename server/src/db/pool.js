import pg from 'pg';

export const pool = process.env.DATABASE_URL
  ? new pg.Pool({ connectionString: process.env.DATABASE_URL })
  : null;

export async function query(text, params = []) {
  if (!pool) return { rows: [] };
  return pool.query(text, params);
}
