"use client";

import {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";

export type ThemePreference = "system" | "dark" | "light";
type ResolvedTheme = "dark" | "light";

interface ThemeContextValue {
  preference: ThemePreference;
  theme: ResolvedTheme;
  setPreference: (pref: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  preference: "system",
  theme: "light",
  setPreference: () => {},
});

export const useTheme = () => useContext(ThemeContext);

const THEME_KEY = "ob-theme";
const THEME_EVENT = "ob-themechange";
const DARK_QUERY = "(prefers-color-scheme: dark)";

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

function resolveTheme(pref: ThemePreference): ResolvedTheme {
  return pref === "system" ? getSystemTheme() : pref;
}

function applyTheme(resolved: ResolvedTheme) {
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

// The stored preference and the OS colour scheme are external state: read
// them with useSyncExternalStore (server/hydration render: "system"/"light").
function subscribe(onChange: () => void) {
  const mql = window.matchMedia(DARK_QUERY);
  window.addEventListener(THEME_EVENT, onChange);
  mql.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    mql.removeEventListener("change", onChange);
  };
}

function getPreference(): ThemePreference {
  const saved = localStorage.getItem(THEME_KEY);
  return saved && ["system", "dark", "light"].includes(saved)
    ? (saved as ThemePreference)
    : "system";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribe,
    getPreference,
    () => "system",
  );
  const theme = useSyncExternalStore<ResolvedTheme>(
    subscribe,
    () => resolveTheme(getPreference()),
    () => "light",
  );

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setPreference = useCallback((pref: ThemePreference) => {
    localStorage.setItem(THEME_KEY, pref);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return (
    <ThemeContext.Provider value={{ preference, theme, setPreference }}>
      {children}
    </ThemeContext.Provider>
  );
}
