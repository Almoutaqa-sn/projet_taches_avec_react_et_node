import { useState } from "react";
import TacheCard from "./TacheCard";

export default function TachesList({ user }) {
  const [taches, setTaches] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(4); // Limite à 4 tâches par page
  const [totalPages, setTotalPages] = useState(1);
  const [showTaches, setShowTaches] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // Ajout gestion erreur

  const fetchTaches = async (pageNumber = 1, limit = 4, filterMine = false) => {
    if (!user) return;

    setLoading(true);
    setError("");
    try {
      let url = `/api/taches?page=${pageNumber}&limit=${limit}`;
      if (filterMine) url += `&userId=${user.id}`;

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (res.status === 401 || res.status === 403) {
        setError("Votre session a expiré ou le token est invalide. Veuillez vous reconnecter.");
        setTaches([]);
        setShowTaches(false);
        return;
      }

      const data = await res.json();
      // Filtrer localement les tâches de l'utilisateur connecté
      const userTaches = data.filter((tache) => tache.userId === user.id);
      const totalItems = userTaches.length;
      setTotalPages(Math.max(1, Math.ceil(totalItems / limit)));

      setTaches(userTaches);
      setPage(pageNumber);
      setShowTaches(true);
    } catch (err) {
      console.error(err);
      setError("Erreur lors du chargement des tâches.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <p className="p-6 text-red-500">Veuillez vous connecter pour voir vos tâches.</p>;
  }

  // Pagination locale : tâches de la page courante
  const startIdx = (page - 1) * limit;
  const endIdx = startIdx + limit;
  const pagedTaches = taches.slice(startIdx, endIdx);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Bonjour, {user.name} !</h1>
      <p className="text-gray-600 mb-6">Voici vos tâches :</p>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl text-sm text-center">
          {error}
        </div>
      )}

      {/* Bouton pour voir les tâches */}
      {!showTaches && !error && (
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => {
            fetchTaches(1, limit, true);
          }}
        >
          Voir mes tâches
        </button>
      )}

      {/* Affichage des tâches si showTaches = true */}
      {showTaches && !error && (
        <>
          {loading ? (
            <p className="text-gray-500 mt-4">Chargement...</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                {pagedTaches.length > 0 ? (
                  pagedTaches.map((tache) => (
                    <TacheCard
                      key={tache.id}
                      tache={tache}
                      user={user}
                      editable={true}
                    />
                  ))
                ) : (
                  <p className="text-gray-500">Vous n'avez pas encore de tâches.</p>
                )}
              </div>
              {/* Pagination */}
              {taches.length > 0 && (
                <div className="flex justify-center mt-6 gap-4">
                  <button
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Précédent
                  </button>
                  <span className="self-center">
                    Page {page} sur {totalPages}
                  </span>
                  <button
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    Suivant
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
