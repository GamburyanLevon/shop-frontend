import React, { useEffect, useState } from "react";
import { getAdminSummary } from "../api";

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    getAdminSummary().then(setSummary);
  }, []);

  if (!summary) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-10 space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <Stat title="Products" value={summary.productsCount} />
        <Stat title="Orders" value={summary.ordersCount} />
        <Stat title="Users" value={summary.usersCount} />
      </div>

      <a className="inline-block bg-black text-white px-4 py-2 rounded" href="/admin/products">
        Manage Products
      </a>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="p-6 bg-white shadow rounded-lg text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
