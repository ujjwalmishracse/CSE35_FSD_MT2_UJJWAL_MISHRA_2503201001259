import { useEffect, useState } from 'react';
import { call } from './http.js';
import useBasket from './hooks/useBasket.js';
import Toolbar from './parts/Toolbar.jsx';
import Shelf from './parts/Shelf.jsx';
import Basket from './parts/Basket.jsx';
import QuickView from './parts/QuickView.jsx';

export default function Shop() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [sort, setSort] = useState('default');
  const [viewing, setViewing] = useState(null);
  const [status, setStatus] = useState('Loading products…');
  const basket = useBasket();

  useEffect(() => {
    let stale = false;
    const wait = setTimeout(async () => {
      try {
        const word = text.trim();
        const data = await call(word ? `/products/search?q=${encodeURIComponent(word)}` : '/products');
        if (stale) return;
        setItems(data);
        if (!word) setCategories([...new Set(data.map((p) => p.category))]);
        setStatus('');
      } catch (e) {
        if (!stale) setStatus(e.message);
      }
    }, 350);
    return () => { stale = true; clearTimeout(wait); };
  }, [text]);

  const shown = items.filter((p) => category === 'all' || p.category === category);
  if (sort === 'low') shown.sort((a, b) => a.price - b.price);
  if (sort === 'high') shown.sort((a, b) => b.price - a.price);
  if (sort === 'rating') shown.sort((a, b) => b.rating - a.rating);

  const view = (id) => call(`/products/${id}`).then(setViewing).catch((e) => setStatus(e.message));

  return (
    <>
      <Toolbar {...{ text, setText, category, setCategory, categories, sort, setSort }} count={basket.totals?.count ?? 0} />
      <div className="layout">
        <main>
          {status && <p role="status">{status}</p>}
          {!status && !shown.length && <p>Nothing matches. Change the search or category.</p>}
          <Shelf items={shown} onAdd={basket.add} onView={view} working={basket.working} />
        </main>
        <Basket {...basket} />
      </div>
      {viewing && <QuickView product={viewing} onAdd={basket.add} working={basket.working} onClose={() => setViewing(null)} />}
    </>
  );
}
