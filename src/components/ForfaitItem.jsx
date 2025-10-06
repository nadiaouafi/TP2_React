import  { useState } from "react";


const ForfaitItem = ({ forfait, onSupprimer, onModifier }) => {
  const [enEdition, setEnEdition] = useState(false);

 return (
  <div className="bg-sky-100 p-4 rounded shadow flex flex-col h-full">
    {enEdition ? (
      <ForfaitForm
        forfaitAModifier={forfait}
        onModifier={(id, nouv) => {
          onModifier(id, nouv);
          setEnEdition(false);
        }}
      />
    ) : (
      <>
        <div className="flex-1">
          <h3 className="text-xl font-bold">{forfait.nom}</h3>
          <p>{forfait.description}</p>
          <p className="font-semibold text-sky-700">{forfait.prix} $</p>
          <p className="italic">{forfait.categorie}</p>
        </div>

        {/* Boutons toujours en bas */}
        <div className="mt-auto pt-4 flex justify-between">
          <button
            onClick={() => setEnEdition(true)}
            className="bg-transparent hover:bg-yellow-300 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-yellow-500 hover:border-transparent rounded"
          >
            Modifier
          </button>
          <button
            onClick={() => onSupprimer(forfait.id)}
            className="bg-transparent hover:bg-red-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-red-500 hover:border-transparent rounded"
          >
            Supprimer
          </button>
        </div>
      </>
    )}
  </div>
);

};
export default ForfaitItem;