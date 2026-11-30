"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark";

interface ThemeContextType {
  theme: "dark";
  toggleTheme: () => void;
  setTheme: (theme: "dark") => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
    } catch {
      // ignore
    }
  }, []);

  const setTheme = (_newTheme: Theme) => {
    // Modo escuro permanente
    try {
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
    } catch {
      // ignore
    }
  };

  const toggleTheme = () => {
    // Modo escuro permanente
  };

  return (
    <ThemeContext.Provider value={{ theme: "dark", toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    return {
      theme: "dark" as const,
      toggleTheme: () => {},
      setTheme: () => {},
    };
  }
  return context;
}
