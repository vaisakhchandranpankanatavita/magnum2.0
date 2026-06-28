import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

const sql = neon(process.env.DATABASE_URL);

export async function initDb() {
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT,
      "categorySlug" TEXT,
      price NUMERIC,
      "compareAtPrice" NUMERIC,
      images TEXT DEFAULT '[]',
      "shortDescription" TEXT,
      description TEXT,
      specs TEXT DEFAULT '{}',
      features TEXT DEFAULT '[]',
      "inStock" BOOLEAN DEFAULT true,
      "stockCount" INTEGER,
      rating NUMERIC,
      "reviewCount" INTEGER,
      "isFeatured" BOOLEAN DEFAULT false,
      "isNew" BOOLEAN DEFAULT false
    )
  `;
}

export default sql;
