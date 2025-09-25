
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import  RegisterCard  from "./RegisterCard";

export default function LoginCard({ onLogin }) {
  const navigate = useNavigate();
 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    console.log("Attempting login with email:", email);

    try {
    console.log("Fetching from api/login");
    const response = await fetch("api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    console.log("Response status:", response.status);

    const data = await response.json();
    console.log("Response data:", data);

    if (!data.user) {
      setError(data.message || "Impossible de se connecter");
      return;
    }

    // Connexion réussie
    onLogin(data.user);
    localStorage.setItem("token", data.token);
    navigate("/accueil");
  } catch (err) {
    console.error("Login error:", err);
    setError("Impossible de se connecter. Vérifiez votre serveur");
  }
};



  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100 p-6">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md">
     
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl text-white shadow-lg">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-blue-800">TODO LIST</h1>
          <p className="text-gray-500">Gérez vos tâches efficacement</p>
        </div>

       
        <form className="space-y-6" onSubmit={handleSubmit}>
      
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-600 mb-2"
            >
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="votre@email.com"
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                required
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
                <Mail />
              </span>
            </div>
          </div>

         
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-600 mb-2"
            >
              Mot de passe
            </label>
            <div className="relative">
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                required
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg ">
                <Lock />
              </span>
            </div>
          </div>

        
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-400 shadow-md hover:shadow-lg hover:opacity-90 transition-all"
          >
            Se connecter
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

        <div className="text-center mt-6 flex justify-center items-center gap-2">
          <button
            onClick={() => { console.log("Navigating to /register"); navigate("/register"); }}
            className="text-sm text-gray-600 hover:text-purple-600 hover:underline"
          >
            Créer un compte
          </button>
        </div>

        <div className="text-center mt-8 border-t pt-4 text-gray-400 text-xs">
          © 2025 TODO LIST - Votre organisateur personnel
        </div>
      </div>
    </div>
  );
}

