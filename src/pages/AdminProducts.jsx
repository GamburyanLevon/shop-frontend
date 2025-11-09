import React, { useEffect, useState } from "react";
import { getProducts } from "../api";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  async function deleteProduct(id) {
    await fetch(`http://localhost:4000/api/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    setProducts(products.filter(p => p.id !== id));
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      <a href="/admin/products/new" className="bg-black text-white px-4 py-2 rounded">
        Add Product
      </a>

      <table className="w-full mt-6 border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Image</th>
            <th className="p-3 border">Title</th>
            <th className="p-3 border">Price</th>
            <th className="p-3 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="p-3 border">
                {p.image ? (
                  <img src={p.image} className="h-16 rounded" />
                ) : (
                  <span className="text-gray-500">No Image</span>
                )}
              </td>
              <td className="p-3 border">{p.title}</td>
              <td className="p-3 border">${p.price}</td>
              <td className="p-3 border space-x-3">
                <a href={`/admin/products/${p.id}/edit`} className="text-blue-600 underline">Edit</a>
                <button onClick={() => deleteProduct(p.id)} className="text-red-600 underline">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
