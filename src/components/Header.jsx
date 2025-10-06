import { useState } from "react";
import { Link } from "react-router-dom";



const Header = ({ onAjouterForfait }) => {
  const [modalOuverte, setModalOuverte] = useState(false);

 

  const handleAjouter = (forfait) => {
    onAjouterForfait(forfait); // envoie vers App.jsx
    fermerModal();
  };

  return (
    <header className="bg-sky-700 text-white p-4 mb-6 shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          <Link to="/">Agence Voyages</Link>
        </h1>

        <nav>
          <ul className="flex space-x-6 items-center">
            <li>
              <Link to="/" className="hover:text-sky-200">Accueil</Link>
            </li>
            <li>
              <Link to="/forfaits" className="hover:text-sky-200">Forfaits</Link>
            </li>
            <li>
              <Link to="/apropos" className="hover:text-sky-200">À propos</Link>
            </li>
          
          </ul>
        </nav>
      </div>

     
    </header>
  );
};
export default Header;
