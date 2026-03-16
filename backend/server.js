const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

// ── Mock Data ──────────────────────────────────────────────────────────────────
const products = [
  { id: '1', name: 'Wireless Headphones', category: 'Electronics', price: 2499, description: 'Premium sound quality with noise cancellation.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80', stock: 15 },
  { id: '2', name: 'Running Shoes', category: 'Footwear', price: 1799, description: 'Lightweight and breathable for long runs.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', stock: 20 },
  { id: '3', name: 'Smart Watch', category: 'Electronics', price: 3999, description: 'Track fitness, notifications and more.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', stock: 10 },
  { id: '4', name: 'Backpack', category: 'Accessories', price: 999, description: 'Durable 30L backpack for daily use.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80', stock: 25 },
  { id: '5', name: 'Sunglasses', category: 'Accessories', price: 799, description: 'UV400 polarized lenses, stylish frame.', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80', stock: 30 },
  { id: '6', name: 'Bluetooth Speaker', category: 'Electronics', price: 1499, description: 'Waterproof portable speaker, 12hr battery.', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80', stock: 18 },
  { id: '7', name: 'Casual T-Shirt', category: 'Clothing', price: 499, description: '100% cotton, available in multiple colors.', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80', stock: 50 },
  { id: '8', name: 'Yoga Mat', category: 'Fitness', price: 699, description: 'Non-slip surface, 6mm thickness.', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=80', stock: 22 },
  { id: '9', name: 'Coffee Mug', category: 'Kitchen', price: 299, description: 'Ceramic mug, keeps drinks warm for hours.', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80', stock: 40 },
  { id: '10', name: 'Desk Lamp', category: 'Home', price: 849, description: 'LED lamp with adjustable brightness.', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&q=80', stock: 16 },
  { id: '11', name: 'Notebook', category: 'Stationery', price: 199, description: 'A5 hardcover, 200 ruled pages.', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80', stock: 60 },
  { id: '12', name: 'Water Bottle', category: 'Fitness', price: 599, description: 'Insulated stainless steel, 750ml.', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80', stock: 35 },
];

// In-memory orders store
let orders = [];

// ── Routes ─────────────────────────────────────────────────────────────────────

// GET all products (with optional search + filter)
app.get('/api/products', (req, res) => {
  let result = [...products];
  const { search, category, minPrice, maxPrice } = req.query;

  if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  if (category) result = result.filter(p => p.category === category);
  if (minPrice) result = result.filter(p => p.price >= Number(minPrice));
  if (maxPrice) result = result.filter(p => p.price <= Number(maxPrice));

  res.json(result);
});

// GET single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// GET all categories
app.get('/api/categories', (req, res) => {
  const cats = [...new Set(products.map(p => p.category))];
  res.json(cats);
});

// POST place order
app.post('/api/orders', (req, res) => {
  const { items, customerName, address } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ error: 'Cart is empty' });

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const order = {
    id: uuidv4().slice(0, 8).toUpperCase(),
    items,
    customerName: customerName || 'Guest',
    address: address || 'Not provided',
    total,
    status: 'Placed',
    placedAt: new Date().toISOString(),
    timeline: [
      { status: 'Placed', time: new Date().toISOString() }
    ]
  };
  orders.push(order);

  // Simulate status progression
  setTimeout(() => {
    const o = orders.find(x => x.id === order.id);
    if (o) { o.status = 'Shipped'; o.timeline.push({ status: 'Shipped', time: new Date().toISOString() }); }
  }, 15000);
  setTimeout(() => {
    const o = orders.find(x => x.id === order.id);
    if (o) { o.status = 'Delivered'; o.timeline.push({ status: 'Delivered', time: new Date().toISOString() }); }
  }, 30000);

  res.status(201).json(order);
});

// GET all orders
app.get('/api/orders', (req, res) => {
  res.json(orders.slice().reverse());
});

// GET single order
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
