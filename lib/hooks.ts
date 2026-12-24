"use client";

import { useCallback, useEffect, useState } from "react";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  window.localStorage.setItem("theme", dark ? "dark" : "light");
}

export function useDarkMode() {
  const [dark, setDark] = useState(false);

  // O script de app/layout.tsx já aplicou o tema antes da primeira pintura.
  useEffect(() => {
    const initial = document.documentElement.classList.contains("dark");
    setDark(initial);
    applyTheme(initial);
  }, []);

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains("dark");
    setDark(next);
    applyTheme(next);
  }, []);

  return { dark, toggle } as const;
}

export function useHasMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
