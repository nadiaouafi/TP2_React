import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const ForfaitForm = ({ onAjouter, forfaitAModifier, onModifier, onAnnuler }) => {
  const [nom, setNom] = useState(forfaitAModifier?.nom || "");
  const [description, setDescription] = useState(forfaitAModifier?.description || "");
  const [prix, setPrix] = useState(forfaitAModifier?.prix || "");
  const [categorie, setCategorie] = useState(forfaitAModifier?.categorie || "");

  const { categorie: categorieParam } = useParams();

  useEffect(() => {
    if (forfaitAModifier) {
      setNom(forfaitAModifier.nom);
      setDescription(forfaitAModifier.description);
      setPrix(forfaitAModifier.prix);
      setCategorie(forfaitAModifier.categorie);
    }
  }, [forfaitAModifier]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nomTrim = nom.trim();
    const descTrim = description.trim();
    const catTrim = categorie.trim() || categorieParam || "Autres";

    if (!nomTrim || !prix) return;

    const nouveauForfait = {
      nom: nomTrim,
      description: descTrim,
      prix: Number(prix),
      categorie: catTrim
    };

    // Si on modifie un forfait existant
    if (forfaitAModifier && onModifier) {
      onModifier(forfaitAModifier.id, nouveauForfait);
    } 
    // Sinon, on ajoute un nouveau forfait
    else if (onAjouter) {
      onAjouter(nouveauForfait);
    }

    // Réinitialiser le formulaire après un ajout
    if (!forfaitAModifier) {
      setNom("");
      setDescription("");
      setPrix("");
      setCategorie("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-white rounded shadow">
      <h3 className="text-xl font-semibold text-sky-700">
        {forfaitAModifier ? "Modifier" : "Ajouter"} un forfait
      </h3>

      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <input
        type="number"
        placeholder="Prix"
        value={prix}
        onChange={(e) => setPrix(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <input
        type="text"
        placeholder="Catégorie"
        value={categorie}
        onChange={(e) => setCategorie(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <div className="flex justify-end gap-4 mt-6">
        <button type="submit" className="px-5 py-2 rounded-lg bg-green-700 text-white hover:bg-green-800">
          {forfaitAModifier ? "Modifier" : "Ajouter"}
        </button>
        {onAnnuler && (
          <button
            type="button"
            onClick={onAnnuler}
            className="px-5 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
};

export default ForfaitForm;
