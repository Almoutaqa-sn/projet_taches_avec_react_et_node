import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TacheCard from "./TacheCard";
import FormCarte from "./FormCarte";

export default function AccueilCard({ user, setUser }) {
  const [taches, setTaches] = useState([]);
  const [showTaches, setShowTaches] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(4);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchTaches = async (pageNumber = 1, filterMine = false) => {
    if (!user) return;

    setLoading(true);
    try {
      // Si filterMine = true, backend renverra les tâches assignées ou créées par l'utilisateur
      const url = filterMine
        ? `/api/taches/${user.id}`
        : `/api/taches?_page=${pageNumber}&_limit=${limit}`;
      
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();

      const list = Array.isArray(data) ? data : (Array.isArray(data.taches) ? data.taches : []);
      setTaches(list);

      // setTaches(list);
   

      console.log('====================');
      
      console.log(data);
       console.log(user.id);
      console.log('====================');

      
      const totalItems = res.headers.get("X-Total-Count") || data.length;
      setTotalPages(Math.ceil(Number(totalItems) / limit));
      setTaches(list); // selon la structure de la réponse
      setPage(pageNumber);
      setShowTaches(true);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      setTaches([]);
    } finally {
      setLoading(false);
    }
  };

  const handleVoirTaches = () => fetchTaches(1, true);
  const handleVoirToutesTaches = () => fetchTaches(1, false);
  const handleNouvelleTache = () => {
    setShowForm(true);
    setShowTaches(false);
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/taches/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setTaches(taches.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

const handleLogOut = () => {
  localStorage.removeItem("token");
  setUser(null);
  navigate("/");
};

const navigate = useNavigate();

  if (!user) return <p className="p-6 text-red-500">Veuillez vous connecter.</p>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white flex flex-col h-full">
        <div className="px-6 py-6 text-center border-b border-white/20">
          <h1 className="text-2xl font-bold">Mes Tâches</h1>
        </div>
        <nav className="flex-1 px-4 py-6 flex flex-col space-y-4">
          <button onClick={handleVoirTaches} className="w-full p-3 rounded-xl hover:bg-white/10 text-left">Voir mes tâches</button>
          <button onClick={handleNouvelleTache} className="w-full p-3 rounded-xl hover:bg-white/10 text-left">Nouvelle tâche</button>
          <button onClick={handleVoirToutesTaches} className="w-full p-3 rounded-xl hover:bg-white/10 text-left">Voir toutes les tâches</button>
          {/* Bouton déconnexion tout en bas */}
          <div className="flex-1" />
          <button
            onClick={handleLogOut}
            className="w-full p-3 rounded-xl hover:bg-white/10 text-left bg-red-500 hover:bg-red-600 mt-auto"
          >
            Déconnexion
          </button>
        </nav>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-10">
        <h2 className="text-3xl font-extrabold text-gray-400 mb-6">
          Bienvenue, {user.email} !
        </h2>

        {showForm && <FormCarte user={user} setTaches={setTaches} setShowForm={setShowForm} setShowTaches={setShowTaches} />}

        {showTaches && 
        (
          <>
            {loading ? (
              <p className="text-gray-500 mt-4">Chargement...</p>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {console.log('AAAAAAAAAAAAAAAAAAAAAA')}

                  {console.log(taches)}
                  {console.log(taches.length)}
                  
                  {taches.length > 0 ? (
                    taches.map((tache) => (
                      <TacheCard
                        key={tache.id}
                        tache={tache}
                        user={user}
                        onDelete={handleDelete}
                        editable={tache.userId === user.id || tache.creatorId === user.id}
                      />
                    ))
                  ) : (
                    <p className="text-gray-500 col-span-full">Aucune tâche à afficher.</p>
                  )}
                </div>

                {/* Pagination */}
                {taches.length > 0 && (
                  <div className="flex justify-center mt-6 gap-4">
                    <button disabled={page <= 1} onClick={() => fetchTaches(page - 1)} className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Précédent</button>
                    <span className="self-center">Page {page} sur {totalPages}</span>
                    <button disabled={page >= totalPages} onClick={() => fetchTaches(page + 1)} className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Suivant</button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}
