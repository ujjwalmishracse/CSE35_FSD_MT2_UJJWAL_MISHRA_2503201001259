import { useEffect, useState } from 'react';
import { call } from '../http.js';

export default function useBasket() {
  const [lines, setLines] = useState([]);
  const [totals, setTotals] = useState(null);
  const [message, setMessage] = useState('');
  const [working, setWorking] = useState(false);

  async function run(path, method, body) {
    setWorking(true);
    setMessage('');
    try {
      if (method) await call(path, method, body);
      const [cart, summary] = await Promise.all([call('/cart'), call('/cart/summary')]);
      setLines(cart);
      setTotals(summary);
    } catch (e) {
      setMessage(e.message);
    }
    setWorking(false);
  }

  useEffect(() => { run(); }, []);

  return {
    lines, totals, message, working,
    add: (id) => run('/cart', 'POST', { productId: id, quantity: 1 }),
    setQty: (id, quantity) => run(`/cart/${id}`, 'PUT', { quantity }),
    remove: (id) => run(`/cart/${id}`, 'DELETE'),
    empty: () => run('/cart', 'DELETE'),
  };
}
