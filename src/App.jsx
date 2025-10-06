import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/footer";

import Accueil from "./Pages/index";
import Forfaits from "./Pages/forfaits";
import Apropos from "./Pages/apropos";

const App = () => {
  const [forfaits, setForfaits] = useState([]);

  // Charger les forfaits au montage
  useEffect(() => {
    const getForfaits = async () => {
      try {
        const res = await fetch("http://localhost:5000/forfaits");
        const data = await res.json();

        // Vérifie que c’est bien un tableau
        if (!Array.isArray(data)) {
          console.error("⚠️ Le serveur n’a pas renvoyé un tableau :", data);
          return;
        }

        const forfaitsNumeriques = data.map((f) => ({
          ...f,
          id: Number(f.id),
        }));
        setForfaits(forfaitsNumeriques);
      } catch (err) {
        console.error("Erreur lors du fetch des forfaits :", err);
      }
    };

    getForfaits();
  }, []);

  // Ajouter un forfait
  const ajouterForfait = async (nouveau) => {
    try {
      const res = await fetch("http://localhost:5000/forfaits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nouveau),
      });

      const data = await res.json();

      // Mise à jour du state local
      setForfaits((prev) => [...prev, data]);
      console.log("Forfait ajouté :", data);
    } catch (err) {
      console.error("Erreur lors de l’ajout :", err);
    }
  };

  // Supprimer un forfait
  const supprimerForfait = async (id) => {
    try {
      await fetch(`http://localhost:5000/forfaits/${id}`, {
        method: "DELETE",
      });

      // Mise à jour du state local
      setForfaits((prev) => prev.filter((f) => f.id !== id));
      console.log(` Forfait ${id} supprimé`);
    } catch (err) {
      console.error("Erreur lors de la suppression :", err);
    }
  };

  // Modifier un forfait
  const modifierForfait = async (id, nouvellesInfos) => {
    try {
      const res = await fetch(`http://localhost:5000/forfaits/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nouvellesInfos),
      });

      const data = await res.json();

      // Mise à jour du state local
      setForfaits((prev) =>
        prev.map((f) => (f.id === id ? { ...f, ...data } : f))
      );
      console.log(`Forfait ${id} modifié`, data);
    } catch (err) {
      console.error("Erreur lors de la modification :", err);
    }
  };

  // 🔹 ROUTES
  return (
    <BrowserRouter>
      <Header />
      <main className="p-4 max-w-6xl mx-auto">
        <Routes>
          <Route
            path="/"
            element={<Accueil forfaits={forfaits} onAjouterForfait={ajouterForfait}/>}/>
          <Route
            path="/forfaits"
            element={<Forfaits forfaits={forfaits}
                onAjouter={ajouterForfait}
                onModifier={modifierForfait}
                onSupprimer={supprimerForfait}
              />
            }
          />
          <Route
            path="/forfaits/:categorie"
            element={
              <Forfaits
                forfaits={forfaits}
                onModifier={modifierForfait}
                onSupprimer={supprimerForfait}
              />
            }
          />
          <Route path="/apropos" element={<Apropos />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
