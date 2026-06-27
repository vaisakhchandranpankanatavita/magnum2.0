import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, 'database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err);
  } else {
    console.log('Connected to SQLite database');
    db.serialize(() => {
      db.run(`
        CREATE TABLE IF NOT EXISTS products (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE,
          name TEXT,
          categorySlug TEXT,
          price REAL,
          compareAtPrice REAL,
          images TEXT,
          shortDescription TEXT,
          description TEXT,
          specs TEXT,
          features TEXT,
          inStock INTEGER,
          stockCount INTEGER,
          rating REAL,
          reviewCount INTEGER,
          isFeatured INTEGER,
          isNew INTEGER
        )
      `);
    });
  }
});

export default db;
