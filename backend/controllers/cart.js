import { fail, findProduct } from '../data/catalog.js';

let lines = [];
const round = (n) => Number(n.toFixed(2));
const lineFor = (id) => lines.find((l) => l.id === Number(id));

function validate(qty, stock) {
  if (!Number.isInteger(qty) || qty < 1) fail(400, 'Quantity must be 1 or more');
  if (qty > stock) fail(400, `Only ${stock} available`);
}

export const showCart = (req, res) => res.json(lines);

export function cartSummary(req, res) {
  const subtotal = round(lines.reduce((sum, l) => sum + l.price * l.qty, 0));
  const delivery = subtotal === 0 || subtotal >= 50 ? 0 : 5;
  res.json({
    count: lines.reduce((sum, l) => sum + l.qty, 0),
    subtotal, delivery, total: round(subtotal + delivery),
  });
}

export async function addToCart(req, res) {
  const { productId, quantity = 1 } = req.body ?? {};
  const product = await findProduct(productId);
  validate(quantity, product.stock);
  const existing = lineFor(product.id);
  const qty = (existing?.qty ?? 0) + quantity;
  validate(qty, product.stock);
  if (existing) existing.qty = qty;
  else lines.push({ id: product.id, title: product.title, price: product.price, image: product.image, stock: product.stock, qty });
  res.status(201).json(lineFor(product.id));
}

export function changeQuantity(req, res) {
  const line = lineFor(req.params.id) ?? fail(404, 'Not in cart');
  const { quantity } = req.body ?? {};
  validate(quantity, line.stock);
  line.qty = quantity;
  res.json(line);
}

export function removeLine(req, res) {
  if (!lineFor(req.params.id)) fail(404, 'Not in cart');
  lines = lines.filter((l) => l.id !== Number(req.params.id));
  res.sendStatus(204);
}

export function emptyCart(req, res) {
  lines = [];
  res.sendStatus(204);
}
