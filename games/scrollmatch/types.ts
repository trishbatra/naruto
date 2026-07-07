export type ElementType = "fire" | "water" | "earth" | "lightning" | "wind";

export type Cell = {
  id: string;
  type: ElementType;
  row: number;
  col: number;
};

export type ScrollMatchStatus = "idle" | "playing" | "won" | "lost";

export type ScrollMatchState = {
  status: ScrollMatchStatus;
  grid: Cell[][]; // 5x5 grid
  selectedCell: { row: number; col: number } | null;
  score: number;
  targetScore: number;
  timeLeftMs: number;
  durationMs: number;
  best: number;

  // Actions
  start: () => void;
  selectCell: (row: number, col: number) => void;
  restart: () => void;
};
