"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Sidebar() {
  const { data: session } = useSession();

  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <div className="h-screen w-64 bg-gray-900 text-white p-5 fixed flex flex-col justify-between">
      
      <div>
        <h1 className="text-xl font-bold mb-8">
          💼 Facturation App
        </h1>

        <nav className="space-y-4">
          {/* ADMIN ONLY */}
          {isAdmin && (
            <Link href="/dashboard" className="block hover:text-blue-400">
              📊 Dashboard
            </Link>
          )}

          <Link href="/clients" className="block hover:text-blue-400">
            👤 Clients
          </Link>

          <Link href="/articles" className="block hover:text-blue-400">
            📦 Articles
          </Link>

          <Link href="/categories" className="block hover:text-blue-400">
            🗂️ Catégories
          </Link>

          <Link href="/factures" className="block hover:text-blue-400">
            🧾 Factures
          </Link>

          <Link href="/factures/suivi" className="block hover:text-blue-400">
            📊 Suivi
          </Link>

          {/* ADMIN ONLY */}
          {isAdmin && (
            <Link href="/admin/users" className="block hover:text-blue-400">
              👑 Utilisateurs
            </Link>
          )}
        </nav>
      </div>

      {/* USER INFO + LOGOUT */}
      <div>
        <p className="text-sm mb-2">
          {session?.user?.email}
        </p>

        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="bg-red-500 p-2 rounded w-full"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}