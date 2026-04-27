"use client";

import { useEffect, useState } from "react";

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    nom: "",
    prix: "",
    categorieId: "",
  });

  const [editingId, setEditingId] = useState(null);

  // 🔄 LOAD DATA
  const fetchData = async () => {
    const [aRes, cRes] = await Promise.all([
      fetch("/api/articles"),
      fetch("/api/categories"),
    ]);

    setArticles(await aRes.json());
    setCategories(await cRes.json());
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ➕ CREATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await fetch(`/api/articles/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
      setEditingId(null);
    } else {
      await fetch("/api/articles", {
        method: "POST",
        body: JSON.stringify(form),
      });
    }

    setForm({ nom: "", prix: "", categorieId: "" });
    fetchData();
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    await fetch(`/api/articles/${id}`, {
      method: "DELETE",
    });

    fetchData();
  };

  // ✏️ EDIT
  const handleEdit = (article) => {
    setForm({
      nom: article.nom,
      prix: article.prix,
      categorieId: article.categorieId,
    });
    setEditingId(article.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        📦 Gestion des Articles
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* FORM */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? "Modifier Article" : "Ajouter Article"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              className="w-full border p-2 rounded"
              placeholder="Nom article"
              value={form.nom}
              onChange={(e) =>
                setForm({ ...form, nom: e.target.value })
              }
            />

            <input
              type="number"
              className="w-full border p-2 rounded"
              placeholder="Prix"
              value={form.prix}
              onChange={(e) =>
                setForm({ ...form, prix: e.target.value })
              }
            />

            <select
              className="w-full border p-2 rounded"
              value={form.categorieId}
              onChange={(e) =>
                setForm({ ...form, categorieId: e.target.value })
              }
            >
              <option value="">Choisir catégorie</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>

            <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
              {editingId ? "Modifier" : "Ajouter"}
            </button>
          </form>
        </div>

        {/* LIST */}
        <div className="md:col-span-2 bg-white p-4 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Liste des Articles
          </h2>

          <div className="space-y-3">
            {articles.map((a) => (
              <div
                key={a.id}
                className="flex justify-between items-center border p-3 rounded hover:bg-gray-50"
              >
                <div>
                  <p className="font-semibold">{a.nom}</p>
                  <p className="text-sm text-gray-500">
                    {a.prix} DH • {a.categorie?.nom}
                  </p>
                </div>

                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(a)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(a.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}