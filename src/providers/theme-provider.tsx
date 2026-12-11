"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemeContextValue = {
  isDark: boolean;
  changeTheme: () => void;
};

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readTheme(): boolean {
  try {
    const stored = localStorage.getItem("isDark");
    return stored !== null ? (JSON.parse(stored) as boolean) : false;
  } catch {
    return false;
  }
}

function writeTheme(isDark: boolean) {
  localStorage.setItem("isDark", JSON.stringify(isDark));
  document.documentElement.classList.toggle("theme-dark", isDark);
  document.documentElement.classList.toggle("theme-light", !isDark);
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  emit();
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: false,
  changeTheme: () => undefined,
});

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

export function ThemeProvider({children}: {children: ReactNode}) {
  const isDark = useSyncExternalStore(subscribe, readTheme, () => false);

  const changeTheme = useCallback(() => {
    writeTheme(!readTheme());
  }, []);

  return (
    <ThemeContext.Provider value={{isDark, changeTheme}}>
      {children}
    </ThemeContext.Provider>
  );
}
