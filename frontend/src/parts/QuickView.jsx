import { useEffect, useRef } from 'react';
import { BASE } from '../http.js';

export default function QuickView({ product, onAdd, onClose, working }) {
  const box = useRef(null);
  useEffect(() => box.current.showModal(), []);
  return (
    <dialog ref={box} onClose={onClose}>
      <img src={BASE + product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>${product.price.toFixed(2)}. {product.stock} in stock.</p>
      <button className="buy" disabled={working || product.stock < 1} onClick={() => { onAdd(product.id); onClose(); }}>Add to cart</button>
      <button onClick={onClose}>Close</button>
    </dialog>
  );
}
