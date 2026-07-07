export type Obstacle = {
  id: string;
  lane: "left" | "right";
  y: number; // 0 (top of screen) to 100 (bottom of screen/player position)
  type: "branch" | "bomb" | "kunai";
};

export type ScrollItem = {
  id: string;
  lane: "left" | "right";
  y: number;
};

export type WallRunStatus = "idle" | "playing" | "gameover";

export type WallRunState = {
  status: WallRunStatus;
  lane: "left" | "right";
  obstacles: Obstacle[];
  scrolls: ScrollItem[];
  score: number;
  lives: number;
  boostProgress: number; // 0 to 100
  isBoosting: boolean;
  best: number;

  // Actions
  start: () => void;
  jump: () => void; // Swap lane
  restart: () => void;
};
