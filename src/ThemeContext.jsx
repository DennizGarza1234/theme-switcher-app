import { createContext, useState } from "react";

// Create Context
export const ThemeContext = createContext();

// Theme Objects
const lightTheme = {
  background: "#ffffff",
  color: "#000000",
};

const darkTheme = {
  background: "#1f2937",
  color: "#ffffff",
};

// Provider Component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // Toggle Function
  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };

  const themeStyles =
    theme === "light" ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, themeStyles }}
    >
      {children}
    </ThemeContext.Provider>
  );
}