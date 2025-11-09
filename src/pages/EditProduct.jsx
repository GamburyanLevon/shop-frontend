import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/api/products/${id}`).then(r => r.json()).then(setProduct);
  }, [id]);

  if (!product) return <div className="p-6">Loading...</div>;

  async function save(e) {
    e.preventDefault();
    await fetch(`http://localhost:4000/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
      body: JSON.stringify(product)
    });
    window.location = "/admin/products";
  }

  return (
    <div className="p-10 max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>

      <input className="w-full border px-3 py-2 rounded" value={product.title} onChange={e => setProduct({...product, title: e.target.value})} />
      <input className="w-full border px-3 py-2 rounded" value={product.price} onChange={e => setProduct({...product, price: parseFloat(e.target.value)})} />
      <input className="w-full border px-3 py-2 rounded" value={product.image} onChange={e => setProduct({...product, image: e.target.value})} />

      <button onClick={save} className="bg-black text-white px-4 py-2 rounded">Save Changes</button>
    </div>
  );
}
