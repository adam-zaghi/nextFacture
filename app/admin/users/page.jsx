"use client";

import { useState } from "react";

export default function CreateUser() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "AGENT",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/users", {
      method: "POST",
      body: JSON.stringify(form),
    });

    alert("Utilisateur créé !");
    setForm({ email: "", password: "", role: "AGENT" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
         Création Utilisateur
      </h1>

      <form onSubmit={handleSubmit} className="space-y-3 w-80">
        <input
          className="w-full border p-2"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          className="w-full border p-2"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <select
          className="w-full border p-2"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="AGENT">Agent</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button className="bg-blue-600 text-white p-2 w-full">
          Créer
        </button>
      </form>
    </div>
  );
}