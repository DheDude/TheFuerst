// Central brand palette for "The Fürst".
// Derived from the logo SVGs (cream / forest green / sage) + a restrained
// gold as the interactive accent (replaces the old loud red).
// See src/assets/README.md and src/styles/theme.css for the same values as
// CSS tokens. Tune here in one place.

export const COLORS = {
  // Surfaces
  cream: "#F8F6EC", // app background / canvas (logo background)
  card: "#FFFFFF", // cards on cream
  border: "#E8E3D6", // hairline borders on cream

  // Brand greens
  forest: "#26422B", // primary dark — headers, dark cards, primary buttons (wordmark)
  sage: "#48534B", // secondary / structural accent (logo emblem)

  // Text
  ink: "#22271E", // primary text on cream (decoupled near-black green-ink)
  muted: "#8A8674", // secondary text / icons on cream

  // Interactive accent
  gold: "#A8854A", // CTAs / prices / active highlights (replaces old red)

  // On-dark (forest) helpers
  onForest: "#F4F1E4", // light text/buttons on forest
} as const;

export type ColorToken = keyof typeof COLORS;
