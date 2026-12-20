"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeToggleProps = {
  locale?: "en" | "fr";
  className?: string;
};

function isDark() {
  return document.documentElement.classList.contains("dark");
}

export function ThemeToggle({ locale = "en", className = "" }: ThemeToggleProps) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const sync = () => setDark(isDark());
    sync();
    window.addEventListener("themechange", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("themechange", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle() {
    const next = !isDark();
    const root = document.documentElement;
    root.classList.toggle("dark", next);
    root.style.colorScheme = next ? "dark" : "light";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next ? "#05080d" : "#f3f6f8");
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked in private mode; the toggle still works.
    }
    setDark(next);
    window.dispatchEvent(new Event("themechange"));
  }

  const label =
    locale === "fr"
      ? dark
        ? "Passer en mode clair"
        : "Passer en mode sombre"
      : dark
        ? "Switch to light mode"
        : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={dark}
      className={`grid h-11 w-11 shrink-0 place-items-center border border-line bg-surface/60 text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent ${className}`}
    >
      {dark ? (
        <Sun className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
      )}
    </button>
  );
}
