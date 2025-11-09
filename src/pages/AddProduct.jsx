import React, { useState } from "react";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  async function submit(e) {
    e.preventDefault();
    await fetch("http://localhost:4000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
      body: JSON.stringify({ title, price: parseFloat(price), image })
    });
    window.location = "/admin/products";
  }

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Product</h1>
      <form onSubmit={submit} className="space-y-4">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="w-full border px-3 py-2 rounded" />

        <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price" className="w-full border px-3 py-2 rounded" />

        <input value={image} onChange={e => setImage(e.target.value)} placeholder="Image URL (optional)" className="w-full border px-3 py-2 rounded" />

        <button className="bg-black text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
}
