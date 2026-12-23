let saved = null;

export function fail(status, message) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

const viaServer = (link) => '/media?src=' + encodeURIComponent(link);

export async function catalog() {
  if (saved) return saved;
  const reply = await fetch('https://dummyjson.com/products?limit=0').catch(() => null);
  if (!reply?.ok) fail(502, 'Could not load products');
  const json = await reply.json();
  saved = json.products.map((p) => ({
    id: p.id, title: p.title, description: p.description, category: p.category,
    price: p.price, rating: p.rating, stock: p.stock, image: viaServer(p.thumbnail),
  }));
  return saved;
}

export async function findProduct(id) {
  const found = (await catalog()).find((p) => p.id === Number(id));
  return found ?? fail(404, 'No such product');
}
