export type SageStatus = "idle" | "countdown" | "balancing" | "sageMode" | "frog";

export type SageState = {
  status: SageStatus;
  balance: number; // -100 (Physical/Left bias) to +100 (Spiritual/Right bias). 0 is perfect balance.
  sageChakra: number; // 0 to 100 (Accumulated nature energy. 100 = Sage Mode achieved!)
  stability: number; // 0 to 100 (Health bar of chakra control. Reaches 0 = Stone Frog failure)
  timeLeftMs: number; // time left in current stage
  best: number; // high score: longest duration (seconds) survived/spent in Sage Mode

  // Actions
  start: () => void;
  shiftLeft: () => void;
  shiftRight: () => void;
  restart: () => void;
};
