import { useSyncExternalStore } from "react";

const query = typeof window !== "undefined" && typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : undefined;

let isDark = query?.matches ?? false;
const listeners = new Set<() => void>();

export function applySystemTheme(dark: boolean): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

if (typeof document !== "undefined") {
  applySystemTheme(isDark);
}

query?.addEventListener("change", event => {
  isDark = event.matches;
  applySystemTheme(isDark);
  for (const listener of listeners) listener();
});

export function useDarkTheme(): boolean {
  return useSyncExternalStore(
    listener => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    () => isDark,
    () => false,
  );
}
