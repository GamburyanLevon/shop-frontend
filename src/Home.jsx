import React, { useEffect, useState } from 'react';
import { getProducts } from './api';

export default function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    getProducts().then((p) => setProducts(Array.isArray(p) ? p : [])).catch((e) => console.error(e));
  }, []);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.length === 0 && <div className="p-4 bg-white rounded shadow">No products (or loading)...</div>}
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            {p.image && <img src={p.image} alt={p.title} className="w-full h-36 object-cover mb-2" />}
            <div className="font-semibold">{p.title}</div>
            <div className="text-sm text-gray-600">${Number(p.price).toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}