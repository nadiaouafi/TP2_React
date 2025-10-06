import { useParams } from "react-router-dom";
import ForfaitForm from "../components/ForfaitForm";

import { useState } from "react";

const API_URL = "http://localhost:5000/forfaits";

const Forfaits = ({ forfaits, onAjouter, onModifier, onSupprimer }) => {
  const { categorie } = useParams();
  const [enEdition, setEnEdition] = useState(null); // garde en mémoire l'id du forfait en édition


  const [modalOuverte, setModalOuverte] = useState(false);
const [forfaitAModifier, setForfaitAModifier] = useState(null);

  // Filtrer si une catégorie est dans l’URL
  const forfaitsAffiches = categorie
    ? forfaits.filter((forfait) => forfait.categorie === categorie)
    : forfaits;

  return (
    <section className="p-6">
      <h1 className="text-3xl font-bold text-sky-700 mb-8">
        {categorie ? `Forfaits - ${categorie}` : "Tous nos forfaits"}
      </h1>

      {/* Liste des forfaits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {forfaitsAffiches.map((f) => (
          <div
            key={f.id}
            className=" bg-gradient-to-r from-sky-100 to-sky-50 rounded-lg shadow p-6 rounded-lg shadow hover:shadow-xl transition flex flex-col"
          >
            {enEdition === f.id ? (
              <ForfaitForm
                forfaitAModifier={f}
                onModifier={(id, nouv) => {
                  onModifier(id, nouv);
                  setEnEdition(null);
                }}
              />
            ) : (
              <>
                <h3 className="text-xl font-semibold text-sky-700">{f.nom}</h3>
                <p className="text-gray-600 mt-2">{f.description}</p>
                <p className="text-green-600 font-bold mt-2">{f.prix}$</p>
                <p className="text-sm text-gray-500">Catégorie : {f.categorie}</p>

                <div className="mt-auto pt-4 flex justify-between">
                  <button
                   onClick={() => {
                      setForfaitAModifier(f);
                      setModalOuverte(true);
                      }}
               className="bg-transparent hover:bg-yellow-300 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-yellow-500 hover:border-transparent rounded"
            >
                 Modifier
                </button>
                  <button
                    onClick={() => onSupprimer(f.id)}
                    className="bg-transparent hover:bg-red-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-red-500 hover:border-transparent rounded"
                  >
                    Supprimer
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/*modale*/}

      {modalOuverte && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
    <div className="bg-white rounded-xl p-8 w-[700px] max-h-[80vh] overflow-y-auto shadow-2xl flex flex-col">
      <h2 className="text-2xl font-bold mb-6">Modifier le forfait</h2>

      <ForfaitForm
        forfaitAModifier={forfaitAModifier}
        onModifier={(id, nouv) => {
          onModifier(id, nouv);
          setModalOuverte(false); 
        }}
      />

      <button
        onClick={() => setModalOuverte(false)}
        className="mt-4 self-end px-5 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg"
      >
        Fermer
      </button>
    </div>
  </div>
)}
    </section>
  );
};

export default Forfaits;
