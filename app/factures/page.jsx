"use client";

import { useEffect, useState } from "react";

export default function FacturePage() {
  const [clients, setClients] = useState([]);
  const [articles, setArticles] = useState([]);

  const [clientId, setClientId] = useState("");
  const [items, setItems] = useState([]);

  const [numero] = useState(
    "FAC-" + Math.floor(Math.random() * 10000000000)
  );

  // 🔄 LOAD DATA
  const fetchData = async () => {
    const resClients = await fetch("/api/clients");
    const resArticles = await fetch("/api/articles");

    setClients(await resClients.json());
    setArticles(await resArticles.json());
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ➕ add article line
  const addItem = () => {
    setItems([
      ...items,
      { articleId: "", quantite: 1, prix: 0 },
    ]);
  };

  // 🔄 update item
  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;

    // update price if article selected
    if (field === "articleId") {
      const article = articles.find(
        (a) => a.id === parseInt(value)
      );
      newItems[index].prix = article?.prix || 0;
    }

    setItems(newItems);
  };

  // ❌ remove item
  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

 
  const totalHT = items.reduce(
    (sum, i) => sum + i.prix * i.quantite,
    0
  );

  const tva = totalHT * 0.2;
  const totalTTC = totalHT + tva;

  // 💾 SAVE FACTURE
  const saveFacture = async () => {
    await fetch("/api/factures", {
      method: "POST",
      body: JSON.stringify({
        numero,
        clientId,
        items: items.map((i) => ({
          articleId: parseInt(i.articleId),
          quantite: parseInt(i.quantite),
        })),
        statut: "EN_ATTENTE",
      }),
    });

    alert("Facture créée !");
    setItems([]);
    setClientId("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        🧾 Création de Facture
      </h1>

      {/* HEADER FACTURE */}
      <div className="bg-white p-4 rounded-xl shadow mb-4">
        <p className="font-semibold">Numéro: {numero}</p>

        {/* CLIENT */}
        <select
          className="w-full border p-2 mt-3 rounded"
          value={clientId}
          onChange={(e) => setClientId(e.target.value)}
        >
          <option>Choisir client</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>
      </div>

      {/* ITEMS */}
      <div className="bg-white p-4 rounded-xl shadow mb-4">
        <h2 className="text-xl font-semibold mb-3">
          Articles
        </h2>

        {items.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-4 gap-2 mb-2"
          >
            {/* ARTICLE */}
            <select
              className="border p-2 rounded"
              value={item.articleId}
              onChange={(e) =>
                updateItem(index, "articleId", e.target.value)
              }
            >
              <option>Article</option>
              {articles.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nom}
                </option>
              ))}
            </select>

            {/* QUANTITE */}
            <input
              type="number"
              className="border p-2 rounded"
              value={item.quantite}
              onChange={(e) =>
                updateItem(index, "quantite", e.target.value)
              }
            />

            {/* PRIX */}
            <input
              disabled
              className="border p-2 rounded bg-gray-100"
              value={item.prix}
            />

            {/* DELETE */}
            <button
              onClick={() => removeItem(index)}
              className="bg-red-500 text-white rounded"
            >
              X
            </button>
          </div>
        ))}

        <button
          onClick={addItem}
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Ajouter article
        </button>
      </div>

      {/* TOTAL */}
      <div className="bg-white p-4 rounded-xl shadow mb-4">
        <p>HT: {totalHT.toFixed(2)} DH</p>
        <p>TVA (20%): {tva.toFixed(2)} DH</p>
        <p className="font-bold">
          TTC: {totalTTC.toFixed(2)} DH
        </p>
      </div>

      {/* SAVE */}
      <button
        onClick={saveFacture}
        className="bg-green-600 text-white px-6 py-3 rounded w-full"
      >
        💾 Créer Facture
      </button>
    </div>
  );
}