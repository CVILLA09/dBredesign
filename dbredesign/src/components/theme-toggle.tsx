/* client-side theme toggle with localStorage and prefers-color-scheme */
"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "db-theme";

const getPreferredTheme = (): Theme => {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
};

const applyThemeToDocument = (theme: Theme) => {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  root.classList.toggle("light", theme === "light");
  root.classList.toggle("dark", theme === "dark");
  window.localStorage.setItem(STORAGE_KEY, theme);
};

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const preferred = getPreferredTheme();
    setTheme(preferred);
    applyThemeToDocument(preferred);
    setMounted(true);
  }, []);

  const toggle = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyThemeToDocument(nextTheme);
  };

  if (!mounted) {
    return (
      <div
        className={`h-11 w-11 rounded-full border border-[var(--border)] bg-[var(--card)]/70 ${className}`}
      />
    );
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className={`flex h-11 items-center rounded-full border border-[var(--border)] bg-[var(--card)]/80 px-1.5 text-sm font-medium shadow-sm ring-1 ring-black/5 backdrop-blur transition-colors hover:border-[var(--fg)]/25 ${className}`}
    >
      <span
        className={`flex items-center gap-2 rounded-full px-3 py-2 transition-colors ${
          theme === "light" ? "bg-stone-900 text-sand-50" : "text-stone-500"
        }`}
      >
        <Sun size={16} strokeWidth={1.5} />
        Light
      </span>
      <span
        className={`flex items-center gap-2 rounded-full px-3 py-2 transition-colors ${
          theme === "dark" ? "bg-sand-100 text-stone-900" : "text-stone-500"
        }`}
      >
        <Moon size={16} strokeWidth={1.5} />
        Dark
      </span>
    </button>
  );
}
