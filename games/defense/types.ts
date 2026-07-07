export type EnemyType = "ninja" | "summon" | "boss";

export type Enemy = {
  id: string;
  lane: number; // 0, 1, or 2
  x: number; // 0 (left/gate) to 100 (right/spawn)
  hp: number;
  maxHp: number;
  speed: number;
  type: EnemyType;
};

export type DefenseType = "toad" | "trap";

export type DefenseUnit = {
  id: string;
  lane: number;
  x: number; // placed at position (e.g. 20)
  hp: number;
  maxHp: number;
  type: DefenseType;
};

export type DefenseStatus = "idle" | "playing" | "won" | "lost";

export type DefenseState = {
  status: DefenseStatus;
  gateHp: number;
  energy: number; // 0 to 100
  enemies: Enemy[];
  units: DefenseUnit[];
  timeLeftMs: number;
  durationMs: number;
  best: number;

  // Actions
  start: () => void;
  summonToad: (lane: number) => void;
  placeTrap: (lane: number) => void;
  windVortex: (lane: number) => void;
  restart: () => void;
};
