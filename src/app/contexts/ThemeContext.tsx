import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Theme = "dark" | "midnight" | "ocean" | "forest" | "sunset" | "minimal";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themes = {
  dark: {
    name: "Dark",
    bg: "bg-gray-950",
    cardBg: "bg-gray-900",
    border: "border-gray-800",
    text: "text-white",
    textSecondary: "text-gray-400",
    accent: "bg-emerald-600",
    accentHover: "hover:bg-emerald-700",
    accentText: "text-emerald-400",
    gradient: "from-emerald-900 to-gray-900",
  },
  midnight: {
    name: "Midnight",
    bg: "bg-slate-950",
    cardBg: "bg-slate-900",
    border: "border-slate-800",
    text: "text-white",
    textSecondary: "text-slate-400",
    accent: "bg-blue-600",
    accentHover: "hover:bg-blue-700",
    accentText: "text-blue-400",
    gradient: "from-blue-900 to-slate-900",
  },
  ocean: {
    name: "Ocean",
    bg: "bg-cyan-950",
    cardBg: "bg-cyan-900",
    border: "border-cyan-800",
    text: "text-white",
    textSecondary: "text-cyan-300",
    accent: "bg-cyan-500",
    accentHover: "hover:bg-cyan-600",
    accentText: "text-cyan-400",
    gradient: "from-cyan-800 to-cyan-950",
  },
  forest: {
    name: "Forest",
    bg: "bg-green-950",
    cardBg: "bg-green-900",
    border: "border-green-800",
    text: "text-white",
    textSecondary: "text-green-300",
    accent: "bg-green-600",
    accentHover: "hover:bg-green-700",
    accentText: "text-green-400",
    gradient: "from-green-800 to-green-950",
  },
  sunset: {
    name: "Sunset",
    bg: "bg-orange-950",
    cardBg: "bg-orange-900",
    border: "border-orange-800",
    text: "text-white",
    textSecondary: "text-orange-300",
    accent: "bg-orange-500",
    accentHover: "hover:bg-orange-600",
    accentText: "text-orange-400",
    gradient: "from-orange-800 to-orange-950",
  },
  minimal: {
    name: "Minimal",
    bg: "bg-neutral-950",
    cardBg: "bg-neutral-900",
    border: "border-neutral-800",
    text: "text-white",
    textSecondary: "text-neutral-400",
    accent: "bg-neutral-700",
    accentHover: "hover:bg-neutral-600",
    accentText: "text-neutral-300",
    gradient: "from-neutral-800 to-neutral-950",
  },
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("reboot_theme") as Theme;
    if (saved && themes[saved]) {
      setThemeState(saved);
    }
  }, []);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem("reboot_theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

export { themes };
