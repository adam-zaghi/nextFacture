"use client";

import { useEffect, useState } from "react";

export default function SuiviFactures() {
  const [factures, setFactures] = useState([]);
  const [search, setSearch] = useState("");
  const filteredFactures = factures.filter((f) =>
  f.client?.nom?.toLowerCase().includes(search.toLowerCase())
);


  // 🔄 load factures
  const fetchFactures = async () => {
    const res = await fetch("/api/factures");
    const data = await res.json();
    setFactures(data);
  };

  useEffect(() => {
    fetchFactures();
  }, []);

  // ✏️ update suivi
  const updateFacture = async (id, field, value) => {
    await fetch(`/api/factures/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        [field]: value,
      }),
    });

    fetchFactures();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        📊 Suivi des Factures
      </h1>
      <input
      type="text"
      placeholder="Rechercher par client..."
      className="mb-4 p-2 border rounded w-full"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

      <div className="space-y-4">
        {filteredFactures.map((f) => (
            
           


          <div
            key={f.id}
            className="bg-white p-4 rounded shadow"
          >
            <div className="flex justify-between mb-2">
              <p className="font-bold">{f.numero}</p>
              <p className="text-sm text-gray-500">
                {f.client?.nom}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              
              {/* STATUT */}
              <select
                className="border p-2 rounded"
                value={f.statut || ""}
                onChange={(e) =>
                  updateFacture(f.id, "statut", e.target.value)
                }
              >
                <option value="EN_ATTENTE">En attente</option>
                <option value="PAYEE">Payée</option>
                <option value="REJETEE">Rejetée</option>
              </select>

              {/* DATE DEPOT */}
              <input
              id="1"
                type="date"
                className="border p-2 rounded"
                value={
                  f.dateDepot
                    ? f.dateDepot.split("T")[0]
                    : ""
                }
                onChange={(e) =>
                  updateFacture(f.id, "dateDepot", e.target.value)
                }
              />

              {/* DATE ENCAISSEMENT */}
              <input
              id="2"
                type="date"
                className="border p-2 rounded"
                value={
                  f.dateEncaissement
                    ? f.dateEncaissement.split("T")[0]
                    : ""
                }
                onChange={(e) =>
                  updateFacture(
                    f.id,
                    "dateEncaissement",
                    e.target.value
                  )
                }
              />

              {/* TYPE VIREMENT */}
              <select
                className="border p-2 rounded"
                value={f.typeVirement || ""}
                onChange={(e) =>
                  updateFacture(
                    f.id,
                    "typeVirement",
                    e.target.value
                  )
                }
              >
                <option value="">Type</option>
                <option value="ESPECES">Espèces</option>
                <option value="CHEQUE">Chèque</option>
                <option value="VIREMENT">Virement</option>
              </select>
            </div>
            
             <button 
            onClick={() =>
                window.open(`/api/factures/${f.id}/pdf`)
            }
            className="bg-purple-600 text-white p-3 mt-3 py-1 rounded"
            >
            PDF
            </button>

            {/* TOTAL */}
            <p className="mt-3 font-semibold">
              Total TTC: {f.totalTTC} DH
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}