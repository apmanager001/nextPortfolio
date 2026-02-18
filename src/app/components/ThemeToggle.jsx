"use client";
import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle border border-base-300 backdrop-blur-md bg-base-100/40 hover:bg-base-100/80 transition"
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-[#cfff04]" />
      ) : (
        <Moon className="w-5 h-5 text-[#cfff04]" />
      )}
    </button>
  );
};

export default ThemeToggle;
