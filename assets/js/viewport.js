// Site appearance tokens.
export function surfaceAlphaFor(blur, max = 24) {
  return blur > 0 ? Math.max(68, 92 - Math.round((blur / max) * 20)) : 100;
}

export function grainTokensFor(value, max = 100) {
  return {
    size: Math.round(64 + value * 2.5),
    opacity: value > 0 ? (0.04 + (value / max) * 0.2).toFixed(3) : "0",
  };
}
