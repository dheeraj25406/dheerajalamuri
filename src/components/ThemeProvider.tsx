"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "aurora" | "daylight";

interface ThemeContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "aurora",
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("aurora");

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem("portfolio-theme") as ThemeMode | null;
        if (saved === "daylight" || saved === "aurora") {
          setThemeState(saved);
          document.documentElement.classList.toggle("light", saved === "daylight");
        }
      } catch {
        // Ignore storage access errors
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    document.documentElement.classList.toggle("light", mode === "daylight");
    try {
      window.localStorage.setItem("portfolio-theme", mode);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "aurora" ? "daylight" : "aurora");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
