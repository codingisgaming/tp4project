import React, { useState } from "react";
import Time from "./ex1";
import { ThemeProvider, ThemeToggle } from "./ex2";
import UserList from "./ex3";
import Application from "./ex4";

function App() {
  const [active, setActive] = useState(null);

  const renderComponent = () => {
    switch (active) {
      case "ex1":
        return <Time />;
      case "ex2":
        return (
          <ThemeProvider>
            <ThemeToggle />
          </ThemeProvider>
        );
      case "ex3":
        return <UserList />;
      case "ex4":
        return <Application />;
      default:
        return <p>Choisissez un exercice à afficher 👇</p>;
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "30px", fontFamily: "Arial" }}>
      <h1>TP React - Menu des Exercices</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setActive("ex1")} style={{ marginRight: 10 }}>
          Exercice 1 : Horloge
        </button>
        <button onClick={() => setActive("ex2")} style={{ marginRight: 10 }}>
          Exercice 2 : Thème
        </button>
        <button onClick={() => setActive("ex3")} style={{ marginRight: 10 }}>
          Exercice 3 : Liste des utilisateurs
        </button>
        <button onClick={() => setActive("ex4")}>
          Exercice 4 : Application Profil
        </button>
      </div>

      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "20px",
          marginTop: "20px",
          background: "black",
        }}
      >
        {renderComponent()}
      </div>
    </div>
  );
}

export default App;
