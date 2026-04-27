"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 text-white flex flex-col items-center justify-center text-center px-6">
      
      {/* TITLE */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        💼 Gestion des Factures
      </h1>

      <p className="text-gray-300 mb-8 max-w-xl">
        Une application complète pour gérer vos clients, vos factures,
        vos paiements et suivre votre chiffre d’affaires en temps réel.
      </p>

      {/* ACTIONS */}
      <div className="flex gap-4">
        {!session && (
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded font-semibold"
          >
            🔐 Se connecter
          </Link>
        )}

        {session && (
          <Link
            href={
              session.user.role === "ADMIN"
                ? "/dashboard"
                : "/factures"
            }
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded font-semibold"
          >
            🚀 Accéder à l'application
          </Link>
        )}
      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl">
        
        <Feature
          title="📊 Dashboard"
          desc="Suivez vos performances et votre chiffre d'affaires."
        />

        <Feature
          title="🧾 Facturation"
          desc="Créez et gérez vos factures facilement."
        />

        <Feature
          title="🔐 Sécurité"
          desc="Gestion des rôles Admin / Agent sécurisée."
        />
      </div>
    </div>
  );
}

// 🔹 Feature card
function Feature({ title, desc }) {
  return (
    <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-300">{desc}</p>
    </div>
  );
}