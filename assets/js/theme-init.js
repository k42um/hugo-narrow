// Apply site defaults and the preferred mode before first paint.
import { STORAGE_KEYS, readStorage } from "./core.js";
import { applyThemeMode } from "./appearance.js";
import { grainTokensFor, surfaceAlphaFor } from "./viewport.js";

(function () {
  const root = document.documentElement;

  const configuredBlur = Number.parseInt("{{ site.Params.backdropBlur | default 12 }}", 10);
  const defaultBlur =
    Number.isInteger(configuredBlur) && configuredBlur >= 0 && configuredBlur <= 24
      ? configuredBlur
      : 12;
  const blur = defaultBlur;
  root.style.setProperty("--backdrop-blur", `${blur}px`);
  root.style.setProperty("--surface-alpha", `${surfaceAlphaFor(blur)}%`);

  const configuredGrain = Number.parseInt("{{ site.Params.grainSize | default 0 }}", 10);
  const defaultGrain =
    Number.isInteger(configuredGrain) && configuredGrain >= 0 && configuredGrain <= 100
      ? configuredGrain
      : 0;
  const grain = defaultGrain;
  const grainTokens = grainTokensFor(grain);

  root.style.setProperty("--grain-size", `${grainTokens.size}px`);
  root.style.setProperty("--grain-opacity", grainTokens.opacity);

  const storedPin = readStorage(STORAGE_KEYS.tocPinned);
  if (storedPin === "true" || storedPin === "false") {
    root.setAttribute("data-toc-pinned", storedPin);
  }

  const currentTheme = () => {
    const stored = readStorage(STORAGE_KEYS.theme);
    return ["light", "dark", "system"].includes(stored) ? stored : "system";
  };

  applyThemeMode(root, currentTheme());
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => applyThemeMode(root, currentTheme()));
})();
