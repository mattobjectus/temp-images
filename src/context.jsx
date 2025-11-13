import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();
const unsplashAccessKey = "ZNhOmjm-xvEWbqPiSvcQfOSY2w4Ez-bE8vaDnQrlVL8";
const unsplashSecret = "5mRjUrqUxLv-Vrymw9zYbNHxKl9tbyYtDlmX3FXUli8";
const getInitialDarkMode = () => {
  const storedDarkModeString = localStorage.getItem("darkTheme");
  if (storedDarkModeString == null) {
    const prefersDarkMode = window.matchMedia("(prefers-color-scheme:dark");
    console.log("INITIAL DARK MODE " + prefersDarkMode);
    return prefersDarkMode;
  }
  console.log("INITIAL DARK MODE " + storedDarkModeString);
  return storedDarkModeString == "true";
};
export const AppProvider = ({ children }) => {
  const [isDarkTheme, setIsDarkTheme] = useState(getInitialDarkMode());
  const [searchTerm, setSearchTerm] = useState("cat");

  const toggleDarkTheme = () => {
    const newDarkTheme = !isDarkTheme;
    setIsDarkTheme(newDarkTheme);
    const body = document.querySelector("body");
    body.classList.toggle("dark-theme", newDarkTheme);
    console.log("New Stored Dark Mode: " + newDarkTheme);
    localStorage.setItem("darkTheme", newDarkTheme);
    setIsDarkTheme(newDarkTheme);
  };
  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDarkTheme);
  });
  return (
    <AppContext.Provider
      value={{ isDarkTheme, toggleDarkTheme, searchTerm, setSearchTerm }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => useContext(AppContext);
