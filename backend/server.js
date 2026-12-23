import express from 'express';
import * as products from './controllers/products.js';
import * as cart from './controllers/cart.js';

const app = express();
app.use(express.json());

app.get('/products', products.listProducts);
app.get('/products/search', products.searchProducts);
app.get('/products/:id', products.showProduct);

app.get('/cart', cart.showCart);
app.get('/cart/summary', cart.cartSummary);
app.post('/cart', cart.addToCart);
app.put('/cart/:id', cart.changeQuantity);
app.delete('/cart/:id', cart.removeLine);
app.delete('/cart', cart.emptyCart);

app.get('/media', async (req, res) => {
  const src = String(req.query.src ?? '');
  if (!src.startsWith('https://cdn.dummyjson.com/')) return res.sendStatus(400);
  const file = await fetch(src, { redirect: 'error' });
  if (!file.ok) return res.sendStatus(502);
  res.type(file.headers.get('content-type') ?? 'image/webp').send(Buffer.from(await file.arrayBuffer()));
});

app.use((error, req, res, next) => {
  res.status(error.status ?? 500).json({ message: error.status ? error.message : 'Server error' });
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));
