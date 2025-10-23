import React, { useState } from "react";
import { ThemeProvider, useTheme } from "./ThemeContext";
import Time from "./Time";
import UserList from "./UserList";
import UserApp from "./UserApp";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <p>Thème actuel : {theme}</p>
      <button onClick={toggleTheme}>Changer le thème</button>
    </div>
  );
}

function App() {
  const [selected, setSelected] = useState("1");

  return (
    <ThemeProvider>
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h1>TP React – Hooks essentiels</h1>

        {/* Sélecteur d’exercice */}
        <div style={{ marginBottom: 20 }}>
          <label>Choisir un exercice : </label>
          <select value={selected} onChange={(e) => setSelected(e.target.value)}>
            <option value="1">Exercice 1 : useEffect (Heure)</option>
            <option value="2">Exercice 2 : useContext (Thème)</option>
            <option value="3">Exercice 3 : API</option>
            <option value="4">Exercice 4 : UserContext + Notifications</option>
          </select>
        </div>

        {/* Affichage dynamique */}
        {selected === "1" && <Time />}
        {selected === "2" && <ThemeToggle />}
        {selected === "3" && <UserList />}
        {selected === "4" && <UserApp />}
      </div>
    </ThemeProvider>
  );
}

export default App;
