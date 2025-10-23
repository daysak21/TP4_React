import React, { useState, createContext, useContext } from "react";

// Création du contexte
const ThemeContext = createContext();

// Provider (fournisseur de thème)
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          backgroundColor: theme === "light" ? "#fff" : "#222",
          color: theme === "light" ? "#000" : "#fff",
          height: "100vh",
          transition: "0.3s ease",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

// Hook pour consommer le contexte facilement
export function useTheme() {
  return useContext(ThemeContext);
}
