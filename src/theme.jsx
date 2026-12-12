import { createContext, useContext, useEffect, useState } from "react";

// Theme: "light" | "dark" chosen by the user, or null to follow the device / browser setting.
const KEY = "sow-theme";
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function readChoice() {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0f1513" : "#0b3d2e");
}

const Ctx = createContext(null);

export function ThemeProvider({ children }) {
  const [choice, setChoice] = useState(readChoice);
  const [system, setSystem] = useState(() => (media().matches ? "dark" : "light"));
  const theme = choice || system;

  // Follow the browser setting live while the user hasn't picked one
  useEffect(() => {
    const m = media();
    const onChange = (e) => setSystem(e.matches ? "dark" : "light");
    m.addEventListener("change", onChange);
    return () => m.removeEventListener("change", onChange);
  }, []);

  useEffect(() => apply(theme), [theme]);

  const set = (next) => {
    setChoice(next);
    try {
      if (next) localStorage.setItem(KEY, next);
      else localStorage.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
  };

  const value = { theme, choice, setChoice: set, toggle: () => set(theme === "dark" ? "light" : "dark") };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
