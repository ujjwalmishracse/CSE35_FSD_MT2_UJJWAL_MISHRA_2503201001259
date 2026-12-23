import { BASE } from '../http.js';

export default function Basket({ lines, totals, message, working, setQty, remove, empty }) {
  return (
    <aside id="basket">
      <h2>Your cart</h2>
      {message && <p className="warn" role="alert">{message}</p>}
      {!lines.length && <p>Your cart is empty.</p>}
      {lines.map((l) => (
        <div className="line" key={l.id}>
          <img src={BASE + l.image} alt="" />
          <span>{l.title}</span>
          <select aria-label={`Quantity of ${l.title}`} value={l.qty} disabled={working} onChange={(e) => setQty(l.id, Number(e.target.value))}>
            {Array.from({ length: Math.max(l.qty, Math.min(l.stock, 10)) }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
          </select>
          <button aria-label={`Remove ${l.title}`} disabled={working} onClick={() => remove(l.id)}>✕</button>
        </div>
      ))}
      {lines.length > 0 && totals && (
        <>
          <p>Subtotal: ${totals.subtotal.toFixed(2)}</p>
          <p>Delivery: {totals.delivery ? `$${totals.delivery}` : 'Free'}</p>
          <h3>Total: ${totals.total.toFixed(2)}</h3>
          <button disabled={working} onClick={empty}>Empty cart</button>
        </>
      )}
    </aside>
  );
}
