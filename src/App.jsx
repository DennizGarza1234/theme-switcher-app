import "./App.css";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={
        theme === "dark" ? "dark-mode" : "light-mode"
      }
    >
      <div className="container">
        <h1>Theme Switcher App</h1>

        <p>
          This application demonstrates React Context API
          with a light and dark theme switcher.
        </p>

        <ThemeSwitcher />
      </div>
    </div>
  );
}

export default App;