import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";

function ThemeSwitcher() {
  const { theme, toggleTheme } =
    useContext(ThemeContext);

  return (
    <button className="toggle-btn" onClick={toggleTheme}>
      {theme === "light"
        ? "🌙 Switch to Dark Mode"
        : "☀️ Switch to Light Mode"}
    </button>
  );
}

export default ThemeSwitcher;