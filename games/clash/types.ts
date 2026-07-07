import { Fighter } from "@/components/pixel/fighters";

export type ClashStatus = "select" | "countdown" | "fighting" | "won" | "lost";

export type ClashState = {
  status: ClashStatus;
  player: Fighter | null;
  rival: Fighter | null;
  position: number; // 0 to 100 (50 is absolute center, 0 is player win, 100 is rival win)
  timeLeftMs: number;
  durationMs: number;
  countdown: number; // 3, 2, 1
  best: number; // consecutive win streak

  // Actions
  start: (player: Fighter, rival: Fighter) => void;
  mash: () => void;
  restart: () => void;
};
