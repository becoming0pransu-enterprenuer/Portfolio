export const CAT_CONFIG = {
  SIT_DISTANCE: 57, // ~1.5 cm at 96 DPI
  SIT_TOLERANCE: 6, // hysteresis to avoid jitter
  MAX_SPEED: 520, // px/sec
  ACCEL: 1900, // px/sec^2
  IDLE_BEFORE_SLEEP: 20000, // 20s before falling asleep
  WIDTH: 72,
  HEIGHT: 68,
  VIEWPORT_PADDING: 12,
  STORAGE_KEY: "pransu_cat_companion_enabled",
  TOGGLE_EVENT: "pransu:cat-companion-toggle",
} as const;

export function getStartPos(viewportHeight: number): { x: number; y: number } {
  return {
    x: 268,
    y: Math.max(CAT_CONFIG.VIEWPORT_PADDING, viewportHeight - CAT_CONFIG.HEIGHT - 28),
  };
}
