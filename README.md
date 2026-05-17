# Theme Switcher App

## Overview

This project demonstrates how to use the React Context API to implement a global light and dark theme switcher.

The application uses `createContext`, `useContext`, and `useState` to manage theme data across the application without prop drilling.

Users can toggle between light mode and dark mode using a button that dynamically updates the application's appearance.

---

## Features

- React Context API implementation
- Global theme management
- Light mode and dark mode switching
- Dynamic UI updates
- Context Provider architecture
- Responsive and clean interface
- Vite development environment with Hot Module Replacement

---

## Technologies Used

- React
- Vite
- JavaScript
- CSS

---

## Project Structure

```plaintext
src/
│
├── components/
│   └── ThemeSwitcher.jsx
│
├── ThemeContext.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## Installation and Setup

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/theme-switcher-app.git
```

### Navigate Into the Project Directory

```bash
cd theme-switcher-app
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

---

## ThemeContext Implementation

Inside `ThemeContext.jsx`, the application creates:

- A React Context using `createContext`
- A `ThemeProvider` component
- Light and dark theme objects
- A global state using `useState`
- A `toggleTheme` function to switch themes

Example:

```jsx
const [theme, setTheme] = useState("light");
```

The provider shares:
- Current theme state
- Theme styles
- Toggle function

with all nested components.

---

## useContext Implementation

Inside `ThemeSwitcher.jsx`, the app accesses the context using:

```jsx
const { theme, toggleTheme } = useContext(ThemeContext);
```

The button dynamically changes:
- Theme mode
- Button text
- Application appearance

---

## UI Features

The application dynamically applies CSS classes based on the current theme:

```jsx
<div className={theme === "dark" ? "dark-mode" : "light-mode"}>
```

The stylesheet defines:
- `.light-mode`
- `.dark-mode`

to update:
- Background colors
- Text colors
- Theme transitions

---

## Test Cases

### Normal Test Cases

| Test Case | Expected Result | Status |
|---|---|---|
| Toggle to dark mode | Background changes to dark | Passed |
| Toggle to light mode | Background changes to light | Passed |
| Button text updates | Correct mode text displays | Passed |

---

### Edge Test Cases

| Test Case | Expected Result | Status |
|---|---|---|
| Multiple rapid button clicks | App remains stable | Passed |
| Refresh browser | App reloads without crashing | Passed |
| Continuous theme switching | UI updates correctly every time | Passed |

---

## Learning Outcomes

This project demonstrates:

- React Context API
- createContext
- useContext
- Global state management
- Theme switching functionality
- Dynamic CSS rendering
- Component-based architecture

---

## Conclusion

This project successfully demonstrates how React Context API can manage global theme state across an application.

The app allows users to switch between light and dark themes dynamically while maintaining clean architecture and eliminating unnecessary prop drilling.