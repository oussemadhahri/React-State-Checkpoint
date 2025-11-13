// 2️⃣ App.js
import React, { Component } from "react";
import "./App.css"; // Import du style 

class App extends Component {
  // 3️⃣ Initialisation de l'état
  state = {
    personne: {
      fullName: "Oussema dhahri",
      bio: "joueur de foot professionnel .",
      imgSrc: "https://us.123rf.com/450wm/metelsky/metelsky2006/metelsky200600418/149919987-male-face-silhouette-or-icon-man-avatar-profile-unknown-or-anonymous-person-vector-illustration.jpg", // URL de l'image
      profession: "footballeur professionnel"
    },
    montre: false, // Contrôle de l'affichage du profil
    secondesDepuisMontage: 0 // Compteur de temps écoulé
  };

  // 4️⃣ Méthode pour basculer l'état 'montre'
  toggleProfile = () => {
    this.setState({ montre: !this.state.montre });
  };

  // 5️⃣ Cycle de vie: démarrer le compteur après le montage
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        secondesDepuisMontage: prevState.secondesDepuisMontage + 1
      }));
    }, 1000);
  }

  // 6️⃣ Cycle de vie: nettoyer l'intervalle pour éviter les fuites mémoire
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { fullName, bio, imgSrc, profession } = this.state.personne;
    const { montre, secondesDepuisMontage } = this.state;

    return (
      <div className="App">
        <h1>state checkpoint</h1>

        {/* 7️⃣ Bouton pour basculer l'affichage du profil */}
        <button onClick={this.toggleProfile} className="toggle-button">
          {montre ? "Masquer le profil" : "Afficher le profil"}
        </button>

        {/* 8️⃣ Affichage conditionnel du profil */}
        {montre && (
          <div className="profile-card">
            <img src={imgSrc} alt={fullName} className="profile-img" />
            <h2>{fullName}</h2>
            <p><strong>Bio:</strong> {bio}</p>
            <p><strong>Profession:</strong> {profession}</p>
          </div>
        )}

        {/* 9️⃣ Affichage du temps écoulé depuis le montage */}
        <p className="timer">Temps écoulé depuis le montage: {secondesDepuisMontage} secondes</p>
      </div>
    );
  }
}

export default App;