/**
 * light/dark/system mode.
 */
import { EVENTS, STORAGE_KEYS, emit, writeStorage } from "./core.js";

const MODES = ["light", "dark", "system"];

export function applyThemeMode(root, mode) {
  const theme = MODES.includes(mode) ? mode : "system";
  const isDark =
    theme === "dark" ||
    (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  root.classList.toggle("dark", isDark);
  return theme;
}

export function initAppearance() {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  const sync = () => button.setAttribute("aria-pressed", String(root.classList.contains("dark")));
  sync();
  button.addEventListener("click", () => {
    const theme = applyThemeMode(root, root.classList.contains("dark") ? "light" : "dark");
    writeStorage(STORAGE_KEYS.theme, theme);
    sync();
    emit(EVENTS.themeChanged, { colorScheme: root.dataset.theme, theme });
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", sync);
}
