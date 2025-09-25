// import React from 'react';


// export default function TacheCard({ tache, user, onDelete, editable }) {
//   const statutColor = {
//     EN_COURS: "bg-yellow-100 text-yellow-800",
//     TERMINEE: "bg-green-100 text-green-800",
//     EN_ATTENTE: "bg-gray-100 text-gray-800",
//   };

//   return (
//     <div className="bg-white p-6 rounded-2xl shadow hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
//       <div>
//         <h3 className="text-lg font-bold mb-2">{tache.titre}</h3>
//         <p className="text-gray-600 mb-4">{tache.description}</p>
//         <span
//           className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${
//             statutColor[tache.statut] || statutColor.EN_ATTENTE
//           }`}
//         >
//           {(tache.statut || "EN_ATTENTE").replace("_", " "). toLowerCase()}
//         </span>
//       </div>
//       {editable ?(
//         <div className="mt-4 flex gap-2">
//           <button className="flex-1 bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition">
//             Modifier
//           </button>
//           <button
//             onClick={() => onDelete(tache.id)}
//             className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
//           >
//             Supprimer
//           </button>
//         </div>
//       ) : (
//         <div className="mt-4 flex gap-2 opacity-50 cursor-not-allowed">
          
//           <button disabled className="flex-1 bg-indigo-200 text-white py-2 rounded-lg">
//             Modifier
//           </button>
//           <button disabled className="flex-1 bg-red-200 text-white py-2 rounded-lg">
//             Supprimer
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

import React from 'react';

export default function TacheCard({ tache, user, onDelete, editable }) {
  const statutColor = {
    EN_COURS: "bg-yellow-100 text-yellow-800",
    TERMINEE: "bg-green-100 text-green-800",
    EN_ATTENTE: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-bold mb-2">{tache.titre}</h3>
        <p className="text-gray-600 mb-2">{tache.description}</p>
        <span
          className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${
            statutColor[tache.statut] || statutColor.EN_ATTENTE
          }`}
        >
          {(tache.statut || "EN_ATTENTE").replace("_", " ").toLowerCase()}
        </span>

        {/* Lecteur audio si le vocal existe */}
        {tache.vocal && (
          <div className="mt-4">
            <audio controls className="w-full">
              {/* Détection du type MIME selon l'extension */}
              <source
                src={
                  tache.vocal.startsWith("blob:")
                    ? tache.vocal
                    : `http://localhost:3000${tache.vocal}`
                }
                type={
                  tache.vocal.endsWith(".webm") || tache.vocal.startsWith("blob:")
                    ? "audio/webm"
                    : "audio/mpeg"
                }
              />
              Votre navigateur ne supporte pas l'audio.
            </audio>
          </div>
        )}
      </div>

      {/* Boutons Modifier / Supprimer */}
      {editable ? (
        <div className="mt-4 flex gap-2">
          <button className="flex-1 bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition">
            Modifier
          </button>
          <button
            onClick={() => onDelete(tache.id)}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
          >
            Supprimer
          </button>
        </div>
      ) : (
        <div className="mt-4 flex gap-2 opacity-50 cursor-not-allowed">
          <button disabled className="flex-1 bg-indigo-200 text-white py-2 rounded-lg">
            Modifier
          </button>
          <button disabled className="flex-1 bg-red-200 text-white py-2 rounded-lg">
            Supprimer
          </button>
        </div>
      )}
    </div>
  );
}
