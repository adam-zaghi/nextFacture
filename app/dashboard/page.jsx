"use client";

import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        📊 Dashboard
      </h1>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <Card title="Total Factures" value={data.totalFactures} />
        <Card title="Total Encaissé" value={`${data.totalEncaisse} DH`} />
        <Card title="En attente" value={data.enAttente} />
        <Card title="Rejetées" value={data.rejetees} />
        <Card title="Moyenne" value={`${data.moyenne.toFixed(2)} DH`} />
      </div>

      {/* Graph */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="mb-4 font-semibold">
          📈 Chiffre d'affaires mensuel
        </h2>

        <LineChart width={600} height={300} data={data.monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="total" />
        </LineChart>
      </div>
    </div>
  );
}

// 🔹 Card component
function Card({ title, value }) {
  return (
    <div className="bg-white p-4 rounded shadow text-center">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
    </div>
  );
}