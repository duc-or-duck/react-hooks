import { createContext, useState } from "react";

// 1. Tạo Context với giá trị mặc định
const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

// 2. ThemeProvider
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = { theme, toggleTheme };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// 3. Export Context
export { ThemeContext };
