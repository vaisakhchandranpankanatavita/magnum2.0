import express from 'express';
import cors from 'cors';
import Razorpay from 'razorpay';
import db from './db.js';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

const app = express();
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

// Helper to parse JSON from DB
const formatProductFromDB = (row) => ({
  ...row,
  images: JSON.parse(row.images || '[]'),
  specs: JSON.parse(row.specs || '{}'),
  features: JSON.parse(row.features || '[]'),
  inStock: Boolean(row.inStock),
  isFeatured: Boolean(row.isFeatured),
  isNew: Boolean(row.isNew)
});

// GET all products
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows.map(formatProductFromDB));
  });
});

// GET single product by slug
app.get('/api/products/:slug', (req, res) => {
  db.get('SELECT * FROM products WHERE slug = ?', [req.params.slug], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Product not found' });
    res.json(formatProductFromDB(row));
  });
});

// POST new product
app.post('/api/products', (req, res) => {
  const { id, slug, name, categorySlug, price, compareAtPrice, images, shortDescription, description, specs, features, inStock, stockCount, rating, reviewCount, isFeatured, isNew } = req.body;
  
  const query = `
    INSERT INTO products (id, slug, name, categorySlug, price, compareAtPrice, images, shortDescription, description, specs, features, inStock, stockCount, rating, reviewCount, isFeatured, isNew)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  const params = [
    id, slug, name, categorySlug, price, compareAtPrice, 
    JSON.stringify(images || []), shortDescription, description, 
    JSON.stringify(specs || {}), JSON.stringify(features || []), 
    inStock ? 1 : 0, stockCount, rating, reviewCount, 
    isFeatured ? 1 : 0, isNew ? 1 : 0
  ];

  db.run(query, params, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id, message: 'Product created successfully' });
  });
});

// PUT update product
app.put('/api/products/:id', (req, res) => {
  const { slug, name, categorySlug, price, compareAtPrice, images, shortDescription, description, specs, features, inStock, stockCount, rating, reviewCount, isFeatured, isNew } = req.body;
  
  const query = `
    UPDATE products SET 
      slug = ?, name = ?, categorySlug = ?, price = ?, compareAtPrice = ?, 
      images = ?, shortDescription = ?, description = ?, specs = ?, features = ?, 
      inStock = ?, stockCount = ?, rating = ?, reviewCount = ?, isFeatured = ?, isNew = ?
    WHERE id = ?
  `;
  
  const params = [
    slug, name, categorySlug, price, compareAtPrice, 
    JSON.stringify(images || []), shortDescription, description, 
    JSON.stringify(specs || {}), JSON.stringify(features || []), 
    inStock ? 1 : 0, stockCount, rating, reviewCount, 
    isFeatured ? 1 : 0, isNew ? 1 : 0,
    req.params.id
  ];

  db.run(query, params, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product updated successfully' });
  });
});

// DELETE product
app.delete('/api/products/:id', (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  });
});

// POST create Razorpay order
app.post('/api/orders', async (req, res) => {
  try {
    const { amount, currency = 'INR' } = req.body;
    
    const options = {
      amount: amount * 100, // amount in smallest currency unit (paise)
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
app.listen(PORT, () => {
  console.log(`Backend API running on port ${PORT}`);
});
