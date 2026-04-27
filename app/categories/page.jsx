"use client";

import { useEffect, useState } from "react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [nom, setNom] = useState("");

  // 🔄 LOAD
  const fetchCategories = async () => {
    const res = await fetch("/api/categories");
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nom.trim()) return;

    await fetch("/api/categories", {
      method: "POST",
      body: JSON.stringify({ nom }),
    });

    setNom("");
    fetchCategories();
  };

  const handleDelete = async (id) => {
    await fetch(`/api/categories/${id}`, {
      method: "DELETE",
    });

    fetchCategories();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        🗂️ Gestion des Catégories
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* FORM */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Ajouter Catégorie
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              className="w-full border p-2 rounded"
              placeholder="Nom catégorie"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />

            <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
              Ajouter
            </button>
          </form>
        </div>

        {/* LIST */}
        <div className="md:col-span-2 bg-white p-4 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Liste des Catégories
          </h2>

          <div className="space-y-3">
            {categories.length === 0 ? (
              <p className="text-gray-500">Aucune catégorie</p>
            ) : (
              categories.map((c) => (
                <div
                  key={c.id}
                  className="flex justify-between items-center border p-3 rounded hover:bg-gray-50"
                >
                  <p className="font-medium">{c.nom}</p>

                  <button
                    onClick={() => handleDelete(c.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}