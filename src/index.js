// ✅ Importation du cœur de React
import React from "react";

// ✅ Importation du module ReactDOM (point d'entrée vers le DOM)
import ReactDOM from "react-dom/client";

// ✅ Importation du composant principal de l'application
import App from "./App";

// ✅ Importation du style Bootstrap global (pour styliser les composants)
import 'bootstrap/dist/css/bootstrap.min.css';


// 🧩 Création de la racine React dans l'élément <div id="root"> du fichier index.html
const root = ReactDOM.createRoot(document.getElementById("root"));

// 🚀 Rendu de l'application à l'intérieur de la balise <React.StrictMode>
// StrictMode aide à détecter les erreurs et les mauvaises pratiques pendant le développement
root.render(
  <React.StrictMode>
    {/* 🏠 Affichage du composant racine App (le point de départ de ton app React) */}
    <App />
  </React.StrictMode>
);