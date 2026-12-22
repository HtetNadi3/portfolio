"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const light = resolvedTheme === "light";
  return (
    <button aria-label={light ? "Switch to dark mode" : "Switch to light mode"} onClick={() => setTheme(light ? "dark" : "light")} className="theme-toggle">
      {mounted && light ? <Moon size={16} /> : <Sun size={16} />}
      <span className="hidden sm:inline">{mounted && light ? "Dark" : "Light"}</span>
    </button>
  );
}
