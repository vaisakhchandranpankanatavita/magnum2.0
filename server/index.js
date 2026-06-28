import express from 'express';
import cors from 'cors';
import Razorpay from 'razorpay';
import sql, { initDb } from './db.js';

await initDb();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

const app = express();
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

const formatProduct = (row) => ({
  ...row,
  images: typeof row.images === 'string' ? JSON.parse(row.images) : (row.images ?? []),
  specs: typeof row.specs === 'string' ? JSON.parse(row.specs) : (row.specs ?? {}),
  features: typeof row.features === 'string' ? JSON.parse(row.features) : (row.features ?? []),
});

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    const rows = await sql`SELECT * FROM products`;
    res.json(rows.map(formatProduct));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single product by slug
app.get('/api/products/:slug', async (req, res) => {
  try {
    const rows = await sql`SELECT * FROM products WHERE slug = ${req.params.slug}`;
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(formatProduct(rows[0]));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new product
app.post('/api/products', async (req, res) => {
  const {
    slug, name, categorySlug, price, compareAtPrice,
    images, shortDescription, description, specs, features,
    inStock, stockCount, rating, reviewCount, isFeatured, isNew
  } = req.body;
  const id = req.body.id || `prd-${Date.now()}`;

  try {
    await sql`
      INSERT INTO products (id, slug, name, "categorySlug", price, "compareAtPrice", images, "shortDescription", description, specs, features, "inStock", "stockCount", rating, "reviewCount", "isFeatured", "isNew")
      VALUES (
        ${id}, ${slug}, ${name}, ${categorySlug}, ${price}, ${compareAtPrice ?? null},
        ${JSON.stringify(images ?? [])}, ${shortDescription}, ${description},
        ${JSON.stringify(specs ?? {})}, ${JSON.stringify(features ?? [])},
        ${inStock ?? true}, ${stockCount ?? 0}, ${rating ?? 0}, ${reviewCount ?? 0},
        ${isFeatured ?? false}, ${isNew ?? false}
      )
    `;
    res.status(201).json({ id, message: 'Product created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update product
app.put('/api/products/:id', async (req, res) => {
  const {
    slug, name, categorySlug, price, compareAtPrice,
    images, shortDescription, description, specs, features,
    inStock, stockCount, rating, reviewCount, isFeatured, isNew
  } = req.body;

  try {
    const result = await sql`
      UPDATE products SET
        slug = ${slug}, name = ${name}, "categorySlug" = ${categorySlug},
        price = ${price}, "compareAtPrice" = ${compareAtPrice ?? null},
        images = ${JSON.stringify(images ?? [])}, "shortDescription" = ${shortDescription},
        description = ${description}, specs = ${JSON.stringify(specs ?? {})},
        features = ${JSON.stringify(features ?? [])}, "inStock" = ${inStock ?? true},
        "stockCount" = ${stockCount ?? 0}, rating = ${rating ?? 0},
        "reviewCount" = ${reviewCount ?? 0}, "isFeatured" = ${isFeatured ?? false},
        "isNew" = ${isNew ?? false}
      WHERE id = ${req.params.id}
      RETURNING id
    `;
    if (result.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE product
app.delete('/api/products/:id', async (req, res) => {
  try {
    const result = await sql`DELETE FROM products WHERE id = ${req.params.id} RETURNING id`;
    if (result.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create Razorpay order
app.post('/api/orders', async (req, res) => {
  try {
    const { amount, currency = 'INR' } = req.body;
    const options = {
      amount: amount * 100,
      currency,
      receipt: `receipt_order_${Date.now()}`
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));
}

export default app;
