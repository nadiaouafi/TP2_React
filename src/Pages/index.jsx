import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ForfaitForm from "../components/ForfaitForm";

const Accueil = ({ forfaits,  onAjouterForfait }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleOuvrirModal = () => setIsModalOpen(true);
  const handleFermerModal = () => setIsModalOpen(false);


  // --- Regrouper les forfaits par catégorie ---
  const categories = [...new Set(forfaits.map(f => f.categorie))];
  
  const handleCategorieClick = (cat) => {
    navigate(`/forfaits/${cat}`);
  };
 
  
  
    return (
    <section className="text-center py-16 px-20 bg-gradient-to-r from-sky-100 to-sky-50 rounded-lg shadow">
      <h1 className="text-4xl font-extrabold text-sky-700 mb-6">
        Bienvenue chez Agence Voyages 
      </h1>

      <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-10">
        Découvrez nos forfaits touristiques exclusifs : culture, plage, aventure et plus encore.
      </p>

      <div className="flex justify-center gap-6 mb-10">
        <a
          href="/forfaits"
          className="px-6 py-3 bg-sky-600 text-white rounded-lg shadow hover:bg-sky-700 transition"
        >
          Voir nos forfaits
        </a>
      </div>

      <button
        onClick={handleOuvrirModal}
        className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
      >
        Ajouter un forfait
      </button>

      {/* Modale */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-8 w-[700px] max-h-[80vh] overflow-y-auto shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Ajouter un forfait</h2>
            <ForfaitForm
              onAjouter={(forfait) => {
                onAjouterForfait({ ...forfait, id: Date.now() });
                handleFermerModal();
              }}
              onAnnuler={handleFermerModal}
            />
          </div>
        </div>
      )}

       {/* Affichage par catégories */}
      <div className="mt-16 max-w-6xl mx-auto text-left">
        <h2 className="text-2xl font-bold mb-6">Catégories de forfaits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => handleCategorieClick(cat)}
              className="bg-white p-2 rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer"
            >
              <h3 className="text-lg font-semibold text-sky-700">{cat}</h3>
              <p className="text-gray-600 mt-2">
                Découvrez nos forfaits <strong>{cat}</strong>.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Accueil;
