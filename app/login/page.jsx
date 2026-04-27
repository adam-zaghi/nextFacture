"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  


  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await signIn("credentials", {
      email,
      password,
      redirect: true,
    });

    if (res.ok) {
      
      const session = await fetch("/api/auth/session").then(r => r.json());

      if (session.user.role === "ADMIN") {
        window.location.href = "/dashboard";
      } else {
        window.location.href = "/factures";
      }
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow w-80 space-y-3"
      >
        <h1 className="text-xl font-bold text-center">
          🔐 Login
        </h1>

        <input
          className="w-full border p-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white p-2">
          Se connecter
        </button>
      </form>
    </div>
  );
}