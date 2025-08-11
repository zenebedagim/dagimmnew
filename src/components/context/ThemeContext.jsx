import { createContext, useContext, useEffect, useState } from "react";

// Create the context
const ThemeContext = createContext();

// Create a custom hook to use the context
export const useTheme = () => {
  return useContext(ThemeContext);
};

// Create the provider component
export const ThemeProvider = ({ children }) => {
  // Initialize state from localStorage or default to "light"
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // Use useEffect to apply the theme class to the document element
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark"); // Remove both to prevent conflicts
    root.classList.add(isDarkMode); // Add the current theme class
    localStorage.setItem("theme", isDarkMode); // Update localStorage
  }, [isDarkMode]);

  // Function to toggle the theme
  const toggleTheme = () => {
    setIsDarkMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  // The value to be provided to consumers
  const value = {
    isDarkMode: isDarkMode === "dark",
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};