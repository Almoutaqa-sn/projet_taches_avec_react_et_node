import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";

export default function RegisterCard() {
  const navigate = useNavigate();
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      console.log("Registering user:", { nom, email });

      const newUser = { name: nom, email, password };
     
        
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
        
      });

      const data = await res.json();
      
      console.log("Register response:", res.status, data);

      if (!res.ok) {
        setError(data.message || "Erreur lors de l'inscription");
        return;
      }
    
      // Inscription réussie
      navigate("/");
    } catch (err) {
      console.error("Register error:", err);
      setError("Impossible de créer le compte.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-400 to-purple-600 p-6">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-blue-800">Créer un compte</h1>
          <p className="text-gray-500">Rejoignez-nous dès maintenant</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
        
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">
              Nom
            </label>
            <div className="relative">
              <input
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Votre nom"
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-indigo-400"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <User />
              </span>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@exemple.com"
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-indigo-400"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Mail />
              </span>
            </div>
          </div>

        
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-2">
              Mot de passe
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-indigo-400"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock />
              </span>
            </div>
          </div>

        
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-400 to-purple-600 hover:opacity-90 transition"
          >
            Créer un compte
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

     
        <div className="text-center mt-6">
          <button
            onClick={() => navigate("/")}
            className="text-sm text-indigo-500 hover:text-purple-600 hover:underline"
          >
            Déjà inscrit ? Se connecter
          </button>
        </div>
      </div>
    </div>
  );
}
