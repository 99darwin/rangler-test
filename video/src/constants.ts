export const COLORS = {
  bg: "#0f0f0f",
  surface: "#1a1a1a",
  border: "#2a2a2a",
  text: "#e8e8e8",
  muted: "#888888",
  accent: "#ff6b35",
  accentDim: "rgba(255, 107, 53, 0.12)",
  accentBorder: "rgba(255, 107, 53, 0.3)",
} as const;

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Scene durations in seconds
export const INTRO_DURATION_S = 5;
export const DEMO_DURATION_S = 30;
export const FEATURES_DURATION_S = 12;
export const OUTRO_DURATION_S = 4;
export const TRANSITION_DURATION_S = 0.5;

// In frames
export const INTRO_DURATION = INTRO_DURATION_S * FPS;
export const DEMO_DURATION = DEMO_DURATION_S * FPS;
export const FEATURES_DURATION = FEATURES_DURATION_S * FPS;
export const OUTRO_DURATION = OUTRO_DURATION_S * FPS;
export const TRANSITION_DURATION = TRANSITION_DURATION_S * FPS;

export const TOTAL_DURATION =
  INTRO_DURATION +
  DEMO_DURATION +
  FEATURES_DURATION +
  OUTRO_DURATION -
  3 * TRANSITION_DURATION;
