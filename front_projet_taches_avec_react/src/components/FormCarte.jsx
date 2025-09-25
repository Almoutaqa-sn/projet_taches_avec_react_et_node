// import React, { useState, useEffect } from "react";


// export default function FormCarte({ user, taches, setTaches, showForm, setShowForm, setShowTaches }) {
//     const [newTitre, setNewTitre] = useState("");
//   const [newDescription, setNewDescription] = useState("");
//   const [newStatut, setNewStatut] = useState("EN_COURS");
//   const [selectedUserId, setSelectedUserId] = useState("");
 
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch('/api/users', {
//       headers: {
//         "Authorization": `Bearer ${localStorage.getItem("token")}`
//       }
//     })
//       .then(res => res.json())
//       .then(setUsers)
//       .catch(err => console.error('Erreur chargement users:', err));
//   }, []);


//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!user) return;

//     const newTache = {
//   titre: newTitre,
//   description: newDescription,
//   statut: newStatut,
//   userId: selectedUserId ? parseInt(selectedUserId) : null, // assigné à qqun (optionnel)
//   creatorId: user.id, // toujours défini
// };

//     try {
//       const res = await fetch("/api/taches", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Authorization": `Bearer ${localStorage.getItem("token")}`
//         },
//         body: JSON.stringify(newTache),
//       });

//       if (!res.ok) {
//         console.error("Erreur création tâche:", await res.text());
//         // alert("Erreur lors de la création de la tâche");
//         return;
//       }

//       const savedTache = await res.json();
//       setTaches([...(taches || []), savedTache]);
//       setShowForm(false);
//       setShowTaches(true); 
     
//       setNewTitre("");
//       setNewDescription("");
//       setNewStatut("EN_COURS");
//     } catch (err) {
//       console.error(err);
//     }
//   };
//   return (
   
//     <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md">
//       <h3 className="text-xl font-bold mb-4">Nouvelle tâche</h3>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block text-gray-700 font-semibold mb-1">Titre</label>
//           <input
//             type="text"
//             value={newTitre}
//             onChange={(e) => setNewTitre(e.target.value)}
//             required
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
//           />
//         </div>
//         <div>
//           <label className="block text-gray-700 font-semibold mb-1">Description</label>
//           <textarea
//             value={newDescription}
//             onChange={(e) => setNewDescription(e.target.value)}
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
//           />
//         </div>
//         <div>
//           <label className="block text-gray-700 font-semibold mb-1">Statut</label>
//           <select
//             value={newStatut}
//             onChange={(e) => setNewStatut(e.target.value)}
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
//           >
//             <option value="EN_COURS">En cours</option>
//             <option value="TERMINEE">Terminée</option>
//             <option value="EN_ATTENTE">En attente</option>
//           </select>
//         </div>
//         <div>
//           <label className="block text-gray-700 font-semibold mb-1">Assigner à</label>
//           <select
//             value={selectedUserId}
//             onChange={(e) => setSelectedUserId(e.target.value)}
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
//           >
//             <option value="">Aucun</option>
//             {users.map(u => (
//               <option key={u.id} value={u.id}>{u.name}</option>
//             ))}
//           </select>
//         </div>
//         <button 
//           type="submit"
//           className="w-full py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition"
//         >
//           Ajouter
//         </button>
//       </form>
//     </div>
//   );
  
// }   
import React, { useState, useEffect } from "react";

export default function FormCarte({ user, taches, setTaches, showForm, setShowForm, setShowTaches }) {
  const [newTitre, setNewTitre] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newStatut, setNewStatut] = useState("EN_COURS");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [vocal, setVocal] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordingInterval, setRecordingInterval] = useState(null);

  const [users, setUsers] = useState([]);

  // Charger la liste des utilisateurs
  useEffect(() => {
    fetch('/api/users', {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then(res => {
        if (res.ok) {
          return res.json();
        }
        throw new Error(`HTTP error! status: ${res.status}`);
      })
      .then(data => {
        // S'assurer que data est un tableau
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          console.warn('Users data is not an array:', data);
          setUsers([]);
        }
      })
      .catch(err => {
        console.error('Erreur chargement users:', err);
        setUsers([]); // Définir un tableau vide en cas d'erreur
      });
  }, []);

  // Fonctions d'enregistrement vocal
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setRecordedBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setRecordingTime(0);

      // Démarrer le compteur de temps
      const interval = setInterval(() => {
        setRecordingTime(prev => {
          if (prev + 1 >= 30) {
            // Arrêter automatiquement à 30 secondes
            recorder.stop();
            setIsRecording(false);
            clearInterval(interval);
            setRecordingInterval(null);
            return 30;
          }
          return prev + 1;
        });
      }, 1000);
      setRecordingInterval(interval);

    } catch (error) {
      console.error('Erreur lors de l\'accès au microphone:', error);
      alert('Impossible d\'accéder au microphone. Vérifiez les permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      setIsRecording(false);
      if (recordingInterval) {
        clearInterval(recordingInterval);
        setRecordingInterval(null);
      }
    }
  };

  const deleteRecording = () => {
    setRecordedBlob(null);
    setRecordingTime(0);
    setVocal(null);
  };

  // Formater le temps d'enregistrement
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    // Préparer FormData pour l'upload vocal
    const formData = new FormData();
    formData.append("titre", newTitre);
    formData.append("description", newDescription);
    formData.append("statut", newStatut);
    formData.append("creatorId", parseInt(user.id));
    if (selectedUserId) formData.append("userId", parseInt(selectedUserId));
    // Utiliser l'enregistrement vocal ou le fichier uploadé
    const audioFile = recordedBlob || vocal;
    if (audioFile) formData.append("vocal", audioFile);

    try {
      const res = await fetch("/api/taches", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
          // ⚠️ Ne pas mettre Content-Type ici, FormData le gère
        },
        body: formData,
      });

      if (!res.ok) {
        console.error("Erreur création tâche:", await res.text());
        return;
      }

      const savedTache = await res.json();
      setTaches([...(taches || []), savedTache]);
      setShowForm(false);
      setShowTaches(true);

      // Reset du formulaire
      setNewTitre("");
      setNewDescription("");
      setNewStatut("EN_COURS");
      setSelectedUserId("");
      setVocal(null);
      setRecordedBlob(null);
      setRecordingTime(0);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md">
      <h3 className="text-xl font-bold mb-4">Nouvelle tâche</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Titre</label>
          <input
            type="text"
            value={newTitre}
            onChange={(e) => setNewTitre(e.target.value)}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Description</label>
          <textarea
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Statut</label>
          <select
            value={newStatut}
            onChange={(e) => setNewStatut(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="EN_COURS">En cours</option>
            <option value="TERMINEE">Terminée</option>
            <option value="EN_ATTENTE">En attente</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Assigner à</label>
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="">Aucun</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Vocal</label>
          
          {/* Contrôles d'enregistrement */}
          <div className="space-y-3">
            {!recordedBlob && !vocal && (
              <div className="flex gap-2">
                {!isRecording ? (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    🎤 Enregistrer
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                      disabled={recordingTime >= 30}
                    >
                      ⏹️ Arrêter
                    </button>
                    <span className="text-red-500 font-mono">
                      🔴 {formatTime(recordingTime)} / 0:30
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Lecteur audio pour l'enregistrement */}
            {recordedBlob && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✅ Enregistrement terminé ({formatTime(recordingTime)})</span>
                  <button
                    type="button"
                    onClick={deleteRecording}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    🗑️ Supprimer
                  </button>
                </div>
                <audio controls className="w-full">
                  <source src={URL.createObjectURL(recordedBlob)} type="audio/webm" />
                  Votre navigateur ne supporte pas l'audio.
                </audio>
              </div>
            )}

            {/* Upload de fichier alternatif */}
            {!recordedBlob && (
              <div>
                <div className="text-sm text-gray-500 mb-2">Ou uploader un fichier audio :</div>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => setVocal(e.target.files[0])}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
                />
              </div>
            )}

            {/* Affichage du fichier uploadé */}
            {vocal && !recordedBlob && (
              <div className="flex items-center gap-2 text-blue-600">
                <span>📁 Fichier sélectionné: {vocal.name}</span>
                <button
                  type="button"
                  onClick={() => setVocal(null)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  🗑️ Supprimer
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition"
        >
          Ajouter
        </button>
      </form>
    </div>
  );
}
