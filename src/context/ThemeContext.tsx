import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type ValleyTheme = "day" | "night";

interface ThemeContextValue {
  theme: ValleyTheme;
  isNight: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ValleyTheme) => void;
}

const STORAGE_KEY = "evan-valley-theme";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getInitialTheme(): ValleyTheme {
  if (typeof window === "undefined") return "day";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "day" || saved === "night") {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
  return "day";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ValleyTheme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage write failure
    }
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === "day" ? "night" : "day"));
  };

  const setTheme = (next: ValleyTheme) => {
    setThemeState(next);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isNight: theme === "night",
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
