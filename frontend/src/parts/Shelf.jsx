import { BASE } from '../http.js';

export default function Shelf({ items, onAdd, onView, working }) {
  return (
    <ul className="shelf">
      {items.map((p) => (
        <li key={p.id}>
          <img src={BASE + p.image} alt="" loading="lazy" />
          <div>
            <h3>{p.title}</h3>
            <p>${p.price.toFixed(2)}, rated {p.rating}</p>
            <button onClick={() => onView(p.id)}>Details</button>
            <button className="buy" disabled={working || p.stock < 1} onClick={() => onAdd(p.id)}>Add</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
