"use client";

import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
        theme === "dark"
          ? "bg-neutral-900 text-amber-300 border-neutral-700 hover:bg-neutral-800 hover:text-amber-200"
          : "bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200 hover:text-slate-900"
      } ${className}`}
      title={theme === "dark" ? "Mudar para Modo Claro" : "Mudar para Modo Escuro"}
      aria-label="Alternar tema claro/escuro"
    >
      {theme === "dark" ? (
        <Sun className="w-3.5 h-3.5 text-amber-300 transition-transform hover:rotate-45" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-slate-700 transition-transform hover:-rotate-12" />
      )}
      <span className="text-[11px] font-bold hidden sm:inline">
        {theme === "dark" ? "Claro" : "Escuro"}
      </span>
    </button>
  );
}
