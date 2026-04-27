"use client";

import { useEffect, useState } from "react";

export default function ClientsPage() {
  const [clients, setClients] = useState([]);

  const [form, setForm] = useState({
    nom: "",
    email: "",
    telephone: "",
  });

  
  const fetchClients = async () => {
    const res = await fetch("/api/clients");
    const data = await res.json();
    setClients(data);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // ➕ add client
  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/clients", {
      method: "POST",
      body: JSON.stringify(form),
    });

    setForm({ nom: "", email: "", telephone: "" });
    fetchClients();
  };

 
  const handleDelete = async (id) => {
    await fetch(`/api/clients/${id}`, {
      method: "DELETE",
    });

    fetchClients();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        👤 Gestion des Clients
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* FORM */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Ajouter Client
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              className="w-full border p-2 rounded"
              placeholder="Nom"
              value={form.nom}
              onChange={(e) =>
                setForm({ ...form, nom: e.target.value })
              }
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Téléphone"
              value={form.telephone}
              onChange={(e) =>
                setForm({ ...form, telephone: e.target.value })
              }
            />

            <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
              Ajouter
            </button>
          </form>
        </div>

        {/* LIST */}
        <div className="md:col-span-2 bg-white p-4 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Liste des Clients
          </h2>

          <div className="space-y-3">
            {clients.map((c) => (
              <div
                key={c.id}
                className="flex justify-between items-center border p-3 rounded"
              >
                <div>
                  <p className="font-semibold">{c.nom}</p>
                  <p className="text-sm text-gray-500">
                    {c.email} • {c.telephone}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(c.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

     
    </div>
  );
}