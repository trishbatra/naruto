export const SAGE_HS_KEY = "sage_control_time";

export const DEFAULTS = {
  durationMs: 30000, // 30 seconds training session
  tickMs: 150,
  sweetZone: 25, // Balance within [-25, 25] is the sweet spot
  correction: 18, // Shift amount on press
  maxDrift: 15, // Maximum random drift per tick
};
