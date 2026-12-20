export const CAT_SIZE = 50; // rendered height in px (~25% smaller)
export const CAT_ASPECT = 72 / 68;

export const CAT_CONFIG = {
  SIT_DISTANCE: 76, // ~2 cm at 96 DPI
  SIT_TOLERANCE: 8, // proportional hysteresis to avoid jitter
  MAX_SPEED: 520, // px/sec
  ACCEL: 1900, // px/sec^2
  IDLE_BEFORE_SLEEP: 20000, // 20s before falling asleep
  SIZE: CAT_SIZE,
  WIDTH: Math.round(CAT_SIZE * CAT_ASPECT),
  HEIGHT: CAT_SIZE,
  VIEWPORT_PADDING: 12,
  STORAGE_KEY: "pransu_cat_companion_enabled",
  TOGGLE_EVENT: "pransu:cat-companion-toggle",
} as const;

export function getStartPos(viewportHeight: number): { x: number; y: number } {
  return {
    x: 268,
    y: Math.max(
      CAT_CONFIG.VIEWPORT_PADDING,
      viewportHeight - CAT_CONFIG.HEIGHT - 28
    ),
  };
}
