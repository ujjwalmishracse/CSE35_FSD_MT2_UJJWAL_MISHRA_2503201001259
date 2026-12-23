import { catalog, findProduct } from '../data/catalog.js';

export const listProducts = async (req, res) => res.json(await catalog());
export const showProduct = async (req, res) => res.json(await findProduct(req.params.id));

export async function searchProducts(req, res) {
  const word = String(req.query.q ?? '').trim().toLowerCase();
  const all = await catalog();
  res.json(all.filter((p) => `${p.title} ${p.category} ${p.description}`.toLowerCase().includes(word)));
}
